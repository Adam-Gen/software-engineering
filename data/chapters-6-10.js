(function () {
  window.SE_BANK = window.SE_BANK || { chapters: [], objective: [], shortAnswers: [], cases: [] };

  const chaptersPart2 = [
    { id: 6, num: '第六章', title: '软件概要设计', subtitle: '四层架构、模块属性、高内聚低耦合与启发式规则' },
    { id: 7, num: '第七章', title: '详细设计', subtitle: '结构化控制结构、环形复杂度、主从表与人机界面' },
    { id: 8, num: '第八章', title: '编码实现', subtitle: '语言选型、命名注释风格、语句构造与程序效率' },
    { id: 9, num: '第九章', title: '软件测试', subtitle: '静态与动态测试、白盒与黑盒、单元集成确认回归' },
    { id: 10, num: '第十章', title: '系统维护', subtitle: '四类维护、工作量模型、可维护性因素与软件再工程' }
  ];

  const objectivePart2 = [
    // ==================== 第六章 软件概要设计 ====================
    {
      id: 'c6-f1', chapter: 6, type: 'fill', num: 1,
      prompt: '概要设计回答的问题是“概括地说，系统应该 ____”。',
      blanks: [{ answer: '如何实现', accept: ['如何实现'] }],
      note: '需求分析回答“做什么”，概要设计回答“概括地说，系统应该如何实现”。'
    },
    {
      id: 'c6-f2', chapter: 6, type: 'fill', num: 2,
      prompt: '典型的四层分层结构是界面交互层、业务处理层、数据处理层和 ____。',
      blanks: [{ answer: '数据存储层', accept: ['数据存储层'] }],
      note: '四层结构由上至下：界面交互层 → 业务处理层 → 数据处理层 → 数据存储层。'
    },
    {
      id: 'c6-f3', chapter: 6, type: 'fill', num: 3,
      prompt: '模块的三个基本属性是功能、逻辑和 ____。',
      blanks: [{ answer: '状态', accept: ['状态'] }],
      note: '教材/课件概括模块基本属性：功能、逻辑、状态（部分题亦并列列出接口）。'
    },
    {
      id: 'c6-f4', chapter: 6, type: 'fill', num: 4,
      prompt: '耦合程度最高的形式是 ____ 耦合。',
      blanks: [{ answer: '内容', accept: ['内容'] }],
      note: '耦合由低到高：数据耦合 < 控制耦合 < 公共环境耦合 < 内容耦合（最差、最高）。'
    },
    {
      id: 'c6-f5', chapter: 6, type: 'fill', num: 5,
      prompt: '内聚程度最高的形式是 ____ 内聚。',
      blanks: [{ answer: '功能', accept: ['功能'] }],
      note: '内聚由低到高：偶然 < 逻辑 < 时间 < 过程 < 通信 < 顺序 < 功能内聚（最好、最高）。'
    },

    {
      id: 'c6-s1', chapter: 6, type: 'single', num: 1,
      prompt: '概要设计六项任务中，处于核心地位的是：',
      options: [
        { key: 'A', text: '数据结构设计' },
        { key: 'B', text: '程序结构设计' },
        { key: 'C', text: '安全性能设计' },
        { key: 'D', text: '人机界面设计' }
      ],
      answer: ['B'],
      note: '程序结构设计决定系统模块划分与调用层次，是概要设计的核心任务。'
    },
    {
      id: 'c6-s2', chapter: 6, type: 'single', num: 2,
      prompt: '主流工程实践中，主键宜采用：',
      options: [
        { key: 'A', text: '业务主键' },
        { key: 'B', text: '与业务无关的代理主键' },
        { key: 'C', text: '复合业务键' },
        { key: 'D', text: '身份证号' }
      ],
      answer: ['B'],
      note: '与业务无关的代理主键不随业务规则变化而修改，维护稳定性最高。'
    },
    {
      id: 'c6-s3', chapter: 6, type: 'single', num: 3,
      prompt: '模块内部的处理过程和数据对不需要的模块隐藏起来，称为：',
      options: [
        { key: 'A', text: '信息隐蔽' },
        { key: 'B', text: '耦合' },
        { key: 'C', text: '内聚' },
        { key: 'D', text: '模块化' }
      ],
      answer: ['A'],
      note: '信息隐蔽只暴露必要接口，隐藏内部实现细节，从而降低修改波及范围。'
    },
    {
      id: 'c6-s4', chapter: 6, type: 'single', num: 4,
      prompt: '课件给出的平均扇出参考区间是：',
      options: [
        { key: 'A', text: '1—2' },
        { key: 'B', text: '3—4' },
        { key: 'C', text: '7—9' },
        { key: 'D', text: '10 以上' }
      ],
      answer: ['B'],
      note: '设计良好的软件结构通常平均扇出在 3—4 之间，上限一般不超过 7—9。'
    },
    {
      id: 'c6-s5', chapter: 6, type: 'single', num: 5,
      prompt: '设计得好的系统，模块的作用域应落在其 ____ 之内。',
      options: [
        { key: 'A', text: '控制域' },
        { key: 'B', text: '模块名' },
        { key: 'C', text: '接口' },
        { key: 'D', text: '数据结构' }
      ],
      answer: ['A'],
      note: '启发式规则：受模块内判定影响的作用域，应完全落在其下属控制域之内。'
    },
    {
      id: 'c6-s6', chapter: 6, type: 'single', num: 6,
      prompt: '单入口、单出口模块的基本要求是：',
      options: [
        { key: 'A', text: '允许多个出口' },
        { key: 'B', text: '从顶部进入、从底部退出' },
        { key: 'C', text: '可随意跳转' },
        { key: 'D', text: '允许内容耦合' }
      ],
      answer: ['B'],
      note: '单入口单出口要求控制流从模块顶部进入、从底部退出，避免病态连接。'
    },
    {
      id: 'c6-s7', chapter: 6, type: 'single', num: 7,
      prompt: '可预测模块的特征是：',
      options: [
        { key: 'A', text: '相同输入产生不同输出' },
        { key: 'B', text: '像黑盒子，相同输入产生相同输出' },
        { key: 'C', text: '内部有隐藏存储器' },
        { key: 'D', text: '输出随机' }
      ],
      answer: ['B'],
      note: '无隐藏状态依赖、相同输入总能得到相同输出的模块易于测试与复用。'
    },
    {
      id: 'c6-s8', chapter: 6, type: 'single', num: 8,
      prompt: '关于启发式规则，正确的说法是：',
      options: [
        { key: 'A', text: '是设计的目标' },
        { key: 'B', text: '是必须普遍遵循的原则' },
        { key: 'C', text: '是经验规律，对改进设计有参考价值' },
        { key: 'D', text: '必须强制执行' }
      ],
      answer: ['C'],
      note: '启发式规则是指导改进软件结构的经验规律，而非绝对强制律条。'
    },
    {
      id: 'c6-s9', chapter: 6, type: 'single', num: 9,
      prompt: '下列哪项不属于概要设计的依据：',
      options: [
        { key: 'A', text: '数据流图' },
        { key: 'B', text: '数据字典' },
        { key: 'C', text: '实体关系图' },
        { key: 'D', text: '测试用例' }
      ],
      answer: ['D'],
      note: '概要设计依据需求分析产出的 DFD、数据字典、E-R 图与 SRS，测试用例并非其前置依据。'
    },
    {
      id: 'c6-s10', chapter: 6, type: 'single', num: 10,
      prompt: '实体完整性要求：',
      options: [
        { key: 'A', text: '必须有主键且主键不可重复' },
        { key: 'B', text: '外键可为空' },
        { key: 'C', text: '无任何约束' },
        { key: 'D', text: '允许主键重复' }
      ],
      answer: ['A'],
      note: '实体完整性约束每张表必须有非空且唯一的主键。'
    },

    {
      id: 'c6-m1', chapter: 6, type: 'multi', num: 1,
      prompt: '概要设计的主要任务包括：',
      options: [
        { key: 'A', text: '系统架构设计' },
        { key: 'B', text: '数据结构设计' },
        { key: 'C', text: '程序结构设计' },
        { key: 'D', text: '安全性能设计' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项均为概要设计阶段的重要设计任务。'
    },
    {
      id: 'c6-m2', chapter: 6, type: 'multi', num: 2,
      prompt: '模块间耦合的类型包括：',
      options: [
        { key: 'A', text: '数据耦合' },
        { key: 'B', text: '控制耦合' },
        { key: 'C', text: '公共环境耦合' },
        { key: 'D', text: '内容耦合' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四种典型耦合由弱到强依次为：数据耦合、控制耦合、公共环境耦合、内容耦合。'
    },
    {
      id: 'c6-m3', chapter: 6, type: 'multi', num: 3,
      prompt: '下列属于高内聚的有：',
      options: [
        { key: 'A', text: '功能内聚' },
        { key: 'B', text: '顺序内聚' },
        { key: 'C', text: '偶然内聚' },
        { key: 'D', text: '逻辑内聚' }
      ],
      answer: ['A', 'B'],
      note: '高内聚包括顺序内聚与功能内聚；偶然、逻辑、时间属于低内聚。'
    },
    {
      id: 'c6-m4', chapter: 6, type: 'multi', num: 4,
      prompt: '本章启发式规则包括：',
      options: [
        { key: 'A', text: '模块规模应该适中' },
        { key: 'B', text: '作用域应在控制域之内' },
        { key: 'C', text: '尽量降低模块接口复杂程度' },
        { key: 'D', text: '设计单入口、单出口的模块' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项均为经典的概要设计结构优化启发式规则。'
    },
    {
      id: 'c6-m5', chapter: 6, type: 'multi', num: 5,
      prompt: '数据结构设计中提到的三类完整性包括：',
      options: [
        { key: 'A', text: '实体完整性' },
        { key: 'B', text: '参照完整性' },
        { key: 'C', text: '域完整性' },
        { key: 'D', text: '逻辑完整性' }
      ],
      answer: ['A', 'B', 'C'],
      note: '关系数据库三大完整性：实体完整性、参照完整性、域（用户定义）完整性。'
    },

    // ==================== 第七章 详细设计 ====================
    {
      id: 'c7-f1', chapter: 7, type: 'fill', num: 1,
      prompt: '详细设计不是具体编写程序，而是设计程序的 ____。',
      blanks: [{ answer: '蓝图', accept: ['蓝图'] }],
      note: '详细设计产出算法与模块蓝图，编码阶段再将其转化为目标语言代码。'
    },
    {
      id: 'c7-f2', chapter: 7, type: 'fill', num: 2,
      prompt: '1966 年 Bohm 与 Jacopini 证明，只用顺序、选择和 ____ 三种控制结构就能实现任何单入口单出口程序。',
      blanks: [{ answer: '循环', accept: ['循环'] }],
      note: '结构化定理奠基：顺序、选择、循环三种基本控制结构具有完备表达能力。'
    },
    {
      id: 'c7-f3', chapter: 7, type: 'fill', num: 3,
      prompt: '修正的结构化程序设计在扩展结构的基础上，还允许使用 ____ （或 BREAK）结构。',
      blanks: [{ answer: 'LEAVE', accept: ['LEAVE', 'leave'] }],
      note: '修正的结构化程序设计允许使用 LEAVE（或 BREAK）实现规范的循环提前退出。'
    },
    {
      id: 'c7-f4', chapter: 7, type: 'fill', num: 4,
      prompt: '主从设计中，主表和明细表作为一个 ____ 提交到数据库，要么全做要么全不做。',
      blanks: [{ answer: '事务', accept: ['事务'] }],
      note: '通过数据库事务的原子性保证主表与明细表数据强一致。'
    },
    {
      id: 'c7-f5', chapter: 7, type: 'fill', num: 5,
      prompt: '界面是否美观，主要取决于 ____ 和色彩搭配。',
      blanks: [{ answer: '布局', accept: ['布局'] }],
      note: '人机界面美观度的两大核心要素是布局与色彩搭配。'
    },

    {
      id: 'c7-s1', chapter: 7, type: 'single', num: 1,
      prompt: '依据 E-R 图设计原则，实体关系图中应避免出现：',
      options: [
        { key: 'A', text: '实体之间的多对多联系' },
        { key: 'B', text: '使用代理主键代替业务主键' },
        { key: 'C', text: '两个实体可以通过多个路径进行关联' },
        { key: 'D', text: '将主表与明细表分开设计' }
      ],
      answer: ['C'],
      note: '按参考答案本题选 C：两个实体间出现冗余多路径关联易引发更新异常与语义冲突。'
    },
    {
      id: 'c7-s2', chapter: 7, type: 'single', num: 2,
      prompt: '经典的结构化程序设计不允许使用：',
      options: [
        { key: 'A', text: '顺序结构' },
        { key: 'B', text: 'IF-THEN-ELSE 分支' },
        { key: 'C', text: 'DO-WHILE 循环' },
        { key: 'D', text: 'DO-CASE 多分支' }
      ],
      answer: ['D'],
      note: '经典结构化仅允许顺序、IF-THEN-ELSE、DO-WHILE；DO-CASE 与 DO-UNTIL 属于扩展结构化。'
    },
    {
      id: 'c7-s3', chapter: 7, type: 'single', num: 3,
      prompt: '关于结构化程序设计中 GO TO 语句的使用，课件指出：',
      options: [
        { key: 'A', text: '任何情况下都应彻底禁用 GO TO 语句' },
        { key: 'B', text: '最好仅在检测出错误时才使用 GO TO，而且应总是使用前向 GO TO 语句' },
        { key: 'C', text: '应优先使用 GO TO 语句以减少基本控制结构的使用' },
        { key: 'D', text: '只要不跨越模块边界，就可以随意使用 GO TO 语句' }
      ],
      answer: ['B'],
      note: '工程上允许在出错退出等极少数场景受控使用前向 GO TO，避免回跳形成面条代码。'
    },
    {
      id: 'c7-s4', chapter: 7, type: 'single', num: 4,
      prompt: '程序流程图在详细设计中的职责是：',
      options: [
        { key: 'A', text: '划分模块边界' },
        { key: 'B', text: '画清已定接口模块内部“怎么算”' },
        { key: 'C', text: '制定项目计划' },
        { key: 'D', text: '编写需求规格说明' }
      ],
      answer: ['B'],
      note: '划分模块边界属于概要设计；程序流程图聚焦单个已定接口模块内部算法逻辑。'
    },
    {
      id: 'c7-s5', chapter: 7, type: 'single', num: 5,
      prompt: '流程图上判定的数量给出的复杂度，决定基本路径测试所需的最少用例数，称为：',
      options: [
        { key: 'A', text: '环形复杂度' },
        { key: 'B', text: '耦合度' },
        { key: 'C', text: '内聚度' },
        { key: 'D', text: '扇出' }
      ],
      answer: ['A'],
      note: 'McCabe 环形复杂度 V(G) = 判定节点数 P + 1，给出基本路径测试的独立路径上界/下界。'
    },
    {
      id: 'c7-s6', chapter: 7, type: 'single', num: 6,
      prompt: '主从表设计的主要作用是：',
      options: [
        { key: 'A', text: '增加数据冗余' },
        { key: 'B', text: '去除重复数据、降低存储空间' },
        { key: 'C', text: '使查询变慢' },
        { key: 'D', text: '取消主键' }
      ],
      answer: ['B'],
      note: '将单据公共头信息放主表、多行明细放从表，可显著消除重复字段并降低冗余存储。'
    },
    {
      id: 'c7-s7', chapter: 7, type: 'single', num: 7,
      prompt: '代理主键的核心理论是：',
      options: [
        { key: 'A', text: '关键字要承载业务意义' },
        { key: 'B', text: '不要给关键字赋予任何业务意义' },
        { key: 'C', text: '主键越复杂越好' },
        { key: 'D', text: '必须用业务编号做主键' }
      ],
      answer: ['B'],
      note: '主键仅做唯一行标识，不应承载易变的业务编码含义。'
    },
    {
      id: 'c7-s8', chapter: 7, type: 'single', num: 8,
      prompt: '界面“便于用户完成任务”对应哪项基本要求：',
      options: [
        { key: 'A', text: '好看' },
        { key: 'B', text: '好用' },
        { key: 'C', text: '炫技' },
        { key: 'D', text: '复杂' }
      ],
      answer: ['B'],
      note: '人机界面两大基本追求：好看（审美布局）与好用（高效完成用户任务）。'
    },
    {
      id: 'c7-s9', chapter: 7, type: 'single', num: 9,
      prompt: '执行删除等破坏性操作前先获得用户确认，体现了哪项原则：',
      options: [
        { key: 'A', text: '及时反馈信息' },
        { key: 'B', text: '完善的出错处理' },
        { key: 'C', text: '风格统一' },
        { key: 'D', text: '国际化与本地化' }
      ],
      answer: ['B'],
      note: '破坏性操作二次确认可预防误操作损失，属于完善的出错处理原则。'
    },
    {
      id: 'c7-s10', chapter: 7, type: 'single', num: 10,
      prompt: '关于 AI 时代的详细设计，描述正确的是：',
      options: [
        { key: 'A', text: '人完全不参与设计' },
        { key: 'B', text: 'AI 生成的方案可直接采用' },
        { key: 'C', text: '人聚焦需求澄清、约束梳理、方案取舍与评审' },
        { key: 'D', text: '不再需要设计文档' }
      ],
      answer: ['C'],
      note: 'AI 可辅助起草详设与代码，但需求澄清、约束界定与方案评审仍由工程师主导。'
    },

    {
      id: 'c7-m1', chapter: 7, type: 'multi', num: 1,
      prompt: '详细设计的主要任务包括：',
      options: [
        { key: 'A', text: '为每一模块确定算法' },
        { key: 'B', text: '确定模块使用的数据结构' },
        { key: 'C', text: '确定外部接口和用户界面' },
        { key: 'D', text: '为每一模块设计一组测试用例' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '算法、模块数据结构、接口与界面、模块测试用例共同构成详细设计任务。'
    },
    {
      id: 'c7-m2', chapter: 7, type: 'multi', num: 2,
      prompt: '实用扩展的结构化控制结构包括：',
      options: [
        { key: 'A', text: 'DO-UNTIL 直到型循环' },
        { key: 'B', text: 'DO-CASE 多分支' },
        { key: 'C', text: '大量 GO TO 语句' },
        { key: 'D', text: '无限制递归' }
      ],
      answer: ['A', 'B'],
      note: '扩展结构化在基本三结构外引入 DO-UNTIL 与 DO-CASE，保持单入口单出口特性。'
    },
    {
      id: 'c7-m3', chapter: 7, type: 'multi', num: 3,
      prompt: '程序流程图在模块设计中承担的工作包括：',
      options: [
        { key: 'A', text: '确定模块的算法' },
        { key: 'B', text: '支撑路径覆盖测试' },
        { key: 'C', text: '反向检查设计的粒度' },
        { key: 'D', text: '作为评审与交接的载体' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '流程图既刻画算法，也用于计算环形复杂度支撑测试、反查模块粒度与文档评审。'
    },
    {
      id: 'c7-m4', chapter: 7, type: 'multi', num: 4,
      prompt: '人机界面设计的十项基本原则包括：',
      options: [
        { key: 'A', text: '界面适合软件功能' },
        { key: 'B', text: '容易理解、简洁明确' },
        { key: 'C', text: '风格统一、保持一致' },
        { key: 'D', text: '及时反馈信息' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项均属于人机界面设计的核心基本原则。'
    },
    {
      id: 'c7-m5', chapter: 7, type: 'multi', num: 5,
      prompt: '模块详细设计文档应写清的内容包括：',
      options: [
        { key: 'A', text: '模块职责' },
        { key: 'B', text: '接口设计' },
        { key: 'C', text: '算法与流程' },
        { key: 'D', text: '异常与边界' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '高质量详设文档需明确职责、接口契约、内部流程及异常边界条件。'
    },

    // ==================== 第八章 编码实现 ====================
    {
      id: 'c8-f1', chapter: 8, type: 'fill', num: 1,
      prompt: '编码阶段的三项任务是编写源程序、编写文档和 ____。',
      blanks: [{ answer: '单元测试', accept: ['单元测试', '模块测试'] }],
      note: '编码不仅是写代码，还包括配套文档与面向模块的单元测试。'
    },
    {
      id: 'c8-f2', chapter: 8, type: 'fill', num: 2,
      prompt: '第一代程序设计语言是 ____ 语言。',
      blanks: [{ answer: '机器', accept: ['机器'] }],
      note: '四代语言演进：1GL 机器语言 → 2GL 汇编语言 → 3GL 高级语言 → 4GL 非过程化语言。'
    },
    {
      id: 'c8-f3', chapter: 8, type: 'fill', num: 3,
      prompt: '序言性注释位于 ____，对程序做整体说明。',
      blanks: [{ answer: '模块开头', accept: ['模块开头', '程序开头'] }],
      note: '序言性注释置于模块开头，功能性注释嵌在源程序体中说明具体段落。'
    },
    {
      id: 'c8-f4', chapter: 8, type: 'fill', num: 4,
      prompt: '语句构造准则强调“清晰第一，____ 第二”。',
      blanks: [{ answer: '效率', accept: ['效率'] }],
      note: '切忌为了微小性能牺牲程序可读性，应坚持清晰第一、效率第二。'
    },
    {
      id: 'c8-f5', chapter: 8, type: 'fill', num: 5,
      prompt: '程序效率指程序的执行速度以及运行所需占用的 ____。',
      blanks: [{ answer: '内存存储空间', accept: ['内存存储空间', '存储空间', '内存空间'] }],
      note: '效率包含时间效率（执行速度）与空间效率（内存存储空间）。'
    },

    {
      id: 'c8-s1', chapter: 8, type: 'single', num: 1,
      prompt: '“体现如何做的程序文本”称为：',
      options: [
        { key: 'A', text: '规范' },
        { key: 'B', text: '实现' },
        { key: 'C', text: '设计' },
        { key: 'D', text: '需求' }
      ],
      answer: ['B'],
      note: '规范说明做什么，实现是体现如何做的具体程序文本。'
    },
    {
      id: 'c8-s2', chapter: 8, type: 'single', num: 2,
      prompt: '程序设计语言选型的原则是：',
      options: [
        { key: 'A', text: '优先选择最先进的语言' },
        { key: 'B', text: '只看开发人员的个人偏好' },
        { key: 'C', text: '完全由用户指定语言，无需评估' },
        { key: 'D', text: '在需求、环境、团队能力与成本之间取得平衡' }
      ],
      answer: ['D'],
      note: '语言选型应综合权衡应用领域需求、运行环境、团队熟练度与全周期成本。'
    },
    {
      id: 'c8-s3', chapter: 8, type: 'single', num: 3,
      prompt: '驼峰式命名的正确示例是：',
      options: [
        { key: 'A', text: 'g_i_myAge' },
        { key: 'B', text: 'myAge' },
        { key: 'C', text: 'MyAge' },
        { key: 'D', text: 'MY_AGE' }
      ],
      answer: ['B'],
      note: 'A 为匈牙利命名，B 为小驼峰命名，C 为帕斯卡命名，D 为全大写常量命名。'
    },
    {
      id: 'c8-s4', chapter: 8, type: 'single', num: 4,
      prompt: '功能性注释的正确写法是：',
      options: [
        { key: 'A', text: '写在模块开头' },
        { key: 'B', text: '嵌在源程序体中，说明程序段做什么' },
        { key: 'C', text: '只写程序标题' },
        { key: 'D', text: '列出开发简历' }
      ],
      answer: ['B'],
      note: '功能性注释嵌在程序段前或关键逻辑旁，说明“做什么”而非简单逐行复述语法。'
    },
    {
      id: 'c8-s5', chapter: 8, type: 'single', num: 5,
      prompt: '数据说明的规范次序中，最先说明的是：',
      options: [
        { key: 'A', text: '常量说明' },
        { key: 'B', text: '数组说明' },
        { key: 'C', text: '文件说明' },
        { key: 'D', text: '公用数据块说明' }
      ],
      answer: ['A'],
      note: '数据说明应按固定规范次序排列，常量说明通常排在最前。'
    },
    {
      id: 'c8-s6', chapter: 8, type: 'single', num: 6,
      prompt: '依据语句构造准则，关于临时变量与 GOTO 的使用，下列说法正确的是：',
      options: [
        { key: 'A', text: '为追求效率应尽量多引入临时变量' },
        { key: 'B', text: '尽可能使用成熟库函数，若不影响可读性，不必使用 GOTO 做不必要的转移' },
        { key: 'C', text: '一句拆成两句一定不会带来意外问题' },
        { key: 'D', text: '必须使用 GOTO 才能提高程序的清晰性' }
      ],
      answer: ['B'],
      note: '优先复用经过验证的成熟库函数，避免无意义的临时变量与不必要 GOTO 跳转。'
    },
    {
      id: 'c8-s7', chapter: 8, type: 'single', num: 7,
      prompt: 'I/O 设计原则中，交互输入应：',
      options: [
        { key: 'A', text: '不设任何提示' },
        { key: 'B', text: '用提示符明确提示可选项与取值范围' },
        { key: 'C', text: '只允许固定格式输入' },
        { key: 'D', text: '禁止设置缺省值' }
      ],
      answer: ['B'],
      note: '良好的交互式 I/O 应清晰提示合法选项、格式与范围，并合理提供缺省值。'
    },
    {
      id: 'c8-s8', chapter: 8, type: 'single', num: 8,
      prompt: '依据算法层面的效率指导原则，下列说法正确的是：',
      options: [
        { key: 'A', text: '应尽量使用多维数组和复杂表结构以提高数据访问效率' },
        { key: 'B', text: '检查嵌套循环，将语句或表达式移到循环外' },
        { key: 'C', text: '应优先使用浮点算术，避免整数算术与布尔表达式' },
        { key: 'D', text: '为追求效率可在算术运算中混淆数据类型' }
      ],
      answer: ['B'],
      note: '循环不变式外提可大幅减少嵌套循环内的重复计算开销。'
    },
    {
      id: 'c8-s9', chapter: 8, type: 'single', num: 9,
      prompt: '依据课件中的语句构造准则，下列做法不恰当的是：',
      options: [
        { key: 'A', text: '只用顺序、选择、循环三种基本控制结构' },
        { key: 'B', text: '避免空 ELSE 与嵌套 IF，防止二义性' },
        { key: 'C', text: '尽量使用“否定”条件的条件语句' },
        { key: 'D', text: '大程序分块编写、测试后再集成' }
      ],
      answer: ['C'],
      note: '条件判断应尽量采用“肯定”表述，减少否定与双重否定带来的理解负担。'
    },
    {
      id: 'c8-s10', chapter: 8, type: 'single', num: 10,
      prompt: '关于 AI 生成的代码：',
      options: [
        { key: 'A', text: '可直接交付' },
        { key: 'B', text: '最终责任在开发者，必须人工评审' },
        { key: 'C', text: '无需人工评审' },
        { key: 'D', text: '无需测试' }
      ],
      answer: ['B'],
      note: 'AI 代码可能潜藏边界错误或安全缺陷，开发者负最终质量责任，必须人工评审与测试。'
    },

    {
      id: 'c8-m1', chapter: 8, type: 'multi', num: 1,
      prompt: '编码阶段的基本原则包括：',
      options: [
        { key: 'A', text: '简单性' },
        { key: 'B', text: '可读性' },
        { key: 'C', text: '自顶向下、逐步求精' },
        { key: 'D', text: '可调试' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项均为编写高质量源程序的核心原则。'
    },
    {
      id: 'c8-m2', chapter: 8, type: 'multi', num: 2,
      prompt: '程序设计语言的四代包括：',
      options: [
        { key: 'A', text: '机器语言' },
        { key: 'B', text: '汇编语言' },
        { key: 'C', text: '高级语言' },
        { key: 'D', text: '第四代语言 4GL' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四代语言完整涵盖机器语言、汇编语言、高级语言及 4GL。'
    },
    {
      id: 'c8-m3', chapter: 8, type: 'multi', num: 3,
      prompt: '常见的标识符命名方法包括：',
      options: [
        { key: 'A', text: '匈牙利命名' },
        { key: 'B', text: '驼峰式命名' },
        { key: 'C', text: '帕斯卡命名' },
        { key: 'D', text: '随机命名' }
      ],
      answer: ['A', 'B', 'C'],
      note: '标识符命名应见名知意，严禁随机命名。'
    },
    {
      id: 'c8-m4', chapter: 8, type: 'multi', num: 4,
      prompt: '数据说明风格的三项基本要求是：',
      options: [
        { key: 'A', text: '说明次序规范化' },
        { key: 'B', text: '变量安排有序化' },
        { key: 'C', text: '注释复杂数据结构' },
        { key: 'D', text: '变量越短越好' }
      ],
      answer: ['A', 'B', 'C'],
      note: '变量名应清晰表达语义，而非越短越好。'
    },
    {
      id: 'c8-m5', chapter: 8, type: 'multi', num: 5,
      prompt: '影响程序效率的三类因素是：',
      options: [
        { key: 'A', text: '算法' },
        { key: 'B', text: '存储效率' },
        { key: 'C', text: 'I/O' },
        { key: 'D', text: '注释数量' }
      ],
      answer: ['A', 'B', 'C'],
      note: '注释在编译期即被忽略，不影响程序运行效率；真正决定效率的是算法、存储效率与 I/O。'
    },

    // ==================== 第九章 软件测试 ====================
    {
      id: 'c9-f1', chapter: 9, type: 'fill', num: 1,
      prompt: '测试决不能证明软件是正确的，它只能证明错误的 ____。',
      blanks: [{ answer: '存在', accept: ['存在'] }],
      note: 'Dijkstra 名言：测试只能证明错误的存在，而不能证明错误的不存在。'
    },
    {
      id: 'c9-f2', chapter: 9, type: 'fill', num: 2,
      prompt: '测试用例由输入数据和 ____ 两部分组成。',
      blanks: [{ answer: '预期的输出结果', accept: ['预期的输出结果', '预期输出结果', '预期输出', '预期结果'] }],
      note: '缺少预期输出结果就无法自动或客观判断测试是否通过。'
    },
    {
      id: 'c9-f3', chapter: 9, type: 'fill', num: 3,
      prompt: '静态测试基本特征是对软件进行分析、检查和 ____，不实际运行被测试软件。',
      blanks: [{ answer: '审阅', accept: ['审阅'] }],
      note: '静态测试通过代码审查、走查与静态分析发现缺陷，无需运行程序。'
    },
    {
      id: 'c9-f4', chapter: 9, type: 'fill', num: 4,
      prompt: 'Alpha 测试由用户在 ____ 的场所进行。',
      blanks: [{ answer: '开发者', accept: ['开发者', '开发方'] }],
      note: 'Alpha 在开发者场所受控进行；Beta 在客户场所由最终用户独立进行。'
    },
    {
      id: 'c9-f5', chapter: 9, type: 'fill', num: 5,
      prompt: '白盒测试技术中覆盖程度最高的是 ____ 覆盖。',
      blanks: [{ answer: '路径', accept: ['路径'] }],
      note: '逻辑覆盖由弱到强：语句 < 判定 < 条件 < 判定/条件 < 条件组合 < 路径覆盖。'
    },

    {
      id: 'c9-s1', chapter: 9, type: 'single', num: 1,
      prompt: '按照“从小规模测试开始，并逐步进行大规模测试”的准则，测试推进的正确顺序是：',
      options: [
        { key: 'A', text: '整个系统 → 集成的模块簇 → 单个程序模块' },
        { key: 'B', text: '集成的模块簇 → 单个程序模块 → 整个系统' },
        { key: 'C', text: '单个程序模块 → 集成的模块簇 → 整个系统' },
        { key: 'D', text: '单个程序模块 → 整个系统 → 集成的模块簇' }
      ],
      answer: ['C'],
      note: '测试按单元测试（单模块）→ 集成测试（模块簇）→ 确认/系统测试（整系统）递进。'
    },
    {
      id: 'c9-s2', chapter: 9, type: 'single', num: 2,
      prompt: '关于软件测试与程序测试的关系及测试时机，下列说法正确的是：',
      options: [
        { key: 'A', text: '软件测试等同于程序测试，只需在编码完成后进行' },
        { key: 'B', text: '软件测试只需在集成测试阶段开展' },
        { key: 'C', text: '测试用例必须在代码产生之后才能设计' },
        { key: 'D', text: '软件测试应贯穿于软件定义与开发的整个期间，概要设计时应完成测试计划' }
      ],
      answer: ['D'],
      note: '软件测试包括文档评审与测试前置规划，贯穿定义与开发全过程。'
    },
    {
      id: 'c9-s3', chapter: 9, type: 'single', num: 3,
      prompt: '关于 Beta 测试，下列说法正确的是：',
      options: [
        { key: 'A', text: '由用户在开发者的场所进行，并在开发者指导下进行' },
        { key: 'B', text: '由最终用户在一个或多个客户场所进行，处于开发者不能控制的环境中' },
        { key: 'C', text: '由开发团队在受控环境中进行' },
        { key: 'D', text: '仅用于验证单个模块的接口是否正确' }
      ],
      answer: ['B'],
      note: 'Beta 测试的典型特征是客户现场、真实最终用户、非开发者受控环境。'
    },
    {
      id: 'c9-s4', chapter: 9, type: 'single', num: 4,
      prompt: '静态测试约可找出的逻辑设计错误比例是：',
      options: [
        { key: 'A', text: '30%—70%' },
        { key: 'B', text: '5%—10%' },
        { key: 'C', text: '90%以上' },
        { key: 'D', text: '100%' }
      ],
      answer: ['A'],
      note: '实践统计表明，人工审查与静态分析可低成本发现约 30%—70% 的逻辑设计错误。'
    },
    {
      id: 'c9-s5', chapter: 9, type: 'single', num: 5,
      prompt: '把测试对象看作打开的盒子、检验内部逻辑路径的测试是：',
      options: [
        { key: 'A', text: '黑盒测试' },
        { key: 'B', text: '白盒测试' },
        { key: 'C', text: '冒烟测试' },
        { key: 'D', text: '探索式测试' }
      ],
      answer: ['B'],
      note: '白盒测试又称结构测试或逻辑驱动测试，依据内部代码路径设计用例。'
    },
    {
      id: 'c9-s6', chapter: 9, type: 'single', num: 6,
      prompt: '冒烟测试的主要目的是：',
      options: [
        { key: 'A', text: '全面测试所有功能' },
        { key: 'B', text: '先验证最基本功能，减小后续测试成本' },
        { key: 'C', text: '取代集成测试' },
        { key: 'D', text: '测试文档质量' }
      ],
      answer: ['B'],
      note: '冒烟测试快速校验主流程是否跑通，阻断明显不可测版本进入昂贵的全面测试。'
    },
    {
      id: 'c9-s7', chapter: 9, type: 'single', num: 7,
      prompt: '下列哪项不属于单元测试的重点：',
      options: [
        { key: 'A', text: '模块接口' },
        { key: 'B', text: '局部数据结构' },
        { key: 'C', text: '重要执行通路' },
        { key: 'D', text: '软件配置复查' }
      ],
      answer: ['D'],
      note: '软件配置复查属于确认测试的内容，单元测试重点是接口、局部数据、边界条件、独立路径与出错处理。'
    },
    {
      id: 'c9-s8', chapter: 9, type: 'single', num: 8,
      prompt: '代替被测试模块所调用模块的辅助程序称为：',
      options: [
        { key: 'A', text: '驱动程序' },
        { key: 'B', text: '存根（桩）程序' },
        { key: 'C', text: '主程序' },
        { key: 'D', text: '编译器' }
      ],
      answer: ['B'],
      note: '驱动程序模拟上级调用者；存根（桩，Stub）程序模拟被测模块所调用的下级子模块。'
    },
    {
      id: 'c9-s9', chapter: 9, type: 'single', num: 9,
      prompt: '集成测试的主要目标是：',
      options: [
        { key: 'A', text: '发现与接口有关的问题' },
        { key: 'B', text: '验证用户需求' },
        { key: 'C', text: '测试单个算法' },
        { key: 'D', text: '编写测试文档' }
      ],
      answer: ['A'],
      note: '集成测试重点排查模块组装时的接口数据丢失、全局数据污染与协作异常。'
    },
    {
      id: 'c9-s10', chapter: 9, type: 'single', num: 10,
      prompt: '确认测试的基础是：',
      options: [
        { key: 'A', text: '概要设计说明书' },
        { key: 'B', text: '软件需求规格说明书' },
        { key: 'C', text: '源代码' },
        { key: 'D', text: '测试用例' }
      ],
      answer: ['B'],
      note: '确认测试以软件需求规格说明书（SRS）为基准，验证软件是否满足用户需求。'
    },

    {
      id: 'c9-m1', chapter: 9, type: 'multi', num: 1,
      prompt: '软件测试的准则包括：',
      options: [
        { key: 'A', text: '所有测试都应追溯到用户需求' },
        { key: 'B', text: '尽早地和不断地进行软件测试' },
        { key: 'C', text: '由独立的第三方从事测试工作' },
        { key: 'D', text: '程序修改后要回归测试' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项均为软件测试工程的核心准则。'
    },
    {
      id: 'c9-m2', chapter: 9, type: 'multi', num: 2,
      prompt: '白盒测试的逻辑覆盖标准包括：',
      options: [
        { key: 'A', text: '语句覆盖' },
        { key: 'B', text: '判定覆盖' },
        { key: 'C', text: '条件覆盖' },
        { key: 'D', text: '路径覆盖' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '逻辑覆盖家族涵盖语句、判定、条件、判定/条件、条件组合与路径覆盖。'
    },
    {
      id: 'c9-m3', chapter: 9, type: 'multi', num: 3,
      prompt: '黑盒测试力图发现的错误类型包括：',
      options: [
        { key: 'A', text: '功能不正确或遗漏了功能' },
        { key: 'B', text: '界面错误' },
        { key: 'C', text: '性能错误' },
        { key: 'D', text: '初始化和终止错误' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '黑盒测试聚焦功能缺失/错误、界面错误、数据结构或外部库访问错误、性能及初始化终止错误。'
    },
    {
      id: 'c9-m4', chapter: 9, type: 'multi', num: 4,
      prompt: '单元测试的重点包括：',
      options: [
        { key: 'A', text: '模块接口' },
        { key: 'B', text: '局部数据结构' },
        { key: 'C', text: '出错处理通路' },
        { key: 'D', text: '边界条件' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '单元测试五大重点：模块接口、局部数据结构、重要执行通路、出错处理通路、边界条件。'
    },
    {
      id: 'c9-m5', chapter: 9, type: 'multi', num: 5,
      prompt: '回归测试集包括的测试用例有：',
      options: [
        { key: 'A', text: '检测软件全部功能的代表性用例' },
        { key: 'B', text: '针对可能受修改影响功能的附加测试' },
        { key: 'C', text: '针对被修改软件成分的测试' },
        { key: 'D', text: '完全随机的测试' }
      ],
      answer: ['A', 'B', 'C'],
      note: '回归测试集需有针对性地组合代表性全功能用例、受影响区域用例与修改成分用例。'
    },

    // ==================== 第十章 系统维护 ====================
    {
      id: 'c10-f1', chapter: 10, type: 'fill', num: 1,
      prompt: '____ 是贯穿软件工程方法学各环节的关键目标。',
      blanks: [{ answer: '提高可维护性', accept: ['提高可维护性', '可维护性'] }],
      note: '因为维护成本占生命周期大头，提高可维护性贯穿分析、设计、编码与测试各环节。'
    },
    {
      id: 'c10-f2', chapter: 10, type: 'fill', num: 2,
      prompt: '维护工作量模型 M = P + K × exp(c - d) 中，c 表示 ____，d 表示 ____。',
      blanks: [
        { answer: '复杂程度', accept: ['复杂程度', '软件复杂程度', '复杂度'] },
        { answer: '维护人员对软件的熟悉程度', accept: ['维护人员对软件的熟悉程度', '对软件的熟悉程度', '熟悉程度'] }
      ],
      note: 'M 为总工作量，P 为生产性工作量，K 为经验常数，c 为复杂程度，d 为维护人员熟悉程度。'
    },
    {
      id: 'c10-f3', chapter: 10, type: 'fill', num: 3,
      prompt: '决定软件可维护性的五个基本因素是：可理解性、可测试性、可修改性、可移植性和 ____。',
      blanks: [{ answer: '可重用性', accept: ['可重用性'] }],
      note: '五大可维护性基本因素：可理解、可测试、可修改、可移植、可重用。'
    },
    {
      id: 'c10-f4', chapter: 10, type: 'fill', num: 4,
      prompt: '在四类维护活动中，____ 维护在全部维护中占比最大（半数以上），____ 维护目前开展得相对较少。',
      blanks: [
        { answer: '完善性', accept: ['完善性', '完善性维护'] },
        { answer: '预防性', accept: ['预防性', '预防性维护'] }
      ],
      note: '完善性维护满足用户新功能与改进需求，占比超过半数；预防性维护面向未来演进，开展最少。'
    },
    {
      id: 'c10-f5', chapter: 10, type: 'fill', num: 5,
      prompt: '软件再工程综合运用逆向工程、重构与 ____，把现存系统重新构造为新形式，最大限度重用既存资源。',
      blanks: [{ answer: '正向工程', accept: ['正向工程'] }],
      note: '软件再工程三步协同：逆向工程（抽设计）→ 重构（改结构）→ 正向工程（建新系统）。'
    },

    {
      id: 'c10-s1', chapter: 10, type: 'single', num: 1,
      prompt: '软件交付使用后，为改正错误或满足新的需要而修改软件的过程称为（ ）。',
      options: [
        { key: 'A', text: '软件维护' },
        { key: 'B', text: '软件测试' },
        { key: 'C', text: '软件再工程' },
        { key: 'D', text: '软件设计' }
      ],
      answer: ['A'],
      note: '这是软件维护的标准定义。'
    },
    {
      id: 'c10-s2', chapter: 10, type: 'single', num: 2,
      prompt: '用户在使用中发现程序错误并报告，诊断与改正该错误的过程属于（ ）。',
      options: [
        { key: 'A', text: '适应性维护' },
        { key: 'B', text: '改正性维护' },
        { key: 'C', text: '完善性维护' },
        { key: 'D', text: '预防性维护' }
      ],
      answer: ['B'],
      note: '修复运行中暴露的潜藏错误属于改正性维护。'
    },
    {
      id: 'c10-s3', chapter: 10, type: 'single', num: 3,
      prompt: '为适应变化了的运行环境（如操作系统升级）而修改软件，属于（ ）。',
      options: [
        { key: 'A', text: '改正性维护' },
        { key: 'B', text: '预防性维护' },
        { key: 'C', text: '适应性维护' },
        { key: 'D', text: '完善性维护' }
      ],
      answer: ['C'],
      note: '适配软硬件或外部运行环境变化属于适应性维护。'
    },
    {
      id: 'c10-s4', chapter: 10, type: 'single', num: 4,
      prompt: '软件配置中只有程序代码、缺少配套文档，只能逐行研读代码，这种维护属于（ ）。',
      options: [
        { key: 'A', text: '结构化维护' },
        { key: 'B', text: '非结构化维护' },
        { key: 'C', text: '预防性维护' },
        { key: 'D', text: '软件再工程' }
      ],
      answer: ['B'],
      note: '仅有源代码而无完整工程文档的维护称为非结构化维护，代价极高。'
    },
    {
      id: 'c10-s5', chapter: 10, type: 'single', num: 5,
      prompt: '在维护工作量模型 M = P + K × exp(c - d) 中，P 代表（ ）。',
      options: [
        { key: 'A', text: '维护总工作量' },
        { key: 'B', text: '经验常数' },
        { key: 'C', text: '非生产性工作量' },
        { key: 'D', text: '生产性工作量' }
      ],
      answer: ['D'],
      note: 'P 表示完成分析、设计、修改等工作的生产性工作量，指数项反映非生产性理解开销。'
    },
    {
      id: 'c10-s6', chapter: 10, type: 'single', num: 6,
      prompt: '维护机构中，对维护申请进行技术性评价、确保维护有效性的角色是（ ）。',
      options: [
        { key: 'A', text: '维护负责人' },
        { key: 'B', text: '系统监督员' },
        { key: 'C', text: '配置管理员' },
        { key: 'D', text: '维护工程师' }
      ],
      answer: ['B'],
      note: '系统监督员负责对维护申请进行技术评价并把关维护方案的有效性。'
    },
    {
      id: 'c10-s7', chapter: 10, type: 'single', num: 7,
      prompt: '由用户填写、作为计划维护活动基础的外部文件是（ ）。',
      options: [
        { key: 'A', text: '维护申请表' },
        { key: 'B', text: '设计说明书' },
        { key: 'C', text: '测试报告' },
        { key: 'D', text: '软件配置清单' }
      ],
      answer: ['A'],
      note: '规范化维护流程始于用户提交的“维护申请表”（维护报告）。'
    },
    {
      id: 'c10-s8', chapter: 10, type: 'single', num: 8,
      prompt: '维护实施完成后，检验软件配置所有成分的有效性与一致性、确认满足维护申请表要求的活动是（ ）。',
      options: [
        { key: 'A', text: '处境复查' },
        { key: 'B', text: '复审' },
        { key: 'C', text: '逆向工程' },
        { key: 'D', text: '单元测试' }
      ],
      answer: ['B'],
      note: '维护完成后必须通过复审检验代码、文档与配置的一致性。'
    },
    {
      id: 'c10-s9', chapter: 10, type: 'single', num: 9,
      prompt: '关于软件可维护性与维护过程，下列说法错误的是（ ）。',
      options: [
        { key: 'A', text: '环形复杂度越大，全面测试难度越高' },
        { key: 'B', text: '文档是可维护性的决定因素' },
        { key: 'C', text: '失真的设计文档比没有文档更坏' },
        { key: 'D', text: '预防性维护不属于再工程范畴' }
      ],
      answer: ['D'],
      note: '预防性维护（面向未来可维护性与可靠性改造）正是软件再工程的重要驱动场景，故 D 错误。'
    },
    {
      id: 'c10-s10', chapter: 10, type: 'single', num: 10,
      prompt: '只理解与还原现有系统、不改变其行为，并从现存代码中抽取设计信息的过程是（ ）。',
      options: [
        { key: 'A', text: '正向工程' },
        { key: 'B', text: '逆向工程' },
        { key: 'C', text: '代码重构' },
        { key: 'D', text: '数据重构' }
      ],
      answer: ['B'],
      note: '逆向工程是从低层实现（代码）抽取高层抽象（设计/规格）的分析过程，不改变系统行为。'
    },

    {
      id: 'c10-m1', chapter: 10, type: 'multi', num: 1,
      prompt: '下列属于软件可维护性基本因素的有（ ）。',
      options: [
        { key: 'A', text: '可理解性' },
        { key: 'B', text: '可测试性' },
        { key: 'C', text: '可编译性' },
        { key: 'D', text: '可移植性' }
      ],
      answer: ['A', 'B', 'D'],
      note: '五大基本因素为可理解性、可测试性、可修改性、可移植性、可重用性，不含“可编译性”。'
    },
    {
      id: 'c10-m2', chapter: 10, type: 'multi', num: 2,
      prompt: '软件维护可能带来的无形成本与负面影响包括（ ）。',
      options: [
        { key: 'A', text: '挤占新开发资源' },
        { key: 'B', text: '缺陷修复响应滞后' },
        { key: 'C', text: '维护改动诱发新缺陷' },
        { key: 'D', text: '抽调人员干扰开发进度' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项均为软件维护常见的隐性/无形成本与组织负面效应。'
    },
    {
      id: 'c10-m3', chapter: 10, type: 'multi', num: 3,
      prompt: '软件维护机构通常由（ ）组成。',
      options: [
        { key: 'A', text: '维护负责人' },
        { key: 'B', text: '系统监督员' },
        { key: 'C', text: '配置管理员' },
        { key: 'D', text: '维护工程师' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四类岗位协同承担维护统筹、技术评估、配置受控与一线修改工作。'
    },
    {
      id: 'c10-m4', chapter: 10, type: 'multi', num: 4,
      prompt: '软件再工程过程通常综合运用（ ）。',
      options: [
        { key: 'A', text: '逆向工程' },
        { key: 'B', text: '代码、数据与文档重构' },
        { key: 'C', text: '正向工程' },
        { key: 'D', text: '从零开始的全新开发' }
      ],
      answer: ['A', 'B', 'C'],
      note: '再工程强调最大化重用存量资产（逆向+重构+正向），而非推倒从零开发。'
    },
    {
      id: 'c10-m5', chapter: 10, type: 'multi', num: 5,
      prompt: '关于文档重构，下列说法正确的有（ ）。',
      options: [
        { key: 'A', text: '以最小成本补齐必要文档' },
        { key: 'B', text: '稳定且临终的程序可保持现状' },
        { key: 'C', text: '资源有限时采用“使用时建文档”' },
        { key: 'D', text: '关键系统应不计成本重建全部文档' }
      ],
      answer: ['A', 'B', 'C'],
      note: '文档重构讲究成本效益权衡，绝非不计成本全量重写。'
    }
  ];

  window.SE_BANK.chapters.push(...chaptersPart2);
  window.SE_BANK.objective.push(...objectivePart2);
})();
