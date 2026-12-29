// Internal studio rubric, not a building standard. Thresholds are inclusive.
const rubric = [
  ['既有主体结构保留率','保留的原主体结构质量 / 改造前主体结构总质量；纯新建可标不适用。',[30,60,80],'拆除清单、结构工程量表'],
  ['运行能耗降低率','(基准年能耗 − 方案年能耗) / 基准年能耗；气候、面积、时段和使用条件须一致。',[10,20,30],'同口径能耗模拟或实测对照'],
  ['自然采光达标面积比','满足项目采光目标的主要功能空间面积 / 主要功能空间总面积；注明目标与评价时段。',[40,60,80],'采光模拟、目标值和分区面积表'],
  ['场地透水面积率','有效透水地表水平投影面积 / 场地总面积；不重复计入屋顶绿化。',[15,30,50],'总平面面积表与铺装构造'],
  ['关键设备可维护率','具备安全检修通道及更换空间的关键设备数量 / 关键设备总数；先列设备清单。',[50,75,90],'设备表、检修净距与运输路径']
].map(([title,definition,cuts,proof],i)=>({title,definition,cuts,proof,min:i===1?null:0}));
function metricValue(i,raw){
  if(typeof raw!=='number' && (typeof raw!=='string' || !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw.trim()))) return null;
  const n=Number(raw);
  return Number.isFinite(n) && n<=100 && (rubric[i].min===null || n>=0) ? n : null;
}
function evaluateProject(rows,id){
  const priority=lens(id).priority;
  let possible=0, covered=0, earned=0;
  const items=rubric.map((m,i)=>{
    const r=rows[i]||{}, n=metricValue(i,r.value), weight=priority.includes(i)?2:1;
    const level=n===null?null:m.cuts.filter(c=>n>=c).length;
    const excluded=!!r.na && !!r.proof?.trim();
    const confirmed=!r.na && !!r.confirmed && level!==null && !!r.proof?.trim();
    if(!excluded) possible+=weight;
    if(confirmed){ covered+=weight; earned+=weight*[0,40,70,100][level]; }
    return {...m,weight,n,excluded,confirmed,grade:confirmed?['D · 0','C · 40','B · 70','A · 100'][level]:excluded?'不适用':'待核实'};
  });
  return {items,covered,possible,score:covered?(earned/covered).toFixed(1):'—',coverage:possible?Math.round(100*covered/possible)+'%':'—'};
}
