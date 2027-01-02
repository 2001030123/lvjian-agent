'use strict';

// 课堂阅读的中文转述。date 为来源日期或注明的访谈时间，PDF 的页码在 reference 中标出。
const peopleReadings = {
  lv: [
    {
      topic: "相识往事",
      title: "在波尔多相识，去尼日尔相聚",
      body: "20 世纪 70 年代末，安妮·拉卡顿和让-菲利普·瓦萨尔在波尔多求学时相识。后来瓦萨尔去尼日尔工作，拉卡顿常去看他。瓦萨尔说，当地人手边的东西很少，却总能想出办法，还慷慨待客。对他来说，那里是第二所学校。",
      publisher: "普利兹克建筑奖",
      date: "2021",
      reference: "Anne Lacaton and Jean-Philippe Vassal · Biography，开篇及瓦萨尔回忆。",
      url: "https://www.pritzkerprize.com/laureates/anne-lacaton-and-jean-philippe-vassal",
      keywords: "相识 波尔多求学 尼日尔 第二所学校 相遇 认识"
    },
    {
      topic: "访谈转述",
      title: "拉卡顿看电影，留意的是剪辑",
      body: "在布加勒斯特的一间咖啡馆，记者问起电影对拉卡顿的影响。她谈到，导演跟着人物走，两个镜头里的地点在现实中也许相隔很远，经过剪辑，观众却觉得它们连成了一个地方。她和瓦萨尔也常琢磨，人怎样从一段空间走进下一段。",
      publisher: "Zeppelin",
      date: "2017 年访谈",
      reference: "Ioana Zacharias-Vultur 访 Anne Lacaton，The Architecture of Pleasure，第 148 期，原刊第 23–24、27 页。",
      url: "https://www.lacatonvassal.com/data/documents/20190705-1143571712_Zeppelin_148.pdf#page=4",
      keywords: "剪辑 镜头 蒙太奇 电影 戈达尔"
    },
    {
      topic: "访谈转述",
      title: "瓦萨尔散步时，会推开哪扇门？",
      body: "瓦萨尔说，他有时在城里漫步，看到一座教堂的门虚掩着，就顺路进去。外面是街道，里面幽暗、凉爽。他会走一走，坐一会儿，再回到街上。谈到美术馆，他想起的恰好是这种不用特意安排、随时能停留片刻的自在。",
      publisher: "Transnational Architecture Group",
      date: "2013-03-29",
      reference: "Jessica Holland，Lacaton and Vassal: Interview。2006 年 9 月 5 日访瓦萨尔，2013 年刊出节选。",
      url: "https://transnationalarchitecture.group/2013/03/29/lacaton-and-vassal-from-the-archives/",
      keywords: "散步 漫步 教堂"
    }
  ],
  gm: [
    {
      topic: "演讲回忆",
      title: "五个孩子、七架钢琴，哪里找安静？",
      body: "马库特在获奖演讲里回忆，家里有五个孩子，三层楼里摆了七架钢琴。家里已经够热闹，还常有人在造独木舟和赛艇。这些不间断的声响让他很早就明白，自己要静下心来做事，需要一大段安静的时间。",
      publisher: "普利兹克建筑奖",
      date: "2002",
      reference: "Glenn Murcutt，Ceremony Acceptance Speech，第 1 页末至第 2 页开头。",
      url: "https://www.pritzkerprize.com/sites/default/files/inline-files/2002_Acceptance%20Speech.pdf#page=1",
      keywords: "钢琴 赛艇 音乐 童年"
    },
    {
      topic: "本人自述",
      title: "问个好问题，能得十先令",
      body: "马库特回忆，小时候问出一个好问题，父亲就奖励十先令。学会一首曲子，也能拿到同样的奖励。可要是忘关卧室的灯，就得交三便士罚金。他还记得儿时的疑问。为什么一株植物偏偏长在这里，换个地方就不长了？",
      publisher: "新南威尔士州立图书馆",
      date: "2025 年春季刊",
      reference: "Glenn Murcutt，I think of life as a library of events，刊于 Openbook 的 The library that made me 栏目。",
      url: "https://www.sl.nsw.gov.au/stories/i-think-life-library-events",
      keywords: "十先令 先令 问题奖励 提问 父亲 爸爸 关灯 罚金 奖励"
    },
    {
      topic: "求学往事",
      title: "他也重修过“日照与遮阳”",
      body: "马库特在颁奖台上说起大学时挂过的一门课，名字叫 Sunshine and Shade。他得从头再学一遍。多年后回头看，他觉得那次重修或许是个转折点，让他意识到这门课会怎样影响自己往后的思考。",
      publisher: "普利兹克建筑奖",
      date: "2002",
      reference: "Glenn Murcutt，Ceremony Acceptance Speech，第 2 页，回顾大学时期。",
      url: "https://www.pritzkerprize.com/sites/default/files/inline-files/2002_Acceptance%20Speech.pdf#page=2",
      keywords: "挂科 重修 考试 求学 日照与遮阳 没及格 不及格"
    }
  ],
  wm: [
    {
      topic: "童年回忆",
      title: "母亲插花时，教他看花与花之间",
      body: "麦克唐纳在东京长大。小时候看母亲插花，他忍不住赞叹花插得真美。母亲说这和日语里的“间”（ma）有关。他追问那是什么，母亲让他留意花与花之间空出来的地方。在 70 岁生日的访谈里，他还记得这段对话。",
      publisher: "Trellis",
      date: "2021-02-22",
      reference: "Joel Makower，Bill McDonough at 70: A look back … and ahead，谈东京童年的问答。",
      url: "https://trellis.net/article/bill-mcdonough-70-look-back-and-ahead/",
      keywords: "母亲 妈妈 插花 东京 童年 花艺"
    },
    {
      topic: "访谈转述",
      title: "他扛着大相机，前辈拿着拍立得",
      body: "21 岁的麦克唐纳拿着 8×10 英寸的大画幅相机，身边 71 岁的摄影师沃克·埃文斯却带着一台拍立得。埃文斯一边讲器材变轻后自己能去哪些地方拍照，一边就给他拍了张肖像。麦克唐纳记住了一个提醒，隔些年就该放下旧工具，试试新的。",
      publisher: "Trellis",
      date: "2021-02-22",
      reference: "Joel Makower，Bill McDonough at 70: A look back … and ahead，谈与 Walker Evans 一起拍照的段落。",
      url: "https://trellis.net/article/bill-mcdonough-70-look-back-and-ahead/",
      keywords: "埃文斯 摄影 拍照 拍立得 相机 青年"
    },
    {
      topic: "访谈转述",
      title: "每天留一点时间，画让自己好奇的东西",
      body: "记者问麦克唐纳，出差、写作、演讲占去了那么多时间，一天是怎么过的？他说自己每天还是会留一段时间画画，顺着直觉去看那些让他好奇的东西。受访那阵子，建筑之外最让他着迷的，是每天都能见到的商品包装。",
      publisher: "GreenBiz",
      date: "2013-11-14",
      reference: "Joel Makower，On joy and cereal boxes，麦克唐纳官网转载的访谈节选。",
      url: "https://mcdonough.com/william-mcdonough-on-greenbiz-on-joy-and-cereal-boxes/",
      keywords: "画画 商品包装 日常"
    }
  ],
  rp: [
    {
      topic: "访谈转述",
      title: "18 岁，在车库里造出第一条帆船",
      body: "皮亚诺回忆，18 岁那年，他买了一份《每日镜报》，里面印着一条小帆船的图样。他就照着图，在车库里亲手把船造了出来。到 2013 年接受采访时，他用的已是第六条船，仍由自己设计。他说自己每年会花一个月航行，在船上也照样工作。",
      publisher: "《观察家报》",
      date: "2013-01-13",
      reference: "Rowan Moore，Renzo Piano: The Shard will be a sensor of London，访谈末尾谈航海。《卫报》网站刊载。",
      url: "https://www.theguardian.com/artanddesign/2013/jan/13/renzo-piano-shard-interview-observer",
      keywords: "航海 帆船 航行 造船 车库造 报纸造 爱好 出海 小船"
    },
    {
      topic: "家庭往事",
      title: "17 岁时，父亲反问他为什么学建筑",
      body: "皮亚诺的祖父、父亲、四位叔伯和一位兄弟都做建筑承包。17 岁那年，他告诉父亲，自己想去学建筑。父亲的反应让他多年难忘，在父亲看来，儿子明明可以亲手把楼盖起来，怎么只想当个建筑师？",
      publisher: "普利兹克建筑奖",
      date: "1998",
      reference: "Renzo Piano · Biography，第 1 页，谈家里的营造传统与 17 岁时的选择。",
      url: "https://www.pritzkerprize.com/sites/default/files/inline-files/1998_bio.pdf#page=1",
      keywords: "父亲 爸爸 祖父 叔伯 求学 志向"
    },
    {
      topic: "人物专访",
      title: "出租车里接到了一通任命电话",
      body: "在纽约的出租车后座，皮亚诺接到电话，得知自己获任意大利终身参议员。他回忆，第一反应竟是嫌自己还太年轻。后来他决定，把这份职务的薪水全部用来雇用年轻人，每年换一批，让更多人有机会一起工作。",
      publisher: "《卫报》",
      date: "2014-01-08",
      reference: "Lizzy Davies，Renzo Piano: from the Shard to the senate，谈任命电话和参议员薪水的用途。",
      url: "https://www.theguardian.com/artanddesign/2014/jan/08/renzo-piano-senate-italy",
      keywords: "参议员 参议院 出租车 薪水 任命"
    }
  ],
  syh: [
    {
      topic: "演讲回忆",
      title: "邮局算不算绿色建筑？",
      body: "宋晔皓读博时，清华不同专业的博士生住在一起，饭后常聊各自的课题。有一回，他说自己研究绿色建筑，核研院的一位同学追问，那邮局算不算？他一下子愣住了。多年后讲起这件事，他还在琢磨，怎样才能让人看出一栋楼究竟“绿”在哪里。",
      publisher: "新浪地产",
      date: "2017-06-09",
      reference: "宋晔皓，《可持续设计思考》，U7+ Design 论坛现场实录，关于读博生活的第一个故事。",
      url: "https://news.dichan.sina.com.cn/news/425b99e5-d8b5-4424-b3c0-f1e7f50880b6",
      keywords: "邮局 邮政 宿舍 读博 同学 问住"
    },
    {
      topic: "演讲回忆",
      title: "冬夏各一个月，记住了江南",
      body: "20 世纪 90 年代，来自北方的宋晔皓到张家港调研农宅，冬天一个月，夏天又一个月。他回忆，江南的冬和夏都让自己很不适应。可也正是这两段日子，让他对江南有了很深的感情，记住了当地人怎样借着自己的房子过冬、度夏。",
      publisher: "新浪地产",
      date: "2017-06-09",
      reference: "宋晔皓，《可持续设计思考》，U7+ Design 论坛现场实录，张家港调研与江南生活回忆。",
      url: "https://news.dichan.sina.com.cn/news/425b99e5-d8b5-4424-b3c0-f1e7f50880b6",
      keywords: "江南 张家港 北方人 冬夏各"
    },
    {
      topic: "访谈转述",
      title: "用不同的语言谈“新与旧”",
      body: "宋晔皓在采访里说，和国际评委面对面交流时，除了语言上的障碍，他还发现，大家对旧房怎样算改造有很不同的理解。他把这种分歧看作学习的机会，也提醒同行多听听德语、西班牙语世界里的讨论。",
      publisher: "CGTN",
      date: "2019-08-28",
      reference: "Wu Yan，Rising design power of Chinese architects: Song Yehao designs for sustainability，末节讨论跨文化交流。",
      url: "https://news.cgtn.com/news/2019-08-28/Chinese-architect-Song-Yehao-designs-for-sustainability-JuW6O57AS4/share_amp.html",
      keywords: "语言障碍 德语 西班牙语 国际评委 外语 语言"
    }
  ],
  ky: [
    {
      topic: "访谈转述",
      title: "下班以后，他去夜校学管理",
      body: "20 世纪 70 年代，杨经文去夜校学企业管理。采访中他说，建筑学校没教过他怎么经营一家机构。多年后，他又去哈佛商学院上了一周短课。他说，要是能重来一次，自己会先读个工商管理硕士。",
      publisher: "RIBA Journal",
      date: "2022-03-25",
      reference: "Pamela Buxton，Hindsight: Ken Yeang on blazing a trail for ecological design，关于管理夜课与继续学习的问答。",
      url: "https://www.ribaj.com/intelligence/hindsight-ken-yeang-hamzah-yeang-climate-action-ecological-design/",
      keywords: "夜校 商学院 哈佛 进修 夜课 求学 mba"
    },
    {
      topic: "童年往事",
      title: "四岁时，去看父亲在盖的房子",
      body: "杨经文出生在马来西亚槟城。四岁时，他去看父亲正在兴建的一栋两层住宅。那是一幢由斯堪的纳维亚建筑师设计的现代风格独栋住宅。据《City & Country》报道，这趟探访是他最早接触建筑的经历。",
      publisher: "EdgeProp.my",
      date: "2016-09-01",
      reference: "Chai Yee Hoong，A life’s agenda for Kenneth Yeang in ecological, bioclimatic design，City & Country 人物报道。",
      url: "https://www.edgeprop.my/content/868222/life%E2%80%99s-agenda-kenneth-yeang-ecological-bioclimatic-design",
      keywords: "童年 小时候 槟城 父亲 四岁"
    },
    {
      topic: "访谈转述",
      title: "一间收留落选方案的屋子",
      body: "剑桥大学沃尔夫森学院问杨经文，有没有哪个想法没能实现，至今仍觉得可惜？他说，办公室里专有一间屋子收着这样的方案，他戏称那里是“墓地”。他倒很乐观，有些想法沉寂多年，还会换个模样回来。",
      publisher: "剑桥大学沃尔夫森学院",
      date: "2021-11-29",
      reference: "Wolfson College，Interview with eco-architect, Ken Yeang，谈从未建成的方案。",
      url: "https://www.wolfson.cam.ac.uk/news/i-wake-wanting-set-world-fire-my-days-work-interview-eco-architect-ken-yeang",
      keywords: "落选 墓地 收藏 剑桥访谈"
    }
  ],
  nf: [
    {
      topic: "访谈转述",
      title: "档案里翻出了他 13 岁写的书",
      body: "福斯特说，自己从小就喜欢画画，赛车、楼房都画。后来，他的基金会在档案里发现一本讲幕墙的书，文字和插图全出自他一人之手。写这本书时，他才 13 岁。",
      publisher: "美国成就学会",
      date: "2017-10-18",
      reference: "American Academy of Achievement，Lord Norman Foster，伦敦访谈的第一个问题。",
      url: "https://achievement.org/achiever/lord-norman-foster/",
      keywords: "十三岁 13岁 写书 绘画 小时候 童年 画画 赛车 插图 小书"
    },
    {
      topic: "家庭往事",
      title: "开上了真飞机，还是爱拼模型",
      body: "福斯特从小着迷于飞机模型。1999 年的获奖者传记写道，那时他已经会驾驶喷气机、轻型飞机和直升机，回到家依旧喜欢和小儿子一起做模型。他也热爱越野滑雪，曾在瑞士参加恩加丁滑雪马拉松。",
      publisher: "普利兹克建筑奖",
      date: "1999",
      reference: "Norman Foster · Biography，第 4 页，飞行、模型和越野滑雪。",
      url: "https://www.pritzkerprize.com/sites/default/files/inline-files/1999_bio.pdf#page=4",
      keywords: "爱好 飞机 飞行 滑雪 儿子 马拉松"
    },
    {
      topic: "访谈转述",
      title: "两场演出之间，借辆山地车",
      body: "福斯特去拜罗伊特听瓦格纳音乐节的演出，趁场次之间的空当，从酒店借了辆山地车，骑了很远。他说，一路上都在想温布利球场的屋顶能不能用大拱吊起来。回来后，去剧院的大巴就成了他打电话和工程师讨论的地方。",
      publisher: "美国成就学会",
      date: "2017-10-18",
      reference: "American Academy of Achievement，Lord Norman Foster，关于骑车与创作过程的访谈段落。",
      url: "https://achievement.org/achiever/lord-norman-foster/",
      keywords: "音乐节 歌剧 山地车 单车 自行车 骑行 骑车 瓦格纳"
    }
  ],
  fk: [
    {
      topic: "童年回忆",
      title: "祖母的声音，围出一个安全的角落",
      body: "凯雷小时候，甘多村没有幼儿园，整座村子都是孩子们的游乐场。他记得祖母坐在一小片灯光里讲故事，孩子们一个挨一个地凑近。回忆那个房间时，他说，仿佛是祖母的声音围住了大家，让人觉得安全。那是他最早对建筑的感受。",
      publisher: "普利兹克建筑奖",
      date: "2022",
      reference: "Diébédo Francis Kéré · Biography，开篇本人关于甘多村与祖母的回忆。",
      url: "https://www.pritzkerprize.com/laureates/diebedo-francis-kere",
      keywords: "祖母 奶奶 童年 讲故事 小时候"
    },
    {
      topic: "播客访谈",
      title: "午餐分到半只鸡，他在等谁？",
      body: "初到德国，一次午饭，凯雷拿到半只鸡，坐下来等别人来分。在布基纳法索的家里，这个分量够全家分享。他左看右看，谁也没来，直到看见旁边的人开始吃自己那半只，他才明白，眼前这一份是给他一个人的。",
      publisher: "Tippet Rise 艺术中心",
      date: "2020-02-05",
      reference: "Naomi Lewin 主持，Tippet Rise Podcast，Francis Kéré，谈初到德国的午餐。原页含音频和文字稿。",
      url: "https://tippetrise.org/podcasts/francis-kere",
      keywords: "半只鸡 午饭 午餐 留学 初到德国"
    },
    {
      topic: "访谈转述",
      title: "从厨房搬走的办公室",
      body: "凯雷回忆，最早他晚上回家，就坐进厨房写写画画。买了电脑以后，机器出了毛病，有时很晚还得请朋友来修。他在访谈里笑说，为了家里能清静些，2005 年终于把办公室搬出了厨房。",
      publisher: "PIN–UP",
      date: "2020 年春夏刊",
      reference: "Shumi Bose，Francis Kéré on Building in Europe and In Africa and His Ethic Of Simplicity，第 28 期，关于厨房的问答。",
      url: "https://archive.pinupmagazine.org/articles/interview-2020-architect-francis-kere",
      keywords: "厨房里 搬家 修电脑 厨房的故事 办公室搬 厨房"
    }
  ]
};

