const emptyModel={online:false,base:'',model:'',key:'',vision:false,remember:false};
const modelConfig={...emptyModel};
let modelNotice='';

// One record: replacing the settings also removes any previous ciphertext and CryptoKey.
async function modelRecord(value){
  const db=await new Promise((resolve,reject)=>{
    const request=indexedDB.open('green-studio-model',1);
    let expired=false;
    const timer=setTimeout(()=>{expired=true;reject();},5000);
    request.onupgradeneeded=()=>request.result.createObjectStore('settings');
    request.onerror=()=>{clearTimeout(timer);reject();};
    request.onsuccess=()=>{
      clearTimeout(timer);
      if(expired)request.result.close();else resolve(request.result);
    };
  });
  try{
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('settings',value===undefined?'readonly':'readwrite');
      const store=tx.objectStore('settings');
      const request=value===undefined?store.get('current'):value===null?store.delete('current'):store.put(value,'current');
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject();
    });
  }finally{db.close();}
}
function modelCipher({base,model,vision},iv){
  const additionalData=new TextEncoder().encode(JSON.stringify([chatEndpoint(base),model,vision]));
  return {name:'AES-GCM',iv,additionalData};
}
let sharedModel=null,trialCode='';
async function restoreModel(){
  if(location.protocol==='https:'){
    try{
      const res=await fetch('/api/config',{signal:AbortSignal.timeout(4000),redirect:'error',credentials:'omit'});
      if(res.ok){
        const {model}=await res.json();
        if(typeof model==='string'&&model)sharedModel={online:true,shared:true,base:location.origin+'/api',model,key:'',vision:false,remember:false};
      }
    }catch{}
  }
  Object.assign(modelConfig,emptyModel);
  modelNotice='';
  try{
    const saved=await modelRecord();
    if(!saved||saved.shared){
      if(sharedModel)Object.assign(modelConfig,sharedModel,{vision:!!saved?.vision});
      else if(saved) modelNotice='云端试用暂不可用，请检查服务配置或自选模型。';
      return;
    }
    const {base,model,vision,online,needsKey,secret}=saved;
    if(base||online)chatEndpoint(base);
    if(typeof model!=='string'||(online&&!model.trim()))throw Error();
    Object.assign(modelConfig,{base,model,vision:vision===true});
    if(!online)return;
    if(needsKey===false&&!secret){modelConfig.online=true;return;}
    if(!secret){modelNotice='设置已恢复，请重新输入 API Key 并选择在线模式。';return;}
    const data=await crypto.subtle.decrypt(modelCipher(saved,secret.iv),secret.cryptoKey,secret.ciphertext);
    Object.assign(modelConfig,{key:new TextDecoder().decode(data),remember:true,online:true});
  }catch{
    modelNotice='无法恢复本机模型设置或密钥，请重新填写。当前页仍可使用。';
  }
}
async function applyModel(cfg,remember){
  const {base,model,vision,online}=cfg||emptyModel;
  const key=online?cfg.key:'';
  const shared=!!cfg?.shared;
  if(!shared)trialCode='';
  const settings=shared?{shared,vision}:{base,model,vision,online,needsKey:!!key};
  Object.assign(modelConfig,{base,model,vision,online,key,shared,remember:false});
  modelNotice='';
  if(key&&remember){
    try{
      const cryptoKey=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
      const iv=crypto.getRandomValues(new Uint8Array(12));
      const ciphertext=await crypto.subtle.encrypt(modelCipher(settings,iv),cryptoKey,new TextEncoder().encode(key));
      await modelRecord({...settings,secret:{cryptoKey,iv,ciphertext}});
      modelConfig.remember=true;
      return;
    }catch{modelNotice='本机无法加密保存 API Key，密钥仅本页有效。';}
  }
  try{await modelRecord(settings);}
  catch{
    modelNotice=cfg?'本机存储不可用，设置仅本页生效。':'本页已离线。';
    if(cfg){
      try{await modelRecord(null);return;}catch{}
    }
    modelNotice+='无法确认旧设置已清除，请检查浏览器站点数据。';
  }
}
function chatEndpoint(base){
  const url=new URL(base.trim());
  if(url.username||url.password||url.search||url.hash||!(url.protocol==='https:' || (url.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(url.hostname)))) throw Error('请使用 HTTPS 或本机 HTTP 地址，不含账号、查询参数或片段。');
  url.pathname=url.pathname.replace(/\/+$/,'').replace(/\/chat\/completions$/,'')+'/chat/completions';
  return url.href;
}
async function availableModels({base,key},signal){
  if(!base) throw Error('请先填写接口地址。');
  const url=chatEndpoint(base).replace(/chat\/completions$/,'models');
  const response=await fetch(url,{headers:key?{Authorization:'Bearer '+key}:{},signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
  if(!response.ok) throw Error(`HTTP ${response.status} · ${[401,403].includes(response.status)?'请检查密钥和模型列表权限。':'请确认服务支持 GET /models。'}`);
  const data=await response.json();
  if(!Array.isArray(data?.data)) throw Error('接口未返回兼容的模型列表。');
  const ids=data.data.map(m=>typeof m?.id==='string'?m.id.trim():'').filter(id=>id&&!/[\r\n]/.test(id)&&!(key.length>=8&&id.includes(key)));
  return [...new Set(ids)].sort((a,b)=>a.localeCompare(b));
}
async function callModel(cfg,system,history,prompt,images=[],signal){
  const url=chatEndpoint(cfg.base);
  if(!cfg.model.trim()) throw Error('请填写模型名');
  if(images.length&&!cfg.vision) throw Error('请在模型设置中启用视觉输入，或移除图片。');
  const content=images.length?[{type:'text',text:prompt},...images.map(url=>({type:'image_url',image_url:{url}}))]:prompt;
  const headers={'Content-Type':'application/json'};
  if(cfg.shared){
    if(!sharedModel||url!==location.origin+'/api/chat/completions')throw Error('试用服务不可用');
    trialCode ||= promptTrialCode();
    if(!trialCode)throw Error('需要试用邀请码。');
    headers['X-Trial-Code']=trialCode;
  }else if(cfg.key) headers.Authorization='Bearer '+cfg.key;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),90000);
  const stop=()=>controller.abort();
  signal?.addEventListener('abort',stop,{once:true});
  try{
    const response=await fetch(url,{method:'POST',headers,body:JSON.stringify({model:cfg.model.trim(),messages:[{role:'system',content:system},...history,{role:'user',content}]}),signal:controller.signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
    if(cfg.shared&&response.status===403){trialCode='';throw Error('试用邀请码无效，请重新输入。');}
    if(!response.ok) throw Error('接口 HTTP '+response.status+' · '+({401:'请核对密钥',403:'请核对权限',404:'请核对接口路径与模型名',429:'请稍后再试或检查额度',413:'材料过大，请缩减'}[response.status]||'请检查模型、输入类型和服务状态'));
    let data;
    try{data=await response.json()}catch{throw Error('接口未返回有效 JSON，请核对地址。')}
    const answer=data?.choices?.[0]?.message?.content;
    if(typeof answer!=='string'||!answer.trim()||data.choices[0].finish_reason==='length') throw Error('模型未返回完整文本，请缩短输入或检查模型。');
    if(cfg.key && answer.includes(cfg.key) && cfg.key.length>=8) throw Error('返回内容包含敏感配置，已阻止显示。');
    return answer.trim();
  }catch(e){
    if(controller.signal.aborted) throw Error(signal?.aborted?'请求已取消':'模型响应超时，请重试。');
    if(e instanceof TypeError) throw Error('无法连接。请检查网络与 API 地址；服务需允许当前页面跨域访问（CORS）。');
    throw e;
  }finally{clearTimeout(timer);signal?.removeEventListener('abort',stop)}
}
