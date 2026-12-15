const depth = {
  rp0:{design:'外露的结构与设备把城市界面变成可读的基础设施层；这一判断依据项目既有介绍。',concept:'以可变的大空间承载展览、表演与公共活动，强调文化设施的开放性。',green:'设备可见且便于维护，理论上有利于延长系统可用性；具体能耗与维护数据资料待收录。',site:'建筑以大型公共前广场和外部交通带连接城市，具体场地排水资料待收录。',technical:'结构、设备与交通系统的具体规格和施工节点资料待收录；现有分析仅作设计阅读。'},
  rp1:{design:'以顶部滤光构件把强烈日照转化为柔和的展厅光环境，重点在光线质量而非单纯增加开窗。',concept:'让自然光成为收藏馆空间秩序的一部分，同时维持展品保护所需的可控性。',green:'遮阳与漫射采光可能降低部分人工照明需求，但实际照度、紫外线控制和能耗资料待收录。',site:'低层体量与周边树木环境共同形成较安静的展览界面，具体绿化与雨洪资料待收录。',technical:'铁筋水泥屋面叶片和反射板的构造、玻璃性能及机械系统参数资料待收录。'},
  rp2:{design:'连续曲面和长距离流线共同回应航站楼的大跨度公共空间；气流研究是已知设计线索，不等于运行实测结论。',concept:'把机场作为连续的换乘基础设施，以清晰流线和可扩展空间容纳高峰客流。',green:'人工岛环境下减少不必要的地面占用具有潜在价值，但填海生态、能耗和碳排资料待收录。',site:'场地位于人工岛，海风、地震和陆空交通是分析时应优先核对的边界条件。',technical:'轻钢结构、拱形屋面和消防分区的具体设计参数资料待收录。'},
  rp3:{design:'多层玻璃屋面将自然光引入展厅，深檐同时承担遮阳和空间尺度控制。',concept:'在艺术品保护与观者感知之间建立可调的天光界面。',green:'自然采光可能减少白天照明需求，但热工、结露和展品照度实测资料待收录。',site:'建筑与景观相邻布置，低矮体量有助于维持视线连续性；场地雨洪策略资料待收录。',technical:'玻璃屋面分层、遮阳控制、紫外线过滤与机电系统参数资料待收录。'},
  rp4:{design:'棚屋式体量沿海岸展开，以双层表皮和开口方向回应热带海风；文化表达与气候策略在形体上叠合。',concept:'将当地文化叙事转译为空间序列，而不是把地域元素作为表面装饰。',green:'自然通风和遮阳具有被动降温潜力，长期室内温湿度与木材维护数据资料待收录。',site:'半岛地形、海风和植被共同决定建筑组团的朝向与间距，具体场地分析资料待收录。',technical:'木肋、百叶、连接件和耐候处理的具体规格资料待收录。'},
  rp5:{design:'把展览、科研与屋顶生态合并为一个公共机构，起伏的绿屋顶成为建筑形体和教育内容。',concept:'通过可见的生态系统让博物馆同时承担科普与环境示范功能。',green:'公开资料提到约2.5英亩本地植物绿屋顶及LEED铂金级；实际运行能耗、灌溉和维护数据资料待收录。',site:'绿屋顶模拟周边地形，并需结合旧金山气候核对排水、风荷载和植被维护。',technical:'绿屋面构造层、荷载、防水、排水和设备联动参数资料待收录。'},
  syh0:{design:'小体量展馆以围护性能和被动策略作为主要设计矛盾，适合从负荷控制而非设备数量阅读。',concept:'将零能耗作为待验证目标，而不是已完成的性能结论。',green:'项目资料将其定位为低负荷示范；能耗边界、监测周期和实测结果资料待收录。',site:'动物园客流、动物栖息环境和展馆朝向共同影响通风与遮阳，场地实测资料待收录。',technical:'围护热工、气密性、设备选型和计量点位资料待收录。'},
  syh1:{design:'装配式木结构、百叶与光伏共同构成展示性的建筑系统，重点是把建造和运行纳入参观内容。',concept:'以标准模块降低建造复杂度，同时保留环境监测的教学价值。',green:'光伏和自然通风是已述策略，认证口径、发电量和运行能耗资料待收录。',site:'顺义气候下应重点核对冬季保温、夏季遮阳和模块运输条件；具体场地资料待收录。',technical:'木结构连接、防火、光伏并网和监测系统参数资料待收录。'},
  syh2:{design:'竹篷单元在废墟宅基地上形成半室外村口客厅，空间价值来自遮蔽与共同使用。',concept:'将村民参与和材料可得性转化为公共空间的建造逻辑。',green:'竹材和半室外空间可能减少材料与运行负荷，但竹材耐久和维护记录资料待收录。',site:'利用既有宅基地可减少新增占地；雨水、地基和周边村路关系资料待收录。',technical:'竹构节点、含水率、防腐防虫与抗风参数资料待收录。'},
  syh3:{design:'覆土、南向玻璃、联动百叶与中庭天窗共同塑造寒冷地区展陈空间的热环境。',concept:'以围护和可调遮阳先行，再讨论设备补偿，避免把超低能耗等同于认证。',green:'项目资料强调超低能耗取向；被动房认证、气密测试和全年实测资料待收录。',site:'覆土屋面改变场地热湿边界，需结合排水、检修和植被维护核对，具体资料待收录。',technical:'覆土防水、天窗排热、百叶控制和围护节点资料待收录。'},
  syh4:{design:'圆形镂空砖院与方形砖墙形成连续的穿行和半室外空间，建筑以围合而非设备表达适应性。',concept:'通过分时分区使用让社区建筑在不同客流下保持可管理。',green:'庭院通风、遮阳与砖材热惰性具有潜在作用；运营能耗和舒适实测资料待收录。',site:'院落是组织入口、活动和雨天缓冲的核心，场地排水与无障碍资料待收录。',technical:'镂空砖墙砌筑、遮阳防雨和夜间照明节点资料待收录。'},
  syh5:{design:'大跨竹结构为季节性交易提供连续遮蔽，建筑尺度直接服务于集散和通行。',concept:'把可拆解性作为临时或变化型市场的生命周期假设，而非既成事实。',green:'本地生竹和自然通风可能降低材料与运行负荷，实际碳足迹和维护资料待收录。',site:'茶青交易的季节性客流决定装卸、雨水和场地硬化需求；具体流线资料待收录。',technical:'约18米跨度为项目资料中的设计描述；含水率、防腐、节点安全和拆解方案资料待收录。'},
  ky0:{design:'曲面百叶、翼墙和水体形成多层遮阳导风界面，住宅空间与湿热气候的关系需结合开合状态判断。',concept:'把屋顶和水体作为调节微气候的连续系统。',green:'蒸发冷却的实际贡献受湿度和维护影响，性能数据资料待收录。',site:'住宅朝向、庭院和水体位置是风环境判断关键，场地测绘资料待收录。',technical:'百叶、翼墙排水和水池循环设备参数资料待收录。'},
  ky1:{design:'服务核与空中庭园共同组织高层办公的热缓冲和公共空间，螺旋绿化强化连续性。',concept:'将生态空间嵌入高层交通和办公秩序，而非附加绿化。',green:'绿化有潜在遮阳和蒸散作用；灌溉、维护、能耗与舒适实测资料待收录。',site:'热带高层需核对周边风、日晒和植物生长条件，场地微气候资料待收录。',technical:'幕墙、百叶、庭园荷载和排水节点资料待收录。'},
  ky2:{design:'竞赛原型以绿化坡道、水循环和光伏建立系统性框架，不能按建成项目评价运行表现。',concept:'把生态高层设想为资源交换的垂直原型。',green:'雨水回收、灰水回用和光伏属于设计策略或目标，未建成，实测资料不存在。',site:'高密度城市中的坡道连续性与公共可达性是核心场地问题，具体基地资料待收录。',technical:'结构、设备容量、灰水处理和消防参数资料待收录。'},
  ky3:{design:'双塔与中庭将公共阅读空间置于热带气候的通风和遮阳条件中。',concept:'以中庭作为采光、导风和公共活动的复合空间。',green:'自然通风潜力需与高湿、暴雨和室内藏书保护共同校核；认证和实测资料待收录。',site:'城市公共建筑的入口广场、遮雨路径和周边风场资料待收录。',technical:'屋顶百叶、幕墙、空调与防潮控制参数资料待收录。'},
  ky4:{design:'连续植栽坡道与对角光井把园区交通、采光和雨水灌溉串成一体。',concept:'将办公园区的公共路径转化为可停留的生态基础设施。',green:'公开策略包括约1.5公里植栽坡道与雨水回用；灌溉量和运行能耗资料待收录。',site:'坡道荷载、抗风、消防疏散和与园区道路的衔接需结合总图核对。',technical:'光井、自动百叶、灌溉和屋面排水节点资料待收录。'},
  ky5:{design:'医院扩建以混合模式通风和绿屋面回应连续运行与环境质量的矛盾。',concept:'自然通风只能作为受感染控制约束的辅助策略。',green:'绿屋面和混合通风的实际收益须服从医疗运行边界，能耗与环境监测资料待收录。',site:'医院流线、邻接建筑和救护交通决定扩建场地，具体总图资料待收录。',technical:'烟道墙、压力梯度、过滤、消防和机械兜底参数资料待收录。'},
  nf0:{design:'不规则街廓、连续玻璃界面与开敞办公共同塑造总部的城市适应性。',concept:'把内部办公的灵活性延伸到公共街道界面。',green:'屋顶花园可能改善局部微气候，但早期幕墙性能和运行能耗资料待收录。',site:'建筑顺应既有街廓，入口、屋顶花园与街道公共性关系需结合总图核对。',technical:'三层玻璃幕墙、遮阳、泳池和机电系统参数资料待收录。'},
  nf1:{design:'轻量大跨棚屋支持展陈变化，并以结构网格为未来扩建留下可能性。',concept:'让艺术展示和建筑扩展共享同一套可读结构秩序。',green:'玻璃大厅的自然采光可能减少人工照明，但得热、眩光和展品保护数据资料待收录。',site:'建筑与校园景观相连，扩建预留和步行到达关系资料待收录。',technical:'焊接钢管桁架、玻璃围护和展陈机电参数资料待收录。'},
  nf2:{design:'三角平面、中庭和螺旋空中花园共同组织高层办公的采光与通风。',concept:'把花园作为楼层间的环境缓冲和社交空间。',green:'双层立面与花园具有降低太阳得热的潜力；实际运行数据和维护记录资料待收录。',site:'高层风环境、花园灌溉和城市视线是场地判断重点，资料待收录。',technical:'双层立面空腔、防火分隔、排烟和花园荷载参数资料待收录。'},
  nf3:{design:'在历史穹顶中加入反射采光和拔风系统，使公共参观空间成为环境装置。',concept:'将历史建筑的公共象征与当代环境性能叠合。',green:'公开资料涉及节能与热回收方向；基准年、实测能耗和烟控资料待收录。',site:'议会建筑的公共入口、安保与访客流线需要与穹顶系统共同核对。',technical:'反射锥体、热回收、消防排烟和玻璃穹顶参数资料待收录。'},
  nf4:{design:'六边形体量和螺旋中庭形成连续压差路径，形体与双层幕墙共同应对高层风环境。',concept:'以中庭作为自然通风的空间基础设施，同时保留机械系统兜底。',green:'自然通风的可用时段受风压、污染、噪声和季节限制，运行数据资料待收录。',site:'狭小城市地块中的风道、街道界面和邻栋距离需结合风洞或实测核对。',technical:'双层幕墙空腔、风压控制、噪声和消防分区参数资料待收录。'},
  nf5:{design:'深进深办公将置换通风、辐射冷却和雨水系统整合到高密度工作环境。',concept:'以舒适、能源和使用者控制之间的协同作为办公空间的设计重点。',green:'公开资料提及雨水、冷吊顶和热电联产；计量边界与BREEAM结果资料待收录。',site:'城市核心区的公共交通、遮阳和屋面设备维护需与总图核对。',technical:'铜叶片、花瓣状冷吊顶、通风组织和热电联产参数资料待收录。'},
  fk0:{design:'土砖教室、抬高金属屋面和开孔天花构成遮阳、热容量与排热的组合。',concept:'以社区参与和本地材料建立适应高温的学校原型。',green:'被动通风具有降低机械制冷需求的潜力，但室温实测、维护和能耗资料待收录。',site:'校舍与村庄路径、树荫和雨季排水关系需结合场地资料核对。',technical:'土砖配比、屋面通风层、连接件和雨水保护节点资料待收录。'},
  fk1:{design:'庭院把候诊、隐私和通风组织为连续的乡村医疗空间。',concept:'通过低技术的空间缓冲改善候诊体验，同时不替代医疗环境控制。',green:'庭院遮阳和自然通风可能降低部分负荷；感染控制、过滤和运行数据资料待收录。',site:'洁污流线、救护到达和庭院边界是医疗场地的核心问题，具体资料待收录。',technical:'低窗、檐口、排水、机械过滤和压力控制参数资料待收录。'},
  fk2:{design:'红土石墙、桉木格栅、风塔和庭院共同形成校园的遮阳与热环境层次。',concept:'模块化教室围绕公共空间组织学习与交往。',green:'热容量与自然通风具有被动调节潜力，风塔实测和维护数据资料待收录。',site:'校园庭院、集会空间和雨季排水需结合总图核对。',technical:'石墙、木格栅、风塔、采光和节点耐久参数资料待收录。'},
  fk3:{design:'临时展亭以木构墙顶分离形成遮蔽和气流，并把雨水导入公共空间。',concept:'将短期公共事件转化为可感知的气候装置。',green:'可拆装和雨水收集具有循环潜力，但构件去向与运行数据资料待收录。',site:'伦敦多变天气要求核对风雨、地面排水和临时无障碍路径。',technical:'木构连接、漏斗排水、抗风和拆装顺序资料待收录。'},
  fk5:{design:'通风塔、本地材料与遮阳共同应对高温、多尘和电力不稳定条件。',concept:'先保证信息技术教学的基本环境，再讨论被动策略的可用边界。',green:'自然通风与本地材料有潜在资源优势；设备能耗、粉尘控制和温湿度数据资料待收录。',site:'图尔卡纳的高温、尘土和水资源约束应成为场地分析起点，具体测绘资料待收录。',technical:'通风塔、过滤、备用供电和遮阳构件参数资料待收录。'}
};
const enrich = project => { const d=depth[project.id]||{}; const source=project.source||'项目级来源待核实'; const url=project.url||''; const missing='待收录：当前未找到可核实的项目级公开资料。'; const placeholder=(title,kind)=>({title,path:'',url,source,credit:project.credit||'资料待核实',status:'待收录',note:kind==='drawing'?'仅收录可确认归属的原始图纸':'仅收录可确认归属的项目图像'}); return {...project,...d,source,url,design:d.design||project.intro||missing,concept:d.concept||project.strategy||missing,green:d.green||missing,site:d.site||missing,technical:d.technical||project.action||missing,gallery:project.gallery||[1,2,3].map(n=>placeholder(`项目图 ${n}`,'gallery')),drawings:project.drawings||[['总平面','drawing'],['平面图','drawing'],['立面/剖面图','drawing']].map(([title,kind])=>placeholder(title,kind))}; };
const makeRows = (id,credit,url,source,rows) => rows.map((r,i)=>({name:r[0],en:r[1],city:r[2],year:r[3],type:r[4],intro:r[5],strategy:r[6],action:r[7],tags:r[8],credit,id:`${id}${i}`,photo:`images/projects/${id}/${i}.jpg`,original:'',url,source})).map(enrich);
const burkinaAsset = ([title,file,imageId]) => ({
  title, path:`images/projects/fk/${file}.jpg`, original:`https://aka.doubaocdn.com/s/${imageId}`,
  url:'https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm',
  source:'谷德设计网 · 布基纳理工学院', credit:'Kéré Architecture', status:'已收录'
});
const caseOverrides = {
  "rp0": {
    "url": "https://www.centrepompidou.fr/en/centre-pompidou-is-transforming-itself/renovation-project-centre-pompidou-2030",
    "source": "Centre Pompidou renovation project",
    "credit": "Centre Pompidou / RPBW",
    "design": "把结构、设备、交通和公共活动组织成一座可变的文化基础设施，外露系统使室内获得大跨度与可重新编排的自由度。",
    "concept": "让建筑的运行系统成为城市界面的一部分，空间可以随展览、表演和公共活动变化。",
    "green": "外露设备便于检修、替换和升级，建筑长期改造资料同时显示立面维护、石棉处理和热工更新带来的成本，绿色价值必须与全寿命维护一起评估。",
    "site": "建筑以广场、街道和公共交通联系巴黎市中心，前广场承担集散、停留和大型活动，城市公共性是场地组织的核心。",
    "technical": "钢结构、外置设备管线、公共交通桁架和可移动隔断共同形成可变空间；应核对防火、噪声、设备保温、防腐和检修通道。"
  },
  "rp1": {
    "url": "https://www.archdaily.com/171974/ad-classics-menil-collection-renzo-piano",
    "source": "ArchDaily AD Classics / Fondazione Renzo Piano",
    "credit": "Renzo Piano Building Workshop / Fondazione Renzo Piano / ArchDaily",
    "design": "在休斯敦强日照和湿热气候中，用屋面滤光系统提供适合艺术品的柔和天光，同时保持展厅的连续性。",
    "concept": "把自然光处理成可控制的展览材料，光线质量、紫外线防护和展品保护共同决定屋面剖面。",
    "green": "约三百片铁筋混凝土屋面叶片承担滤光和隔热作用，减少对单一人工照明的依赖是设计意图，不能直接等同于运行节能。",
    "site": "低层体量嵌入休斯敦住宅区和树木环境，建筑、庭院和步行路径共同形成安静的展览场地。",
    "technical": "屋面叶片、反射板、玻璃层和电子调节系统需要共同校核照度、眩光、紫外线、结露、清洁和故障维护。"
  },
  "rp2": {
    "url": "https://www.rpbw.com/project/kansai-international-airport",
    "source": "RPBW / Kansai International Airport",
    "credit": "Renzo Piano Building Workshop",
    "design": "在人工岛和超长航站楼条件下，用连续屋面剖面、清晰流线和轻型结构组织旅客、设备与空侧交通。",
    "concept": "把机场看作可扩展的连续基础设施，屋面几何同时回应大跨度、地震、海风和空间导向。",
    "green": "连续剖面和气流研究为减少大空间气流组织的复杂度提供设计路径，但机场能耗和填海生态影响不能由形体直接推断。",
    "site": "人工岛的地基沉降、地震、海风、盐雾和空陆侧分区决定结构、围护、排水和运行边界。",
    "technical": "轻钢结构、连续拱形屋面、长距离步行系统和机场设备系统需要同时核对沉降适应、消防分区、疏散和维护。"
  },
  "rp3": {
    "url": "https://www.rpbw.com/project/beyeler-foundation-museum",
    "source": "RPBW / Beyeler Foundation Museum",
    "credit": "Renzo Piano Building Workshop",
    "design": "以多层玻璃屋面和深出檐把自然光引入展厅，兼顾艺术品保护、观者体验和夏季遮阳。",
    "concept": "将屋面做成滤光、遮阳和空间尺度控制的一体化环境构件，而不是把天窗作为后加设备。",
    "green": "多层玻璃屋面与出檐有助于利用漫射光并控制高角度直射，实际照度、紫外线、热负荷和结露仍需按展厅运行数据核验。",
    "site": "低矮建筑沿景观布置，展厅、庭院、树木和步行路径构成连续的艺术场地，视线和植被是重要场地资源。",
    "technical": "玻璃屋面分层、深檐、遮阳和展陈机电必须协同设计，重点核对玻璃热工、排水、清洁、紫外线和维护通道。"
  },
  "rp4": {
    "url": "https://www.rpbw.com/project/jean-marie-tjibaou-cultural-center",
    "source": "RPBW / Jean-Marie Tjibaou Cultural Center",
    "credit": "Renzo Piano Building Workshop",
    "design": "以十座沿海展开的棚屋式体量回应卡纳克文化、热带海风和公共文化活动。",
    "concept": "把地方文化叙事、海岸地形和气候响应叠合到空间序列中，文化表达不依赖表面装饰。",
    "green": "双层木百叶表皮、斜向开口和风洞研究构成自然通风与遮阳的设计路径，湿热环境下的舒适性和机械系统运行仍需实测。",
    "site": "半岛地形、海风、盐雾、植被和水岸视线决定组团朝向、间距和公共路径，场地生态与文化使用都需纳入决策。",
    "technical": "木肋、百叶、连接件和耐候处理要同时满足抗风、耐白蚁、盐雾防护、排水、检修和替换要求。"
  },
  "rp5": {
    "url": "https://www.rpbw.com/project/california-academy-of-sciences",
    "source": "RPBW / Arup / California Academy of Sciences",
    "credit": "Renzo Piano Building Workshop / Arup",
    "design": "将博物馆、水族馆、天文馆、科研和公共教育组织在一座生态可见的公共机构中。",
    "concept": "把屋顶、景观、展览和建筑设备转化为可学习的生态系统，让建筑承担环境教育功能。",
    "green": "屋顶约 2.5 英亩的本地植物覆盖、自然通风和雨水策略是项目的核心设计内容，LEED 评级与实际能源、水和维护数据应分开引用。",
    "site": "建筑位于旧金山金门公园文化机构群中，起伏屋顶模拟地形，同时需要应对风荷载、排水、植被维护和公共客流。",
    "technical": "绿屋面荷载、防水、排水、植物基底、自然通风和机电联动必须作为完整系统校核，重点记录检修和灌溉路径。"
  },
  "wm0": {
    "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
    "source": "William McDonough + Partners / Oberlin College",
    "credit": "William McDonough + Partners",
    "design": "把环境研究中心设计成教学、办公、景观和能源系统共同运行的学习基础设施。",
    "concept": "让风、水、土壤、植物、能源和建筑运行被使用者看见并参与，建筑成为课程和运营的一部分。",
    "green": "自然采光、生态景观、可再生能源和水循环构成设计目标，净正能源或净正水的说法必须注明统计边界、年份和实测依据。",
    "site": "建筑与校园景观、雨水系统和户外教学空间共同组织，场地生态过程需要和建筑入口、课堂及维护团队连接。",
    "technical": "建筑围护、能源设备、雨水景观、监测仪表和教学界面需要同步调试，核对设备维护、数据可视化和运营责任。"
  },
  "wm1": {
    "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
    "source": "William McDonough + Partners / Ford Rouge Center Landscape Master Plan",
    "credit": "William McDonough + Partners",
    "design": "将大型工业基地的屋面、湿地、植被水道和生产环境放进同一套景观与雨洪管理框架。",
    "concept": "把雨水从需要尽快排走的废物流转化为场地基础设施、生态修复和员工环境的一部分。",
    "green": "绿色屋顶、植被系统和水体滞蓄具有削减径流与改善栖息地的设计目标，成本节省和水质成效必须区分设计方口径与独立评估。",
    "site": "项目面向工业园区尺度的硬化地面、污染风险、生产交通和雨洪路径，生态设施需要与车辆、消防和维护网络协调。",
    "technical": "屋面荷载、防水、湿地水质、溢流路径、植被维护和污染控制应按降雨、土壤、工业安全和全寿命成本核算。"
  },
  "wm2": {
    "url": "https://www.nasa.gov/wp-content/uploads/2023/06/arc-building-n232-platinum-tagged.pdf",
    "source": "NASA Ames Research Center / Building N232 Project Profile",
    "credit": "NASA / William McDonough + Partners",
    "design": "以办公建筑为实验场，把高性能围护、能源、水、监测和既有场地保护组合为可持续运行系统。",
    "concept": "设计阶段就把传感器、调试、使用者和运营团队纳入建筑性能闭环，让运行数据反馈后续决策。",
    "green": "可再生能源、水管理和高性能系统属于项目目标与项目报告描述，净正能源或净正水需注明燃料、电网、边界和计量周期。",
    "site": "项目位于 NASA Ames Research Center 既有园区，应同时处理既有道路、树木、基础设施、安保和科研使用连续性。",
    "technical": "围护气密、能源系统、燃料电池或可再生能源、水回用、控制系统和调试流程需按 NASA 报告逐项核对。"
  },
  "wm3": {
    "url": "https://mcdonoughpartners.com/projects/icehouse/",
    "source": "William McDonough + Partners / ICEhouse",
    "credit": "William McDonough + Partners",
    "design": "用可拆卸、可重复利用的构件搭建临时展亭，展示材料循环和面向未来使用的设计方法。",
    "concept": "把建筑看成可拆解的材料系统，构件在展览结束后应有明确的再使用、回收和责任路径。",
    "green": "循环材料和可逆连接是设计主张，只有在材料成分、拆解工时、运输和实际去向得到记录时，才能评价循环成效。",
    "site": "临时展亭需要适应展览场地的人流、运输、地面承载、雨水和拆装条件，使用期限决定构件防护与维护策略。",
    "technical": "轻型框架、可逆连接、材料标识、构件编号、拆装顺序和储运方式是项目技术重点，需核对防火、抗风和再利用接口。"
  },
  "wm4": {
    "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
    "source": "William McDonough + Partners / Apex Clean Energy Headquarters",
    "credit": "William McDonough + Partners",
    "design": "把清洁能源企业总部设计成工作、交流、健康和环境性能协同的办公场所。",
    "concept": "以材料健康、自然光、室内空气、能源和员工使用体验共同定义办公质量。",
    "green": "项目资料强调能源效率、材料选择和健康工作环境，净正能源等表述应明确是设计目标、认证结果还是运行期计量。",
    "site": "总部场地需要处理城市交通、公共入口、户外活动、雨水和设备维护，景观与办公运营应形成连续管理边界。",
    "technical": "围护、遮阳、照明、通风、材料成分、能源计量和可维护节点需要建立清单，重点核对设备调试和室内空气质量。"
  },
  "wm5": {
    "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
    "source": "William McDonough + Partners / Park 20|20 Master Plan",
    "credit": "William McDonough + Partners",
    "design": "以园区总体规划把办公、公共空间、生态景观、能源和水系统组织成可持续的工作社区。",
    "concept": "将 Cradle to Cradle 的材料、能源、水和社会价值框架扩展到园区尺度，关注建筑之间的系统关系。",
    "green": "园区绿化、雨水管理、材料健康和能源策略属于规划目标，不能把园区认证或单体项目目标直接当作整体运行绩效。",
    "site": "园区尺度需要协调地块分期、步行与自行车网络、公共交通、生态水系统、物流和长期运营组织。",
    "technical": "基础设施分期、雨洪、景观灌溉、材料护照、能源计量和建筑接口应形成可追踪的园区管理系统。"
  },
  "lv0": {
    "url": "https://www.lacatonvassal.com/index.php?idp=80",
    "source": "Lacaton & Vassal / Grand Parc Bordeaux",
    "credit": "Lacaton & Vassal / Frédéric Druot / Christophe Hutin",
    "design": "保留三栋居住中的社会住宅，通过扩展阳台和冬季花园改善面积、采光、视野和居住弹性。",
    "concept": "把既有结构、居民连续居住、空间增量和气候缓冲同时作为改造目标，减少拆除和搬迁。",
    "green": "保留主体结构可避免部分拆除和新建材料需求，冬季花园可能改善使用选择，但碳、能耗和成本比较必须对应同一功能基准。",
    "site": "项目嵌入既有住宅区，施工期间居民仍在场，交通、公共空间、消防疏散和施工安全必须与扩建同步组织。",
    "technical": "外围自承重结构、阳台、冬季花园、遮阳、排水和分期施工共同构成技术系统，重点核对热桥、防火、抗风和清洁。"
  },
  "lv1": {
    "url": "https://www.lacatonvassal.com/index.php?idp=56",
    "source": "Lacaton & Vassal / Bois-le-Prêtre",
    "credit": "Lacaton & Vassal / Frédéric Druot",
    "design": "在既有住宅塔楼外增加阳台和冬季花园，扩大居住空间并改善光线、视野和室内外关系。",
    "concept": "通过外围增量改变住宅品质，保留原有结构和居民生活连续性。",
    "green": "既有结构保留减少拆除，新增缓冲空间有助于季节性调节，但夏季过热、冬季热损失和长期维护必须单独计算。",
    "site": "高层塔楼改造要协调居民出入口、施工脚手、消防救援、周边空间和高空作业安全。",
    "technical": "自承重扩建、露台、可封闭冬季花园和原楼连接节点需要核对结构、热桥、排水、抗风、消防和施工分期。"
  },
  "lv2": {
    "url": "https://www.lacatonvassal.com/data/documents/20260605-163217A%26B.pdf",
    "source": "Lacaton & Vassal / Cap Ferret interview",
    "credit": "Lacaton & Vassal",
    "design": "住宅顺应成熟松树和沙丘场地布置，把既有树木、地形和光影作为空间组织的起点。",
    "concept": "先识别不可替代的场地价值，再放置建筑和基础设施，避免通过清场获得规整基地。",
    "green": "保留树木和减少场地扰动具有生态和材料节约价值，实际效果仍取决于根系保护、施工路线、土壤和长期维护。",
    "site": "沙丘、松林、风、雨水和地形共同决定落位、基础和步行路径，施工阶段的树木保护应写入工程组织。",
    "technical": "基础避让、施工荷载、树根保护、排水、防火、抗风和木材维护需要与场地调查共同确定。"
  },
  "lv3": {
    "url": "https://www.lacatonvassal.com/index.php?idp=76",
    "source": "Lacaton & Vassal / Mulhouse 59 dwellings",
    "credit": "Lacaton & Vassal / Frédéric Druot",
    "design": "以工业化构件和冬季花园扩展 59 套社会住宅的使用范围，为住户提供可调节的中间空间。",
    "concept": "将面积、阳光、通风和使用选择作为社会住宅品质，而不是只满足最小面积标准。",
    "green": "冬季花园兼作缓冲和季节性活动空间，性能取决于朝向、遮阳、开窗、围护边界和住户使用方式。",
    "site": "住宅组团需要处理公共入口、商铺、居民共享空间、施工物流和邻里关系，新增空间不能阻断原有通行。",
    "technical": "工业化围护、玻璃中间空间、遮阳、自然通风、排水和可维护节点需要共同核对过热、结露和清洁。"
  },
  "lv4": {
    "url": "https://lacatonvassal.com/data/documents/20140218-125548LV_FchA4_Culture_PDT2_bd.pdf",
    "source": "Lacaton & Vassal / Palais de Tokyo project dossier",
    "credit": "Lacaton & Vassal",
    "design": "通过分期、低介入和必要的安全与通行更新释放既有文化建筑的巨大空间。",
    "concept": "保留既有空间的粗粝尺度和可重新编排能力，让展览、表演和活动共享一个开放框架。",
    "green": "适应性再利用保留既有结构和材料，减少拆除的价值需要与新增设备、消防、照明和长期运营负荷一起评估。",
    "site": "项目位于巴黎城市文化轴线，公共入口、展览人流、后勤和邻近公共空间需要分时组织。",
    "technical": "既有结构、疏散、消防、无障碍、艺术品环境、照明和设备检修必须通过低介入改造同时解决。"
  },
  "lv5": {
    "url": "https://www.lacatonvassal.com/index.php?idp=61",
    "source": "Lacaton & Vassal / FRAC Grand Large",
    "credit": "Lacaton & Vassal",
    "design": "保留原船厂大厅，并在旁边增设新建筑，为大型活动、展览和服务功能建立互补关系。",
    "concept": "新旧并置允许不同尺度和环境条件共存，不需要把旧大厅压缩成常规展厅。",
    "green": "保留旧大厅可避免部分拆除，新增建筑的材料、围护和运行负荷仍需与旧厅的适用活动和环境控制分别核算。",
    "site": "项目位于敦刻尔克港区，旧厂房尺度、海风、盐雾、公共步行、物流和滨水环境共同决定布局。",
    "technical": "新旧两体量的独立或联用、公共动线、围护热工、消防、排水、维护和大型展品运输是关键技术问题。"
  },
  "syh0": {
    "url": "https://www.supatelier.com/cn/projects/588",
    "source": "SUP Atelier / 北京动物园水禽馆",
    "credit": "SUP Atelier / 清华大学建筑学院",
    "design": "以小体量、围护性能和被动策略控制科普展馆负荷，建筑系统服务于动物观察和公众教育。",
    "concept": "将低负荷目标转化为可检查的围护、遮阳、通风和设备协同，而不是增加复杂设备。",
    "green": "项目以零能零碳为设计目标，公开资料不足以证明持续运行期达到该目标，应记录客流、动物环境和全年能耗边界。",
    "site": "动物园客流、动物栖息环境、植被、水体和展馆朝向共同影响采光、通风、噪声和遮阳。",
    "technical": "围护热工、气密、遮阳、自然通风、设备选型、动物环境控制和分项计量需要通过测试与运行调试验证。"
  },
  "syh1": {
    "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
    "source": "ArchDaily 中文 / SUP Atelier",
    "credit": "SUP Atelier / ArchDaily 中文（摄影署名见 ArchDaily 原页）",
    "design": "用约 157 平方米的装配式木结构示范建筑展示低碳建造、环境监测和可调节围护。",
    "concept": "将设计、建造、测试和反馈组织成可见的示范流程，让运行数据成为建筑教育内容。",
    "green": "木结构、碳化木双层表皮、光伏、热泵、自然采光和热压通风构成项目策略，零碳表述需明确评价边界和运行年份。",
    "site": "北京顺义的冬冷夏热气候要求同时处理冬季保温、夏季遮阳、下沉庭院排水和预制构件运输。",
    "technical": "装配式木结构连接、防火、气密、光伏并网、热泵、传感器和控制系统需要建立可维护的节点与数据接口。",
    "photo": "images/projects/syh/1.jpg",
    "gallery": [
      {
        "title": "undefined 项目主图",
        "path": "images/projects/syh/1.jpg",
        "original": "",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily 中文 / SUP Atelier",
        "credit": "SUP Atelier / ArchDaily 中文（摄影署名见 ArchDaily 原页）",
        "status": "已收录"
      }
    ]
  },
  "syh2": {
    "url": "https://www.archdaily.com/893245/village-lounge-of-shangcun-sup-atelier?is_allowed_bot=true",
    "source": "ArchDaily / SUP Atelier；图纸由 SUP Atelier 官网项目页补充",
    "credit": "SUP Atelier（事务所项目页图片，摄影署名以原页为准）",
    "design": "在废墟老宅上用竹伞单元和乌篷形成村口半室外客厅，恢复日常交流和集体活动场所。",
    "concept": "把村民参与、材料可得性和建造过程转化为公共空间的社会基础。",
    "green": "竹材和半室外空间可能减少材料与运行负荷，低碳价值取决于竹材来源、耐久、维护和替换频率。",
    "site": "既有宅基地、村路、树木、雨水和村民日常路径决定空间位置，建造与后续运营都需要社区参与。",
    "technical": "竹伞单元、连接节点、含水率、防腐防虫、抗风、排水和夜间照明需要建立定期检查和更换计划。",
    "photo": "images/projects/syh/shangcun-1.png",
    "gallery": [
      {
        "title": "尚村竹篷乡堂现场图 1",
        "path": "images/projects/syh/shangcun-1.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      },
      {
        "title": "尚村竹篷乡堂现场图 2",
        "path": "images/projects/syh/shangcun-2.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      },
      {
        "title": "尚村竹篷乡堂现场图 3",
        "path": "images/projects/syh/shangcun-3.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      },
      {
        "title": "尚村竹篷乡堂现场图 4",
        "path": "images/projects/syh/shangcun-4.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      }
    ],
    "drawings": [
      {
        "title": "尚村竹篷乡堂图纸 1",
        "path": "images/projects/syh/shangcun-drawing-1.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      },
      {
        "title": "尚村竹篷乡堂图纸 2",
        "path": "images/projects/syh/shangcun-drawing-2.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      },
      {
        "title": "尚村竹篷乡堂图纸 3",
        "path": "images/projects/syh/shangcun-drawing-3.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      },
      {
        "title": "尚村竹篷乡堂图纸 4",
        "path": "images/projects/syh/shangcun-drawing-4.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      }
    ]
  },
  "syh3": {
    "url": "https://www.supatelier.com/cn/projects/581",
    "source": "SUP Atelier / 龙湖超低能耗建筑主题馆",
    "credit": "SUP Atelier（事务所项目页）",
    "design": "通过覆土、控制开口和中庭组织一座北方展陈建筑，降低围护热损失并保持公共展示性。",
    "concept": "用形体和围护的减法先控制负荷，再配置采光、排热和设备系统。",
    "green": "项目资料提到被动房设计及建成认证，认证重点与全年运行零能耗不同，需分别记录气密、采暖需求、过热和实际能耗。",
    "site": "高碑店寒冷气候和展陈客流要求处理覆土屋面排水、天窗维护、公共入口、冬季风雪和植被管理。",
    "technical": "覆土防水、热桥、天窗排热、百叶控制、气密节点、消防疏散和机械系统调试是重点。",
    "photo": "images/projects/syh/581.png",
    "gallery": [
      {
        "title": "undefined 项目主图",
        "path": "images/projects/syh/581.png",
        "original": "",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier / 龙湖超低能耗建筑主题馆",
        "credit": "SUP Atelier（事务所项目页）",
        "status": "已收录"
      }
    ]
  },
  "syh4": {
    "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
    "source": "谷德设计网 / SUP Atelier Yunzhai Community Center",
    "credit": "SUP Atelier / 谷德设计网",
    "design": "以方形砖墙和圆形镂空砖院组织云寨村社区中心，提供可穿行的庭院、半室外和分时使用空间。",
    "concept": "将运营管理纳入建筑设计，通过分时分区开放降低日常维护和能源负担。",
    "green": "庭院遮阳、砖材热惰性和自然通风具有被动调节潜力，实际舒适与能耗要结合使用率和季节监测。",
    "site": "平原村庄的入口、雨水、村路、无障碍和集体活动路径围绕院落展开，场地排水和夜间照明需同步设计。",
    "technical": "镂空砖墙、遮阳防雨、屋面排水、分区设备、可维护照明和运营控制是项目的主要技术节点。"
  },
  "syh5": {
    "url": "https://www.supatelier.com/cn/projects/592",
    "source": "SUP Atelier / 寿宁竹管垅茶青交易市场",
    "credit": "SUP Atelier（事务所项目页）",
    "design": "以本地生竹构成季节性茶青交易空间，用大跨遮蔽容纳装卸、交易和集体活动。",
    "concept": "在方案阶段明确建筑的季节性使用、材料寿命和拆解去向，把寿命终点纳入设计。",
    "green": "本地竹材、自然通风和可拆解逻辑具有资源优势，碳足迹、耐久和拆解效果仍需材料与运行记录支持。",
    "site": "茶青季节性客流、装卸车辆、山地雨水、硬化场地和遮雨路径决定市场布局与排水。",
    "technical": "生竹约 18 米跨度属于事务所资料口径，需重点核对含水率、防腐、节点、抗风、结构安全、检查周期和拆解方案。",
    "photo": "images/projects/syh/592.png",
    "gallery": [
      {
        "title": "undefined 项目主图",
        "path": "images/projects/syh/592.png",
        "original": "",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier / 寿宁竹管垅茶青交易市场",
        "credit": "SUP Atelier（事务所项目页）",
        "status": "已收录"
      }
    ]
  },
  "ky0": {
    "url": "https://trhamzahyeang.co/about-us/",
    "source": "T.R. Hamzah & Yeang / Roof-Roof House",
    "credit": "T.R. Hamzah & Yeang",
    "design": "以曲面百叶、翼墙和水体构成湿热住宅的遮阳、导风和降温系统。",
    "concept": "把屋面、开口、导风构件和水体按季节联动研究，而不是分别添加遮阳和景观设备。",
    "green": "蒸发冷却和自然通风具有被动降温潜力，实际贡献受湿度、风速、水质和维护影响，不能脱离气候数据评价。",
    "site": "住宅朝向、庭院、水体、植被和周边风环境共同决定开口与活动空间布局。",
    "technical": "百叶、翼墙、排水、水池循环、蚊虫控制、雨季溢流和可调构件维护需要专项核对。"
  },
  "ky1": {
    "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
    "source": "ArchDaily AD Classics / Aga Khan Award",
    "credit": "T.R. Hamzah & Yeang / ArchDaily（摄影署名见 ArchDaily 原页）",
    "design": "在赤道高层办公中，把服务核、遮阳、空中庭园和通风路径组合起来，减少东西向得热并引入室外体验。",
    "concept": "将交通核和绿化平台视为环境基础设施，建筑形体与太阳路径共同决定办公舒适。",
    "green": "空中庭园、分区铝百叶和通风天井具有遮阳、蒸散和自然通风潜力，能耗、灌溉和热舒适仍需运行数据验证。",
    "site": "梳邦再也的高温、强日照、暴雨和高层风环境决定绿化平台、排水、幕墙和设备维护条件。",
    "technical": "东侧服务核、西侧遮阳、铝百叶、庭园荷载、排水、防火和幕墙节点需要分别核对。",
    "photo": "images/projects/ky/1.jpg",
    "gallery": [
      {
        "title": "undefined 项目主图",
        "path": "images/projects/ky/1.jpg",
        "original": "",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily AD Classics / Aga Khan Award",
        "credit": "T.R. Hamzah & Yeang / ArchDaily（摄影署名见 ArchDaily 原页）",
        "status": "已收录"
      }
    ]
  },
  "ky2": {
    "url": "https://www.e-architect.com/singapore/editt-tower",
    "source": "e-architect / EDITT Tower",
    "credit": "T.R. Hamzah & Yeang / e-architect（方案图）",
    "design": "以连续绿化坡道、雨水、灰水和光伏构成城市生态高层的竞赛原型。",
    "concept": "把绿化、水、能源和公共可达性写成可核查的量化指标，同时展示概念设计的限制。",
    "green": "约 55% 灰水回用和约 40% 光伏供电属于竞赛设计目标，项目未建成，没有运行数据可验证。",
    "site": "新加坡高密度市中心需要处理公共入口、坡道连续性、消防疏散、街道界面和维护物流。",
    "technical": "未建成方案的结构、设备容量、灰水处理、光伏、消防和维护接口只能作为概念核对，不能当作施工做法。",
    "photo": "images/projects/ky/2.jpg",
    "gallery": [
      {
        "title": "EDITT Tower 竞赛方案透视图",
        "path": "images/projects/ky/2.jpg",
        "original": "https://www.e-architect.com/wp-content/uploads/2010/04/editt-tower-singapore-building-design.jpg",
        "url": "https://www.e-architect.com/singapore/editt-tower",
        "source": "e-architect / T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang（设计方案图，摄影署名不适用）",
        "status": "已收录"
      }
    ],
    "original": "https://www.e-architect.com/wp-content/uploads/2010/04/editt-tower-singapore-building-design.jpg"
  },
  "ky3": {
    "url": "https://www.nlb.gov.sg/main/about-us/national-library-building",
    "source": "National Library Board Singapore / T.R. Hamzah & Yeang",
    "credit": "T.R. Hamzah & Yeang（事务所项目页）",
    "design": "以双塔体量、通风中庭、遮阳百叶和公共平台回应热带高密度城市中的图书馆使用。",
    "concept": "把体量间的空隙作为公共空间、采光和通风资源，而不是剩余空间。",
    "green": "自然通风、遮阳和公共绿化具有降低部分负荷的潜力，图书保护、高湿、暴雨和空调运行边界需要一起核对。",
    "site": "城市公共建筑的入口广场、遮雨路径、周边风场、交通换乘和公共活动决定两塔之间的开放空间。",
    "technical": "屋顶百叶、幕墙、空调、防潮、藏书环境、消防和雨水排放需要建立联合运行策略。",
    "photo": "images/projects/ky/3.webp",
    "gallery": [
      {
        "title": "undefined 项目主图",
        "path": "images/projects/ky/3.webp",
        "original": "",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "National Library Board Singapore / T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang（事务所项目页）",
        "status": "已收录"
      }
    ]
  },
  "ky4": {
    "url": "https://trhamzahyeang.co/about-us/",
    "source": "T.R. Hamzah & Yeang / Solaris @one-north",
    "credit": "T.R. Hamzah & Yeang（事务所项目页）",
    "design": "用连续植栽坡道、对角光井和可调玻璃百叶把研发办公园区组织成可步行的立体生态系统。",
    "concept": "绿化路径同时承担生态廊道、工作者日常通道和公共交流空间功能。",
    "green": "公开策略包含约 1.5 公里植栽坡道、雨水回用和光井，灌溉量、能耗、维护和植物成活率应以运行记录核验。",
    "site": "one-north 园区的高密度办公、公共交通、热带暴雨、风环境和分期运营决定坡道与公共空间布局。",
    "technical": "光井、自动百叶、植栽荷载、灌溉、屋面排水、防水、抗风和手动故障模式需要重点检查。",
    "photo": "images/projects/ky/4.webp",
    "gallery": [
      {
        "title": "undefined 项目主图",
        "path": "images/projects/ky/4.webp",
        "original": "",
        "url": "https://trhamzahyeang.co/portfolio-item/solaris-fusionopolis/",
        "source": "T.R. Hamzah & Yeang / Solaris @one-north",
        "credit": "T.R. Hamzah & Yeang（事务所项目页）",
        "status": "已收录"
      }
    ]
  },
  "ky5": {
    "url": "https://trhamzahyeang.co/about-us/",
    "source": "T.R. Hamzah & Yeang / Great Ormond Street Hospital Extension",
    "credit": "T.R. Hamzah & Yeang（事务所项目页）",
    "design": "在儿童医院扩建中尝试用烟道墙、绿化屋面和混合通风改善环境，同时保留机械系统兜底。",
    "concept": "医疗建筑中的被动策略必须服从感染控制、压力梯度、连续运行和儿童使用体验。",
    "green": "绿屋面和混合通风是项目设计策略，医疗运行中的能耗、空气质量、过滤和舒适表现需要独立监测。",
    "site": "医院扩建受既有楼、救护交通、患者流线、邻接建筑和施工期间连续运营约束。",
    "technical": "烟道墙、压力梯度、过滤、消防、机械切换、绿屋面和维护路径要由医疗、机电和感染控制团队共同核对。",
    "photo": "images/projects/ky/5.webp",
    "gallery": [
      {
        "title": "undefined 项目主图",
        "path": "images/projects/ky/5.webp",
        "original": "",
        "url": "https://trhamzahyeang.co/portfolio-item/great-ormond-street-hospital/",
        "source": "T.R. Hamzah & Yeang / Great Ormond Street Hospital Extension",
        "credit": "T.R. Hamzah & Yeang（事务所项目页）",
        "status": "已收录"
      }
    ]
  },
  "gm0": {
    "url": "https://www.pritzkerprize.com/laureates/2002",
    "source": "Pritzker Architecture Prize / Glenn Murcutt 2002",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "住宅沿海岸场地布置，以屋面、开口、遮阳和轻型构造回应太阳、风、视野和日常生活。",
    "concept": "让建筑皮肤随季节和使用变化，构造尽量少打扰场地并保持可调节性。",
    "green": "可调遮阳、通风和轻型材料具有被动调节潜力，项目能耗和舒适表现不能由设计描述直接推导。",
    "site": "Bingie Point 的海风、盐雾、坡地、植被和视线决定落位、屋面方向和室内外边界。",
    "technical": "屋面、可开启围护、遮阳、抗风、盐雾防护、排水和维护通道需要按海岸环境重新核算。"
  },
  "gm1": {
    "url": "https://www.pritzkerprize.com/laureates/2002",
    "source": "Pritzker Architecture Prize / Glenn Murcutt 2002",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "为北澳热带环境中的特定家庭和文化生活建立架空、轻型、可开启的住宅。",
    "concept": "气候性能、家庭生活和地方文化共同定义空间，形式不能脱离居住者和权利相关者单独复制。",
    "green": "架空构造、遮阳、自然通风和轻型材料是设计线索，实际舒适、能源和耐久仍需结合热带气候运行记录。",
    "site": "Eastern Arnhem Land 的热带降雨、湿热、地面条件、原住民文化和家庭使用决定落位与空间边界。",
    "technical": "架空结构、可开启围护、遮阳、抗风、雨水、虫害、防腐和文化协作要求需要并列核对。"
  },
  "gm2": {
    "url": "https://www.bundanon.com.au/our-stories/architecture/bec/",
    "source": "Bundanon / Boyd Education Centre",
    "credit": "Glenn Murcutt / Wendy Lewin / Reginald Lark / Bundanon",
    "design": "教育中心嵌入自然景观，组织学习、停留、集体活动和对河谷环境的观察。",
    "concept": "把景观、路径、遮蔽和公共使用与建筑功能一起设计，扩大住宅尺度的场地响应方法。",
    "green": "建筑与景观的低扰动关系具有环境价值，公共使用下的能源、热舒适、维护和生态影响需要后评估。",
    "site": "Riversdale 的自然景观、坡地、植被、视线和步行路径决定建筑落位与空间序列。",
    "technical": "低层构造、遮蔽、排水、无障碍、消防、公共使用耐久和景观维护应同步设计。"
  },
  "gm3": {
    "url": "https://www.pritzkerprize.com/laureates/2002",
    "source": "Pritzker Architecture Prize / Glenn Murcutt 2002",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "以轻型框架、架空地板、可调节围护和细致遮阳回应澳大利亚住宅的日照、风和使用变化。",
    "concept": "住宅通过开口、屏、檐和屋面形成分层皮肤，让居住者参与环境调节。",
    "green": "自然通风、可调围护和材料节制是设计意图，需区分模拟、访谈和真实运行期的能源与舒适证据。",
    "site": "住宅与林地、地形、植被和地方气候共同组织，场地调查应先于构造形式。",
    "technical": "轻型构架、滑动屏、百叶、屋面、排水、耐火、抗风和虫害防护需要按现场条件核对。"
  },
  "gm4": {
    "name": "玛丽·肖特住宅",
    "en": "Marie Short House",
    "city": "澳大利亚 · 肯普西附近，新南威尔士州",
    "year": "1974–1975（初建；后续改造年份另计）",
    "type": "独立住宅",
    "intro": "为新南威尔士州乡村气候设计的轻型架空住宅，以弧形金属屋面、可调百叶和分段空间组织回应日照、通风与降雨。项目常被视为马库特成熟设计方法的早期代表。",
    "strategy": "将屋面、遮阳、开口与架空地板作为被动环境系统组合；建筑依赖使用者按天气与季节操作百叶和开口，不应被描述成无需运行管理的自动化节能方案。",
    "action": "分别绘制夏季、冬季、强风雨三种运行剖面，标出日照、穿堂风、雨水、虫害防护与百叶操作责任；现场复核朝向和后期改造状态。",
    "tags": "被动式设计、架空住宅、可调百叶、气候响应",
    "credit": "Glenn Murcutt / Murcutt Foundation（项目页图片，详细摄影署名以原页面为准）",
    "photo": "images/projects/gm/marie-short.jpg",
    "original": "https://images.squarespace-cdn.com/content/v1/6699e0ae4defde571fddf324/7340488d-ce2b-4d19-a289-2fe078536363/PB_050.jpg?format=1500w",
    "url": "https://www.murcuttfoundation.org/projectspodcasts/project-one-ephnc-39mcc-bcns3",
    "source": "Glenn Murcutt Architecture Foundation · Marie Short / Murcutt Kempsey House",
    "design": "弧形屋面、连续百叶和架空地板把采光、遮阳、通风与防雨组织成可调节的住宅剖面。",
    "concept": "住宅不是封闭的恒温容器；它通过构件开合与居住者的日常操作适应季节和天气。",
    "green": "被动通风、遮阳和架空减少部分机械调节需求属于设计策略；未取得可比口径的能耗实测数据，不据此宣称零能耗或具体节能比例。",
    "site": "乡村场地的季节性降雨、地表排水、日照、风向、植被和虫害均影响架空高度与开口使用；涉及洪水风险时需以测绘和工程评估为准。",
    "technical": "轻型构造、波纹金属屋面、可调百叶和架空地板需要与防风雨、耐腐蚀、虫网、热桥及日常维护协同校核。项目经历后续调整，分析时区分初建与改造阶段。",
    "gallery": [
      {
        "title": "Marie Short House 项目图（Murcutt Foundation）",
        "path": "images/projects/gm/marie-short.jpg",
        "original": "https://images.squarespace-cdn.com/content/v1/6699e0ae4defde571fddf324/7340488d-ce2b-4d19-a289-2fe078536363/PB_050.jpg?format=1500w",
        "url": "https://www.murcuttfoundation.org/projectspodcasts/project-one-ephnc-39mcc-bcns3",
        "source": "Glenn Murcutt Architecture Foundation",
        "credit": "项目页图片；摄影署名以原页面标注为准",
        "status": "已收录"
      }
    ],
    "drawings": [
      {
        "title": "项目平面/剖面图",
        "path": "",
        "url": "https://www.murcuttfoundation.org/projectspodcasts/project-one-ephnc-39mcc-bcns3",
        "source": "Glenn Murcutt Architecture Foundation",
        "credit": "原页面未提供可直接下载的图纸",
        "status": "待收录"
      }
    ]
  },
  "gm5": {
    "url": "https://www.pritzkerprize.com/laureates/2002",
    "source": "Pritzker Architecture Prize / Glenn Murcutt 2002",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "以精简的住宅剖面和可调节围护处理澳大利亚气候、光线、风和家庭日常。",
    "concept": "把结构、遮阳、通风和视线设计成同一套轻型系统，减少不必要的材料和场地干预。",
    "green": "气候响应和材料节制提供低负荷方向，不能在缺少运行数据时宣称固定节能比例或无需空调。",
    "site": "场地微气候、植被、地形和生活路径决定建筑与地面的关系，落位应保留必要的生态条件。",
    "technical": "轻型屋面、可开启门窗、遮阳屏、排水、防腐、抗风、消防和维护通道需要逐项核对。"
  },
  "nf0": {
    "url": "https://www.fosterandpartners.com/projects/willis-faber-and-dumas/",
    "source": "Foster + Partners / Willis Faber & Dumas",
    "credit": "Foster + Partners",
    "design": "以连续玻璃立面贴合不规则街廓，组织开敞办公、屋顶花园和员工公共设施。",
    "concept": "立面既是城市界面也是办公环境边界，屋顶和泳池将福利、景观和微气候纳入总部设计。",
    "green": "早期玻璃幕墙与屋顶花园提供采光、视线和公共性，今天复制时必须重新计算热工、眩光、遮阳和运行能耗。",
    "site": "建筑嵌入伊普斯威奇城市街廓，街道界面、入口、屋顶空间和公共交通共同决定建筑开放性。",
    "technical": "三层玻璃幕墙、遮阳、屋顶花园、泳池、机电和历史建筑维护需要核对热桥、结露、荷载和更新路径。"
  },
  "nf1": {
    "url": "https://www.fosterandpartners.com/projects/sainsbury-centre-for-visual-arts/",
    "source": "Foster + Partners / Sainsbury Centre for Visual Arts",
    "credit": "Foster + Partners",
    "design": "用焊接钢管桁架和轻型围护形成可变展陈的大跨度文化建筑，并保留未来扩建能力。",
    "concept": "把结构、设备和展陈变化写进可生长的建筑框架，延长文化建筑的适用寿命。",
    "green": "可改造结构有助于减少未来拆除和重建，玻璃大厅的得热、眩光和展品照度需要与展陈运行分别核验。",
    "site": "建筑与东英吉利大学校园、景观和步行系统相连，扩建预留和公共到达关系是场地重点。",
    "technical": "焊接钢管桁架、玻璃围护、夹板外包、展陈机电和扩建接口需核对防火、热工、维护和替换。"
  },
  "nf2": {
    "url": "https://www.fosterandpartners.com/projects/commerzbank-headquarters/",
    "source": "Foster + Partners / Commerzbank Headquarters",
    "credit": "Foster + Partners",
    "design": "以三角形平面、通高中庭和螺旋空中花园改善高层办公的采光、通风和公共交流。",
    "concept": "把空中花园做成竖向环境基础设施，而不是把绿化作为表面附加物。",
    "green": "双层立面、空中花园和可开启面板构成自然通风策略，85% 自然通风和能耗减半等数字需按项目方口径注明并寻找运行数据。",
    "site": "法兰克福城市核心区的风环境、邻栋距离、公共交通和高层维护条件决定空中花园与幕墙运行。",
    "technical": "双层幕墙空腔、花园荷载、消防分隔、排烟、灌溉、可开启构件和清洁维护是关键节点。"
  },
  "nf3": {
    "url": "https://www.fosterandpartners.com/projects/reichstag-new-german-parliament/",
    "source": "Foster + Partners / Reichstag New German Parliament",
    "credit": "Foster + Partners",
    "design": "在保留 19 世纪议会建筑的基础上，用玻璃穹顶、反射系统和能源改造重建公共象征。",
    "concept": "将既有建筑改造、公众参观、自然光和能源系统放进同一个历史建筑更新框架。",
    "green": "穹顶采光、拔风、热回收和热电联产构成环境策略，CO₂ 减排比例必须注明基准年、能源边界和官方口径。",
    "site": "议会建筑的公共入口、安保、访客流线、历史保护和城市地标性共同决定穹顶与内部组织。",
    "technical": "保留结构、玻璃穹顶、反射锥体、热回收、烟控、消防和访客交通需要通过改造工程协同。"
  },
  "nf4": {
    "url": "https://www.fosterandpartners.com/projects/30-st-mary-axe/",
    "source": "Foster + Partners / 30 St Mary Axe",
    "credit": "Foster + Partners",
    "design": "以六边形平面、螺旋中庭和双层幕墙构成高层办公的通风、采光和城市形体系统。",
    "concept": "把中庭与建筑形体当作通风基础设施，使用自然通风时段并保留机械系统兜底。",
    "green": "自然通风、双层幕墙和太阳得热控制具有节能潜力，公开宣传的节能比例需要和实际运行数据分开。",
    "site": "伦敦核心区的风压、噪声、污染、邻栋距离和街道公共空间决定开口与中庭运行边界。",
    "technical": "双层幕墙空腔、风压、噪声、消防分区、烟控、可开启面板和清洁维护需要专项复核。"
  },
  "nf5": {
    "url": "https://www.fosterandpartners.com/projects/bloomberg/",
    "source": "Foster + Partners / Bloomberg European Headquarters",
    "credit": "Foster + Partners",
    "design": "以铜质遮阳鳍片、花瓣状冷吊顶、置换通风、热电联产和雨水系统组织深进深办公。",
    "concept": "将立面遮阳、辐射冷却、空气组织和使用者舒适整合到一个高密度办公系统。",
    "green": "项目资料提到 BREEAM Outstanding、雨水和能源策略，认证得分与实际计量能耗、节水和舒适表现必须分开。",
    "site": "伦敦城市核心区的步行街巷、公共交通、两栋建筑连接和屋面设备维护共同形成场地条件。",
    "technical": "铜叶片、冷吊顶、置换通风、热电联产、雨水、声学、消防和控制系统需要联合调试。"
  },
  "fk0": {
    "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
    "source": "ArchDaily / Kéré Architecture / Aga Khan Award",
    "credit": "Kéré Architecture / ArchDaily",
    "design": "用压制黏土砖、抬高金属屋面和开孔天花为高温乡村教室建立低技术的遮阳与排热系统。",
    "concept": "把社区参与、当地材料和教育空间结合成可由当地劳动力维护的学校原型。",
    "green": "双层屋面和自然通风有助于降低机械制冷需求，室温、能耗和舒适性仍需按季节、人数和维护状态实测。",
    "site": "村庄路径、树荫、雨季排水、学生到达和公共活动决定校舍与场地的关系。",
    "technical": "土砖配比、出檐、勒脚、屋面通风层、连接件、排水、防雨和后续修补是主要技术重点。"
  },
  "fk1": {
    "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
    "source": "Kéré Architecture / Centre for Health and Social Welfare",
    "credit": "Kéré Architecture",
    "design": "以庭院、低窗、红土材料和檐口组织乡村医疗空间的候诊、隐私和通风。",
    "concept": "用空间缓冲改善患者体验，同时明确医疗建筑对洁污分流、感染控制和设备环境的要求。",
    "green": "庭院遮阳和自然通风可作为公共候诊空间的被动策略，不能替代必要的过滤、压力和机械系统。",
    "site": "洁污流线、救护到达、庭院边界、遮阳和雨水排放共同决定医疗场地组织。",
    "technical": "低窗、檐口、排水、材料耐久、机械过滤、压力控制、消防和维护路径需要由医疗专业协同核对。"
  },
  "fk2": {
    "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
    "source": "Kéré Architecture / Lycée Schorge",
    "credit": "Kéré Architecture",
    "design": "以红土石墙、桉木格栅、风塔和庭院组织大规模中学的遮阳、热容量和集会空间。",
    "concept": "重复的教室模块围绕公共庭院展开，扩建、教学和社交共享同一空间结构。",
    "green": "热容量、遮阳和自然通风具有被动调节潜力，风塔效果、格栅积尘和教室舒适应通过模拟与实测核验。",
    "site": "庭院、集会空间、风沙、雨季排水和学生流线共同决定校园模块的方向和间距。",
    "technical": "石墙、木格栅、风塔、采光、排水、抗风、清洁和节点耐久是主要技术问题。"
  },
  "fk3": {
    "url": "https://www.serpentinegalleries.org/whats-on/serpentine-pavilion-2017-designed-francis-kere/",
    "source": "Serpentine Galleries / Kéré Architecture",
    "credit": "Kéré Architecture / Serpentine Galleries",
    "design": "用木构墙体、分离屋顶、遮蔽和集水构成伦敦公园中的临时公共空间。",
    "concept": "把结构、雨水、遮阳和公共活动组织成一套可感知的气候装置。",
    "green": "可拆装和集水具有循环设计潜力，四个月临时使用期的经验不能直接外推永久建筑，构件去向需有记录。",
    "site": "公园树木、地面排水、临时无障碍、风雨和人流决定展亭的落位和开放边界。",
    "technical": "木构连接、漏斗排水、抗风、临时基础、消防、拆装顺序和构件储运需要完整记录。"
  },
  "fk4": {
    "url": "https://www.archdaily.com/924516/rethinking-history-new-architecture-in-burkina-faso",
    "source": "ArchDaily / Kéré Architecture / Burkina Institute of Technology",
    "credit": "Kéré Architecture / ArchDaily",
    "design": "以重复教室模块、错列体量和庭院组织高等教育校园，并用现场浇筑黏土推进本地材料的规模化使用。",
    "concept": "把模板、教学单元、庭院和校园扩建结合起来，使建造方法与空间模块相互支持。",
    "green": "屋面雨水储存并用于校园灌溉属于项目策略，洪泛区景观、蓄水量、材料耐久和运行表现需要继续核验。",
    "site": "洪泛区、校园庭院、雨水路径、芒果园、学生公共空间和分期建设共同决定总体布局。",
    "technical": "现场浇筑黏土、可重复模板、桉木构件、屋面排水、地下蓄水、防水和维护节点需要试验与施工记录。"
  },
  "fk5": {
    "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
    "source": "Kéré Architecture / Startup Lions Campus",
    "credit": "Kéré Architecture",
    "design": "用通风塔、本地石材、遮阳草帘和设备环境控制回应图尔卡纳的高温、多尘和电力不稳。",
    "concept": "先保证信息技术教学、人员停留和设备安全，再在可用边界内使用被动策略。",
    "green": "通风塔和本地材料具有资源与负荷优势，设备能耗、粉尘过滤、备用供电和温湿度表现需要运行记录。",
    "site": "高温、尘土、水资源、偏远交通和社区使用决定建筑朝向、进风、防尘和维护条件。",
    "technical": "通风塔、过滤、备用供电、遮阳草帘、石材墙体、排水和可更换部件需要建立维护链条。"
  }
};
const projects = {
  "lv": [
    {
      "name": "波尔多大公园 530 套公寓改造",
      "en": "Transformation of 530 Dwellings, Grand Parc",
      "city": "法国 · 波尔多",
      "year": "2017",
      "type": "住宅改造",
      "intro": "三栋有人居住的住宅没有被推倒，而是在外立面之外加建冬季花园和阳台。项目与 Frédéric Druot、Christophe Hutin 合作。",
      "strategy": "保留主体结构，把新增空间放在户外与起居室之间。住户能随季节调整推拉门和帘幕。",
      "action": "画出扩建前后同一户的剖面，标清夏季排热路径和住户施工期间的出入路线。",
      "tags": "保留、加建、冬季花园",
      "credit": "Philippe Ruault",
      "id": "lv0",
      "photo": "images/projects/lv/0.jpg",
      "original": "https://oss.gooood.cn/uploads/2021/03/36-Pritzker-Prize-2021-Anne-Anne-Lacaton-and-Jean-Philippe-Vassal-960x539.jpg",
      "url": "https://www.gooood.cn/anne-lacaton-and-jean-philippe-vassal-receive-the-2021-pritzker-architecture-prize.htm",
      "source": "谷德设计网 · 2021 普利兹克奖专题"
    },
    {
      "name": "普雷特大楼 100 套公寓改造",
      "en": "Transformation of Tour Bois-le-Prêtre",
      "city": "法国 · 巴黎",
      "year": "2011",
      "type": "住宅改造",
      "intro": "与 Frédéric Druot 合作，在原有高层住宅外增设独立的预制扩建单元，拓宽公寓与城市的接触面。",
      "strategy": "以分段施工替代整体拆除，用可开启的外层围护调节室内外关系。",
      "action": "比较两种施工顺序，标出每户需要停用窗边空间的时间。",
      "tags": "预制、在住改造、阳台",
      "credit": "Philippe Ruault",
      "id": "lv1",
      "photo": "images/projects/lv/1.jpg",
      "original": "https://oss.gooood.cn/uploads/2021/03/34-Pritzker-Prize-2021-Anne-Anne-Lacaton-and-Jean-Philippe-Vassal-960x713.jpg",
      "url": "https://www.gooood.cn/anne-lacaton-and-jean-philippe-vassal-receive-the-2021-pritzker-architecture-prize.htm",
      "source": "谷德设计网 · 2021 普利兹克奖专题"
    },
    {
      "name": "费雷角之家",
      "en": "Cap Ferret House",
      "city": "法国 · 费雷角",
      "year": "1998",
      "type": "独立住宅",
      "intro": "松林与沙丘决定了房屋的落点。架空的居住层避开地形起伏，原有树木穿过平台和屋面。",
      "strategy": "缩小与地面接触的范围，保留林下地表与树冠遮阴。",
      "action": "先标出树根保护范围，再落柱；为穿屋面的树干预留生长和检修空间。",
      "tags": "架空、地形、树木",
      "credit": "Lacaton & Vassal",
      "id": "lv2",
      "photo": "images/projects/lv/2.jpg",
      "original": "https://oss.gooood.cn/uploads/2021/03/03-Pritzker-Prize-2021-Anne-Anne-Lacaton-and-Jean-Philippe-Vassal.jpg",
      "url": "https://www.gooood.cn/anne-lacaton-and-jean-philippe-vassal-receive-the-2021-pritzker-architecture-prize.htm",
      "source": "谷德设计网 · 2021 普利兹克奖专题"
    },
    {
      "name": "拉达匹住宅",
      "en": "Latapie House",
      "city": "法国 · 弗卢瓦拉克",
      "year": "1993",
      "type": "独立住宅",
      "intro": "有限预算下，一侧容纳常用房间，另一侧是覆盖半透明板材的温室空间。家庭可随天气改变活动范围。",
      "strategy": "把稳定供暖的核心与季节性使用的附加空间分开，避免所有面积都按同一舒适标准调节。",
      "action": "用冬日午后和夏日清晨两张平面标出家人的活动边界与开窗方式。",
      "tags": "温室、成本、弹性",
      "credit": "Philippe Ruault",
      "id": "lv3",
      "photo": "images/projects/lv/3.jpg",
      "original": "https://oss.gooood.cn/uploads/2021/03/16-Pritzker-Prize-2021-Anne-Anne-Lacaton-and-Jean-Philippe-Vassal-960x738.jpg",
      "url": "https://www.gooood.cn/anne-lacaton-and-jean-philippe-vassal-receive-the-2021-pritzker-architecture-prize.htm",
      "source": "谷德设计网 · 2021 普利兹克奖专题"
    },
    {
      "name": "东京宫二期",
      "en": "Palais de Tokyo, Phase 2",
      "city": "法国 · 巴黎",
      "year": "2012",
      "type": "文化更新",
      "intro": "改造重新开放旧建筑内部的闲置空间，让原有混凝土构架与不同尺度的展厅成为策展条件。",
      "strategy": "减少非必要的覆盖装修，保留可供多种展览使用的空间余量。",
      "action": "区分必须更新的消防、无障碍与设备系统，以及可以原样保留的表面。",
      "tags": "再利用、展览、少干预",
      "credit": "Philippe Ruault",
      "id": "lv4",
      "photo": "images/projects/lv/4.jpg",
      "original": "https://oss.gooood.cn/uploads/2021/03/28-Pritzker-Prize-2021-Anne-Anne-Lacaton-and-Jean-Philippe-Vassal-960x637.jpg",
      "url": "https://www.gooood.cn/anne-lacaton-and-jean-philippe-vassal-receive-the-2021-pritzker-architecture-prize.htm",
      "source": "谷德设计网 · 2021 普利兹克奖专题"
    },
    {
      "name": "北加莱海峡大区当代艺术基金会",
      "en": "FRAC Nord-Pas de Calais",
      "city": "法国 · 敦刻尔克",
      "year": "2013",
      "type": "文化建筑",
      "intro": "保留造船厂的大跨厂房，在一旁建造与它轮廓相近的新馆。两座大厅可独立或联合使用。",
      "strategy": "将需要稳定环境的收藏和展览空间集中在新馆，给原厂房留下灵活的用途。",
      "action": "对照把新功能塞进旧厂房与并置新馆两种方案，比较跨度、环境控制和开放时间。",
      "tags": "工业遗产、并置、大跨",
      "credit": "Philippe Ruault",
      "id": "lv5",
      "photo": "images/projects/lv/5.jpg",
      "original": "https://oss.gooood.cn/uploads/2021/03/13-Pritzker-Prize-2021-Anne-Anne-Lacaton-and-Jean-Philippe-Vassal-960x640.jpg",
      "url": "https://www.gooood.cn/anne-lacaton-and-jean-philippe-vassal-receive-the-2021-pritzker-architecture-prize.htm",
      "source": "谷德设计网 · 2021 普利兹克奖专题"
    }
  ].map(enrich),
  "gm": [
    {
      "name": "马格尼住宅",
      "en": "Magney House",
      "city": "澳大利亚 · 宾吉角",
      "year": "1984",
      "type": "独立住宅",
      "intro": "细长的住宅沿海岸地形展开，弯折的金属屋面将雨水导向汇水处。朝向景观的一侧设置可调遮阳。",
      "strategy": "将日照、视野和雨水路径放在同一张剖面里协调，允许使用者随时调节入射光。",
      "action": "用当地冬夏太阳高度角校核挑檐，再把天沟、溢流与蓄水设施画完整。",
      "tags": "遮阳、集水、剖面",
      "credit": "Anthony Browell",
      "id": "gm0",
      "photo": "images/projects/gm/0.jpg",
      "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_magneyhouse.jpg?itok=NT5RevtG",
      "url": "https://www.pritzkerprize.com/laureates/2002",
      "source": "普利兹克建筑奖 · 2002"
    },
    {
      "name": "玛丽卡–奥尔德顿住宅",
      "en": "Marika-Alderton House",
      "city": "澳大利亚 · 东阿纳姆地",
      "year": "1994",
      "type": "独立住宅",
      "intro": "住宅架离地面，带有宽檐与能开合的围护板。多面的开口让热带环境下的室内生活保持与周围的联系。",
      "strategy": "用架空地板、遮阴和可调百叶组合通风，并让居住者决定开放程度。",
      "action": "分别画出晴热、风雨和夜间三种开合状态，检查防虫与私密性。",
      "tags": "通风、架空、百叶",
      "credit": "Glenn Murcutt",
      "id": "gm1",
      "photo": "images/projects/gm/1.jpg",
      "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_marikaaldertonhouse.jpg?itok=ZNzcJd6g",
      "url": "https://www.pritzkerprize.com/laureates/2002",
      "source": "普利兹克建筑奖 · 2002"
    },
    {
      "name": "博伊德教育中心",
      "en": "Arthur & Yvonne Boyd Education Centre",
      "city": "澳大利亚 · 里弗斯代尔",
      "year": "1999",
      "type": "教育建筑",
      "intro": "与 Wendy Lewin、Reg Lark 合作，在河谷坡地布置集体活动和住宿空间，长廊将日常行走与远景联系起来。",
      "strategy": "借坡地高差和深檐组织半室外空间，让公共活动有遮阴且不隔绝风与景观。",
      "action": "沿从寝室到公共大厅的路线画连续剖面，核查遮阴、雨天通行和地面扰动。",
      "tags": "坡地、长廊、公共空间",
      "credit": "Anthony Browell",
      "id": "gm2",
      "photo": "images/projects/gm/2.jpg",
      "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_arthuryvonneboyd.jpg?itok=BoTGllDd",
      "url": "https://www.pritzkerprize.com/laureates/2002",
      "source": "普利兹克建筑奖 · 2002"
    },
    {
      "name": "辛普森–李住宅",
      "en": "Simpson-Lee House",
      "city": "澳大利亚 · 芒特威尔逊",
      "year": "1994",
      "type": "独立住宅",
      "intro": "蓝山林地中的住宅把到达路线、院落与居住空间串联起来，窄长的体量让人在行进中逐渐看见树林。",
      "strategy": "结合林下微气候选择开口位置，协调冬季日照、避风与外部停留空间。",
      "action": "给入口到起居室画一条风环境剖面，辨认冬天需要挡风的节点。",
      "tags": "林地、避风、路径",
      "credit": "Glenn Murcutt",
      "id": "gm3",
      "photo": "images/projects/gm/3.jpg",
      "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_simpsonleehouse.jpg?itok=zN23gL3H",
      "url": "https://www.pritzkerprize.com/laureates/2002",
      "source": "普利兹克建筑奖 · 2002"
    },
    {
      "name": "多恩住宅",
      "en": "Done House",
      "city": "澳大利亚 · 新南威尔士州",
      "year": "1991",
      "type": "独立住宅",
      "intro": "住宅用轻巧的屋面和连续的开口组织面向室外的生活界面。细看檐下，可以读出构件之间的层次。",
      "strategy": "从檐口到门窗逐层分析雨水、光线和空气，避免把透明立面等同于舒适。",
      "action": "挑选一跨窗墙，画出低角度阳光和侧风雨分别会到达的位置。",
      "tags": "屋檐、开口、围护",
      "credit": "Reiner Blunck",
      "id": "gm4",
      "photo": "images/projects/gm/4.jpg",
      "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_donehouse2_0.jpg?itok=bm2vHY-1",
      "url": "https://www.pritzkerprize.com/laureates/2002",
      "source": "普利兹克建筑奖 · 2002"
    },
    {
      "name": "弗雷德里克斯住宅",
      "en": "Fredericks House",
      "city": "澳大利亚 · 新南威尔士州",
      "year": "1982",
      "type": "独立住宅",
      "intro": "轻型屋盖下，重复的结构节奏与细长的居住平面相互配合。可从一个标准开间读出整体构造。",
      "strategy": "把结构与外围护分层考虑，观察材料交接、排水与构件更换条件。",
      "action": "画出一个檐口节点，标清最先老化的部件和不拆主体的更换路径。",
      "tags": "轻型、节点、维护",
      "credit": "Max Dupain",
      "id": "gm5",
      "photo": "images/projects/gm/5.jpg",
      "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_frederickshouse.jpg?itok=7vYDazxN",
      "url": "https://www.pritzkerprize.com/laureates/2002",
      "source": "普利兹克建筑奖 · 2002"
    }
  ].map(enrich),
  "wm": [
    {
      "name": "亚当·约瑟夫·刘易斯环境研究中心",
      "en": "Adam Joseph Lewis Center for Environmental Studies",
      "city": "美国 · 奥柏林",
      "year": "2001 竣工",
      "type": "教育建筑",
      "intro": "奥柏林学院把教学楼作为环境研究的现场。最初屋顶设置 45 kW 光伏，2006 年停车场又增设 100 kW 光伏。",
      "strategy": "把建筑用能、可再生能源与教学监测结合起来，区分初建系统和后续扩容。",
      "action": "分别列出屋顶与停车场的发电量，明确核算范围，再与同一时期的用电量比较。",
      "tags": "光伏、监测、教学",
      "credit": "事务所项目索引",
      "id": "wm0",
      "photo": "images/projects/wm/0.jpg",
      "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Oberlin-College_01-1024x576.jpg",
      "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
      "source": "William McDonough + Partners"
    },
    {
      "name": "福特鲁日中心景观总体规划",
      "en": "Ford Rouge Center Landscape Master Plan",
      "city": "美国 · 迪尔伯恩",
      "year": "2000 规划完成",
      "type": "工业景观",
      "intro": "在既有工业园区中重组雨水和生态系统，规划包含约 10.5 英亩的植被屋顶及栖息地恢复措施。",
      "strategy": "把屋面、地表与水体视为连续的雨洪处理系统，而不只计算屋顶绿化面积。",
      "action": "沿一场暴雨的路径标注蓄水、净化和溢流节点，并为每处指定维护责任人。",
      "tags": "雨洪、绿屋顶、栖息地",
      "credit": "事务所项目索引",
      "id": "wm1",
      "photo": "images/projects/wm/1.jpg",
      "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_06-1024x576.jpg",
      "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
      "source": "William McDonough + Partners"
    },
    {
      "name": "美国宇航局可持续发展基地",
      "en": "NASA Sustainability Base",
      "city": "美国 · 莫菲特菲尔德",
      "year": "2012 竣工",
      "type": "办公建筑",
      "intro": "麦克唐纳事务所负责设计，AECOM 担任项目执行建筑师。办公楼也用作研究建筑运行的实验场。",
      "strategy": "让能源、水和室内环境的运行数据反过来指导调试，区分设计预期与日常表现。",
      "action": "为一个运行目标写清基线、传感器位置、复核周期与偏差处理方式。",
      "tags": "运行、调试、能源",
      "credit": "事务所项目索引",
      "id": "wm2",
      "photo": "images/projects/wm/2.jpg",
      "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_01-1024x768.jpg",
      "url": "https://mcdonoughpartners.com/projects/nasa-sustainability-base/",
      "source": "William McDonough + Partners"
    },
    {
      "name": "ICEhouse™ 循环展亭",
      "en": "ICEhouse™",
      "city": "瑞士 · 达沃斯",
      "year": "2016 首展",
      "type": "临时展亭",
      "intro": "与 McDonough Innovation 合作，为世界经济论坛展示可拆装、可适应不同用途的建筑，之后在达沃斯重复使用。",
      "strategy": "将构件设计成能拆卸、运输和重新安装的部件，延长材料被高价值使用的时间。",
      "action": "为一块围护板编制拆装顺序表，记录紧固件、运输保护和下次使用地点。",
      "tags": "拆装、复用、循环",
      "credit": "事务所项目索引",
      "id": "wm3",
      "photo": "images/projects/wm/3.jpg",
      "original": "https://mcdonoughpartners.com/wp-content/uploads/2016/01/ICEhouse_01-1024x576.jpg",
      "url": "https://mcdonoughpartners.com/projects/icehouse/",
      "source": "William McDonough + Partners"
    },
    {
      "name": "阿佩克斯广场",
      "en": "Apex Plaza",
      "city": "美国 · 夏洛茨维尔",
      "year": "2022 竣工",
      "type": "办公建筑",
      "intro": "项目采用大体量木结构与机械连接。事务所预计 875 块光伏板每年可发电 364 MWh，这一数字不是实测值。",
      "strategy": "通过可拆节点保留木构件的再利用潜力，同时分别追踪材料与运行能源。",
      "action": "为一根梁制作材料护照，注明规格、处理剂、连接件和拆卸后的验收条件。",
      "tags": "木结构、护照、机械连接",
      "credit": "事务所项目索引",
      "id": "wm4",
      "photo": "images/projects/wm/4.jpg",
      "original": "https://mcdonoughpartners.com/wp-content/uploads/2019/10/Apex_20-1024x576.jpg",
      "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
      "source": "William McDonough + Partners"
    },
    {
      "name": "Park 20｜20 园区总体规划",
      "en": "Park 20｜20 Master Plan",
      "city": "荷兰 · 霍夫多普",
      "year": "2007 委托",
      "type": "园区规划",
      "intro": "以从摇篮到摇篮的理念统筹办公园区，把交通、太阳能利用、水与废弃物管理放入同一总体规划。",
      "strategy": "在园区尺度寻找不同建筑间的资源交换关系，同时检查交通方式和日照条件。",
      "action": "选定一种水或材料流，画出供给方、接收方、处理要求和无法接收时的备用路径。",
      "tags": "园区、资源流、协作",
      "credit": "事务所项目索引",
      "id": "wm5",
      "photo": "images/projects/wm/5.jpg",
      "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_01-1024x576.jpg",
      "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
      "source": "William McDonough + Partners"
    }
  ].map(enrich),
  "rp": [
    {"name":"蓬皮杜中心","en":"Centre Pompidou","city":"法国 · 巴黎","year":"1977","type":"文化建筑","intro":"面向公众的文化中心以无柱大空间提供灵活展陈。","strategy":"将结构与设备外露，释放室内空间并便于接近检修。","action":"绘制设备更换与立面维护路径，并评估耐候、清洁和热工代价。","tags":"外露设备、灵活空间、维护","credit":"Renzo Piano Building Workshop","id":"rp0","photo":"images/projects/rp/0.jpg","original":"","url":"https://www.rpbw.com/project/centre-pompidou","source":"Renzo Piano Building Workshop"},
    {"name":"梅尼尔收藏馆","en":"Menil Collection","city":"美国 · 休斯敦","year":"1987","type":"美术馆","intro":"在强日照湿热气候中为艺术品提供均匀可控的自然光。","strategy":"屋面铁筋水泥叶片兼作滤光与隔热，反射板调节光量与方向。","action":"按当地纬度与展品照度重算叶片间距，并测试控制系统故障状态。","tags":"自然光、滤光、展品保护","credit":"Renzo Piano Building Workshop","id":"rp1","photo":"images/projects/rp/1.jpg","original":"","url":"https://www.rpbw.com/project/menil-collection","source":"Renzo Piano Building Workshop"},
    {"name":"关西国际机场航站楼","en":"Kansai International Airport Terminal","city":"日本 · 大阪","year":"1994","type":"交通建筑","intro":"填海人工岛上的大跨度航站楼回应地震、海风与超长室内空间。","strategy":"连续拱形剖面依据气流研究生成，引导空气流动；轻钢结构适应场地条件。","action":"叠合气流、消防分区和空陆侧压力管理图，并用实测校核模拟。","tags":"大跨、气流、轻钢结构","credit":"Renzo Piano Building Workshop","id":"rp2","photo":"images/projects/rp/2.jpg","original":"","url":"https://www.rpbw.com/","source":"Renzo Piano Building Workshop"},
    {"name":"贝耶勒基金会美术馆","en":"Fondation Beyeler","city":"瑞士 · 里森","year":"1997","type":"美术馆","intro":"美术馆通过多层玻璃屋面引入自然光并保护艺术品。","strategy":"屋面滤光，出挑檐遮挡夏季高角度阳光并引入冬季低角度光。","action":"校核玻璃热工、结露、清洁、紫外线与展品照度上限。","tags":"天光、遮阳、艺术品","credit":"Renzo Piano Building Workshop","id":"rp3","photo":"images/projects/rp/3.jpg","original":"","url":"https://www.rpbw.com/","source":"Renzo Piano Building Workshop"},
    {"name":"吉巴欧文化中心","en":"Jean-Marie Tjibaou Cultural Centre","city":"新喀里多尼亚 · 努美阿","year":"1998","type":"文化建筑","intro":"十座木肋棚屋沿半岛展开，回应热带海岛气候与当地文化。","strategy":"双层木百叶形成空气层，斜向开口捕捉海风，并采用耐久木材。","action":"核验风雨路径、木材维护与社区参与；自然通风表现需长期实测。","tags":"双层表皮、通风、本地文化","credit":"Renzo Piano Building Workshop","id":"rp4","photo":"images/projects/rp/4.jpg","original":"","url":"https://www.rpbw.com/","source":"Renzo Piano Building Workshop"},
    {"name":"加州科学院","en":"California Academy of Sciences","city":"美国 · 旧金山","year":"2008","type":"博物馆","intro":"综合博物馆将科研、展览与场地生态结合，设置本地植物屋顶。","strategy":"约2.5英亩绿屋顶呼应地形，采用本地植物并获LEED铂金级。","action":"分别核对绿屋面荷载、排水、防水、维护和建筑实际能耗。","tags":"绿屋顶、本地物种、生态","credit":"Renzo Piano Building Workshop","id":"rp5","photo":"images/projects/rp/5.jpg","original":"","url":"https://www.rpbw.com/","source":"Renzo Piano Building Workshop"}
  ].map(enrich),
  "syh": ["北京动物园水禽馆|Beijing Zoo Waterfowl Pavilion|北京|2013|科普展馆|约335平方米的小型展馆以低负荷和被动策略为零能耗目标。|围护性能与小体量控制优先于设备堆叠。|跨季节监测能耗并结合不同客流复核舒适。|低负荷、被动策略、监测","北京旭辉零碳空间示范项目|Xuhui Zero Carbon Demonstration Space|北京顺义|2017|示范建筑|装配式木结构示范空间展示设计、建造与运行监测。|标准模块、通风百叶和光伏结合环境监测。|核验认证证书和计量边界，勿将小尺度结果外推。|装配式、监测、木结构","尚村竹篷乡堂|Shangcun Bamboo Community Hall|安徽绩溪|2017|乡村公共建筑|利用废墟宅基地营造半室外村口客厅，村民参与建造。|竹伞单元结合乌篷形成遮蔽公共空间。|调查实际使用与维护，定期检查竹材霉变虫害。|竹构、社区参与、乡村","龙湖超低能耗建筑主题馆|Longfor Ultra-low Energy Exhibition Hall|河北高碑店|2017|展陈建筑|寒冷地区展陈建筑以覆土和围护控制负荷。|南向玻璃配联动百叶，中庭天窗用于采光与排热。|区分被动房认证与全年运行能耗，核对气密性和实测。|覆土、遮阳、超低能耗","云寨村社区中心|Yunzhai Village Community Center|河南长垣|2020|社区建筑|社区中心围合庭院并以分时分区管理降低运营负担。|圆形镂空砖院与方形砖墙组织穿行及半室外空间。|核算通风遮阳防雨，追踪使用率和运营成本。|庭院、砖构、运营","寿宁竹管垅茶青交易市场|Shouning Zhuguanlong Tea Market|福建宁德|2020|市场建筑|季节性茶青市场以本地生竹形成大跨遮蔽。|借编木拱原理形成约18米跨度，并规划未来拆解。|专项核算含水率、防腐和节点安全，明确拆解去向。|竹结构、大跨、可拆解"].map((row,i)=>{const [name,en,city,year,type,intro,strategy,action,tags]=row.split('|');return {name,en,city:`${city.includes(' · ') ? '' : '中国 · '}${city}`,year,type,intro,strategy,action,tags,credit:'素朴建筑工作室',id:`syh${i}`,photo:`images/projects/syh/${i}.jpg`,original:'',url:'https://arch.tsinghua.edu.cn/info/rw_jzhj/1460',source:'清华大学建筑学院 · 项目案例'}}).map(enrich),
  "ky": makeRows('ky','T.R. Hamzah & Yeang','https://trhamzahyeang.co/about-us/','杨经文（Ken Yeang）',[
    ['Roof-Roof House','Roof-Roof House','马来西亚 · 雪兰莪','1985','独立住宅','湿热气候住宅通过遮阳、导风和水体应对得热。','曲面百叶形成第二层屋顶，翼墙导风，水池辅助蒸发冷却。','按湿球温度评估蒸发效果，并安排水质和蚊虫维护。','遮阳、导风、湿热'],['Menara Mesiniaga','Menara Mesiniaga','马来西亚 · 梳邦再也','1992','高层办公','赤道高层办公减少东西晒并联系室外绿化。','服务核置于东侧作为热缓冲，空中庭园螺旋上升。','复核西晒热舒适、百叶深度、庭园排水及维护。','高层、核心筒、空中庭园'],['EDITT Tower','EDITT Tower','新加坡 · 新加坡','1998 竞赛','生态高层原型','生态高层竞赛原型整合绿化、水与能源策略，未建成。','连续绿化坡道、雨水回收、灰水回用与光伏构成指标体系。','将性能数字标注为设计目标，不作为已验证运行结果。','生态原型、资源循环、未建成'],['新加坡国家图书馆','National Library of Singapore','新加坡 · 新加坡','2005','公共建筑','双塔公共建筑以中庭组织通风与公共空间。','体量间中庭和屋顶百叶回应热带气候。','结合周边风场实测，核验通风效果与认证版本。','中庭、通风、遮阳'],['Solaris @one-north','Solaris @one-north','新加坡 · 新加坡','2010','研发办公','研发园区办公将连续绿化与自然采光纳入高密度体量。','约1.5公里植栽坡道、对角光井及雨水回用灌溉。','核算坡道荷载、灌溉、抗风及自动百叶故障替代。','绿化坡道、光井、雨水'],['大奥蒙德街儿童医院扩建','Great Ormond Street Hospital Extension','英国 · 伦敦','2011','医院建筑','医院扩建在满足连续运行要求下引入自然通风。','混合模式烟道墙组织通风，屋顶设置绿化。','优先核对感染控制、压力梯度、消防及机械兜底。','医院、混合通风、绿屋面']]),
  "nf": makeRows('nf','Foster + Partners','https://www.fosterandpartners.com/','诺曼·福斯特',[
    ['Willis Faber & Dumas','Willis Faber & Dumas','英国 · 伊普斯威奇','1975','办公建筑','顺应街廓的不规则总部设置开敞办公、屋顶花园与泳池。','三层玻璃幕墙贴合街道界面，室内保持无隔断空间。','按当代标准重算幕墙热工、眩光、遮阳与能耗。','城市界面、开敞办公、玻璃幕墙'],['Sainsbury视觉艺术中心','Sainsbury Centre for Visual Arts','英国 · 诺里奇','1978','美术馆','轻量大跨结构支持可变展陈和未来扩建。','焊接钢管桁架形成服务性棚屋并预留扩建。','分别评估玻璃大厅得热和展品光环境。','大跨、可扩展、展陈'],['法兰克福商业银行总部','Commerzbank Tower','德国 · 法兰克福','1997','高层办公','高层办公以中庭和空中花园改善采光与自然通风。','三角平面围绕中庭，双层立面与螺旋花园协同。','性能数字注明项目方口径，核对清洁、防火及空腔维护。','空中花园、通风、双层立面'],['德国联邦议院','Reichstag Building','德国 · 柏林','1999','既有建筑改造','保留改造历史议会建筑，以玻璃穹顶连接公共象征与环境系统。','穹顶锥体组织拔风、热回收和反射采光。','核对减排基准、消防烟控与访客流线。','改造、穹顶、拔风'],['30 St Mary Axe','30 St Mary Axe','英国 · 伦敦','2004','高层办公','城市高层利用形体与中庭组织自然通风。','螺旋中庭、六边形平面和双层幕墙形成压差路径。','校核风压、噪声、污染及运行数据，不把宣传数字当实测。','高层、自然通风、双层幕墙'],['Bloomberg欧洲总部','Bloomberg European Headquarters','英国 · 伦敦','2017','办公建筑','深进深办公组合自然通风、辐射冷却与雨水系统。','铜叶片立面、花瓣状冷吊顶和热电联产协同。','区分设计目标、计量能耗与BREEAM评价结果。','冷吊顶、置换通风、雨水']]),
  "fk": makeRows('fk','Kéré Architecture','https://www.kerearchitecture.com/','迪埃贝多·弗朗西斯·凯雷',[
    ['甘多小学','Gando Primary School','布基纳法索 · 甘多','2001','学校建筑','村民以当地材料建造适应极端高温的教室。','土砖墙、抬高金属屋面与开孔天花形成排热通风。','保护土砖免受雨淋，实测不同季节与人数的室温。','土砖、双层屋面、通风'],['健康与社会福利中心','Centre for Health and Social Welfare','布基纳法索 · 拉翁戈','2014','医疗建筑','乡村医疗空间以庭院联系候诊、隐私与自然通风。','低窗进风，经庭院排出，檐口形成阴影过渡。','落实洁污分流、感染控制及必要机械过滤。','庭院、通风、医疗'],['绍尔格中学','Lycée Schorge','布基纳法索 · 库杜古','2016','学校建筑','模块化校园结合遮阳、热容量和集会空间。','红土石墙、桉木格栅、风塔与围合庭院协同。','安排格栅清洁，校核风塔温差和教室采光。','模块、庭院、风塔'],['蛇形展亭','Serpentine Pavilion','英国 · 伦敦','2017','临时展亭','临时展亭将遮蔽与集水转译为公共空间。','木构墙顶分离形成气流，屋面漏斗收集雨水。','临时项目经验不外推永久建筑，检查排水和风雨。','木构、遮阳、集水'],['布基纳理工学院','Burkina Institute of Technology','布基纳法索 · 库杜古','2020','教育建筑','校舍以模块化庭院组织教室，错列布置利于通风；墙體采用现场浇筑的本地黏土，局部空间设有空调。','项目使用桉木构件；场地包含洪泛区景观，屋面雨水储存于地下并用于灌溉芒果园。','核对庭院与错列开口在平面、剖面中的关系，并标识洪泛区、地下蓄水和灌溉路径；不据此推断节能或舒适性能。','模块化庭院、错列通风、本地黏土、雨水灌溉'],['狮子创业园','Lions Campus','肯尼亚 · 图尔卡纳','2021','教育建筑','高温多尘且电力不稳地区为信息技术教学提供空间。','通风塔借烟囱效应排热，进风防尘并采用本地材料。','设备需稳定供电与温湿度兜底，明确遮阳帘更换维护。','通风塔、防尘、本地材料']]).map(project => project.name === '布基纳理工学院' ? {...project, url:'https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm', source:'谷德设计网 · 布基纳理工学院', credit:'Kéré Architecture / 谷德设计网', design:'模块化庭院与错列通风；校舍由本地黏土浇筑，部分空间配有空调。', concept:'以重复的教室模块围绕庭院组织校园空间。', green:'雨水储存在地下并用于灌溉芒果园。', site:'场地包含洪泛区景观。', technical:'本地黏土墙、桉木构件；局部空间设有空调。', original:'https://aka.doubaocdn.com/s/QyOvqvtklI',
      gallery:[
        ['项目概览','overview','f7jU7l8MD5'],
        ['体块间的开放庭院','courtyard','MDjciblJdD'],
        ['单体交错排列','staggered','7B4yse5vPE'],
        ['正交排列的重复模块','modules','i6I5bK7KPB'],
        ['屋檐下的视角','under-roof','0Vq5VZcn3v'],
        ['学生活动空间','student-space','iBzv9ScAKO'],
        ['建筑外侧视角 1','exterior-1','Gb2J2PgDtt'],
        ['建筑外侧视角 2','exterior-2','qCio3Nbemj'],
        ['交错的屋顶轮廓','roof-profile','GGB8u7UiIH'],
        ['建筑外层的桉木表皮','eucalyptus','GxL52HlhQm'],
        ['檐下公共空间','public-space','cd5Wa4hBQR'],
        ['采光通风屋顶结构','roof-structure','huLMv2Vkgk'],
        ['室内走廊 1','corridor-1','TchJF3SYV4'],
        ['室内走廊 2','corridor-2','rDEUv81DeK'],
        ['可调节的百叶墙','louver','42lNgXKWwG'],
        ['桉木天花板','ceiling','t659LLI2ly'],
        ['夜景','night','E9LeCuKfTB']
      ].map(burkinaAsset),
      drawings:[
        ['总平面','site-plan','wixMJDhAFC'],
        ['平面图','floor-plan','btrsRvNgfQ'],
        ['剖面图','section','ZDTeeerhkW']
      ].map(burkinaAsset)
    } : enrich(project))
};
Object.values(projects).flat().forEach(project => {
  const patch = caseOverrides[project.id];
  if (!patch) return;
  Object.assign(project, patch);
  [...(project.gallery || []), ...(project.drawings || [])].forEach(asset => {
    asset.url = project.url;
    asset.source = project.source;
    asset.credit = project.credit || asset.credit;
  });
});