const readingNames = {
  lv:['拉卡顿','瓦萨尔','lacaton','vassal'], gm:['马库特','murcutt'],
  wm:['麦克唐纳','mcdonough'], rp:['皮亚诺','renzo piano'],
  syh:['宋晔皓','song yehao'], ky:['杨经文','ken yeang'],
  nf:['福斯特','norman foster'], fk:['凯雷','kéré','francis kere']
};

function readingSource(item) {
  const pdf = item.url.match(/\.pdf#page=(\d+)$/);
  return [item.publisher, item.date, pdf && 'PDF 第 ' + pdf[1] + ' 页'].filter(Boolean).join(' · ');
}

function readingMarkdown(id, rows = peopleReadings[id], level = '##') {
  const name = roles[id].name;
  const entries = rows.map(item =>
    level + '# ' + item.title + '\n\n' + item.body +
    '\n\n' + item.topic + ' · [' + readingSource(item) + '](' + item.url + ')\n\n' + item.reference
  );
  return [level + ' ' + name + ' · 建筑师拓展阅读',
    '以下为公开资料的中文转述。引用原话时，请核对所附原文。', ...entries].join('\n\n');
}

// Only answer personal questions from the reading collection. Preserve the usual
// case and design answers when a topical word (e.g. 教堂 or 摄影) is incidental.
function readingAnswer(question, current) {
  const q = question.toLowerCase().replace(/(\d)\s+岁/g, '$1岁');
  const named = Object.keys(readingNames).filter(id => readingNames[id].some(name => q.includes(name)));
  if (named.length > 1) return '';
  const id = named[0] || current;
  const rows = peopleReadings[id];
  if (!rows) return '';
  const personal = /逸闻|轶事|趣事|趣闻|人物故事|生平|个人经历|成长经历|业余|爱好|童年|小时候|访谈|采访|拓展阅读|拓展资料|人物资料|生活故事|生活片段|读博|求学|挂科|重修|祖母|奶奶/.test(q);
  const design = /图纸|项目|案例|作品|方案|构造|策略|采光|通风|效果图|设计(?!师|生涯|之外)|怎么布置|如何布置|怎么做|如何做|调研提纲|访谈提纲/.test(q);
  if (design && !/逸闻|轶事|趣事|人物故事|建筑师访谈|个人经历|落选方案/.test(q)) return '';
  const matches = rows.filter(item => item.keywords.split(' ').some(word => q.includes(word)) || q.includes(item.title));
  const specific = matches.length && (named.length || /他|她|你|故事|当年|造船|帆船|邮局|半只鸡|七架钢琴|拍立得/.test(q));
  const story = /故事/.test(q) && (named.length || /他|她|你|这位建筑师/.test(q));
  if (!personal && !specific && !story) return '';
  return readingMarkdown(id, matches.length ? matches : rows);
}
