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
const enrich = project => {
  const d = depth[project.id] || {};
  const missing = '当前未找到可核实的项目级公开资料。';
  return {
    ...project, ...d,
    source: project.source || '项目来源待核实',
    url: project.url || '',
    design: d.design || project.intro || missing,
    concept: d.concept || project.strategy || missing,
    green: d.green || missing,
    site: d.site || missing,
    technical: d.technical || project.action || missing,
    gallery: project.gallery || [],
    drawings: project.drawings || []
  };
};

const makeRows = (id,credit,url,source,rows) => rows.map((r,i)=>({name:r[0],en:r[1],city:r[2],year:r[3],type:r[4],intro:r[5],strategy:r[6],action:r[7],tags:r[8],credit,id:`${id}${i}`,photo:`images/projects/${id}/${i}.jpg`,original:'',url,source})).map(enrich);
const caseOverrides = {
  "rp0": {
    "url": "https://www.fondazionerenzopiano.org/en/project/centre-georges-pompidou/",
    "source": "伦佐·皮亚诺基金会 · Centre Pompidou",
    "credit": "Centre Pompidou / RPBW",
    "design": "把结构、设备、交通和公共活动组织成一座可变的文化基础设施，外露系统使室内获得大跨度与可重新编排的自由度。",
    "concept": "让建筑的运行系统成为城市界面的一部分，空间可以随展览、表演和公共活动变化。",
    "green": "外露设备便于检修、替换和升级，建筑长期改造资料同时显示立面维护、石棉处理和热工更新带来的成本，绿色价值必须与全寿命维护一起评估。",
    "site": "建筑以广场、街道和公共交通联系巴黎市中心，前广场承担集散、停留和大型活动，城市公共性是场地组织的核心。",
    "technical": "钢结构、外置设备管线、公共交通桁架和可移动隔断共同形成可变空间；应核对防火、噪声、设备保温、防腐和检修通道。",
    "photo": "images/projects/rp/0.jpg",
    "original": "https://images.adsttc.com/media/images/6515/ba44/7316/3253/1be0/7822/large_jpg/architecture-classics-centre-georges-pompidou-renzo-piano-building-workshop-plus-richard-rogers_11.jpg?1695922762",
    "gallery": [
      {
        "title": "广场与主立面",
        "path": "images/projects/rp/0.jpg",
        "url": "https://www.archdaily.com/64028/ad-classics-centre-georges-pompidou-renzo-piano-richard-rogers",
        "source": "ArchDaily",
        "credit": "Takashi Images / Shutterstock",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/6515/ba44/7316/3253/1be0/7822/large_jpg/architecture-classics-centre-georges-pompidou-renzo-piano-building-workshop-plus-richard-rogers_11.jpg?1695922762"
      },
      {
        "title": "外部自动扶梯",
        "path": "images/projects/rp/0-view-1.webp",
        "url": "https://www.pritzkerprize.com/laureates/1998",
        "source": "普利兹克建筑奖",
        "credit": "Michel Denancé",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/piano_centrepompidou2_0.jpg?itok=IvnNFbqY"
      },
      {
        "title": "外露的结构与设备",
        "path": "images/projects/rp/0-view-2.webp",
        "url": "https://www.archdaily.com/64028/ad-classics-centre-georges-pompidou-renzo-piano-richard-rogers",
        "source": "ArchDaily",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5037/e1aa/28ba/0d59/9b00/01cd/large_jpg/stringio.jpg?1414425493"
      },
      {
        "title": "室内与城市视野",
        "path": "images/projects/rp/0-view-3.webp",
        "url": "https://www.archdaily.com/64028/ad-classics-centre-georges-pompidou-renzo-piano-richard-rogers",
        "source": "ArchDaily",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5037/e1b7/28ba/0d59/9b00/01d1/large_jpg/stringio.jpg?1414425498"
      }
    ],
    "drawings": [
      {
        "title": "建筑平剖面研究",
        "path": "images/projects/rp/0-drawing-0.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/centre-georges-pompidou/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5a28fa95bb1ea666827180.jpg"
      },
      {
        "title": "一层平面",
        "path": "images/projects/rp/0-drawing-1.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/centre-georges-pompidou/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/project_drawing/5a2900fed2c9e515675375.jpg"
      },
      {
        "title": "典型横剖面",
        "path": "images/projects/rp/0-drawing-2.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/centre-georges-pompidou/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5a290882c4f73587466827.jpg"
      },
      {
        "title": "东立面",
        "path": "images/projects/rp/0-drawing-3.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/centre-georges-pompidou/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5a29059698af0606015269.jpg"
      },
      {
        "title": "铸钢悬臂构件详图",
        "path": "images/projects/rp/0-drawing-4.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/centre-georges-pompidou/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5a29090e06e5f526663602.jpg"
      },
      {
        "title": "外部交通剖面",
        "path": "images/projects/rp/0-drawing-5.webp",
        "url": "https://www.archdaily.com/64028/ad-classics-centre-georges-pompidou-renzo-piano-richard-rogers",
        "source": "ArchDaily",
        "credit": "Renzo Piano / Richard Rogers",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5037/e1d1/28ba/0d59/9b00/01d8/large_jpg/stringio.jpg?1414425503"
      }
    ]
  },
  "rp1": {
    "url": "https://www.archdaily.com/171974/ad-classics-menil-collection-renzo-piano",
    "source": "ArchDaily AD Classics / Fondazione Renzo Piano",
    "credit": "Renzo Piano Building Workshop / Fondazione Renzo Piano / ArchDaily",
    "design": "在休斯敦强日照和湿热气候中，用屋面滤光系统提供适合艺术品的柔和天光，同时保持展厅的连续性。",
    "concept": "把自然光处理成可控制的展览材料，光线质量、紫外线防护和展品保护共同决定屋面剖面。",
    "green": "约三百片铁筋混凝土屋面叶片承担滤光和隔热作用，减少对单一人工照明的依赖是设计意图，不能直接等同于运行节能。",
    "site": "低层体量嵌入休斯敦住宅区和树木环境，建筑、庭院和步行路径共同形成安静的展览场地。",
    "technical": "屋面叶片、反射板、玻璃层和电子调节系统需要共同校核照度、眩光、紫外线、结露、清洁和故障维护。",
    "photo": "images/projects/rp/1.jpg",
    "original": "https://images.adsttc.com/media/images/5038/201c/28ba/0d59/9b00/0fc5/large_jpg/stringio.jpg?1414199565",
    "gallery": [
      {
        "title": "入口与树阵",
        "path": "images/projects/rp/1.jpg",
        "url": "https://www.archdaily.com/171974/ad-classics-menil-collection-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5038/201c/28ba/0d59/9b00/0fc5/large_jpg/stringio.jpg?1414199565"
      },
      {
        "title": "展厅天光",
        "path": "images/projects/rp/1-view-1.webp",
        "url": "https://www.archdaily.com/171974/ad-classics-menil-collection-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5038/1ff3/28ba/0d59/9b00/0fc3/large_jpg/stringio.jpg?1414199589"
      },
      {
        "title": "屋顶滤光构件",
        "path": "images/projects/rp/1-view-2.webp",
        "url": "https://www.archdaily.com/171974/ad-classics-menil-collection-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5038/204e/28ba/0d59/9b00/0fc8/large_jpg/stringio.jpg?1414199625"
      },
      {
        "title": "展厅内景",
        "path": "images/projects/rp/1-view-3.webp",
        "url": "https://www.pritzkerprize.com/laureates/1998",
        "source": "普利兹克建筑奖",
        "credit": "Hickey and Robertson",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/piano_menilcollectionmuseuminterior.jpg?itok=jz1cQomJ"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/rp/1-drawing-6.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5c122dcd32e4f854171398.jpg"
      },
      {
        "title": "主层平面",
        "path": "images/projects/rp/1-drawing-0.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5c122d72521fb502794311.jpg"
      },
      {
        "title": "地下层平面",
        "path": "images/projects/rp/1-drawing-1.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/594be31aa977c170481463.jpg"
      },
      {
        "title": "B剖面",
        "path": "images/projects/rp/1-drawing-7.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5c122efc8ed57929604653.jpg"
      },
      {
        "title": "典型剖面",
        "path": "images/projects/rp/1-drawing-2.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/project_drawing/59f1d62b0842c607513738.jpg"
      },
      {
        "title": "北立面",
        "path": "images/projects/rp/1-drawing-3.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/project_drawing/5c12314cf3bc0420016850.jpg"
      },
      {
        "title": "滤光叶片尺寸图",
        "path": "images/projects/rp/1-drawing-4.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5c1231d219489190472352.jpg"
      },
      {
        "title": "气流组织原理",
        "path": "images/projects/rp/1-drawing-5.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/menil-collection/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/594bef7406d4f859467321.jpg"
      }
    ]
  },
  "rp2": {
    "url": "https://www.rpbw.com/project/kansai-international-airport-terminal",
    "source": "RPBW · Kansai International Airport Terminal",
    "credit": "Renzo Piano Building Workshop",
    "design": "在人工岛和超长航站楼条件下，用连续屋面剖面、清晰流线和轻型结构组织旅客、设备与空侧交通。",
    "concept": "把机场看作可扩展的连续基础设施，屋面几何同时回应大跨度、地震、海风和空间导向。",
    "green": "连续剖面和气流研究为减少大空间气流组织的复杂度提供设计路径，但机场能耗和填海生态影响不能由形体直接推断。",
    "site": "人工岛的地基沉降、地震、海风、盐雾和空陆侧分区决定结构、围护、排水和运行边界。",
    "technical": "轻钢结构、连续拱形屋面、长距离步行系统和机场设备系统需要同时核对沉降适应、消防分区、疏散和维护。",
    "photo": "images/projects/rp/2.jpg",
    "original": "https://arquitecturaviva.com/assets/uploads/obras/46025/av_medium__av_111518.webp?h=a8f21d81",
    "gallery": [
      {
        "title": "航站楼与人工岛",
        "path": "images/projects/rp/2.jpg",
        "url": "https://arquitecturaviva.com/works/aeropuerto-de-kansai-osaka-4",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46025/av_medium__av_111518.webp?h=a8f21d81"
      },
      {
        "title": "弧形屋面与入口",
        "path": "images/projects/rp/2-view-1.webp",
        "url": "https://arquitecturaviva.com/works/aeropuerto-de-kansai-osaka-4",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46025/av_medium__av_111476.webp?h=a8f21d81"
      },
      {
        "title": "候机空间与桁架",
        "path": "images/projects/rp/2-view-2.webp",
        "url": "https://arquitecturaviva.com/works/aeropuerto-de-kansai-osaka-4",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46025/av_medium__av_111519.webp?h=a8f21d81"
      },
      {
        "title": "航站楼内部",
        "path": "images/projects/rp/2-view-3.webp",
        "url": "https://www.pritzkerprize.com/laureates/1998",
        "source": "普利兹克建筑奖",
        "credit": "S. Ishida",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/KansaiInternationalAirportTerminal.jpg?itok=FC9FcIy6"
      }
    ],
    "drawings": [
      {
        "title": "人工岛总平面",
        "path": "images/projects/rp/2-drawing-0.webp",
        "url": "https://arquitecturaviva.com/works/aeropuerto-de-kansai-osaka-4",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46025/av_medium__av_111477.webp?h=a8f21d81"
      },
      {
        "title": "航站楼分层平面",
        "path": "images/projects/rp/2-drawing-1.webp",
        "url": "https://arquitecturaviva.com/works/aeropuerto-de-kansai-osaka-4",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46025/av_medium__av_111484.webp?h=a8f21d81"
      },
      {
        "title": "主航站楼横剖面",
        "path": "images/projects/rp/2-drawing-2.webp",
        "url": "https://arquitecturaviva.com/works/aeropuerto-de-kansai-osaka-4",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46025/av_medium__av_111474.webp?h=a8f21d81"
      },
      {
        "title": "剖面与立面",
        "path": "images/projects/rp/2-drawing-3.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/kansai-international-airport-passenger-terminal-building/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5a705a6c5a639440794163.jpg"
      },
      {
        "title": "主航站楼钢结构平面",
        "path": "images/projects/rp/2-drawing-4.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/kansai-international-airport-passenger-terminal-building/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5a705d977b13f731444517.jpg"
      },
      {
        "title": "外围护构造研究",
        "path": "images/projects/rp/2-drawing-5.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/kansai-international-airport-passenger-terminal-building/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5a708bf98c3dc348773930.jpg"
      }
    ]
  },
  "rp3": {
    "url": "https://www.rpbw.com/project/beyeler-foundation-museum",
    "source": "RPBW / Beyeler Foundation Museum",
    "credit": "Renzo Piano Building Workshop",
    "design": "以多层玻璃屋面和深出檐把自然光引入展厅，兼顾艺术品保护、观者体验和夏季遮阳。",
    "concept": "将屋面做成滤光、遮阳和空间尺度控制的一体化环境构件，而不是把天窗作为后加设备。",
    "green": "多层玻璃屋面与出檐有助于利用漫射光并控制高角度直射，实际照度、紫外线、热负荷和结露仍需按展厅运行数据核验。",
    "site": "低矮建筑沿景观布置，展厅、庭院、树木和步行路径构成连续的艺术场地，视线和植被是重要场地资源。",
    "technical": "玻璃屋面分层、深檐、遮阳和展陈机电必须协同设计，重点核对玻璃热工、排水、清洁、紫外线和维护通道。",
    "photo": "images/projects/rp/3.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/piano_beyelerfoundationmuseum.jpg?itok=pk4j2UV5",
    "gallery": [
      {
        "title": "水池与展厅",
        "path": "images/projects/rp/3.jpg",
        "url": "https://www.pritzkerprize.com/laureates/1998",
        "source": "普利兹克建筑奖",
        "credit": "Christian Richters",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/piano_beyelerfoundationmuseum.jpg?itok=pk4j2UV5"
      },
      {
        "title": "玻璃檐口",
        "path": "images/projects/rp/3-view-1.webp",
        "url": "https://arquitecturaviva.com/works/museo-de-la-fundacion-beyeler-riehen-9",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46031/av_medium__av_111682.webp?h=5ed314d8"
      },
      {
        "title": "屋顶遮阳系统",
        "path": "images/projects/rp/3-view-2.webp",
        "url": "https://arquitecturaviva.com/works/museo-de-la-fundacion-beyeler-riehen-9",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46031/av_medium__av_111670.webp?h=5ed314d8"
      },
      {
        "title": "展厅内景",
        "path": "images/projects/rp/3-view-3.webp",
        "url": "https://arquitecturaviva.com/works/museo-de-la-fundacion-beyeler-riehen-9",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46031/av_medium__av_111676.webp?h=5ed314d8"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/rp/3-drawing-0.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/beyeler-foundation-museum/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5948d7885f345627727785.jpg"
      },
      {
        "title": "展厅平面",
        "path": "images/projects/rp/3-drawing-1.webp",
        "url": "https://arquitecturaviva.com/works/museo-de-la-fundacion-beyeler-riehen-9",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46031/av_medium__av_111677.webp?h=5ed314d8"
      },
      {
        "title": "建筑剖面",
        "path": "images/projects/rp/3-drawing-2.webp",
        "url": "https://arquitecturaviva.com/works/museo-de-la-fundacion-beyeler-riehen-9",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46031/av_medium__av_111673.webp?h=5ed314d8"
      },
      {
        "title": "南立面",
        "path": "images/projects/rp/3-drawing-3.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/beyeler-foundation-museum/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5943a09a59d1a788482966.jpg"
      },
      {
        "title": "屋顶节点",
        "path": "images/projects/rp/3-drawing-4.webp",
        "url": "https://arquitecturaviva.com/works/museo-de-la-fundacion-beyeler-riehen-9",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46031/av_medium__av_111678.webp?h=5ed314d8"
      },
      {
        "title": "北侧剖面",
        "path": "images/projects/rp/3-drawing-5.webp",
        "url": "https://www.fondazionerenzopiano.org/en/project/beyeler-foundation-museum/",
        "source": "伦佐·皮亚诺基金会",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://www.fondazionerenzopiano.org/media/cache/app_inset1140x550/media/project_drawing/5943b9f285f00285041890.jpg"
      }
    ]
  },
  "rp4": {
    "url": "https://www.rpbw.com/project/jean-marie-tjibaou-cultural-center",
    "source": "RPBW / Jean-Marie Tjibaou Cultural Center",
    "credit": "Renzo Piano Building Workshop",
    "design": "以十座沿海展开的棚屋式体量回应卡纳克文化、热带海风和公共文化活动。",
    "concept": "把地方文化叙事、海岸地形和气候响应叠合到空间序列中，文化表达不依赖表面装饰。",
    "green": "双层木百叶表皮、斜向开口和风洞研究构成自然通风与遮阳的设计路径，湿热环境下的舒适性和机械系统运行仍需实测。",
    "site": "半岛地形、海风、盐雾、植被和水岸视线决定组团朝向、间距和公共路径，场地生态与文化使用都需纳入决策。",
    "technical": "木肋、百叶、连接件和耐候处理要同时满足抗风、耐白蚁、盐雾防护、排水、检修和替换要求。",
    "photo": "images/projects/rp/4.jpg",
    "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_medium__av_111601.webp?h=3f07cbfd",
    "gallery": [
      {
        "title": "水岸与木壳体",
        "path": "images/projects/rp/4.jpg",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_medium__av_111601.webp?h=3f07cbfd"
      },
      {
        "title": "半岛鸟瞰",
        "path": "images/projects/rp/4-view-1.webp",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_imagen.webp?h=3f07cbfd"
      },
      {
        "title": "木肋连接",
        "path": "images/projects/rp/4-view-2.webp",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_medium__av_111583.webp?h=3f07cbfd"
      },
      {
        "title": "大厅内景",
        "path": "images/projects/rp/4-view-3.webp",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_111590.webp?h=3f07cbfd"
      }
    ],
    "drawings": [
      {
        "title": "场地与壳体设计",
        "path": "images/projects/rp/4-drawing-0.webp",
        "url": "https://www.archdaily.com/600641/ad-classics-centre-culturel-jean-marie-tjibaou-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/540e/036c/c07a/802f/f500/011a/large_jpg/drawing_file_874_fr.jpg?1410204519"
      },
      {
        "title": "建筑平面",
        "path": "images/projects/rp/4-drawing-1.webp",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_medium__av_111585.webp?h=3f07cbfd"
      },
      {
        "title": "建筑剖面",
        "path": "images/projects/rp/4-drawing-2.webp",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_medium__av_111581.webp?h=3f07cbfd"
      },
      {
        "title": "立面序列",
        "path": "images/projects/rp/4-drawing-3.webp",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_medium__av_111569.webp?h=3f07cbfd"
      },
      {
        "title": "木肋构造详图",
        "path": "images/projects/rp/4-drawing-4.webp",
        "url": "https://arquitecturaviva.com/works/centro-cultural-jean-marie-tjibaou-noumea-1",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/46027/av_medium__av_111588.webp?h=3f07cbfd"
      },
      {
        "title": "壳体节点",
        "path": "images/projects/rp/4-drawing-5.webp",
        "url": "https://www.archdaily.com/600641/ad-classics-centre-culturel-jean-marie-tjibaou-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/540e/037d/c07a/808f/0a00/0104/large_jpg/drawing_file_892_fr.jpg?1410204533"
      }
    ]
  },
  "rp5": {
    "url": "https://www.rpbw.com/project/california-academy-of-sciences",
    "source": "RPBW / Arup / California Academy of Sciences",
    "credit": "Renzo Piano Building Workshop / Arup",
    "design": "将博物馆、水族馆、天文馆、科研和公共教育组织在一座生态可见的公共机构中。",
    "concept": "把屋顶、景观、展览和建筑设备转化为可学习的生态系统，让建筑承担环境教育功能。",
    "green": "屋顶约 2.5 英亩的本地植物覆盖、自然通风和雨水策略是项目的核心设计内容，LEED 评级与实际能源、水和维护数据应分开引用。",
    "site": "建筑位于旧金山金门公园文化机构群中，起伏屋顶模拟地形，同时需要应对风荷载、排水、植被维护和公共客流。",
    "technical": "绿屋面荷载、防水、排水、植物基底、自然通风和机电联动必须作为完整系统校核，重点记录检修和灌溉路径。",
    "photo": "images/projects/rp/5.jpg",
    "original": "https://images.adsttc.com/media/images/5721/cec7/e58e/ce2d/ec00/0007/large_jpg/sfr__399.jpg?1461833398",
    "gallery": [
      {
        "title": "起伏的种植屋面",
        "path": "images/projects/rp/5.jpg",
        "url": "https://www.archdaily.com/6810/california-academy-of-sciences-renzo-piano",
        "source": "ArchDaily",
        "credit": "Tim Griffith",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5721/cec7/e58e/ce2d/ec00/0007/large_jpg/sfr__399.jpg?1461833398"
      },
      {
        "title": "公园与建筑鸟瞰",
        "path": "images/projects/rp/5-view-1.webp",
        "url": "https://arquitecturaviva.com/works/academia-de-las-ciencias-de-california-7",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40893/av_medium__av_83077.webp?h=80986540"
      },
      {
        "title": "玻璃中庭",
        "path": "images/projects/rp/5-view-2.webp",
        "url": "https://arquitecturaviva.com/works/academia-de-las-ciencias-de-california-7",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40893/av_83067.webp?h=80986540"
      },
      {
        "title": "雨林温室",
        "path": "images/projects/rp/5-view-3.webp",
        "url": "https://arquitecturaviva.com/works/academia-de-las-ciencias-de-california-7",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40893/av_medium__av_83068.webp?h=80986540"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/rp/5-drawing-0.webp",
        "url": "https://www.archdaily.com/6810/california-academy-of-sciences-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5721/cbba/e58e/ce2d/ec00/0001/large_jpg/sfr__111.jpg?1461832620"
      },
      {
        "title": "展层平面",
        "path": "images/projects/rp/5-drawing-1.webp",
        "url": "https://www.archdaily.com/6810/california-academy-of-sciences-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5721/cbeb/e58e/ce70/9600/0003/large_jpg/sfr__197.jpg?1461832670"
      },
      {
        "title": "建筑剖面",
        "path": "images/projects/rp/5-drawing-2.webp",
        "url": "https://arquitecturaviva.com/works/academia-de-las-ciencias-de-california-7",
        "source": "Arquitectura Viva",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40893/av_83064.webp?h=80986540"
      },
      {
        "title": "立面",
        "path": "images/projects/rp/5-drawing-3.webp",
        "url": "https://www.archdaily.com/6810/california-academy-of-sciences-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5010/0163/28ba/0d42/2200/03a7/large_jpg/stringio.jpg?1413988005"
      },
      {
        "title": "穹顶气流示意",
        "path": "images/projects/rp/5-drawing-4.webp",
        "url": "https://www.archdaily.com/6810/california-academy-of-sciences-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5721/cc3b/e58e/ce70/9600/0006/large_jpg/sfr__104.jpg?1461832759"
      },
      {
        "title": "绿屋面构造",
        "path": "images/projects/rp/5-drawing-5.webp",
        "url": "https://www.archdaily.com/6810/california-academy-of-sciences-renzo-piano",
        "source": "ArchDaily",
        "credit": "RPBW",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5721/cc01/e58e/ce70/9600/0004/large_jpg/sfr__374.jpg?1461832694"
      }
    ]
  },
  "wm0": {
    "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
    "source": "William McDonough + Partners / Oberlin College",
    "credit": "William McDonough + Partners",
    "design": "把环境研究中心设计成教学、办公、景观和能源系统共同运行的学习基础设施。",
    "concept": "让风、水、土壤、植物、能源和建筑运行被使用者看见并参与，建筑成为课程和运营的一部分。",
    "green": "自然采光、生态景观、可再生能源和水循环构成设计目标，净正能源或净正水的说法必须注明统计边界、年份和实测依据。",
    "site": "建筑与校园景观、雨水系统和户外教学空间共同组织，场地生态过程需要和建筑入口、课堂及维护团队连接。",
    "technical": "建筑围护、能源设备、雨水景观、监测仪表和教学界面需要同步调试，核对设备维护、数据可视化和运营责任。",
    "photo": "images/projects/wm/0.jpg",
    "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Oberlin-College_01-1680x945.jpg",
    "gallery": [
      {
        "title": "环境研究中心夜景",
        "path": "images/projects/wm/0.jpg",
        "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Oberlin-College_01-1680x945.jpg"
      },
      {
        "title": "室内种植区",
        "path": "images/projects/wm/0-view-1.webp",
        "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Oberlin-College_03-1680x945.jpg"
      },
      {
        "title": "天窗下的中庭",
        "path": "images/projects/wm/0-view-2.webp",
        "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Oberlin-College_04-1680x945.jpg"
      },
      {
        "title": "庭院立面",
        "path": "images/projects/wm/0-view-3.webp",
        "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Oberlin-College_08-1680x945.jpg"
      }
    ],
    "drawings": [
      {
        "title": "建筑剖透视",
        "path": "images/projects/wm/0-drawing-0.webp",
        "url": "https://mcdonoughpartners.com/projects/adam-joseph-lewis-center-for-environmental-studies-oberlin-college/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Oberlin-College_02.jpg"
      }
    ],
    "drawingLabel": "设计图与分析图"
  },
  "wm1": {
    "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
    "source": "William McDonough + Partners / Ford Rouge Center Landscape Master Plan",
    "credit": "William McDonough + Partners",
    "design": "将大型工业基地的屋面、湿地、植被水道和生产环境放进同一套景观与雨洪管理框架。",
    "concept": "把雨水从需要尽快排走的废物流转化为场地基础设施、生态修复和员工环境的一部分。",
    "green": "绿色屋顶、植被系统和水体滞蓄具有削减径流与改善栖息地的设计目标，成本节省和水质成效必须区分设计方口径与独立评估。",
    "site": "项目面向工业园区尺度的硬化地面、污染风险、生产交通和雨洪路径，生态设施需要与车辆、消防和维护网络协调。",
    "technical": "屋面荷载、防水、湿地水质、溢流路径、植被维护和污染控制应按降雨、土壤、工业安全和全寿命成本核算。",
    "photo": "images/projects/wm/1.jpg",
    "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_14-1680x945.jpg",
    "gallery": [
      {
        "title": "工厂与绿屋顶鸟瞰",
        "path": "images/projects/wm/1.jpg",
        "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_14-1680x945.jpg"
      },
      {
        "title": "绿屋顶植被",
        "path": "images/projects/wm/1-view-1.webp",
        "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_06-1680x945.jpg"
      },
      {
        "title": "湿地与水岸",
        "path": "images/projects/wm/1-view-2.webp",
        "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_10.jpg"
      },
      {
        "title": "种植细部",
        "path": "images/projects/wm/1-view-3.webp",
        "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_05-1680x945.jpg"
      }
    ],
    "drawings": [
      {
        "title": "场地规划鸟瞰示意",
        "path": "images/projects/wm/1-drawing-0.webp",
        "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_02-1680x945.jpg"
      },
      {
        "title": "厂区景观规划轴测",
        "path": "images/projects/wm/1-drawing-1.webp",
        "url": "https://mcdonoughpartners.com/projects/ford-rouge-center-landscape-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Ford-Rouge_03-1.jpg"
      }
    ],
    "drawingLabel": "设计图与分析图"
  },
  "wm2": {
    "url": "https://www.nasa.gov/wp-content/uploads/2023/06/arc-building-n232-platinum-tagged.pdf",
    "source": "NASA Ames Research Center / Building N232 Project Profile",
    "credit": "NASA / William McDonough + Partners",
    "design": "以办公建筑为实验场，把高性能围护、能源、水、监测和既有场地保护组合为可持续运行系统。",
    "concept": "设计阶段就把传感器、调试、使用者和运营团队纳入建筑性能闭环，让运行数据反馈后续决策。",
    "green": "可再生能源、水管理和高性能系统属于项目目标与项目报告描述，净正能源或净正水需注明燃料、电网、边界和计量周期。",
    "site": "项目位于 NASA Ames Research Center 既有园区，应同时处理既有道路、树木、基础设施、安保和科研使用连续性。",
    "technical": "围护气密、能源系统、燃料电池或可再生能源、水回用、控制系统和调试流程需按 NASA 报告逐项核对。",
    "photo": "images/projects/wm/2.jpg",
    "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_01-1500x945.jpg",
    "gallery": [
      {
        "title": "外立面与遮阳构架",
        "path": "images/projects/wm/2.jpg",
        "url": "https://mcdonoughpartners.com/projects/nasa-sustainability-base/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_01-1500x945.jpg"
      },
      {
        "title": "研究园区鸟瞰",
        "path": "images/projects/wm/2-view-1.webp",
        "url": "https://mcdonoughpartners.com/projects/nasa-sustainability-base/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_02.jpg"
      },
      {
        "title": "光伏构件",
        "path": "images/projects/wm/2-view-2.webp",
        "url": "https://mcdonoughpartners.com/projects/nasa-sustainability-base/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_03-1680x945.jpg"
      },
      {
        "title": "中庭楼梯",
        "path": "images/projects/wm/2-view-3.webp",
        "url": "https://mcdonoughpartners.com/projects/nasa-sustainability-base/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_07-1680x945.jpg"
      }
    ],
    "drawings": [
      {
        "title": "场地朝向与日照分析",
        "path": "images/projects/wm/2-drawing-0.webp",
        "url": "https://mcdonoughpartners.com/projects/nasa-sustainability-base/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_03b.jpg"
      },
      {
        "title": "雨水入渗与中水回用剖面",
        "path": "images/projects/wm/2-drawing-1.webp",
        "url": "https://mcdonoughpartners.com/projects/nasa-sustainability-base/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2020/05/NASA_08.jpg"
      },
      {
        "title": "建筑系统分解轴测",
        "path": "images/projects/wm/2-drawing-2.webp",
        "url": "https://www.archdaily.com/231211/nasa-sustainability-base-william-mcdonough-partners-and-aecom",
        "source": "ArchDaily",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5018/0f69/28ba/0d48/2400/00ae/large_jpg/stringio.jpg?1414053804"
      }
    ],
    "drawingLabel": "设计图与分析图"
  },
  "wm3": {
    "url": "https://mcdonoughpartners.com/projects/icehouse/",
    "source": "William McDonough + Partners / ICEhouse",
    "credit": "William McDonough + Partners",
    "design": "用可拆卸、可重复利用的构件搭建临时展亭，展示材料循环和面向未来使用的设计方法。",
    "concept": "把建筑看成可拆解的材料系统，构件在展览结束后应有明确的再使用、回收和责任路径。",
    "green": "循环材料和可逆连接是设计主张，只有在材料成分、拆解工时、运输和实际去向得到记录时，才能评价循环成效。",
    "site": "临时展亭需要适应展览场地的人流、运输、地面承载、雨水和拆装条件，使用期限决定构件防护与维护策略。",
    "technical": "轻型框架、可逆连接、材料标识、构件编号、拆装顺序和储运方式是项目技术重点，需核对防火、抗风和再利用接口。",
    "photo": "images/projects/wm/3.jpg",
    "original": "https://mcdonoughpartners.com/wp-content/uploads/2016/01/ICEhouse_01-1680x945.jpg",
    "gallery": [
      {
        "title": "展亭街景",
        "path": "images/projects/wm/3.jpg",
        "url": "https://mcdonoughpartners.com/projects/icehouse/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2016/01/ICEhouse_01-1680x945.jpg"
      },
      {
        "title": "半透明围护",
        "path": "images/projects/wm/3-view-1.webp",
        "url": "https://mcdonoughpartners.com/projects/icehouse/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2016/01/ICEhouse_02.jpg"
      },
      {
        "title": "展亭室内",
        "path": "images/projects/wm/3-view-2.webp",
        "url": "https://mcdonoughpartners.com/projects/icehouse/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2016/01/ICEhouse_03-1680x945.jpg"
      },
      {
        "title": "框架节点实景",
        "path": "images/projects/wm/3-view-3.webp",
        "url": "https://www.archdaily.com/780655/william-mcdonough-unveils-icehouse-the-next-step-in-the-circular-economy",
        "source": "ArchDaily",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/56a2/91e2/e58e/cec5/6200/005d/large_jpg/ICEhouse_Detail_%C2%A92016_Bertram_Radelow.jpg?1453494709"
      },
      {
        "title": "铝框架与斜撑连接",
        "path": "images/projects/wm/3-view-4.webp",
        "url": "https://mcdonoughpartners.com/projects/icehouse/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2016/01/ICEhouse_11.jpg"
      },
      {
        "title": "室内会议空间与窗台",
        "path": "images/projects/wm/3-view-5.webp",
        "url": "https://mcdonoughpartners.com/projects/icehouse/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2016/01/ICEhouse_3.jpg"
      }
    ],
    "drawings": [
      {
        "title": "WonderFrame 构件组装与运输",
        "path": "images/projects/wm/3-drawing-0.webp",
        "url": "https://mcdonoughpartners.com/wp-content/uploads/2018/01/18_0103-ICEhouse_Davos2018_BiFold_FINAL.pdf#page=2",
        "source": "ICEhouse Davos 2018 · 第 2 页",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2018/01/18_0103-ICEhouse_Davos2018_BiFold_FINAL.pdf#page=2"
      }
    ],
    "diagrams": [
      {
        "title": "可拆卸展亭的构件循环",
        "path": "images/projects/wm/3-study.webp",
        "url": "https://mcdonoughpartners.com/projects/icehouse/",
        "source": "William McDonough + Partners",
        "credit": "绿建大师 · 原理示意"
      }
    ],
    "drawingLabel": "构造原理与组装图"
  },
  "wm4": {
    "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
    "source": "William McDonough + Partners / Apex Clean Energy Headquarters",
    "credit": "William McDonough + Partners",
    "design": "把清洁能源企业总部设计成工作、交流、健康和环境性能协同的办公场所。",
    "concept": "以材料健康、自然光、室内空气、能源和员工使用体验共同定义办公质量。",
    "green": "项目资料强调能源效率、材料选择和健康工作环境，净正能源等表述应明确是设计目标、认证结果还是运行期计量。",
    "site": "总部场地需要处理城市交通、公共入口、户外活动、雨水和设备维护，景观与办公运营应形成连续管理边界。",
    "technical": "围护、遮阳、照明、通风、材料成分、能源计量和可维护节点需要建立清单，重点核对设备调试和室内空气质量。",
    "photo": "images/projects/wm/4.jpg",
    "original": "https://mcdonoughpartners.com/wp-content/uploads/2019/10/APEX_51_221206_72ppi-1500x945.jpg",
    "gallery": [
      {
        "title": "木结构办公楼",
        "path": "images/projects/wm/4.jpg",
        "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2019/10/APEX_51_221206_72ppi-1500x945.jpg"
      },
      {
        "title": "施工中的楼板与梁柱",
        "path": "images/projects/wm/4-view-1.webp",
        "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2019/10/Apex_16-1680x945.jpg"
      },
      {
        "title": "木梁与斜撑",
        "path": "images/projects/wm/4-view-2.webp",
        "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2019/10/Apex_19-1680x945.jpg"
      },
      {
        "title": "办公空间",
        "path": "images/projects/wm/4-view-3.webp",
        "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2019/10/APEX_67_221206_72ppi.jpg"
      }
    ],
    "drawings": [
      {
        "title": "木结构与建筑系统剖透视",
        "path": "images/projects/wm/4-drawing-0.webp",
        "url": "https://mcdonoughpartners.com/projects/apex-clean-energy-headquarters/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2019/10/Apex_13.jpg"
      }
    ],
    "drawingLabel": "设计图与分析图"
  },
  "wm5": {
    "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
    "source": "William McDonough + Partners / Park 20|20 Master Plan",
    "credit": "William McDonough + Partners",
    "design": "以园区总体规划把办公、公共空间、生态景观、能源和水系统组织成可持续的工作社区。",
    "concept": "将 Cradle to Cradle 的材料、能源、水和社会价值框架扩展到园区尺度，关注建筑之间的系统关系。",
    "green": "园区绿化、雨水管理、材料健康和能源策略属于规划目标，不能把园区认证或单体项目目标直接当作整体运行绩效。",
    "site": "园区尺度需要协调地块分期、步行与自行车网络、公共交通、生态水系统、物流和长期运营组织。",
    "technical": "基础设施分期、雨洪、景观灌溉、材料护照、能源计量和建筑接口应形成可追踪的园区管理系统。",
    "photo": "images/projects/wm/5.jpg",
    "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_01-1680x945.jpg",
    "gallery": [
      {
        "title": "园区规划鸟瞰",
        "path": "images/projects/wm/5.jpg",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_01-1680x945.jpg"
      },
      {
        "title": "园区入口",
        "path": "images/projects/wm/5-view-1.webp",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_07-1680x945.jpg"
      },
      {
        "title": "临水办公楼",
        "path": "images/projects/wm/5-view-2.webp",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_10.jpg"
      },
      {
        "title": "沿岸步道",
        "path": "images/projects/wm/5-view-3.webp",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_11-1680x945.jpg"
      }
    ],
    "drawings": [
      {
        "title": "雨水与污水系统",
        "path": "images/projects/wm/5-drawing-0.webp",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_03.jpg"
      },
      {
        "title": "光合作用表面分布",
        "path": "images/projects/wm/5-drawing-1.webp",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_04.jpg"
      },
      {
        "title": "废弃物、热力与电力系统",
        "path": "images/projects/wm/5-drawing-2.webp",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_05.jpg"
      },
      {
        "title": "园区风环境",
        "path": "images/projects/wm/5-drawing-3.webp",
        "url": "https://mcdonoughpartners.com/projects/park-2020-master-plan/",
        "source": "William McDonough + Partners",
        "credit": "William McDonough + Partners",
        "status": "已收录",
        "original": "https://mcdonoughpartners.com/wp-content/uploads/2009/10/Park20-20MP_06.jpg"
      }
    ],
    "drawingLabel": "设计图与分析图"
  },
  "lv0": {
    "url": "https://www.lacatonvassal.com/index.php?idp=80",
    "source": "Lacaton & Vassal / Grand Parc Bordeaux",
    "credit": "Lacaton & Vassal / Frédéric Druot / Christophe Hutin",
    "design": "保留三栋居住中的社会住宅，通过扩展阳台和冬季花园改善面积、采光、视野和居住弹性。",
    "concept": "把既有结构、居民连续居住、空间增量和气候缓冲同时作为改造目标，减少拆除和搬迁。",
    "green": "保留主体结构可避免部分拆除和新建材料需求，冬季花园可能改善使用选择，但碳、能耗和成本比较必须对应同一功能基准。",
    "site": "项目嵌入既有住宅区，施工期间居民仍在场，交通、公共空间、消防疏散和施工安全必须与扩建同步组织。",
    "technical": "外围自承重结构、阳台、冬季花园、遮阳、排水和分期施工共同构成技术系统，重点核对热桥、防火、抗风和清洁。",
    "photo": "images/projects/lv/0.jpg",
    "original": "https://images.adsttc.com/media/images/5cb8/93c3/284d/d114/4700/0158/large_jpg/GRP-170526-PRHD-_19DJI_0030-bd.jpg?1555600317",
    "gallery": [
      {
        "title": "片区鸟瞰",
        "path": "images/projects/lv/0.jpg",
        "url": "https://www.archdaily.com/915431/transformation-of-530-dwellings-lacaton-and-vassal-plus-frederic-druot-plus-christophe-hutin-architecture",
        "source": "ArchDaily",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5cb8/93c3/284d/d114/4700/0158/large_jpg/GRP-170526-PRHD-_19DJI_0030-bd.jpg?1555600317"
      },
      {
        "title": "街道与加建外廊",
        "path": "images/projects/lv/0-view-1.webp",
        "url": "https://www.archdaily.com/915431/transformation-of-530-dwellings-lacaton-and-vassal-plus-frederic-druot-plus-christophe-hutin-architecture",
        "source": "ArchDaily",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5cb8/942e/284d/d114/4700/015e/large_jpg/GRP-150910-%C2%A9PR_MG_0564-bd.jpg?1555600425"
      },
      {
        "title": "冬季花园",
        "path": "images/projects/lv/0-view-2.webp",
        "url": "https://www.archdaily.com/915431/transformation-of-530-dwellings-lacaton-and-vassal-plus-frederic-druot-plus-christophe-hutin-architecture",
        "source": "ArchDaily",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5cb8/950f/284d/d1a8/1200/00cd/large_jpg/GRP-150220-%C2%A9PR_MG_0222-bd.jpg?1555600650"
      },
      {
        "title": "G栋改造前后",
        "path": "images/projects/lv/0-view-3.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20160216-185937-z493.jpg"
      },
      {
        "title": "住宅起居空间",
        "path": "images/projects/lv/0-view-4.webp",
        "url": "https://www.archdaily.com/915431/transformation-of-530-dwellings-lacaton-and-vassal-plus-frederic-druot-plus-christophe-hutin-architecture",
        "source": "ArchDaily",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5cb8/9912/284d/d1a8/1200/00d7/large_jpg/GRP-150419-%C2%A9PR_MG_0093-bd.jpg?1555601676"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/lv/0-drawing-0.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot / Hutin",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20140129-125354-z152.jpg"
      },
      {
        "title": "G 栋改造前后剖透视",
        "path": "images/projects/lv/0-drawing-1.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot / Hutin",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20140129-131115-z740.jpg"
      },
      {
        "title": "H、I 栋标准层扩建轴测",
        "path": "images/projects/lv/0-drawing-2.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot / Hutin",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20140129-131522-z844.jpg"
      },
      {
        "title": "户型改造前后轴测",
        "path": "images/projects/lv/0-drawing-3.webp",
        "url": "https://www.archdaily.com/915431/transformation-of-530-dwellings-lacaton-and-vassal-plus-frederic-druot-plus-christophe-hutin-architecture",
        "source": "ArchDaily",
        "credit": "Lacaton & Vassal / Druot / Hutin",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5cb8/96e4/284d/d1a8/1200/00d1/large_jpg/120620-Axo_logements_PDF.jpg?1555601110"
      },
      {
        "title": "外立面扩建分解",
        "path": "images/projects/lv/0-drawing-4.webp",
        "url": "https://www.archdaily.com/915431/transformation-of-530-dwellings-lacaton-and-vassal-plus-frederic-druot-plus-christophe-hutin-architecture",
        "source": "ArchDaily",
        "credit": "Lacaton & Vassal / Druot / Hutin",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5cb8/96b8/284d/d114/4700/0176/large_jpg/Principe_d'extension.jpg?1555601070"
      },
      {
        "title": "加建施工顺序",
        "path": "images/projects/lv/0-drawing-5.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot / Hutin",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20140129-132015-z981.jpg"
      },
      {
        "title": "H、I 栋改造前后剖透视",
        "path": "images/projects/lv/0-drawing-6.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Frédéric Druot / Christophe Hutin",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20140129-142303-z500.jpg"
      },
      {
        "title": "H、I 栋改造前标准层轴测",
        "path": "images/projects/lv/0-drawing-7.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Frédéric Druot / Christophe Hutin",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20140129-130848-z180.jpg"
      },
      {
        "title": "G 栋标准层扩建轴测",
        "path": "images/projects/lv/0-drawing-8.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=80",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Frédéric Druot / Christophe Hutin",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20140129-131720-z396.jpg"
      }
    ]
  },
  "lv1": {
    "url": "https://www.lacatonvassal.com/index.php?idp=56",
    "source": "Lacaton & Vassal / Bois-le-Prêtre",
    "credit": "Lacaton & Vassal / Frédéric Druot",
    "design": "在既有住宅塔楼外增加阳台和冬季花园，扩大居住空间并改善光线、视野和室内外关系。",
    "concept": "通过外围增量改变住宅品质，保留原有结构和居民生活连续性。",
    "green": "既有结构保留减少拆除，新增缓冲空间有助于季节性调节，但夏季过热、冬季热损失和长期维护必须单独计算。",
    "site": "高层塔楼改造要协调居民出入口、施工脚手、消防救援、周边空间和高空作业安全。",
    "technical": "自承重扩建、露台、可封闭冬季花园和原楼连接节点需要核对结构、热桥、排水、抗风、消防和施工分期。",
    "photo": "images/projects/lv/1.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/Tour%20Bois%20le%20Pretre%201.jpg?itok=t5WfA5_y",
    "gallery": [
      {
        "title": "改造后外观",
        "path": "images/projects/lv/1.jpg",
        "url": "https://www.pritzkerprize.com/laureates/anne-lacaton-and-jean-philippe-vassal",
        "source": "普利兹克建筑奖",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/Tour%20Bois%20le%20Pretre%201.jpg?itok=t5WfA5_y"
      },
      {
        "title": "阳台与推拉门",
        "path": "images/projects/lv/1-view-1.webp",
        "url": "https://arquitecturaviva.com/works/transformacion-de-la-torre-bois-le-pretre-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40177/av_medium__av_94716.webp?h=e726e225"
      },
      {
        "title": "外挂构件施工",
        "path": "images/projects/lv/1-view-2.webp",
        "url": "https://arquitecturaviva.com/works/transformacion-de-la-torre-bois-le-pretre-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40177/av_medium__av_94735.webp?h=e726e225"
      },
      {
        "title": "起居空间",
        "path": "images/projects/lv/1-view-3.webp",
        "url": "https://arquitecturaviva.com/works/transformacion-de-la-torre-bois-le-pretre-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40177/av_medium__av_94740.webp?h=e726e225"
      }
    ],
    "drawings": [
      {
        "title": "改造总平面",
        "path": "images/projects/lv/1-drawing-0.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=56",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20111219-231654-z580.jpg"
      },
      {
        "title": "首层平面",
        "path": "images/projects/lv/1-drawing-1.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=56",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20111219-232222-z169.jpg"
      },
      {
        "title": "东西向剖面",
        "path": "images/projects/lv/1-drawing-2.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=56",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20111219-231950-z185.jpg"
      },
      {
        "title": "改造前偶数层",
        "path": "images/projects/lv/1-drawing-3.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=56",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20111219-232249-z352.jpg"
      },
      {
        "title": "改造后偶数层",
        "path": "images/projects/lv/1-drawing-4.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=56",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20111219-232319-z284.jpg"
      },
      {
        "title": "复式层平面",
        "path": "images/projects/lv/1-drawing-5.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=56",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal / Druot",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20111219-232736-z995.jpg"
      }
    ]
  },
  "lv2": {
    "url": "https://www.lacatonvassal.com/index.php?idp=21",
    "source": "Lacaton & Vassal · Cap Ferret House",
    "credit": "Lacaton & Vassal",
    "design": "住宅顺应成熟松树和沙丘场地布置，把既有树木、地形和光影作为空间组织的起点。",
    "concept": "先识别不可替代的场地价值，再放置建筑和基础设施，避免通过清场获得规整基地。",
    "green": "保留树木和减少场地扰动具有生态和材料节约价值，实际效果仍取决于根系保护、施工路线、土壤和长期维护。",
    "site": "沙丘、松林、风、雨水和地形共同决定落位、基础和步行路径，施工阶段的树木保护应写入工程组织。",
    "technical": "基础避让、施工荷载、树根保护、排水、防火、抗风和木材维护需要与场地调查共同确定。",
    "photo": "images/projects/lv/2.jpg",
    "original": "https://www.lacatonvassal.com/data/images/full/20080419-203345-z402.jpg",
    "gallery": [
      {
        "title": "松林与平台",
        "path": "images/projects/lv/2.jpg",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-203345-z402.jpg"
      },
      {
        "title": "穿过起居室的树干",
        "path": "images/projects/lv/2-view-1.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-203448-z862.jpg"
      },
      {
        "title": "林间视野",
        "path": "images/projects/lv/2-view-2.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-203602-z602.jpg"
      },
      {
        "title": "架空结构施工",
        "path": "images/projects/lv/2-view-3.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-202949-z672.jpg"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/lv/2-drawing-0.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080422-195002-z290.png"
      },
      {
        "title": "架空层上方住宅平面",
        "path": "images/projects/lv/2-drawing-1.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-204822-z784.png"
      },
      {
        "title": "场地剖面",
        "path": "images/projects/lv/2-drawing-2.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-204834-z553.png"
      },
      {
        "title": "纵剖面",
        "path": "images/projects/lv/2-drawing-3.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-204844-z903.png"
      },
      {
        "title": "立面",
        "path": "images/projects/lv/2-drawing-4.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-204859-z771.png"
      },
      {
        "title": "构造详图",
        "path": "images/projects/lv/2-drawing-5.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=21",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-204922-z406.png"
      }
    ]
  },
  "lv3": {
    "url": "https://www.lacatonvassal.com/index.php?idp=25",
    "source": "Lacaton & Vassal · Latapie House",
    "credit": "Lacaton & Vassal",
    "design": "为一对夫妇和两个孩子设计的 185 平方米住宅，在金属框架内并置保温木构内室与面向花园的温室。",
    "concept": "一家人可以随季节改变生活范围，冬天集中在供暖的客厅与卧室，温暖时向温室和花园延伸。",
    "green": "东向温室获得清晨日照，夏季依靠大面积可开启扇通风。评价舒适度需考虑开启时间、遮阳和实际室温。",
    "site": "住宅沿街道轮廓布置。临街一面较封闭，面向东侧花园的一面通透，两个方向都可根据私密性和通风需求开合。",
    "technical": "金属框架临街侧采用不透明的纤维水泥板，花园侧采用透明聚碳酸酯板。读剖面时要区分温室外皮与木构内室的保温边界。",
    "photo": "images/projects/lv/3.jpg",
    "original": "https://www.lacatonvassal.com/data/images/full/20080419-221750-z403.jpg",
    "gallery": [
      {
        "title": "庭院与温室",
        "path": "images/projects/lv/3.jpg",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-221750-z403.jpg"
      },
      {
        "title": "临街立面",
        "path": "images/projects/lv/3-view-1.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-221619-z911.jpg"
      },
      {
        "title": "开启后的入口",
        "path": "images/projects/lv/3-view-2.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-221720-z183.jpg"
      },
      {
        "title": "温室内景",
        "path": "images/projects/lv/3-view-3.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-223232-z395.jpg"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/lv/3-drawing-0.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-223343-z165.png"
      },
      {
        "title": "两层平面",
        "path": "images/projects/lv/3-drawing-1.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-224003-z870.png"
      },
      {
        "title": "横剖面",
        "path": "images/projects/lv/3-drawing-2.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-224015-z805.png"
      },
      {
        "title": "立面",
        "path": "images/projects/lv/3-drawing-3.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20080419-223435-z574.png"
      },
      {
        "title": "构造节点",
        "path": "images/projects/lv/3-drawing-4.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=25",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20080419-223420-z897.png"
      }
    ]
  },
  "lv4": {
    "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
    "source": "Arquitectura Viva · Palais de Tokyo, Phase 2",
    "credit": "Lacaton & Vassal",
    "design": "通过分期、低介入和必要的安全与通行更新释放既有文化建筑的巨大空间。",
    "concept": "保留既有空间的粗粝尺度和可重新编排能力，让展览、表演和活动共享一个开放框架。",
    "green": "适应性再利用保留既有结构和材料，减少拆除的价值需要与新增设备、消防、照明和长期运营负荷一起评估。",
    "site": "项目位于巴黎城市文化轴线，公共入口、展览人流、后勤和邻近公共空间需要分时组织。",
    "technical": "既有结构、疏散、消防、无障碍、艺术品环境、照明和设备检修必须通过低介入改造同时解决。",
    "photo": "images/projects/lv/4.jpg",
    "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94189.webp?h=2b558059",
    "gallery": [
      {
        "title": "天窗下的公共空间",
        "path": "images/projects/lv/4.jpg",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94189.webp?h=2b558059"
      },
      {
        "title": "展厅",
        "path": "images/projects/lv/4-view-1.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_94471.webp?h=2b558059"
      },
      {
        "title": "城市区位鸟瞰",
        "path": "images/projects/lv/4-view-2.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94441.webp?h=2b558059"
      },
      {
        "title": "既有结构",
        "path": "images/projects/lv/4-view-3.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94470.webp?h=2b558059"
      }
    ],
    "drawings": [
      {
        "title": "建筑平面",
        "path": "images/projects/lv/4-drawing-0.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94182.webp?h=2b558059"
      },
      {
        "title": "楼层平面",
        "path": "images/projects/lv/4-drawing-1.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94181.webp?h=2b558059"
      },
      {
        "title": "改造剖面示意",
        "path": "images/projects/lv/4-drawing-2.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94178.webp?h=2b558059"
      },
      {
        "title": "空间改造对照",
        "path": "images/projects/lv/4-drawing-3.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94183.webp?h=2b558059"
      },
      {
        "title": "展厅与交通空间剖面",
        "path": "images/projects/lv/4-drawing-4.webp",
        "url": "https://arquitecturaviva.com/works/palais-de-tokyo-10",
        "source": "Arquitectura Viva",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/40163/av_medium__av_94185.webp?h=2b558059"
      }
    ]
  },
  "lv5": {
    "url": "https://www.lacatonvassal.com/index.php?idp=61",
    "source": "Lacaton & Vassal / FRAC Grand Large",
    "credit": "Lacaton & Vassal",
    "design": "保留原船厂大厅，并在旁边增设新建筑，为大型活动、展览和服务功能建立互补关系。",
    "concept": "新旧并置允许不同尺度和环境条件共存，不需要把旧大厅压缩成常规展厅。",
    "green": "保留旧大厅可避免部分拆除，新增建筑的材料、围护和运行负荷仍需与旧厅的适用活动和环境控制分别核算。",
    "site": "项目位于敦刻尔克港区，旧厂房尺度、海风、盐雾、公共步行、物流和滨水环境共同决定布局。",
    "technical": "新旧两体量的独立或联用、公共动线、围护热工、消防、排水、维护和大型展品运输是关键技术问题。",
    "photo": "images/projects/lv/5.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/FRAC%201.jpg?itok=15fkmCBB",
    "gallery": [
      {
        "title": "双体量与港区",
        "path": "images/projects/lv/5.jpg",
        "url": "https://www.pritzkerprize.com/laureates/anne-lacaton-and-jean-philippe-vassal",
        "source": "普利兹克建筑奖",
        "credit": "Philippe Ruault",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/FRAC%201.jpg?itok=15fkmCBB"
      },
      {
        "title": "屋顶观景空间",
        "path": "images/projects/lv/5-view-1.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=61",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20141107-154240-z102.jpg"
      },
      {
        "title": "展厅",
        "path": "images/projects/lv/5-view-2.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=61",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20141107-165112-z640.jpg"
      },
      {
        "title": "临海楼梯",
        "path": "images/projects/lv/5-view-3.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=61",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://www.lacatonvassal.com/data/images/full/20141107-165632-z975.jpg"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/lv/5-drawing-0.webp",
        "url": "https://www.lacatonvassal.com/index.php?idp=61",
        "source": "Lacaton & Vassal",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://lacatonvassal.com/data/images/full/20141219-110604-z787.jpg"
      },
      {
        "title": "首层平面",
        "path": "images/projects/lv/5-drawing-1.webp",
        "url": "https://www.archdaily.com/475507/frac-of-the-north-region-lacaton-and-vassal",
        "source": "ArchDaily",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/52f9/ba2e/e8e4/4ef3/5c00/0098/large_jpg/Ground_Floor_Plan_copia.jpg?1392097828"
      },
      {
        "title": "横剖面",
        "path": "images/projects/lv/5-drawing-2.webp",
        "url": "https://www.archdaily.com/475507/frac-of-the-north-region-lacaton-and-vassal",
        "source": "ArchDaily",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/52f9/ba50/e8e4/4ef3/5c00/0099/large_jpg/Section_01_copia.jpg?1392097864"
      },
      {
        "title": "北立面",
        "path": "images/projects/lv/5-drawing-3.webp",
        "url": "https://www.archdaily.com/475507/frac-of-the-north-region-lacaton-and-vassal",
        "source": "ArchDaily",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/52f9/ba32/e8e4/4ec9/bf00/0077/large_jpg/North_Elevation_copia.jpg?1392097833"
      },
      {
        "title": "构造剖面",
        "path": "images/projects/lv/5-drawing-4.webp",
        "url": "https://www.archdaily.com/475507/frac-of-the-north-region-lacaton-and-vassal",
        "source": "ArchDaily",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/52f9/b9d3/e8e4/4ef3/5c00/0095/large_jpg/Detailed_Section_copia.jpg?1392097737"
      },
      {
        "title": "流线轴测",
        "path": "images/projects/lv/5-drawing-5.webp",
        "url": "https://www.archdaily.com/475507/frac-of-the-north-region-lacaton-and-vassal",
        "source": "ArchDaily",
        "credit": "Lacaton & Vassal",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/52f9/b9cf/e8e4/4ec9/bf00/0074/large_jpg/Circulations_Axon_copia.jpg?1392097734"
      }
    ]
  },
  "syh0": {
    "url": "https://www.supatelier.com/cn/projects/588",
    "source": "SUP Atelier / 北京动物园水禽馆",
    "credit": "SUP Atelier / 清华大学建筑学院",
    "design": "以小体量、围护性能和被动策略控制科普展馆负荷，建筑系统服务于动物观察和公众教育。",
    "concept": "将低负荷目标转化为可检查的围护、遮阳、通风和设备协同，而不是增加复杂设备。",
    "green": "项目以零能零碳为设计目标，公开资料不足以证明持续运行期达到该目标，应记录客流、动物环境和全年能耗边界。",
    "site": "动物园客流、动物栖息环境、植被、水体和展馆朝向共同影响采光、通风、噪声和遮阳。",
    "technical": "围护热工、气密、遮阳、自然通风、设备选型、动物环境控制和分项计量需要通过测试与运行调试验证。",
    "photo": "images/projects/syh/0.jpg",
    "original": "https://www.supatelier.com/uploads/img/2020/05/15891013515247_min.png",
    "gallery": [
      {
        "title": "湿地与水禽馆",
        "path": "images/projects/syh/0.jpg",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15891013515247_min.png"
      },
      {
        "title": "入口",
        "path": "images/projects/syh/0-view-1.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15891013509752_min.png"
      },
      {
        "title": "屋顶通风口",
        "path": "images/projects/syh/0-view-2.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15891013538584_min.png"
      },
      {
        "title": "观景窗",
        "path": "images/projects/syh/0-view-3.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15891013517793_min.png"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/syh/0-drawing-0.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890320647096_min.png"
      },
      {
        "title": "功能平面",
        "path": "images/projects/syh/0-drawing-1.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890320623324_min.png"
      },
      {
        "title": "横剖面",
        "path": "images/projects/syh/0-drawing-2.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890320623149_min.png"
      },
      {
        "title": "纵剖面",
        "path": "images/projects/syh/0-drawing-3.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890320625133_min.png"
      },
      {
        "title": "正立面",
        "path": "images/projects/syh/0-drawing-4.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890320647694_min.png"
      },
      {
        "title": "通风示意剖面",
        "path": "images/projects/syh/0-drawing-5.webp",
        "url": "https://www.supatelier.com/cn/projects/588",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890320623318_min.png"
      }
    ]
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
        "title": "项目鸟瞰",
        "path": "images/projects/syh/1.jpg",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "陈溯、方淳",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/bd15/08a5/e54b/ad00/02ec/large_jpg/%E9%B8%9F%E7%9E%B0%E5%9B%BE.jpg?1544535304"
      },
      {
        "title": "会客厅与下沉庭院",
        "path": "images/projects/syh/1-view-1.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "陈溯、方淳",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c02a/08a5/e58a/ba00/009b/large_jpg/%E5%9B%B4%E7%BB%95%E4%B8%8B%E6%B2%89%E5%BA%AD%E9%99%A2%E7%9A%84%E4%BC%9A%E5%AE%A2%E5%8E%85%E5%92%8C%E4%B9%A6%E5%90%A7.jpg?1544536093"
      },
      {
        "title": "通风采光筒",
        "path": "images/projects/syh/1-view-2.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "陈溯、方淳",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c0a9/08a5/e58a/ba00/00a0/large_jpg/%E7%BB%93%E5%90%88%E5%BD%A9%E8%89%B2%E8%96%84%E8%86%9C%E5%85%89%E7%94%B5%E7%8E%BB%E7%92%83%E7%9A%84%E9%87%87%E5%85%89%E9%80%9A%E9%A3%8E%E7%AD%922.jpg?1544536221"
      },
      {
        "title": "雨水花园",
        "path": "images/projects/syh/1-view-3.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "陈溯、方淳",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c0e4/08a5/e58a/ba00/00a2/large_jpg/%E9%9B%A8%E6%B0%B4%E8%8A%B1%E5%9B%AD.jpg?1544536281"
      }
    ],
    "original": "https://images.adsttc.com/media/images/5c0f/bd15/08a5/e54b/ad00/02ec/large_jpg/%E9%B8%9F%E7%9E%B0%E5%9B%BE.jpg?1544535304",
    "drawings": [
      {
        "title": "总平面与室内布局",
        "path": "images/projects/syh/1-drawing-0.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c406/08a5/e54b/ad00/0328/large_jpg/floor_plan.jpg?1544537081"
      },
      {
        "title": "会客厅剖面",
        "path": "images/projects/syh/1-drawing-1.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c44f/08a5/e58a/ba00/00ad/large_jpg/section_across_meeting_room.jpg?1544537154"
      },
      {
        "title": "可持续设计剖透视",
        "path": "images/projects/syh/1-drawing-2.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c469/08a5/e58a/ba00/00ae/large_jpg/sectional_isonomotric_showing_sustainable_design.jpg?1544537173"
      },
      {
        "title": "外墙百叶详图",
        "path": "images/projects/syh/1-drawing-3.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c413/08a5/e58a/ba00/00ab/large_jpg/louvre_facade_detail.jpg?1544537096"
      },
      {
        "title": "墙身节点",
        "path": "images/projects/syh/1-drawing-4.webp",
        "url": "https://www.archdaily.com/zh/907519/bei-jing-xu-hui-ling-tan-kong-jian-shi-fan-xiang-mu-su-po-jian-zhu-gong-zuo-shi",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5c0f/c4d8/08a5/e54b/ad00/032e/large_jpg/wall_details_01.jpg?1544537295"
      }
    ]
  },
  "syh2": {
    "url": "https://www.archdaily.com/893245/village-lounge-of-shangcun-sup-atelier",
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
        "title": "竹篷与村巷",
        "path": "images/projects/syh/shangcun-1.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      },
      {
        "title": "村巷夜景",
        "path": "images/projects/syh/shangcun-2.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      },
      {
        "title": "檐下活动",
        "path": "images/projects/syh/shangcun-3.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      },
      {
        "title": "村民聚会",
        "path": "images/projects/syh/shangcun-4.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier；摄影署名以原页为准",
        "status": "已收录"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/syh/2-drawing-0.webp",
        "url": "https://www.archdaily.com/893245/village-lounge-of-shangcun-sup-atelier",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5adf/54f1/f197/ccfa/6e00/008e/large_jpg/02-%E6%80%BB%E5%B9%B3.jpg?1524585701"
      },
      {
        "title": "改造前后平面",
        "path": "images/projects/syh/2-drawing-1.webp",
        "url": "https://www.archdaily.com/893245/village-lounge-of-shangcun-sup-atelier",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5adf/554a/f197/ccfa/6e00/008f/large_jpg/Plans-Before_After.jpg?1524585754"
      },
      {
        "title": "多功能布置",
        "path": "images/projects/syh/2-drawing-2.webp",
        "url": "https://www.archdaily.com/893245/village-lounge-of-shangcun-sup-atelier",
        "source": "ArchDaily",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5adf/5508/f197/ccea/0100/0097/large_jpg/Multi-function.jpg?1524585717"
      },
      {
        "title": "竹伞侧立面",
        "path": "images/projects/syh/shangcun-drawing-1.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      },
      {
        "title": "竹伞横剖面",
        "path": "images/projects/syh/shangcun-drawing-2.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      },
      {
        "title": "连续竹拱剖面",
        "path": "images/projects/syh/shangcun-drawing-3.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      },
      {
        "title": "院落剖透视",
        "path": "images/projects/syh/shangcun-drawing-4.png",
        "url": "https://www.supatelier.com/cn/projects/567",
        "source": "SUP Atelier 官网项目页",
        "credit": "SUP Atelier",
        "status": "已收录"
      }
    ],
    "original": ""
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
    "photo": "images/projects/syh/3-view-0.webp",
    "gallery": [
      {
        "title": "覆土屋面鸟瞰",
        "path": "images/projects/syh/3-view-0.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995559774_min.png"
      },
      {
        "title": "坡地与入口",
        "path": "images/projects/syh/3-view-1.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995564359_min.png"
      },
      {
        "title": "室内庭院",
        "path": "images/projects/syh/3-view-2.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995554315_min.png"
      },
      {
        "title": "展厅长廊",
        "path": "images/projects/syh/3-view-3.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995551770_min.png"
      },
      {
        "title": "傍晚外景",
        "path": "images/projects/syh/581.png",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995544654_min.png",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录"
      }
    ],
    "original": "https://www.supatelier.com/uploads/img/2020/05/15890995559774_min.png",
    "drawings": [
      {
        "title": "首层平面",
        "path": "images/projects/syh/3-drawing-1.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995647055_min.png"
      },
      {
        "title": "二层平面",
        "path": "images/projects/syh/3-drawing-0.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995645565_min.png"
      },
      {
        "title": "穿过中庭的剖面",
        "path": "images/projects/syh/3-drawing-2.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995622655_min.png"
      },
      {
        "title": "立面",
        "path": "images/projects/syh/3-drawing-3.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995648989_min.png"
      },
      {
        "title": "通风分析",
        "path": "images/projects/syh/3-drawing-4.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995624047_min.png"
      },
      {
        "title": "日照分析",
        "path": "images/projects/syh/3-drawing-5.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995647045_min.png"
      },
      {
        "title": "构造剖透视",
        "path": "images/projects/syh/3-drawing-6.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995626961_min.png"
      },
      {
        "title": "保温与围护节点",
        "path": "images/projects/syh/3-drawing-7.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995625353_min.png"
      },
      {
        "title": "1–1 与 2–2 剖面",
        "path": "images/projects/syh/3-drawing-8.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995627395_min.png"
      },
      {
        "title": "夏季防过热分析",
        "path": "images/projects/syh/3-drawing-9.webp",
        "url": "https://www.supatelier.com/cn/projects/581",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2020/05/15890995643156_min.png"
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
    "technical": "镂空砖墙、遮阳防雨、屋面排水、分区设备、可维护照明和运营控制是项目的主要技术节点。",
    "photo": "images/projects/syh/4.jpg",
    "original": "https://oss.gooood.cn/uploads/2024/10/002-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-960x640.jpg",
    "gallery": [
      {
        "title": "社区中心鸟瞰",
        "path": "images/projects/syh/4.jpg",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/002-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-960x640.jpg"
      },
      {
        "title": "砖墙与入口",
        "path": "images/projects/syh/4-view-1.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/004-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-960x640.jpg"
      },
      {
        "title": "圆形庭院",
        "path": "images/projects/syh/4-view-2.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/014-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-960x433.jpg"
      },
      {
        "title": "庭院夜景",
        "path": "images/projects/syh/4-view-3.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/048-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-960x640.jpg"
      }
    ],
    "drawings": [
      {
        "title": "村落与基地",
        "path": "images/projects/syh/4-drawing-0.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/057-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-r6u-960x715.jpg"
      },
      {
        "title": "总平面",
        "path": "images/projects/syh/4-drawing-1.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/059-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-xce-960x745.jpg"
      },
      {
        "title": "首层平面",
        "path": "images/projects/syh/4-drawing-2.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/052-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-llt-960x953.jpg"
      },
      {
        "title": "屋顶平面",
        "path": "images/projects/syh/4-drawing-3.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/055-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-v4d-960x954.jpg"
      },
      {
        "title": "建筑立面",
        "path": "images/projects/syh/4-drawing-4.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/056-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-pjk-960x204.jpg"
      },
      {
        "title": "建筑剖面",
        "path": "images/projects/syh/4-drawing-5.webp",
        "url": "https://www.gooood.cn/yunzhai-community-center-china-by-sup-atelier-of-thad.htm",
        "source": "谷德设计网",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://oss.gooood.cn/uploads/2024/10/053-Yunzhai-Community-Center-China-by-SUP-Atelier-of-THAD-xgb-960x208.jpg"
      }
    ]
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
    "photo": "images/projects/syh/5-view-0.webp",
    "gallery": [
      {
        "title": "竹拱外观",
        "path": "images/projects/syh/5-view-0.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242449824710_min.png"
      },
      {
        "title": "拱下公共空间",
        "path": "images/projects/syh/5-view-1.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242449852023_min.png"
      },
      {
        "title": "竹构屋顶",
        "path": "images/projects/syh/5-view-2.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242449747454_min.png"
      },
      {
        "title": "夜景",
        "path": "images/projects/syh/5-view-3.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242449735800_min.png"
      },
      {
        "title": "入口竹拱与夯土墙",
        "path": "images/projects/syh/592.png",
        "original": "",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier / 寿宁竹管垅茶青交易市场",
        "credit": "SUP Atelier（事务所项目页）",
        "status": "已收录"
      }
    ],
    "original": "https://www.supatelier.com/uploads/img/2021/06/16242449824710_min.png",
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/syh/5-drawing-0.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242450065714_min.png"
      },
      {
        "title": "交易、宴席与演出布置",
        "path": "images/projects/syh/5-drawing-1.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242450066440_min.png"
      },
      {
        "title": "南北立面",
        "path": "images/projects/syh/5-drawing-2.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242450057660_min.png"
      },
      {
        "title": "竹拱剖透视",
        "path": "images/projects/syh/5-drawing-3.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242450077052_min.png"
      },
      {
        "title": "竹拱构造分解",
        "path": "images/projects/syh/5-drawing-4.webp",
        "url": "https://www.supatelier.com/cn/projects/592",
        "source": "SUP Atelier",
        "credit": "SUP Atelier",
        "status": "已收录",
        "original": "https://www.supatelier.com/uploads/img/2021/06/16242450059940_min.png"
      }
    ]
  },
  "ky0": {
    "url": "https://trhamzahyeang.co/portfolio-item/roof-roof-house/",
    "source": "T.R. Hamzah & Yeang · Roof-Roof House",
    "credit": "T.R. Hamzah & Yeang",
    "design": "以曲面百叶、翼墙和水体构成湿热住宅的遮阳、导风和降温系统。",
    "concept": "把屋面、开口、导风构件和水体按季节联动研究，而不是分别添加遮阳和景观设备。",
    "green": "蒸发冷却和自然通风具有被动降温潜力，实际贡献受湿度、风速、水质和维护影响，不能脱离气候数据评价。",
    "site": "住宅朝向、庭院、水体、植被和周边风环境共同决定开口与活动空间布局。",
    "technical": "百叶、翼墙、排水、水池循环、蚊虫控制、雨季溢流和可调构件维护需要专项核对。",
    "photo": "images/projects/ky/0.jpg",
    "original": "https://trhamzahyeang.co/wp-content/uploads/2026/03/trhy-ken-yeang-roof-roof-house.webp",
    "gallery": [
      {
        "title": "双层屋顶住宅外观",
        "path": "images/projects/ky/0.jpg",
        "url": "https://trhamzahyeang.co/portfolio-item/roof-roof-house/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/03/trhy-ken-yeang-roof-roof-house.webp"
      },
      {
        "title": "曲面百叶与投影",
        "path": "images/projects/ky/0-view-1.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/roof-roof-house/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/07/roof-roof-house-ampang-msia.webp"
      }
    ],
    "drawings": [],
    "diagrams": [
      {
        "title": "双层屋顶与热空气排出",
        "path": "images/projects/ky/0-study.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/roof-roof-house/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "绿建大师 · 原理示意"
      }
    ]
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
        "title": "塔楼与场地",
        "path": "images/projects/ky/1.jpg",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f518/e58e/cedc/5700/01b0/large_jpg/Mesiniaga2.jpg?1442903303"
      },
      {
        "title": "外部遮阳",
        "path": "images/projects/ky/1-view-1.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f54d/e58e/cedc/5700/01b1/large_jpg/Mesiniaga9.jpg?1442903346"
      },
      {
        "title": "办公空间",
        "path": "images/projects/ky/1-view-2.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f58d/e58e/ceff/5f00/01c6/large_jpg/Office_Area.jpg?1442903428"
      },
      {
        "title": "空中平台",
        "path": "images/projects/ky/1-view-3.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f595/e58e/cedc/5700/01b3/large_jpg/Skyterrace.jpg?1442903439"
      }
    ],
    "original": "https://images.adsttc.com/media/images/5600/f518/e58e/cedc/5700/01b0/large_jpg/Mesiniaga2.jpg?1442903303",
    "drawings": [
      {
        "title": "八层平面",
        "path": "images/projects/ky/1-drawing-0.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f4f7/e58e/cedc/5700/01af/large_jpg/8th-floor.jpg?1442903283"
      },
      {
        "title": "西南立面",
        "path": "images/projects/ky/1-drawing-1.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f5ab/e58e/ceff/5f00/01c8/large_jpg/southwestelevation.jpg?1442903463"
      },
      {
        "title": "幕墙剖面节点",
        "path": "images/projects/ky/1-drawing-2.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f59c/e58e/ceff/5f00/01c7/large_jpg/F3.jpg?1442903448"
      },
      {
        "title": "建筑轴测",
        "path": "images/projects/ky/1-drawing-3.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f57e/e58e/ceff/5f00/01c5/large_jpg/E2.jpg?1442903418"
      },
      {
        "title": "遮阳分解轴测",
        "path": "images/projects/ky/1-drawing-4.webp",
        "url": "https://www.archdaily.com/774098/ad-classics-menara-mesiniaga-t-r-hamzah-and-yeang-sdn-bhd",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5600/f5a4/e58e/cedc/5700/01b4/large_jpg/glazingshades.jpg?1442903456"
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
        "title": "竞赛方案鸟瞰",
        "path": "images/projects/ky/2.jpg",
        "url": "https://www.e-architect.com/singapore/editt-tower",
        "source": "e-architect",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://www.e-architect.com/wp-content/uploads/2010/04/editt-tower-singapore-building-design.jpg"
      },
      {
        "title": "塔楼透视效果图",
        "path": "images/projects/ky/2-view-1.webp",
        "url": "https://www.e-architect.com/singapore/editt-tower",
        "source": "e-architect",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://www.e-architect.com/images/jpgs/singapore/editt_tower_t020410_2.jpg"
      },
      {
        "title": "竞赛方案双向视图",
        "path": "images/projects/ky/2-view-2.webp",
        "url": "https://www.archdaily.com/es/02-11126/editt-tower-tr-hamzah-yang",
        "source": "ArchDaily",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/55e6/933a/8450/b5b8/8b00/0aaf/large_jpg/editt6.jpg"
      }
    ],
    "original": "https://www.e-architect.com/wp-content/uploads/2010/04/editt-tower-singapore-building-design.jpg",
    "drawings": [],
    "diagrams": [
      {
        "title": "垂直绿化与雨水回用",
        "path": "images/projects/ky/2-study.webp",
        "url": "https://www.e-architect.com/singapore/editt-tower",
        "source": "e-architect",
        "credit": "绿建大师 · 原理示意"
      }
    ]
  },
  "ky3": {
    "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
    "source": "T.R. Hamzah & Yeang · National Library of Singapore",
    "credit": "T.R. Hamzah & Yeang（事务所项目页）",
    "design": "以双塔体量、通风中庭、遮阳百叶和公共平台回应热带高密度城市中的图书馆使用。",
    "concept": "把体量间的空隙作为公共空间、采光和通风资源，而不是剩余空间。",
    "green": "自然通风、遮阳和公共绿化具有降低部分负荷的潜力，图书保护、高湿、暴雨和空调运行边界需要一起核对。",
    "site": "城市公共建筑的入口广场、遮雨路径、周边风场、交通换乘和公共活动决定两塔之间的开放空间。",
    "technical": "屋顶百叶、幕墙、空调、防潮、藏书环境、消防和雨水排放需要建立联合运行策略。",
    "photo": "images/projects/ky/3.webp",
    "gallery": [
      {
        "title": "图书馆外观",
        "path": "images/projects/ky/3.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/trhy-ken-yeang-national-library.webp"
      },
      {
        "title": "内部绿化空间",
        "path": "images/projects/ky/3-view-1.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/NationalLibrary-five.jpg"
      },
      {
        "title": "阅览区",
        "path": "images/projects/ky/3-view-2.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/NationalLibrary-four.jpg"
      },
      {
        "title": "屋顶花园",
        "path": "images/projects/ky/3-view-3.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/NationalLibrary-eight.jpg"
      },
      {
        "title": "连桥与采光顶",
        "path": "images/projects/ky/3-view-4.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/NationalLibrary-seven.jpg"
      },
      {
        "title": "首层通道与屋架",
        "path": "images/projects/ky/3-view-5.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/NationalLibrary-one.jpg"
      }
    ],
    "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/trhy-ken-yeang-national-library.webp",
    "drawings": [],
    "diagrams": [
      {
        "title": "双塔中庭与顶部遮阳",
        "path": "images/projects/ky/3-study.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/national-library-singapore/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "绿建大师 · 原理示意"
      }
    ]
  },
  "ky4": {
    "url": "https://trhamzahyeang.co/portfolio-item/solaris-fusionopolis/",
    "source": "T.R. Hamzah & Yeang · Solaris @one-north",
    "credit": "T.R. Hamzah & Yeang（事务所项目页）",
    "design": "用连续植栽坡道、对角光井和可调玻璃百叶把研发办公园区组织成可步行的立体生态系统。",
    "concept": "绿化路径同时承担生态廊道、工作者日常通道和公共交流空间功能。",
    "green": "公开策略包含约 1.5 公里植栽坡道、雨水回用和光井，灌溉量、能耗、维护和植物成活率应以运行记录核验。",
    "site": "one-north 园区的高密度办公、公共交通、热带暴雨、风环境和分期运营决定坡道与公共空间布局。",
    "technical": "光井、自动百叶、植栽荷载、灌溉、屋面排水、防水、抗风和手动故障模式需要重点检查。",
    "photo": "images/projects/ky/4.webp",
    "gallery": [
      {
        "title": "立体绿化外观",
        "path": "images/projects/ky/4.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/solaris-fusionopolis/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/trhy-ken-yeang-solaris.webp"
      },
      {
        "title": "屋顶步道",
        "path": "images/projects/ky/4-view-1.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/solaris-fusionopolis/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/07/panoramic_view_highest_skycourt_level_solaris_singapore.webp"
      },
      {
        "title": "中庭百叶",
        "path": "images/projects/ky/4-view-2.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/solaris-fusionopolis/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/Solaris-one1.jpg"
      },
      {
        "title": "屋顶廊架",
        "path": "images/projects/ky/4-view-3.webp",
        "url": "https://www.greenroofs.com/projects/solaris-fusionopolis-phase-2b-one-north-singapore/",
        "source": "Greenroofs.com",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://www.greenroofs.com/wp-content/uploads/2018/09/solaris11.jpg"
      }
    ],
    "original": "https://trhamzahyeang.co/wp-content/uploads/2026/01/trhy-ken-yeang-solaris.webp",
    "drawings": [
      {
        "title": "绿化系统与中庭剖面",
        "path": "images/projects/ky/4-drawing-0.webp",
        "url": "https://www.greenroofs.com/projects/solaris-fusionopolis-phase-2b-one-north-singapore/",
        "source": "Greenroofs.com",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://www.greenroofs.com/wp-content/uploads/2018/09/Solaris-KenYeang-Images-14.jpg"
      }
    ],
    "drawingLabel": "设计图与分析图"
  },
  "ky5": {
    "url": "https://trhamzahyeang.co/portfolio-item/great-ormond-street-hospital/",
    "source": "T.R. Hamzah & Yeang · Great Ormond Street Hospital Extension",
    "credit": "T.R. Hamzah & Yeang（事务所项目页）",
    "design": "在儿童医院扩建中尝试用烟道墙、绿化屋面和混合通风改善环境，同时保留机械系统兜底。",
    "concept": "医疗建筑中的被动策略必须服从感染控制、压力梯度、连续运行和儿童使用体验。",
    "green": "绿屋面和混合通风是项目设计策略，医疗运行中的能耗、空气质量、过滤和舒适表现需要独立监测。",
    "site": "医院扩建受既有楼、救护交通、患者流线、邻接建筑和施工期间连续运营约束。",
    "technical": "烟道墙、压力梯度、过滤、消防、机械切换、绿屋面和维护路径要由医疗、机电和感染控制团队共同核对。",
    "photo": "images/projects/ky/5.webp",
    "gallery": [
      {
        "title": "扩建翼西侧立面",
        "path": "images/projects/ky/5.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/great-ormond-street-hospital/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "T.R. Hamzah & Yeang",
        "status": "已收录",
        "original": "https://trhamzahyeang.co/wp-content/uploads/2026/03/14-GOSH2A-view-West-scaled.webp"
      }
    ],
    "original": "https://trhamzahyeang.co/wp-content/uploads/2026/03/14-GOSH2A-view-West-scaled.webp",
    "drawings": [],
    "diagrams": [
      {
        "title": "烟道墙与混合通风",
        "path": "images/projects/ky/5-study.webp",
        "url": "https://trhamzahyeang.co/portfolio-item/great-ormond-street-hospital/",
        "source": "T.R. Hamzah & Yeang",
        "credit": "绿建大师 · 原理示意"
      }
    ],
    "maps": [
      {
        "title": "扩建翼在院区的位置（2024 年导览）",
        "path": "images/projects/ky/5-map-0.webp",
        "url": "https://www.gosh.nhs.uk/patients-and-families/your-hospital-visit/finding-your-way-around-gosh/",
        "source": "Great Ormond Street Hospital",
        "credit": "GOSH",
        "status": "已收录",
        "original": "https://media.gosh.nhs.uk/images/GOSH-site-map-2024.original.jpg"
      }
    ]
  },
  "gm0": {
    "url": "https://www.ozetecture.org/magney-house-bingie-point",
    "source": "澳大利亚建筑基金会 · Magney House",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "住宅沿海岸场地布置，以屋面、开口、遮阳和轻型构造回应太阳、风、视野和日常生活。",
    "concept": "让建筑皮肤随季节和使用变化，构造尽量少打扰场地并保持可调节性。",
    "green": "可调遮阳、通风和轻型材料具有被动调节潜力，项目能耗和舒适表现不能由设计描述直接推导。",
    "site": "Bingie Point 的海风、盐雾、坡地、植被和视线决定落位、屋面方向和室内外边界。",
    "technical": "屋面、可开启围护、遮阳、抗风、盐雾防护、排水和维护通道需要按海岸环境重新核算。",
    "photo": "images/projects/gm/0.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_magneyhouse.jpg?itok=NT5RevtG",
    "gallery": [
      {
        "title": "海岸住宅外观",
        "path": "images/projects/gm/0.jpg",
        "url": "https://www.pritzkerprize.com/laureates/2002",
        "source": "普利兹克建筑奖",
        "credit": "Anthony Browell",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_magneyhouse.jpg?itok=NT5RevtG"
      },
      {
        "title": "山墙与金属屋盖",
        "path": "images/projects/gm/0-view-1.webp",
        "url": "https://architectureau.com/articles/magney-house-bingie-bingie-198284/",
        "source": "ArchitectureAU",
        "credit": "Michael Nicholson",
        "status": "已收录",
        "original": "https://media3.architecturemedia.net/site_media/media/cache/59/1d/591df864075738a0fe2f1f9a5960a893.jpg"
      },
      {
        "title": "檐下开口",
        "path": "images/projects/gm/0-view-2.webp",
        "url": "https://architectureau.com/articles/magney-house-bingie-bingie-198284/",
        "source": "ArchitectureAU",
        "credit": "Michael Nicholson",
        "status": "已收录",
        "original": "https://media2.architecturemedia.net/site_media/media/cache/24/3b/243b50dd313c9887b8acfc987c9ced4b.jpg"
      },
      {
        "title": "拱形屋盖下的室内",
        "path": "images/projects/gm/0-view-3.webp",
        "url": "https://www.architectmagazine.com/project-gallery/magney-house_o/",
        "source": "Architect Magazine",
        "credit": "Oz.e.tecture / The Architecture of Glenn Murcutt",
        "status": "已收录",
        "original": "https://www.architectmagazine.com/wp-content/uploads/sites/5/2025/06/screen-shot-2016-03-11-at-1.09.4520PM.png"
      },
      {
        "title": "曲面屋顶与外廊",
        "path": "images/projects/gm/0-view-4.webp",
        "url": "https://www.architectmagazine.com/project-gallery/magney-house_o/",
        "source": "Architect Magazine",
        "credit": "panovscott / Flickr",
        "status": "已收录",
        "original": "https://www.architectmagazine.com/wp-content/uploads/sites/5/2025/06/11808773513-e5b015b742-z.jpg"
      }
    ],
    "drawings": [
      {
        "title": "滨海场地等高线与选址",
        "path": "images/projects/gm/0-drawing-2.webp",
        "url": "https://architecture-history.org/architects/architects/MURCUTT/OBJ/Magney%20House,%20Bingie%20Point,%20Australia.html",
        "source": "Architecture History",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/MURCUTT/PIC/ZO15.png"
      },
      {
        "title": "住宅平面与场地关系",
        "path": "images/projects/gm/0-drawing-0.webp",
        "url": "https://architecture-history.org/architects/architects/MURCUTT/OBJ/Magney%20House,%20Bingie%20Point,%20Australia.html",
        "source": "Architecture History",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/MURCUTT/PIC/ZO17.png"
      },
      {
        "title": "屋面曲线与天沟手稿",
        "path": "images/projects/gm/0-drawing-1.webp",
        "url": "https://architecture-history.org/architects/architects/MURCUTT/OBJ/Magney%20House,%20Bingie%20Point,%20Australia.html",
        "source": "Architecture History",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/MURCUTT/PIC/ZO16.png"
      }
    ],
    "diagrams": [
      {
        "title": "屋面汇水与空间分区",
        "path": "images/projects/gm/0-study.webp",
        "url": "https://www.ozetecture.org/magney-house-bingie-point",
        "source": "澳大利亚建筑基金会",
        "credit": "绿建大师 · 原理示意"
      }
    ]
  },
  "gm1": {
    "url": "https://www.ozetecture.org/marika-alderton-house",
    "source": "澳大利亚建筑基金会 · Marika-Alderton House",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "为北澳热带环境中的特定家庭和文化生活建立架空、轻型、可开启的住宅。",
    "concept": "气候性能、家庭生活和地方文化共同定义空间，形式不能脱离居住者和权利相关者单独复制。",
    "green": "架空构造、遮阳、自然通风和轻型材料是设计线索，实际舒适、能源和耐久仍需结合热带气候运行记录。",
    "site": "Eastern Arnhem Land 的热带降雨、湿热、地面条件、原住民文化和家庭使用决定落位与空间边界。",
    "technical": "架空结构、可开启围护、遮阳、抗风、雨水、虫害、防腐和文化协作要求需要并列核对。",
    "photo": "images/projects/gm/1.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_marikaaldertonhouse.jpg?itok=ZNzcJd6g",
    "gallery": [
      {
        "title": "架空住宅与活动围护",
        "path": "images/projects/gm/1.jpg",
        "url": "https://www.pritzkerprize.com/laureates/2002",
        "source": "普利兹克建筑奖",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_marikaaldertonhouse.jpg?itok=ZNzcJd6g"
      },
      {
        "title": "架空平台与外廊",
        "path": "images/projects/gm/1-view-1.webp",
        "url": "https://architectuul.com/architecture/marika-alderton-house",
        "source": "Architectuul",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://api.architectuul.org/media/57177055-f39c-4aea-84b3-3c6f6d7b5e1b/1312x.jpg"
      },
      {
        "title": "木构件与屋盖交接",
        "path": "images/projects/gm/1-view-2.webp",
        "url": "https://architectuul.com/architecture/marika-alderton-house",
        "source": "Architectuul",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://api.architectuul.org/media/57177129-02d8-4271-80fd-3dad6d7b5e1b/1312x.jpg"
      },
      {
        "title": "活动围护与开启方式",
        "path": "images/projects/gm/1-view-3.webp",
        "url": "https://architectuul.com/architecture/marika-alderton-house",
        "source": "Architectuul",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://api.architectuul.org/media/57177101-e1c4-433c-9e24-3ad16d7b5e1b/1312x.jpg"
      },
      {
        "title": "木构屋架与室内",
        "path": "images/projects/gm/1-view-4.webp",
        "url": "https://architectuul.com/architecture/marika-alderton-house",
        "source": "Architectuul",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://api.architectuul.org/media/571770c9-49c4-4e50-95c4-3d096d7b5e1b/1312x.jpg"
      }
    ],
    "drawings": [
      {
        "title": "住宅平面",
        "path": "images/projects/gm/1-drawing-0.webp",
        "url": "https://architectuul.com/architecture/marika-alderton-house",
        "source": "Architectuul",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://api.architectuul.org/media/571771b6-a1c0-4f7b-a60f-3dad6d7b5e1b/1312x.jpg"
      },
      {
        "title": "活动围护与通风剖面",
        "path": "images/projects/gm/1-drawing-1.webp",
        "url": "https://architectuul.com/architecture/marika-alderton-house",
        "source": "Architectuul",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://api.architectuul.org/media/571771ef-9f50-48fa-a3f9-3ad16d7b5e1b/1312x.jpg"
      }
    ],
    "diagrams": [
      {
        "title": "架空地板与通风围护",
        "path": "images/projects/gm/1-study.webp",
        "url": "https://www.ozetecture.org/marika-alderton-house",
        "source": "澳大利亚建筑基金会",
        "credit": "绿建大师 · 原理示意"
      }
    ]
  },
  "gm2": {
    "url": "https://www.ozetecture.org/riversdale-boyd-education-centre",
    "source": "澳大利亚建筑基金会 · Arthur & Yvonne Boyd Education Centre",
    "credit": "Glenn Murcutt / Wendy Lewin / Reginald Lark / Bundanon",
    "design": "教育中心嵌入自然景观，组织学习、停留、集体活动和对河谷环境的观察。",
    "concept": "把景观、路径、遮蔽和公共使用与建筑功能一起设计，扩大住宅尺度的场地响应方法。",
    "green": "建筑与景观的低扰动关系具有环境价值，公共使用下的能源、热舒适、维护和生态影响需要后评估。",
    "site": "Riversdale 的自然景观、坡地、植被、视线和步行路径决定建筑落位与空间序列。",
    "technical": "低层构造、遮蔽、排水、无障碍、消防、公共使用耐久和景观维护应同步设计。",
    "photo": "images/projects/gm/2.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_arthuryvonneboyd.jpg?itok=BoTGllDd",
    "gallery": [
      {
        "title": "坡地上的教育中心",
        "path": "images/projects/gm/2.jpg",
        "url": "https://www.pritzkerprize.com/laureates/2002",
        "source": "普利兹克建筑奖",
        "credit": "Anthony Browell",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_arthuryvonneboyd.jpg?itok=BoTGllDd"
      },
      {
        "title": "屋檐下的通廊",
        "path": "images/projects/gm/2-view-1.webp",
        "url": "https://www.bundanon.com.au/our-stories/architecture/bec/",
        "source": "Bundanon",
        "credit": "Glenn Murcutt / Wendy Lewin / Reg Lark",
        "status": "已收录",
        "original": "https://www.bundanon.com.au/wp-content/uploads/2024/08/MG_2968-scaled-600x600.jpg"
      },
      {
        "title": "室内与河谷视野",
        "path": "images/projects/gm/2-view-2.webp",
        "url": "https://www.bundanon.com.au/our-stories/architecture/bec/",
        "source": "Bundanon",
        "credit": "Glenn Murcutt / Wendy Lewin / Reg Lark",
        "status": "已收录",
        "original": "https://www.bundanon.com.au/wp-content/uploads/2024/08/MG_2833-scaled-600x600.jpg"
      },
      {
        "title": "错落的住宿单元",
        "path": "images/projects/gm/2-view-3.webp",
        "url": "https://www.bundanon.com.au/our-stories/architecture/bec/",
        "source": "Bundanon",
        "credit": "Glenn Murcutt / Wendy Lewin / Reg Lark",
        "status": "已收录",
        "original": "https://www.bundanon.com.au/wp-content/uploads/2024/08/Untitled-design-83-600x600.jpg"
      },
      {
        "title": "住宿单元与窗外景观",
        "path": "images/projects/gm/2-view-4.webp",
        "url": "https://architecture-history.org/architects/architects/MURCUTT/OBJ/1997-1999,%20Arthur%20and%20Yvonne%20Boyd%20Art%20Centre,%20West%20Cambewarra,%20Australia.html",
        "source": "Architecture History",
        "credit": "Glenn Murcutt / Wendy Lewin / Reg Lark",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/MURCUTT/PIC/XI17.png"
      }
    ],
    "drawings": [
      {
        "title": "总平面与坡地地形",
        "path": "images/projects/gm/2-drawing-0.webp",
        "url": "https://architecture-history.org/architects/architects/MURCUTT/OBJ/1997-1999,%20Arthur%20and%20Yvonne%20Boyd%20Art%20Centre,%20West%20Cambewarra,%20Australia.html",
        "source": "Architecture History",
        "credit": "Glenn Murcutt / Wendy Lewin / Reg Lark",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/MURCUTT/PIC/XI19.png"
      },
      {
        "title": "场地放样与建筑布置",
        "path": "images/projects/gm/2-drawing-1.webp",
        "url": "https://architecture-history.org/architects/architects/MURCUTT/OBJ/1997-1999,%20Arthur%20and%20Yvonne%20Boyd%20Art%20Centre,%20West%20Cambewarra,%20Australia.html",
        "source": "Architecture History",
        "credit": "Glenn Murcutt / Wendy Lewin / Reg Lark",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/MURCUTT/PIC/XI20.png"
      },
      {
        "title": "屋面结构与采光构造手稿",
        "path": "images/projects/gm/2-drawing-2.webp",
        "url": "https://architecture-history.org/architects/architects/MURCUTT/OBJ/1997-1999,%20Arthur%20and%20Yvonne%20Boyd%20Art%20Centre,%20West%20Cambewarra,%20Australia.html",
        "source": "Architecture History",
        "credit": "Glenn Murcutt / Wendy Lewin / Reg Lark",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/MURCUTT/PIC/XI18.png"
      }
    ],
    "diagrams": [
      {
        "title": "场地与公共空间序列",
        "path": "images/projects/gm/2-study.webp",
        "url": "https://www.ozetecture.org/riversdale-boyd-education-centre",
        "source": "澳大利亚建筑基金会",
        "credit": "绿建大师 · 原理示意"
      }
    ]
  },
  "gm3": {
    "url": "https://architectureau.com/articles/simpson-lee-house/",
    "source": "ArchitectureAU · Simpson-Lee House",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "以轻型框架、架空地板、可调节围护和细致遮阳回应澳大利亚住宅的日照、风和使用变化。",
    "concept": "住宅通过开口、屏、檐和屋面形成分层皮肤，让居住者参与环境调节。",
    "green": "自然通风、可调围护和材料节制是设计意图，需区分模拟、访谈和真实运行期的能源与舒适证据。",
    "site": "住宅与林地、地形、植被和地方气候共同组织，场地调查应先于构造形式。",
    "technical": "轻型构架、滑动屏、百叶、屋面、排水、耐火、抗风和虫害防护需要按现场条件核对。",
    "photo": "images/projects/gm/3.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_simpsonleehouse.jpg?itok=zN23gL3H",
    "gallery": [
      {
        "title": "林间长廊",
        "path": "images/projects/gm/3.jpg",
        "url": "https://www.pritzkerprize.com/laureates/2002",
        "source": "普利兹克建筑奖",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_simpsonleehouse.jpg?itok=zN23gL3H"
      },
      {
        "title": "暮色中的住宅",
        "path": "images/projects/gm/3-view-1.webp",
        "url": "https://architectureau.com/articles/simpson-lee-house/",
        "source": "ArchitectureAU",
        "credit": "Richard Powers",
        "status": "已收录",
        "original": "https://media5.architecturemedia.net/site_media/media/cache/f5/7c/f57c44b1010a2f239ac7c5588ed9c5ba.jpg"
      },
      {
        "title": "起居室与庭院",
        "path": "images/projects/gm/3-view-2.webp",
        "url": "https://architectureau.com/articles/simpson-lee-house/",
        "source": "ArchitectureAU",
        "credit": "Richard Powers",
        "status": "已收录",
        "original": "https://media5.architecturemedia.net/site_media/media/cache/f0/f8/f0f88f313b004e9e142ad3338a0c9421.jpg"
      },
      {
        "title": "室内与林地",
        "path": "images/projects/gm/3-view-3.webp",
        "url": "https://architectureau.com/articles/simpson-lee-house/",
        "source": "ArchitectureAU",
        "credit": "Richard Powers",
        "status": "已收录",
        "original": "https://media4.architecturemedia.net/site_media/media/cache/b3/4c/b34c348c346ec353699e2a1282efd3e7.jpg"
      }
    ],
    "drawings": [
      {
        "title": "住宅定稿平面",
        "path": "images/projects/gm/3-drawing-0.webp",
        "url": "https://architectureau.com/articles/simpson-lee-house/",
        "source": "ArchitectureAU",
        "credit": "Glenn Murcutt · 新南威尔士州立图书馆",
        "status": "已收录",
        "original": "https://media2.architecturemedia.net/site_media/media/cache/0f/d7/0fd7442e7763ed7e24515e3815b61c9f.jpg"
      },
      {
        "title": "手绘构造节点",
        "path": "images/projects/gm/3-drawing-1.webp",
        "url": "https://architectureau.com/articles/simpson-lee-house/",
        "source": "ArchitectureAU",
        "credit": "Glenn Murcutt · 新南威尔士州立图书馆",
        "status": "已收录",
        "original": "https://media3.architecturemedia.net/site_media/media/cache/77/85/778592d44b422b886320b09828f45b40.jpg"
      }
    ]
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
    "original": "https://media2.architecturemedia.net/site_media/media/cache/37/27/3727c686e9084b5d0bf381336380d664.jpg",
    "url": "https://architectureau.com/articles/revisited-marie-short-house/",
    "source": "ArchitectureAU · Marie Short House",
    "design": "弧形屋面、连续百叶和架空地板把采光、遮阳、通风与防雨组织成可调节的住宅剖面。",
    "concept": "住宅不是封闭的恒温容器；它通过构件开合与居住者的日常操作适应季节和天气。",
    "green": "被动通风、遮阳和架空减少部分机械调节需求属于设计策略；未取得可比口径的能耗实测数据，不据此宣称零能耗或具体节能比例。",
    "site": "乡村场地的季节性降雨、地表排水、日照、风向、植被和虫害均影响架空高度与开口使用；涉及洪水风险时需以测绘和工程评估为准。",
    "technical": "轻型构造、波纹金属屋面、可调百叶和架空地板需要与防风雨、耐腐蚀、虫网、热桥及日常维护协同校核。项目经历后续调整，分析时区分初建与改造阶段。",
    "gallery": [
      {
        "title": "双屋盖与林地",
        "path": "images/projects/gm/marie-short.jpg",
        "url": "https://architectureau.com/articles/revisited-marie-short-house/",
        "source": "ArchitectureAU",
        "credit": "Brett Boardman",
        "status": "已收录",
        "original": "https://media2.architecturemedia.net/site_media/media/cache/37/27/3727c686e9084b5d0bf381336380d664.jpg"
      },
      {
        "title": "架空地板与外廊",
        "path": "images/projects/gm/4-view-1.webp",
        "url": "https://architectureau.com/articles/revisited-marie-short-house/",
        "source": "ArchitectureAU",
        "credit": "Brett Boardman",
        "status": "已收录",
        "original": "https://media3.architecturemedia.net/site_media/media/cache/70/06/7006c3cfe4a1a28e118e1ba9398cbac3.jpg"
      },
      {
        "title": "室内木结构",
        "path": "images/projects/gm/4-view-2.webp",
        "url": "https://architectureau.com/articles/revisited-marie-short-house/",
        "source": "ArchitectureAU",
        "credit": "Brett Boardman",
        "status": "已收录",
        "original": "https://media3.architecturemedia.net/site_media/media/cache/6a/ec/6aecf83ad4ae7158b74afd9007159137.jpg"
      },
      {
        "title": "可调百叶",
        "path": "images/projects/gm/4-view-3.webp",
        "url": "https://architectureau.com/articles/revisited-marie-short-house/",
        "source": "ArchitectureAU",
        "credit": "Brett Boardman",
        "status": "已收录",
        "original": "https://media3.architecturemedia.net/site_media/media/cache/63/94/6394e2f2e1b9c5545772265b674dc202.jpg"
      }
    ],
    "drawings": [
      {
        "title": "住宅扩建前后平面",
        "path": "images/projects/gm/4-drawing-0.webp",
        "url": "https://architectureau.com/articles/revisited-marie-short-house/",
        "source": "ArchitectureAU",
        "credit": "Glenn Murcutt",
        "status": "已收录",
        "original": "https://media3.architecturemedia.net/site_media/media/cache/87/cc/87cc40f03477300137c122a7777ffd9e.jpg"
      }
    ]
  },
  "gm5": {
    "url": "https://www.ozetecture.org/fredericks-white-house",
    "source": "澳大利亚建筑基金会 · Fredericks House",
    "credit": "Glenn Murcutt / The Pritzker Architecture Prize",
    "design": "以精简的住宅剖面和可调节围护处理澳大利亚气候、光线、风和家庭日常。",
    "concept": "把结构、遮阳、通风和视线设计成同一套轻型系统，减少不必要的材料和场地干预。",
    "green": "气候响应和材料节制提供低负荷方向，不能在缺少运行数据时宣称固定节能比例或无需空调。",
    "site": "场地微气候、植被、地形和生活路径决定建筑与地面的关系，落位应保留必要的生态条件。",
    "technical": "轻型屋面、可开启门窗、遮阳屏、排水、防腐、抗风、消防和维护通道需要逐项核对。",
    "photo": "images/projects/gm/5.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_frederickshouse.jpg?itok=7vYDazxN",
    "gallery": [
      {
        "title": "林地住宅正面",
        "path": "images/projects/gm/5.jpg",
        "url": "https://www.pritzkerprize.com/laureates/2002",
        "source": "普利兹克建筑奖",
        "credit": "Max Dupain",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_frederickshouse.jpg?itok=7vYDazxN"
      },
      {
        "title": "坡地与屋盖",
        "path": "images/projects/gm/5-view-1.webp",
        "url": "https://www.pritzkerprize.com/laureates/2002",
        "source": "普利兹克建筑奖",
        "credit": "Max Dupain",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/murcutt_frederickshouse2.jpg?itok=TVOghDHs"
      }
    ],
    "drawings": [],
    "diagrams": [
      {
        "title": "双体量与错位布置",
        "path": "images/projects/gm/5-study.webp",
        "url": "https://www.ozetecture.org/fredericks-white-house",
        "source": "澳大利亚建筑基金会",
        "credit": "绿建大师 · 原理示意"
      }
    ]
  },
  "nf0": {
    "url": "https://www.archweb.com/architetture/willis-faber-dumas-headquarters/",
    "source": "Archweb · Willis Faber & Dumas",
    "credit": "Foster + Partners",
    "design": "以连续玻璃立面贴合不规则街廓，组织开敞办公、屋顶花园和员工公共设施。",
    "concept": "立面既是城市界面也是办公环境边界，屋顶和泳池将福利、景观和微气候纳入总部设计。",
    "green": "早期玻璃幕墙与屋顶花园提供采光、视线和公共性，今天复制时必须重新计算热工、眩光、遮阳和运行能耗。",
    "site": "建筑嵌入伊普斯威奇城市街廓，街道界面、入口、屋顶空间和公共交通共同决定建筑开放性。",
    "technical": "三层玻璃幕墙、遮阳、屋顶花园、泳池、机电和历史建筑维护需要核对热桥、结露、荷载和更新路径。",
    "photo": "images/projects/nf/0.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/foster_willisfaberdumas.jpg?itok=a8rsFI0q",
    "gallery": [
      {
        "title": "玻璃街角夜景",
        "path": "images/projects/nf/0.jpg",
        "url": "https://www.pritzkerprize.com/laureates/1999",
        "source": "普利兹克建筑奖",
        "credit": "Ken Kirkwood",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/foster_willisfaberdumas.jpg?itok=a8rsFI0q"
      },
      {
        "title": "施工现场",
        "path": "images/projects/nf/0-view-1.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB11.jpg"
      },
      {
        "title": "中庭结构模型",
        "path": "images/projects/nf/0-view-2.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB001.jpg"
      },
      {
        "title": "街区模型",
        "path": "images/projects/nf/0-view-3.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB002.jpg"
      },
      {
        "title": "中庭与扶梯",
        "path": "images/projects/nf/0-view-4.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB03.jpg"
      },
      {
        "title": "屋顶草坪",
        "path": "images/projects/nf/0-view-5.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB05.jpg"
      },
      {
        "title": "楼板施工",
        "path": "images/projects/nf/0-view-6.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB07.jpg"
      }
    ],
    "drawings": [
      {
        "title": "楼层平面与街道关系",
        "path": "images/projects/nf/0-drawing-2.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB005.jpg"
      },
      {
        "title": "楼层分解轴测",
        "path": "images/projects/nf/0-drawing-3.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB011.jpg"
      },
      {
        "title": "玻璃幕墙连接构造",
        "path": "images/projects/nf/0-drawing-4.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB010.jpg"
      },
      {
        "title": "办公空间剖切透视",
        "path": "images/projects/nf/0-drawing-5.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB008.jpg"
      },
      {
        "title": "弧形幕墙节点手稿",
        "path": "images/projects/nf/0-drawing-6.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB009.jpg"
      },
      {
        "title": "总平面、楼层平面与剖面（资料汇绘）",
        "path": "images/projects/nf/0-drawing-0.webp",
        "url": "https://www.archweb.com/cad-dwg/willis-faber-dumas-headquarters-dwg/",
        "source": "Archweb",
        "credit": "Archweb · 资料汇绘",
        "status": "已收录",
        "original": "https://www.archweb.com/wp-content/uploads/2023/11/Willis-Faber-e-Dumas_dwg.jpg"
      },
      {
        "title": "中庭与扶梯手绘透视",
        "path": "images/projects/nf/0-drawing-1.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1975,%20Willis%20Building,%20Ipswich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/WB006.jpg"
      }
    ],
    "drawingLabel": "项目图纸与设计草图"
  },
  "nf1": {
    "url": "https://sainsburymuseum.com/about-us/",
    "source": "Sainsbury Museum · Sainsbury Centre for Visual Arts",
    "credit": "Foster + Partners",
    "design": "用焊接钢管桁架和轻型围护形成可变展陈的大跨度文化建筑，并保留未来扩建能力。",
    "concept": "把结构、设备和展陈变化写进可生长的建筑框架，延长文化建筑的适用寿命。",
    "green": "可改造结构有助于减少未来拆除和重建，玻璃大厅的得热、眩光和展品照度需要与展陈运行分别核验。",
    "site": "建筑与东英吉利大学校园、景观和步行系统相连，扩建预留和公共到达关系是场地重点。",
    "technical": "焊接钢管桁架、玻璃围护、夹板外包、展陈机电和扩建接口需核对防火、热工、维护和替换。",
    "photo": "images/projects/nf/1.jpg",
    "original": "https://scva-sainsburymuseum-images.s3.eu-west-2.amazonaws.com/wp-content/uploads/2019/10/06122329/Sainsbury_Centre_East_End_photo_Richard_Bryant1-1024x702.jpg",
    "gallery": [
      {
        "title": "东端外观",
        "path": "images/projects/nf/1.jpg",
        "url": "https://sainsburymuseum.com/about-us/",
        "source": "Sainsbury Museum",
        "credit": "Richard Bryant",
        "status": "已收录",
        "original": "https://scva-sainsburymuseum-images.s3.eu-west-2.amazonaws.com/wp-content/uploads/2019/10/06122329/Sainsbury_Centre_East_End_photo_Richard_Bryant1-1024x702.jpg"
      },
      {
        "title": "面向草坪的端立面",
        "path": "images/projects/nf/1-view-1.webp",
        "url": "https://www.pritzkerprize.com/laureates/1999",
        "source": "普利兹克建筑奖",
        "credit": "Ken Kirkwood",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/foster_sainsburycentervisarts.jpg?itok=A4OtHuGC"
      },
      {
        "title": "室内与斜撑",
        "path": "images/projects/nf/1-view-2.webp",
        "url": "https://sainsburymuseum.com/about-us/",
        "source": "Sainsbury Museum",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://scva-sainsburymuseum-images.s3.eu-west-2.amazonaws.com/wp-content/uploads/2019/10/06122324/19005-4001-1024x683.jpg"
      },
      {
        "title": "临窗展廊",
        "path": "images/projects/nf/1-view-3.webp",
        "url": "https://www.archdaily.com/312783/norman-fosters-sainsbury-centre-listed",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/55f1/86a8/99e9/ba5d/f800/0010/large_jpg/6836105428_1498dbb7e9_c.jpg?1441891982"
      },
      {
        "title": "采光带与设备空间",
        "path": "images/projects/nf/1-view-4.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC11.jpg"
      },
      {
        "title": "屋盖钢桁架施工",
        "path": "images/projects/nf/1-view-5.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC17.jpg"
      },
      {
        "title": "屋面板与构架",
        "path": "images/projects/nf/1-view-6.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC13.jpg"
      },
      {
        "title": "墙面与屋面转角样段",
        "path": "images/projects/nf/1-view-7.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC002.jpg"
      }
    ],
    "drawings": [
      {
        "title": "建筑与场地鸟瞰图",
        "path": "images/projects/nf/1-drawing-2.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC014.jpg"
      },
      {
        "title": "主馆与扩建部分剖切轴测",
        "path": "images/projects/nf/1-drawing-3.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC017.jpg"
      },
      {
        "title": "展厅与地下层横剖面",
        "path": "images/projects/nf/1-drawing-4.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC006.jpg"
      },
      {
        "title": "建筑与场地长剖面",
        "path": "images/projects/nf/1-drawing-5.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC012.jpg"
      },
      {
        "title": "桁架与围护剖透视",
        "path": "images/projects/nf/1-drawing-6.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC010.jpg"
      },
      {
        "title": "自然采光与设备夹层设计草图",
        "path": "images/projects/nf/1-drawing-7.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC007.jpg"
      },
      {
        "title": "扩建部分斜窗剖面",
        "path": "images/projects/nf/1-drawing-8.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC015.jpg"
      },
      {
        "title": "坡地与地下展厅剖面",
        "path": "images/projects/nf/1-drawing-9.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC016.jpg"
      },
      {
        "title": "弧形采光带设计草图",
        "path": "images/projects/nf/1-drawing-10.webp",
        "url": "https://architecture-history.org/architects/architects/FOSTER/OBJ/1978,%20Sainsbury%20Centre%20for%20Visual%20Arts,%20Norwich,%20UK.html",
        "source": "Architecture History",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://architecture-history.org/architects/architects/FOSTER/PIC/SC018.jpg"
      }
    ],
    "drawingLabel": "建筑图纸与设计草图",
    "maps": [
      {
        "title": "首层与夹层导览",
        "path": "images/projects/nf/1-drawing-0.webp",
        "url": "https://scva-sainsburymuseum-images.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/11/Sainsbury_Museum_Map.pdf#page=2",
        "source": "Sainsbury Museum",
        "credit": "Sainsbury Museum",
        "status": "已收录",
        "original": "https://scva-sainsburymuseum-images.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/11/Sainsbury_Museum_Map.pdf#page=2"
      },
      {
        "title": "下层导览",
        "path": "images/projects/nf/1-drawing-1.webp",
        "url": "https://scva-sainsburymuseum-images.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/11/Sainsbury_Museum_Map.pdf#page=2",
        "source": "Sainsbury Museum",
        "credit": "Sainsbury Museum",
        "status": "已收录",
        "original": "https://scva-sainsburymuseum-images.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/11/Sainsbury_Museum_Map.pdf#page=2"
      }
    ]
  },
  "nf2": {
    "url": "https://www.commerzbank.de/group/what-drives-us/commerzbank-as-a-company/2023-commerzbank-tower.html",
    "source": "Commerzbank · Commerzbank Tower",
    "credit": "Foster + Partners",
    "design": "以三角形平面、通高中庭和螺旋空中花园改善高层办公的采光、通风和公共交流。",
    "concept": "把空中花园做成竖向环境基础设施，而不是把绿化作为表面附加物。",
    "green": "双层立面、空中花园和可开启面板构成自然通风策略，85% 自然通风和能耗减半等数字需按项目方口径注明并寻找运行数据。",
    "site": "法兰克福城市核心区的风环境、邻栋距离、公共交通和高层维护条件决定空中花园与幕墙运行。",
    "technical": "双层幕墙空腔、花园荷载、消防分隔、排烟、灌溉、可开启构件和清洁维护是关键节点。",
    "photo": "images/projects/nf/2.jpg",
    "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/CommerzbankHQFrankfurtGermany.jpg?itok=n8wK9M0L",
    "gallery": [
      {
        "title": "城市街道与塔楼",
        "path": "images/projects/nf/2.jpg",
        "url": "https://www.pritzkerprize.com/laureates/1999",
        "source": "普利兹克建筑奖",
        "credit": "Ian Lambot",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/CommerzbankHQFrankfurtGermany.jpg?itok=n8wK9M0L"
      },
      {
        "title": "双层表皮顶部",
        "path": "images/projects/nf/2-view-1.webp",
        "url": "https://www.commerzbank.de/group/what-drives-us/commerzbank-as-a-company/2023-commerzbank-tower.html",
        "source": "Commerzbank",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://www.commerzbank.de/konzern/was-uns-bewegt/2023-artikelmedien/hochhaus_res_1920x823.jpg"
      },
      {
        "title": "中庭玻璃顶",
        "path": "images/projects/nf/2-view-2.webp",
        "url": "https://www.skyscrapercenter.com/building/commerzbank-tower/780",
        "source": "The Skyscraper Center",
        "credit": "Steven Henry",
        "status": "已收录",
        "original": "https://s3.amazonaws.com/images.skyscrapercenter.com/thumbs/23484_500x650.jpg"
      },
      {
        "title": "大厅内景",
        "path": "images/projects/nf/2-view-3.webp",
        "url": "https://www.skyscrapercenter.com/building/commerzbank-tower/780",
        "source": "The Skyscraper Center",
        "credit": "Daniel Safarik",
        "status": "已收录",
        "original": "https://s3.amazonaws.com/images.skyscrapercenter.com/thumbs/74264_500x650.jpg"
      }
    ],
    "drawings": [],
    "diagrams": [
      {
        "title": "三角平面与空中花园",
        "path": "images/projects/nf/2-study.webp",
        "url": "https://www.commerzbank.de/group/what-drives-us/commerzbank-as-a-company/2023-commerzbank-tower.html",
        "source": "Commerzbank",
        "credit": "绿建大师 · 原理示意"
      }
    ]
  },
  "nf3": {
    "url": "https://www.archdaily.com/775601/ad-classics-new-german-parliament-reichstag-foster-plus-partners",
    "source": "ArchDaily · Reichstag Building",
    "credit": "Foster + Partners",
    "design": "在保留 19 世纪议会建筑的基础上，用玻璃穹顶、反射系统和能源改造重建公共象征。",
    "concept": "将既有建筑改造、公众参观、自然光和能源系统放进同一个历史建筑更新框架。",
    "green": "穹顶采光、拔风、热回收和热电联产构成环境策略，CO₂ 减排比例必须注明基准年、能源边界和官方口径。",
    "site": "议会建筑的公共入口、安保、访客流线、历史保护和城市地标性共同决定穹顶与内部组织。",
    "technical": "保留结构、玻璃穹顶、反射锥体、热回收、烟控、消防和访客交通需要通过改造工程协同。",
    "photo": "images/projects/nf/3.jpg",
    "original": "https://images.adsttc.com/media/images/5624/75d3/e58e/cec3/c400/0352/large_jpg/Berlin_reichstag_west_panorama_2.jpg?1445230008",
    "gallery": [
      {
        "title": "西侧主立面",
        "path": "images/projects/nf/3.jpg",
        "url": "https://www.archdaily.com/775601/ad-classics-new-german-parliament-reichstag-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5624/75d3/e58e/cec3/c400/0352/large_jpg/Berlin_reichstag_west_panorama_2.jpg?1445230008"
      },
      {
        "title": "穹顶内的螺旋坡道",
        "path": "images/projects/nf/3-view-1.webp",
        "url": "https://www.pritzkerprize.com/laureates/1999",
        "source": "普利兹克建筑奖",
        "credit": "Nigel Young",
        "status": "已收录",
        "original": "https://www.pritzkerprize.com/sites/default/files/styles/max_1300x1300/public/images/works/GermanyParliament2.jpg?itok=mdtiHQeb"
      },
      {
        "title": "穹顶夜景",
        "path": "images/projects/nf/3-view-2.webp",
        "url": "https://www.archdaily.com/775601/ad-classics-new-german-parliament-reichstag-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5624/7602/e58e/ce6d/4400/034b/large_jpg/Reichstag_Dome_at_night.jpg?1445230067"
      },
      {
        "title": "螺旋步道与玻璃穹顶",
        "path": "images/projects/nf/3-view-3.webp",
        "url": "https://www.archdaily.com/775601/ad-classics-new-german-parliament-reichstag-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5624/75a8/e58e/cec3/c400/0351/large_jpg/flickr_user_oh-berlin.jpg?1445229977"
      }
    ],
    "drawings": [
      {
        "title": "建筑平面",
        "path": "images/projects/nf/3-drawing-0.webp",
        "url": "https://www.archdaily.com/775601/ad-classics-new-german-parliament-reichstag-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5624/756d/e58e/cec3/c400/034f/large_jpg/plan.jpg?1445229928"
      },
      {
        "title": "议事厅与穹顶剖面",
        "path": "images/projects/nf/3-drawing-1.webp",
        "url": "https://www.archdaily.com/775601/ad-classics-new-german-parliament-reichstag-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5624/7581/e58e/ce6d/4400/0349/large_jpg/section.jpg?1445229949"
      },
      {
        "title": "穹顶结构剖面",
        "path": "images/projects/nf/3-drawing-2.webp",
        "url": "https://www.archdaily.com/775601/ad-classics-new-german-parliament-reichstag-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5624/7577/e58e/ce6d/4400/0348/large_jpg/dome_section.jpg?1445229938"
      }
    ]
  },
  "nf4": {
    "url": "https://www.archdaily.com/928285/30-st-mary-axe-tower-foster-plus-partners",
    "source": "ArchDaily · 30 St Mary Axe",
    "credit": "Foster + Partners",
    "design": "以六边形平面、螺旋中庭和双层幕墙构成高层办公的通风、采光和城市形体系统。",
    "concept": "把中庭与建筑形体当作通风基础设施，使用自然通风时段并保留机械系统兜底。",
    "green": "自然通风、双层幕墙和太阳得热控制具有节能潜力，公开宣传的节能比例需要和实际运行数据分开。",
    "site": "伦敦核心区的风压、噪声、污染、邻栋距离和街道公共空间决定开口与中庭运行边界。",
    "technical": "双层幕墙空腔、风压、噪声、消防分区、烟控、可开启面板和清洁维护需要专项复核。",
    "photo": "images/projects/nf/4.jpg",
    "original": "https://arquitecturaviva.com/assets/uploads/obras/39991/av_imagen.webp?h=47e63409",
    "gallery": [
      {
        "title": "伦敦天际线",
        "path": "images/projects/nf/4.jpg",
        "url": "https://arquitecturaviva.com/works/torre-30-st-mary-axe-6",
        "source": "Arquitectura Viva",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/39991/av_imagen.webp?h=47e63409"
      },
      {
        "title": "入口与斜交网格",
        "path": "images/projects/nf/4-view-1.webp",
        "url": "https://www.archdaily.com/928285/30-st-mary-axe-tower-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5dca/bc13/3312/fd0a/c900/001a/large_jpg/1004_FP345733_indesign.jpg?1573567495"
      },
      {
        "title": "穹顶内景",
        "path": "images/projects/nf/4-view-2.webp",
        "url": "https://www.archdaily.com/928285/30-st-mary-axe-tower-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5dca/bcbc/3312/fd75/1400/0006/large_jpg/1004_FP151650_indesign.jpg?1573567665"
      },
      {
        "title": "塔楼夜景",
        "path": "images/projects/nf/4-view-3.webp",
        "url": "https://www.archdaily.com/928285/30-st-mary-axe-tower-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5dca/bcac/3312/fd0a/c900/0021/large_jpg/1004_FP159051_indesign.jpg?1573567648"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/nf/4-drawing-0.webp",
        "url": "https://www.archdaily.com/928285/30-st-mary-axe-tower-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5dca/c580/3312/fd0a/c900/0036/large_jpg/1004_FP244458.jpg?1573569898"
      },
      {
        "title": "办公层平面",
        "path": "images/projects/nf/4-drawing-1.webp",
        "url": "https://www.archdaily.com/928285/30-st-mary-axe-tower-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5dca/c5ee/3312/fd75/1400/002d/large_jpg/1004_FP244412.jpg?1573570001"
      },
      {
        "title": "建筑剖面",
        "path": "images/projects/nf/4-drawing-2.webp",
        "url": "https://www.archdaily.com/928285/30-st-mary-axe-tower-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5dca/c37e/3312/fd75/1400/0029/large_jpg/1004_FP469753.jpg?1573569397"
      },
      {
        "title": "平面变化",
        "path": "images/projects/nf/4-drawing-3.webp",
        "url": "https://arquitecturaviva.com/works/torre-30-st-mary-axe-6",
        "source": "Arquitectura Viva",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/39991/av_medium__av_109736.webp?h=47e63409"
      },
      {
        "title": "表皮节点",
        "path": "images/projects/nf/4-drawing-4.webp",
        "url": "https://arquitecturaviva.com/works/torre-30-st-mary-axe-6",
        "source": "Arquitectura Viva",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/39991/av_medium__av_109734.webp?h=47e63409"
      },
      {
        "title": "通风示意",
        "path": "images/projects/nf/4-drawing-5.webp",
        "url": "https://arquitecturaviva.com/works/torre-30-st-mary-axe-6",
        "source": "Arquitectura Viva",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://arquitecturaviva.com/assets/uploads/obras/39991/av_medium__av_109730.webp?h=47e63409"
      }
    ]
  },
  "nf5": {
    "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
    "source": "ArchDaily · Bloomberg European Headquarters",
    "credit": "Foster + Partners",
    "design": "以铜质遮阳鳍片、花瓣状冷吊顶、置换通风、热电联产和雨水系统组织深进深办公。",
    "concept": "将立面遮阳、辐射冷却、空气组织和使用者舒适整合到一个高密度办公系统。",
    "green": "项目资料提到 BREEAM Outstanding、雨水和能源策略，认证得分与实际计量能耗、节水和舒适表现必须分开。",
    "site": "伦敦城市核心区的步行街巷、公共交通、两栋建筑连接和屋面设备维护共同形成场地条件。",
    "technical": "铜叶片、冷吊顶、置换通风、热电联产、雨水、声学、消防和控制系统需要联合调试。",
    "photo": "images/projects/nf/5.jpg",
    "original": "https://images.adsttc.com/media/images/59ef/7112/b22e/3864/9800/0397/large_jpg/1942_FP631875.jpg?1508864235",
    "gallery": [
      {
        "title": "沿街立面",
        "path": "images/projects/nf/5.jpg",
        "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Nigel Young / Aaron Hargreaves",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/59ef/7112/b22e/3864/9800/0397/large_jpg/1942_FP631875.jpg?1508864235"
      },
      {
        "title": "中央坡道",
        "path": "images/projects/nf/5-view-1.webp",
        "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/59ef/7522/b22e/3864/9800/03aa/large_jpg/1942_FP631887.jpg?1508865281"
      },
      {
        "title": "立面铜翼",
        "path": "images/projects/nf/5-view-2.webp",
        "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/59ef/6f6d/b22e/383b/6b00/01dd/large_jpg/1942_FP631866.jpg?1508863813"
      },
      {
        "title": "会议厅",
        "path": "images/projects/nf/5-view-3.webp",
        "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/59ef/75dd/b22e/3864/9800/03ac/large_jpg/1942_FP631891.jpg?1508865458"
      }
    ],
    "drawings": [
      {
        "title": "立面设计",
        "path": "images/projects/nf/5-drawing-0.webp",
        "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/59ef/73dd/b22e/383b/6b00/01ee/large_jpg/1942_FP631852.jpg?1508864985"
      },
      {
        "title": "幕墙节点",
        "path": "images/projects/nf/5-drawing-1.webp",
        "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/59ef/73ff/b22e/3864/9800/03a5/large_jpg/1942_FP626233.jpg?1508865017"
      },
      {
        "title": "吊顶单元",
        "path": "images/projects/nf/5-drawing-2.webp",
        "url": "https://www.archdaily.com/882263/bloombergs-european-hq-foster-plus-partners",
        "source": "ArchDaily",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/59ef/7430/b22e/383b/6b00/01f2/large_jpg/P08193_FP427479.jpg?1508865062"
      },
      {
        "title": "通风路径剖透视",
        "path": "images/projects/nf/5-drawing-3.webp",
        "url": "https://www.cibsejournal.com/case-studies/designing-a-natural-ventilation-strategy-for-bloombergs-central-london-hq/",
        "source": "CIBSE Journal",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://www.cibsejournal.com/wp-content/uploads/2017/11/1942_FP634613.jpg"
      },
      {
        "title": "气流分析",
        "path": "images/projects/nf/5-drawing-4.webp",
        "url": "https://www.cibsejournal.com/case-studies/designing-a-natural-ventilation-strategy-for-bloombergs-central-london-hq/",
        "source": "CIBSE Journal",
        "credit": "Foster + Partners",
        "status": "已收录",
        "original": "https://www.cibsejournal.com/wp-content/uploads/2017/11/1942_FP634614.jpg"
      }
    ],
    "drawingLabel": "设计图与分析图"
  },
  "fk0": {
    "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
    "source": "ArchDaily / Kéré Architecture / Aga Khan Award",
    "credit": "Kéré Architecture / ArchDaily",
    "design": "用压制黏土砖、抬高金属屋面和开孔天花为高温乡村教室建立低技术的遮阳与排热系统。",
    "concept": "把社区参与、当地材料和教育空间结合成可由当地劳动力维护的学校原型。",
    "green": "双层屋面和自然通风有助于降低机械制冷需求，室温、能耗和舒适性仍需按季节、人数和维护状态实测。",
    "site": "村庄路径、树荫、雨季排水、学生到达和公共活动决定校舍与场地的关系。",
    "technical": "土砖配比、出檐、勒脚、屋面通风层、连接件、排水、防雨和后续修补是主要技术重点。",
    "photo": "images/projects/fk/0.jpg",
    "original": "https://images.adsttc.com/media/images/5717/e9b9/e58e/ce07/4f00/032c/large_jpg/2__Erik-Jan_Ouwerkerk.jpg?1461184918",
    "gallery": [
      {
        "title": "教室外观",
        "path": "images/projects/fk/0.jpg",
        "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
        "source": "ArchDaily",
        "credit": "Erik-Jan Ouwerkerk",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5717/e9b9/e58e/ce07/4f00/032c/large_jpg/2__Erik-Jan_Ouwerkerk.jpg?1461184918"
      },
      {
        "title": "屋檐下的学生",
        "path": "images/projects/fk/0-view-1.webp",
        "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
        "source": "ArchDaily",
        "credit": "Erik-Jan Ouwerkerk",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5717/e992/e58e/ce9e/0b00/0138/large_jpg/1__Erik-Jan_Ouwerkerk.jpg?1461184881"
      },
      {
        "title": "山墙与架空屋面",
        "path": "images/projects/fk/0-view-2.webp",
        "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
        "source": "ArchDaily",
        "credit": "Erik-Jan Ouwerkerk",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5717/ea21/e58e/ce07/4f00/032e/large_jpg/4__Erik-Jan_Ouwerkerk_.jpg?1461185024"
      },
      {
        "title": "教室内景",
        "path": "images/projects/fk/0-view-3.webp",
        "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
        "source": "ArchDaily",
        "credit": "Erik-Jan Ouwerkerk",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5717/e9fb/e58e/ce9e/0b00/0139/large_jpg/3__Erik-Jan_Ouwerkerk.jpg?1461184986"
      }
    ],
    "drawings": [
      {
        "title": "教室平面",
        "path": "images/projects/fk/0-drawing-0.webp",
        "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
        "source": "ArchDaily",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5717/eaea/e58e/ce07/4f00/033b/large_jpg/01_PRIMARY_SCHOOL_A4_PLAN_1-200.jpg?1461185239"
      },
      {
        "title": "纵剖面与横剖面",
        "path": "images/projects/fk/0-drawing-1.webp",
        "url": "https://www.archdaily.com/785955/primary-school-in-gando-kere-architecture",
        "source": "ArchDaily",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://images.adsttc.com/media/images/5717/ead2/e58e/ce07/4f00/033a/large_jpg/01_PRIMARY_SCHOOL_A4_SECTION_1-200.jpg?1461185217"
      }
    ]
  },
  "fk1": {
    "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
    "source": "Kéré Architecture / Centre for Health and Social Welfare",
    "credit": "Kéré Architecture",
    "design": "以庭院、低窗、红土材料和檐口组织乡村医疗空间的候诊、隐私和通风。",
    "concept": "用空间缓冲改善患者体验，同时明确医疗建筑对洁污分流、感染控制和设备环境的要求。",
    "green": "庭院遮阳和自然通风可作为公共候诊空间的被动策略，不能替代必要的过滤、压力和机械系统。",
    "site": "洁污流线、救护到达、庭院边界、遮阳和雨水排放共同决定医疗场地组织。",
    "technical": "低窗、檐口、排水、材料耐久、机械过滤、压力控制、消防和维护路径需要由医疗专业协同核对。",
    "photo": "images/projects/fk/1.jpg",
    "original": "https://kerearchitecture-17f76.kxcdn.com/1b6c746d-b153-48ae-a76f-dc981f141d86/TheCentredeSanteetdePromotionSocialeattheOperaVillage_KereArchitecture_PhotobyErik-JanOuwerkerk.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4256%2C2832%2C0%2C0",
    "gallery": [
      {
        "title": "林间建筑外观",
        "path": "images/projects/fk/1.jpg",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Erik-Jan Ouwerkerk",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1b6c746d-b153-48ae-a76f-dc981f141d86/TheCentredeSanteetdePromotionSocialeattheOperaVillage_KereArchitecture_PhotobyErik-JanOuwerkerk.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4256%2C2832%2C0%2C0"
      },
      {
        "title": "建筑与场地",
        "path": "images/projects/fk/1-view-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Daniel Schwartz",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/e5e23d06-6f1f-453c-bc21-64a13c932b3e/OverviewoftheCentreforHealthandSocialWelfare_PhotobyDanielSchwartz.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4000%2C2667%2C0%2C0"
      },
      {
        "title": "庭院内景",
        "path": "images/projects/fk/1-view-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1b6c746d-b153-48ae-a76f-dc981f141d86/CourtyardoftheCentredeSanteetdePromotionSocialeattheOperaVillage_PhotobyKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=3504%2C2336%2C0%2C0"
      },
      {
        "title": "病房内景",
        "path": "images/projects/fk/1-view-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Erik-Jan Ouwerkerk",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1b6c746d-b153-48ae-a76f-dc981f141d86/InteriorofpatientroomattheCentredeSanteetdePromotionSociale_KereArchitecture_PhotobyErik-JanOuwerkerk.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4256%2C2832%2C0%2C0"
      }
    ],
    "drawings": [
      {
        "title": "建筑平面",
        "path": "images/projects/fk/1-drawing-0.webp",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1b6c746d-b153-48ae-a76f-dc981f141d86/CentredeSanteetdePromotionSocialeattheOperaVillage_KereArchitecture_Plan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1694%2C1180%2C0%2C0"
      },
      {
        "title": "建筑剖面",
        "path": "images/projects/fk/1-drawing-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1b6c746d-b153-48ae-a76f-dc981f141d86/CentredeSanteetdePromotionSocialeattheOperaVillage_KereArchitecture_Section.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1545%2C948%2C0%2C0"
      },
      {
        "title": "分解轴测",
        "path": "images/projects/fk/1-drawing-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/a1ef3b47-8c12-4cf1-bcbe-a344aa1ce768/ExplodedmodelofCentredeSanteetderPromotionSociale_KereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4865%2C3237%2C0%2C0"
      },
      {
        "title": "气候响应示意",
        "path": "images/projects/fk/1-drawing-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/centre-for-health-and-social-welfare",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1b6c746d-b153-48ae-a76f-dc981f141d86/CentredeSanteetdePromotionSocialeattheOperaVillage_KereArchitecture_ClimateDiagram.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1781%2C558%2C0%2C0"
      }
    ]
  },
  "fk2": {
    "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
    "source": "Kéré Architecture / Lycée Schorge",
    "credit": "Kéré Architecture",
    "design": "以红土石墙、桉木格栅、风塔和庭院组织大规模中学的遮阳、热容量和集会空间。",
    "concept": "重复的教室模块围绕公共庭院展开，扩建、教学和社交共享同一空间结构。",
    "green": "热容量、遮阳和自然通风具有被动调节潜力，风塔效果、格栅积尘和教室舒适应通过模拟与实测核验。",
    "site": "庭院、集会空间、风沙、雨季排水和学生流线共同决定校园模块的方向和间距。",
    "technical": "石墙、木格栅、风塔、采光、排水、抗风、清洁和节点耐久是主要技术问题。",
    "photo": "images/projects/fk/2.jpg",
    "original": "https://kerearchitecture-17f76.kxcdn.com/c77b44a5-fc99-460a-a2c3-815fa555c792/CourtyardofLyceeSchorge_PhotobyKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=5879%2C3960%2C0%2C0",
    "gallery": [
      {
        "title": "校园内院",
        "path": "images/projects/fk/2.jpg",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/c77b44a5-fc99-460a-a2c3-815fa555c792/CourtyardofLyceeSchorge_PhotobyKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=5879%2C3960%2C0%2C0"
      },
      {
        "title": "校园鸟瞰",
        "path": "images/projects/fk/2-view-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Iwan Baan",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/c77b44a5-fc99-460a-a2c3-815fa555c792/Birds-eyeviewofLyceeSchorge_KereArchitecture_PhotobyIwanBaan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=6000%2C4000%2C0%2C0"
      },
      {
        "title": "课堂",
        "path": "images/projects/fk/2-view-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/c77b44a5-fc99-460a-a2c3-815fa555c792/StudentsinalessonatLyceeSchorge_PhotobyKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=5896%2C3931%2C0%2C0"
      },
      {
        "title": "外廊与遮阳",
        "path": "images/projects/fk/2-view-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Iwan Baan",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/c77b44a5-fc99-460a-a2c3-815fa555c792/OutsidecladdingatLyceeSchorge_KereArchitecture_PhotobyIwanBaan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=6000%2C4000%2C0%2C0"
      }
    ],
    "drawings": [
      {
        "title": "校舍平面",
        "path": "images/projects/fk/2-drawing-0.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/d20d960e-41c1-4f49-8b28-d2c1b08eb7ee/LyceeSchorge_KereArchitecture_Plan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1194%2C930%2C0%2C0"
      },
      {
        "title": "建筑立面",
        "path": "images/projects/fk/2-drawing-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/c77b44a5-fc99-460a-a2c3-815fa555c792/LyceeSchorge_KereArchitecture_Elevation.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1694%2C356%2C0%2C0"
      },
      {
        "title": "通风与屋面剖透视",
        "path": "images/projects/fk/2-drawing-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/c77b44a5-fc99-460a-a2c3-815fa555c792/LyceeSchorge_KereArchitecture_Climatediagram.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1572%2C1163%2C0%2C0"
      },
      {
        "title": "窗户构造",
        "path": "images/projects/fk/2-drawing-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/68001d7f-08be-447e-b42b-cf358fae80be/LyceeSchorge_KereArchitecture_Window.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=724%2C1054%2C0%2C0"
      },
      {
        "title": "校舍分解轴测",
        "path": "images/projects/fk/2-drawing-4.webp",
        "url": "https://www.kerearchitecture.com/work/building/lycee-schorge",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/95114822-8064-48e8-98f1-ddfc9527a03b/LyceeSchorge_KereArchitecture_ExplodedAxonometry2.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=798%2C1159%2C78%2C0"
      }
    ]
  },
  "fk3": {
    "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
    "source": "Kéré Architecture · Serpentine Pavilion",
    "credit": "Kéré Architecture / Serpentine Galleries",
    "design": "用木构墙体、分离屋顶、遮蔽和集水构成伦敦公园中的临时公共空间。",
    "concept": "把结构、雨水、遮阳和公共活动组织成一套可感知的气候装置。",
    "green": "可拆装和集水具有循环设计潜力，四个月临时使用期的经验不能直接外推永久建筑，构件去向需有记录。",
    "site": "公园树木、地面排水、临时无障碍、风雨和人流决定展亭的落位和开放边界。",
    "technical": "木构连接、漏斗排水、抗风、临时基础、消防、拆装顺序和构件储运需要完整记录。",
    "photo": "images/projects/fk/3.jpg",
    "original": "https://kerearchitecture-17f76.kxcdn.com/6950003e-2b34-498a-92a7-1c3854d4d969/SerpentinePavilionatnight_KereArchitecture_PhotobyIwanBaan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=6000%2C4000%2C0%2C0",
    "gallery": [
      {
        "title": "展亭夜景",
        "path": "images/projects/fk/3.jpg",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Iwan Baan",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/6950003e-2b34-498a-92a7-1c3854d4d969/SerpentinePavilionatnight_KereArchitecture_PhotobyIwanBaan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=6000%2C4000%2C0%2C0"
      },
      {
        "title": "主入口",
        "path": "images/projects/fk/3-view-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Iwan Baan",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/7050ddeb-d04b-472b-82d0-0c99dcce42ae/EntranceoftheSerpentinePavilion_KereArchitecture_PhotobyIwanBaan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=6000%2C4000%2C0%2C0"
      },
      {
        "title": "展亭内景",
        "path": "images/projects/fk/3-view-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Iwan Baan",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/fae08fd9-a47a-41c6-811a-6688aed79068/InterioroftheSerpentinePavilion_KereArchitecture_PhotobyIwanBaan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=6000%2C4000%2C0%2C0"
      },
      {
        "title": "屋顶鸟瞰",
        "path": "images/projects/fk/3-view-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Iwan Baan",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/7c6d9ce0-a72b-4f82-a160-19f8ef3fbec4/Birds-eyeviewoftheSerpentinePavilion_KereArchitecture_PhotobyIwanBaan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=5659%2C3683%2C0%2C0"
      }
    ],
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/fk/3-drawing-0.webp",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/ad8c52af-2222-4565-81d0-cedfe6d2530d/SerpentinePavilion_KereArchitecture_SitePlan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1694%2C1180%2C0%2C0"
      },
      {
        "title": "屋顶平面",
        "path": "images/projects/fk/3-drawing-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/7c6d9ce0-a72b-4f82-a160-19f8ef3fbec4/SerpentinePavilion_KereArchitecture_roofplan.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1694%2C1180%2C0%2C0"
      },
      {
        "title": "剖面",
        "path": "images/projects/fk/3-drawing-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/ad8c52af-2222-4565-81d0-cedfe6d2530d/SerpentinePavilion_KereArchitecture_Section.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1694%2C731%2C0%2C0"
      },
      {
        "title": "分解轴测",
        "path": "images/projects/fk/3-drawing-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/serpentine-pavilion",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/f7cef1a7-cc43-436f-8bdb-20fcdee0d7f7/SerpentinePavilion_KereArchitecture_Explodedaxonometry.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1056%2C1340%2C0%2C0"
      }
    ]
  },
  "fk4": {
    "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
    "source": "谷德设计网 · 布基纳理工学院",
    "credit": "Kéré Architecture",
    "design": "以重复教室模块、错列体量和庭院组织高等教育校园，并用现场浇筑黏土推进本地材料的规模化使用。",
    "concept": "把模板、教学单元、庭院和校园扩建结合起来，使建造方法与空间模块相互支持。",
    "green": "屋面雨水储存并用于校园灌溉属于项目策略，洪泛区景观、蓄水量、材料耐久和运行表现需要继续核验。",
    "site": "洪泛区、校园庭院、雨水路径、芒果园、学生公共空间和分期建设共同决定总体布局。",
    "technical": "现场浇筑黏土、可重复模板、桉木构件、屋面排水、地下蓄水、防水和维护节点需要试验与施工记录。",
    "photo": "images/projects/fk/under-roof.jpg",
    "original": "https://aka.doubaocdn.com/s/0Vq5VZcn3v",
    "drawings": [
      {
        "title": "总平面",
        "path": "images/projects/fk/site-plan.jpg",
        "original": "https://aka.doubaocdn.com/s/wixMJDhAFC",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "平面图",
        "path": "images/projects/fk/floor-plan.jpg",
        "original": "https://aka.doubaocdn.com/s/btrsRvNgfQ",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "剖面图",
        "path": "images/projects/fk/section.jpg",
        "original": "https://aka.doubaocdn.com/s/ZDTeeerhkW",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      }
    ],
    "gallery": [
      {
        "title": "屋檐下的视角",
        "path": "images/projects/fk/under-roof.jpg",
        "original": "https://aka.doubaocdn.com/s/0Vq5VZcn3v",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "项目概览",
        "path": "images/projects/fk/overview.jpg",
        "original": "https://aka.doubaocdn.com/s/f7jU7l8MD5",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "体块间的开放庭院",
        "path": "images/projects/fk/courtyard.jpg",
        "original": "https://aka.doubaocdn.com/s/MDjciblJdD",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "单体交错排列",
        "path": "images/projects/fk/staggered.jpg",
        "original": "https://aka.doubaocdn.com/s/7B4yse5vPE",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "正交排列的重复模块",
        "path": "images/projects/fk/modules.jpg",
        "original": "https://aka.doubaocdn.com/s/i6I5bK7KPB",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "学生活动空间",
        "path": "images/projects/fk/student-space.jpg",
        "original": "https://aka.doubaocdn.com/s/iBzv9ScAKO",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "建筑外侧视角 1",
        "path": "images/projects/fk/exterior-1.jpg",
        "original": "https://aka.doubaocdn.com/s/Gb2J2PgDtt",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "建筑外侧视角 2",
        "path": "images/projects/fk/exterior-2.jpg",
        "original": "https://aka.doubaocdn.com/s/qCio3Nbemj",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "交错的屋顶轮廓",
        "path": "images/projects/fk/roof-profile.jpg",
        "original": "https://aka.doubaocdn.com/s/GGB8u7UiIH",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "建筑外层的桉木表皮",
        "path": "images/projects/fk/eucalyptus.jpg",
        "original": "https://aka.doubaocdn.com/s/GxL52HlhQm",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "檐下公共空间",
        "path": "images/projects/fk/public-space.jpg",
        "original": "https://aka.doubaocdn.com/s/cd5Wa4hBQR",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "采光通风屋顶结构",
        "path": "images/projects/fk/roof-structure.jpg",
        "original": "https://aka.doubaocdn.com/s/huLMv2Vkgk",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "室内走廊 1",
        "path": "images/projects/fk/corridor-1.jpg",
        "original": "https://aka.doubaocdn.com/s/TchJF3SYV4",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "室内走廊 2",
        "path": "images/projects/fk/corridor-2.jpg",
        "original": "https://aka.doubaocdn.com/s/rDEUv81DeK",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "可调节的百叶墙",
        "path": "images/projects/fk/louver.jpg",
        "original": "https://aka.doubaocdn.com/s/42lNgXKWwG",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "桉木天花板",
        "path": "images/projects/fk/ceiling.jpg",
        "original": "https://aka.doubaocdn.com/s/t659LLI2ly",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      },
      {
        "title": "夜景",
        "path": "images/projects/fk/night.jpg",
        "original": "https://aka.doubaocdn.com/s/E9LeCuKfTB",
        "url": "https://www.gooood.cn/burkina-institute-of-technology-burkina-faso-by-kere-architecture.htm",
        "source": "谷德设计网 · 布基纳理工学院",
        "credit": "Kéré Architecture",
        "status": "已收录"
      }
    ]
  },
  "fk5": {
    "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
    "source": "Kéré Architecture / Startup Lions Campus",
    "credit": "Kéré Architecture",
    "design": "用通风塔、本地石材、遮阳草帘和设备环境控制回应图尔卡纳的高温、多尘和电力不稳。",
    "concept": "先保证信息技术教学、人员停留和设备安全，再在可用边界内使用被动策略。",
    "green": "通风塔和本地材料具有资源与负荷优势，设备能耗、粉尘过滤、备用供电和温湿度表现需要运行记录。",
    "site": "高温、尘土、水资源、偏远交通和社区使用决定建筑朝向、进风、防尘和维护条件。",
    "technical": "通风塔、过滤、备用供电、遮阳草帘、石材墙体、排水和可更换部件需要建立维护链条。",
    "photo": "images/projects/fk/5.jpg",
    "original": "https://kerearchitecture-17f76.kxcdn.com/1a09eea8-0eaa-42ad-911b-4e5597ba06e7/Turkana_PhotobyKinanDeebforKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4559%2C3424%2C0%2C0",
    "gallery": [
      {
        "title": "园区与通风塔",
        "path": "images/projects/fk/5.jpg",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kinan Deeb",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1a09eea8-0eaa-42ad-911b-4e5597ba06e7/Turkana_PhotobyKinanDeebforKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4559%2C3424%2C0%2C0"
      },
      {
        "title": "远眺园区",
        "path": "images/projects/fk/5-view-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kinan Deeb",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1a09eea8-0eaa-42ad-911b-4e5597ba06e7/TurkanaanditsSurroundingLandscape_PhotobyKinanDeebforKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4592%2C3448%2C0%2C0"
      },
      {
        "title": "室外楼梯",
        "path": "images/projects/fk/5-view-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kinan Deeb",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/1a09eea8-0eaa-42ad-911b-4e5597ba06e7/Turkana_ExteriorStaircase_PhotobyKinanDeebforKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=3384%2C4507%2C0%2C0"
      },
      {
        "title": "入口外廊",
        "path": "images/projects/fk/5-view-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kinan Deeb",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/30806f07-8906-41b8-8914-b6b4043d0758/EntranceOfStartupLionsCampus_PhotobyKinanDeebforKereArchitecture.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4536%2C3406%2C0%2C0"
      }
    ],
    "drawings": [
      {
        "title": "场地与建筑平面",
        "path": "images/projects/fk/5-drawing-0.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/251f0580-b2c2-4da5-ae52-f53ccb18274e/StartupLionsCampus_KereArchitecture_Site.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=3309%2C2339%2C0%2C0"
      },
      {
        "title": "东立面",
        "path": "images/projects/fk/5-drawing-1.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/5180e85a-922d-4474-8f40-ad695328e2a9/StartupLionsCampus_KereArchitecture_EastElevation.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=3309%2C1594%2C0%2C0"
      },
      {
        "title": "剖面",
        "path": "images/projects/fk/5-drawing-2.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/5180e85a-922d-4474-8f40-ad695328e2a9/StartupLionsCampus_KereArchitecture_Sections.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=6138%2C4678%2C359%2C0"
      },
      {
        "title": "分解轴测",
        "path": "images/projects/fk/5-drawing-3.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/5180e85a-922d-4474-8f40-ad695328e2a9/StartupLionsCampus_KereArchitecture_Axonometry.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=4515%2C3193%2C0%2C0"
      },
      {
        "title": "通风分析剖面",
        "path": "images/projects/fk/5-drawing-4.webp",
        "url": "https://www.kerearchitecture.com/work/building/startup-lions-campus",
        "source": "Kéré Architecture",
        "credit": "Kéré Architecture",
        "status": "已收录",
        "original": "https://kerearchitecture-17f76.kxcdn.com/5180e85a-922d-4474-8f40-ad695328e2a9/StartupLionsCampus_KereArchitecture_Climatediagram.jpg?w=980&h=700&fm=jpg&q=70&fit=max&crop=1600%2C1708%2C854%2C0"
      }
    ]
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
    ['甘多小学','Gando Primary School','布基纳法索 · 甘多','2001','学校建筑','村民以当地材料建造适应极端高温的教室。','土砖墙、抬高金属屋面与开孔天花形成排热通风。','保护土砖免受雨淋，实测不同季节与人数的室温。','土砖、双层屋面、通风'],['健康与社会福利中心','Centre for Health and Social Welfare','布基纳法索 · 拉翁戈','2014','医疗建筑','乡村医疗空间以庭院联系候诊、隐私与自然通风。','低窗进风，经庭院排出，檐口形成阴影过渡。','落实洁污分流、感染控制及必要机械过滤。','庭院、通风、医疗'],['绍尔格中学','Lycée Schorge','布基纳法索 · 库杜古','2016','学校建筑','模块化校园结合遮阳、热容量和集会空间。','红土石墙、桉木格栅、风塔与围合庭院协同。','安排格栅清洁，校核风塔温差和教室采光。','模块、庭院、风塔'],['蛇形展亭','Serpentine Pavilion','英国 · 伦敦','2017','临时展亭','临时展亭将遮蔽与集水转译为公共空间。','木构墙顶分离形成气流，屋面漏斗收集雨水。','临时项目经验不外推永久建筑，检查排水和风雨。','木构、遮阳、集水'],['布基纳理工学院','Burkina Institute of Technology','布基纳法索 · 库杜古','2020','教育建筑','校舍以模块化庭院组织教室，错列布置利于通风；墙體采用现场浇筑的本地黏土，局部空间设有空调。','项目使用桉木构件；场地包含洪泛区景观，屋面雨水储存于地下并用于灌溉芒果园。','核对庭院与错列开口在平面、剖面中的关系，并标识洪泛区、地下蓄水和灌溉路径；不据此推断节能或舒适性能。','模块化庭院、错列通风、本地黏土、雨水灌溉'],['狮子创业园','Lions Campus','肯尼亚 · 图尔卡纳','2021','教育建筑','高温多尘且电力不稳地区为信息技术教学提供空间。','通风塔借烟囱效应排热，进风防尘并采用本地材料。','设备需稳定供电与温湿度兜底，明确遮阳帘更换维护。','通风塔、防尘、本地材料']])
};
Object.values(projects).flat().forEach(project => {
  Object.assign(project, caseOverrides[project.id]);
  for (const group of ['gallery', 'drawings', 'maps', 'diagrams']) {
    for (const asset of project[group] || []) {
      asset.url ||= project.url;
      asset.source ||= project.source;
      asset.credit ||= project.credit;
    }
  }
});
