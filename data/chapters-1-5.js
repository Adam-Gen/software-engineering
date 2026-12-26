(function () {
  window.SE_BANK = window.SE_BANK || { chapters: [], objective: [], shortAnswers: [], cases: [] };

  const chaptersPart1 = [
    { id: 1, num: '第一章', title: '软件工程概述', subtitle: '软件特性、危机成因、七条原理与工程框架' },
    { id: 2, num: '第二章', title: '软件工程过程模式', subtitle: '生存周期、瀑布、原型、迭代、增量与螺旋模型' },
    { id: 3, num: '第三章', title: '软件项目管理', subtitle: 'WBS 分解、成本估算、风险应对与配置基线' },
    { id: 4, num: '第四章', title: '基于计算机的系统工程', subtitle: 'C/S 与 B/S、用例图、DFD、数据字典与可行性' },
    { id: 5, num: '第五章', title: '软件需求分析', subtitle: '需求三层次、结构化分析、E-R 图与三范式' }
  ];

  const objectivePart1 = [
    // ==================== 第一章 软件工程概述 ====================
    {
      id: 'c1-f1', chapter: 1, type: 'fill', num: 1,
      prompt: '按照课件中的定义，软件 = 程序 + ____ + 文档。',
      blanks: [{ answer: '数据', accept: ['数据'] }],
      note: '软件三要素：程序、数据与相关文档。'
    },
    {
      id: 'c1-f2', chapter: 1, type: 'fill', num: 2,
      prompt: '计算机系统 = 软件 + 硬件 + 数据库 + 人 + ____。',
      blanks: [{ answer: '过程', accept: ['过程'] }],
      note: '计算机系统不仅包含软硬件与数据，还包含使用它的人和规范化的操作过程。'
    },
    {
      id: 'c1-f3', chapter: 1, type: 'fill', num: 3,
      prompt: '软件生命周期划分为问题定义与可行性研究、需求分析、软件设计、编码与测试、____ 五个阶段。',
      blanks: [{ answer: '运行与维护', accept: ['运行与维护', '运行维护'] }],
      note: '软件交付后的长期演进与纠错属于运行与维护阶段。'
    },
    {
      id: 'c1-f4', chapter: 1, type: 'fill', num: 4,
      prompt: '软件工程的框架由工程技术、工程管理和 ____ 三部分构成。',
      blanks: [{ answer: '工程目标', accept: ['工程目标'] }],
      note: '软件工程框架三支柱：工程技术、工程管理与工程目标。'
    },
    {
      id: 'c1-f5', chapter: 1, type: 'fill', num: 5,
      prompt: '软件的发展阶段依次为：程序、程序系统和 ____ （70年代以后）。',
      blanks: [{ answer: '软件工程', accept: ['软件工程'] }],
      note: '20世纪70年代以后进入以工程化方法为特征的软件工程阶段。'
    },

    {
      id: 'c1-s1', chapter: 1, type: 'single', num: 1,
      prompt: '下列关于软件特性的描述，正确的是：',
      options: [
        { key: 'A', text: '具有物理形态' },
        { key: 'B', text: '是逻辑产品、智力产品' },
        { key: 'C', text: '像硬件一样会自然老化' },
        { key: 'D', text: '不可批量复制' }
      ],
      answer: ['B'],
      note: '软件是无物理形态的逻辑与智力产品，可低成本批量复制，不会物理磨损但会因需求变更退化。'
    },
    {
      id: 'c1-s2', chapter: 1, type: 'single', num: 2,
      prompt: '按功能分类，数据库管理系统、编译器、开发工具属于：',
      options: [
        { key: 'A', text: '系统软件' },
        { key: 'B', text: '支撑软件' },
        { key: 'C', text: '应用软件' },
        { key: 'D', text: '实时软件' }
      ],
      answer: ['B'],
      note: '按课件功能分类，DBMS、编译器与开发工具归为支撑软件。'
    },
    {
      id: 'c1-s3', chapter: 1, type: 'single', num: 3,
      prompt: '课件按工作方式对软件进行分类，下列不属于该分类的是：',
      options: [
        { key: 'A', text: '实时软件' },
        { key: 'B', text: '分时软件' },
        { key: 'C', text: '批处理软件' },
        { key: 'D', text: '系统软件' }
      ],
      answer: ['D'],
      note: '实时、分时、批处理属于按工作方式分类；系统软件属于按功能分类。'
    },
    {
      id: 'c1-s4', chapter: 1, type: 'single', num: 4,
      prompt: '下列哪项不属于软件危机的核心表现：',
      options: [
        { key: 'A', text: '成本超支' },
        { key: 'B', text: '进度延期' },
        { key: 'C', text: '质量失控' },
        { key: 'D', text: '硬件自然老化' }
      ],
      answer: ['D'],
      note: '软件危机核心表现为成本超支、进度延期、质量失控与维护困难，不含硬件自然老化。'
    },
    {
      id: 'c1-s5', chapter: 1, type: 'single', num: 5,
      prompt: '课件列出的软件工程七条基本原理中，专门针对降低沟通成本提出的是：',
      options: [
        { key: 'A', text: '坚持阶段评审' },
        { key: 'B', text: '用人少而精，减少沟通成本' },
        { key: 'C', text: '严格进行产品控制' },
        { key: 'D', text: '持续总结并改进开发过程' }
      ],
      answer: ['B'],
      note: '开发小组人员应少而精，避免沟通路径呈平方级膨胀。'
    },
    {
      id: 'c1-s6', chapter: 1, type: 'single', num: 6,
      prompt: '软件生产的三个过程不包括：',
      options: [
        { key: 'A', text: '主过程' },
        { key: 'B', text: '支持过程' },
        { key: 'C', text: '组织过程' },
        { key: 'D', text: '销售过程' }
      ],
      answer: ['D'],
      note: 'ISO/IEC 12207 与课件将软件生存周期过程分为主过程、支持过程和组织过程。'
    },
    {
      id: 'c1-s7', chapter: 1, type: 'single', num: 7,
      prompt: '下列哪项不属于软件工程的四项基本原则：',
      options: [
        { key: 'A', text: '选适宜的开发模型' },
        { key: 'B', text: '采用合适的设计方法' },
        { key: 'C', text: '提供高质量的工程支持' },
        { key: 'D', text: '取消一切文档' }
      ],
      answer: ['D'],
      note: '文档是阶段评审与交接的重要依据，不可取消。'
    },
    {
      id: 'c1-s8', chapter: 1, type: 'single', num: 8,
      prompt: '软件工程三个相互制约的工程目标是：',
      options: [
        { key: 'A', text: '时间、质量、成本' },
        { key: 'B', text: '人员、设备、资金' },
        { key: 'C', text: '需求、设计、编码' },
        { key: 'D', text: '计划、组织、控制' }
      ],
      answer: ['A'],
      note: '工程铁三角：时间、质量、成本相互制约。'
    },
    {
      id: 'c1-s9', chapter: 1, type: 'single', num: 9,
      prompt: '课件对“复杂”内涵的概括是：',
      options: [
        { key: 'A', text: '仅指技术难度高、算法复杂' },
        { key: 'B', text: '不确定场景 + 跨领域方法 + 多方约束' },
        { key: 'C', text: '仅指项目规模大、代码行数多' },
        { key: 'D', text: '仅指开发周期长、参与人数多' }
      ],
      answer: ['B'],
      note: '复杂工程问题强调不确定场景、跨领域方法与多方约束的叠加。'
    },
    {
      id: 'c1-s10', chapter: 1, type: 'single', num: 10,
      prompt: '关于软件生命周期各阶段的特征，课件指出：',
      options: [
        { key: 'A', text: '各阶段只需交付代码，无需文档交接' },
        { key: 'B', text: '每个阶段都有明确的输入、输出和验证标准，阶段之间通过评审和文档交接' },
        { key: 'C', text: '阶段之间不允许返回上一阶段修改' },
        { key: 'D', text: '验证标准只在最后一个阶段设置' }
      ],
      answer: ['B'],
      note: '严格的阶段输入/输出、验证标准与评审文档交接是工程化管控的关键。'
    },

    {
      id: 'c1-m1', chapter: 1, type: 'multi', num: 1,
      prompt: '下列属于软件特点的有：',
      options: [
        { key: 'A', text: '逻辑产品' },
        { key: 'B', text: '智力产品' },
        { key: 'C', text: '可批量复制' },
        { key: 'D', text: '可升级、可改版' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项均为软件区别于传统硬件的核心特征。'
    },
    {
      id: 'c1-m2', chapter: 1, type: 'multi', num: 2,
      prompt: '下列属于软件危机客观原因的有：',
      options: [
        { key: 'A', text: '软件逻辑隐蔽、缺陷不易发现' },
        { key: 'B', text: '规模扩大、功能复杂' },
        { key: 'C', text: '工程规范与技术标准不完善' },
        { key: 'D', text: '忽视用户需求、重结果轻过程' }
      ],
      answer: ['A', 'B', 'C'],
      note: 'D 项“忽视用户需求、重结果轻过程”属于主观认识与管理原因，而非客观原因。'
    },
    {
      id: 'c1-m3', chapter: 1, type: 'multi', num: 3,
      prompt: '软件工程的框架包括：',
      options: [
        { key: 'A', text: '工程技术' },
        { key: 'B', text: '工程管理' },
        { key: 'C', text: '工程目标' },
        { key: 'D', text: '工程财务' }
      ],
      answer: ['A', 'B', 'C'],
      note: '框架由工程技术、工程管理、工程目标三部分组成。'
    },
    {
      id: 'c1-m4', chapter: 1, type: 'multi', num: 4,
      prompt: '解决复杂工程问题的核心能力维度包括：',
      options: [
        { key: 'A', text: '技术知识' },
        { key: 'B', text: '素质和能力' },
        { key: 'C', text: '方法和工具' },
        { key: 'D', text: '个人运气' }
      ],
      answer: ['A', 'B', 'C'],
      note: '复杂工程问题求解依赖技术知识、素质能力与方法工具三维协同。'
    },
    {
      id: 'c1-m5', chapter: 1, type: 'multi', num: 5,
      prompt: '按照课件，“工程”的内涵包括：',
      options: [
        { key: 'A', text: '应用导向' },
        { key: 'B', text: '协同组织' },
        { key: 'C', text: '系统思维' },
        { key: 'D', text: '经济约束' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '应用导向、协同组织、系统思维与经济约束共同界定了工程的内涵。'
    },

    // ==================== 第二章 软件工程过程模式 ====================
    {
      id: 'c2-f1', chapter: 2, type: 'fill', num: 1,
      prompt: '软件生存周期划分为三大阶段：软件定义期、软件开发期和 ____。',
      blanks: [{ answer: '运行维护期', accept: ['运行维护期', '维护期'] }],
      note: '三大时期：软件定义期、软件开发期、运行维护期。'
    },
    {
      id: 'c2-f2', chapter: 2, type: 'fill', num: 2,
      prompt: '____ 测试是在开发者场所、受控环境中，在开发者指导下由用户进行的测试。',
      blanks: [{ answer: 'Alpha（α）', accept: ['Alpha', 'α', 'Alpha（α）', 'Alpha(α)', '阿尔法'] }],
      note: 'Alpha 测试在开发者场所受控进行；Beta 测试在客户实际场所由最终用户进行。'
    },
    {
      id: 'c2-f3', chapter: 2, type: 'fill', num: 3,
      prompt: '瀑布模型的核心特点是线性顺序、____ 驱动。',
      blanks: [{ answer: '文档', accept: ['文档'] }],
      note: '瀑布模型强调阶段间以严格文档作为交付和评审驱动。'
    },
    {
      id: 'c2-f4', chapter: 2, type: 'fill', num: 4,
      prompt: '螺旋模型每一圈都必须进行的核心步骤是 ____。',
      blanks: [{ answer: '风险评估（风险分析）', accept: ['风险评估', '风险分析', '风险评估（风险分析）', '风险评估(风险分析)'] }],
      note: '螺旋模型将瀑布与原型结合并引入核心的每圈风险评估。'
    },

    {
      id: 'c2-s1', chapter: 2, type: 'single', num: 1,
      prompt: '概要设计阶段的典型产出是：',
      options: [
        { key: 'A', text: '需求规格说明书' },
        { key: 'B', text: '概要设计说明书' },
        { key: 'C', text: '详细设计说明书' },
        { key: 'D', text: '测试报告' }
      ],
      answer: ['B'],
      note: '各阶段对应典型文档：需求分析产出 SRS，概要设计产出概要设计说明书。'
    },
    {
      id: 'c2-s2', chapter: 2, type: 'single', num: 2,
      prompt: '课件指出，占整个生命周期成本 60%以上的阶段是：',
      options: [
        { key: 'A', text: '软件定义' },
        { key: 'B', text: '软件开发' },
        { key: 'C', text: '运行维护' },
        { key: 'D', text: '编码' }
      ],
      answer: ['C'],
      note: '运行维护周期最长、变更频繁，通常占软件全生命周期总成本的 60% 以上。'
    },
    {
      id: 'c2-s3', chapter: 2, type: 'single', num: 3,
      prompt: '需求不明确且时间紧迫的项目，课件推荐选用：',
      options: [
        { key: 'A', text: '瀑布模型' },
        { key: 'B', text: '迭代模型' },
        { key: 'C', text: '螺旋模型' },
        { key: 'D', text: '增量模型' }
      ],
      answer: ['B'],
      note: '需求不清且工期紧张时，迭代模型可快速产出可用版本并逐轮收敛。'
    },
    {
      id: 'c2-s4', chapter: 2, type: 'single', num: 4,
      prompt: '随堂判断：“汽车 L1 智能驾驶升级为 L2 智能驾驶”属于：',
      options: [
        { key: 'A', text: '迭代' },
        { key: 'B', text: '增量' },
        { key: 'C', text: '瀑布' },
        { key: 'D', text: '螺旋' }
      ],
      answer: ['A'],
      note: '对同一能力（智能驾驶）做纵向持续打磨升级属于迭代；逐个新增不同模块属于增量。'
    },
    {
      id: 'c2-s5', chapter: 2, type: 'single', num: 5,
      prompt: '需求确认完成后丢弃原型、重新正式开发的原型称为：',
      options: [
        { key: 'A', text: '抛弃型原型' },
        { key: 'B', text: '进化型原型' },
        { key: 'C', text: '螺旋原型' },
        { key: 'D', text: '增量原型' }
      ],
      answer: ['A'],
      note: '抛弃型原型仅用于明确需求，确认后推倒重建；进化型原型逐步演化为最终产品。'
    },
    {
      id: 'c2-s6', chapter: 2, type: 'single', num: 6,
      prompt: '关于原型模型的局限，课件指出：',
      options: [
        { key: 'A', text: '版本更替快、配置管理复杂、缺乏里程碑管理，适合中小型项目' },
        { key: 'B', text: '需求确认速度慢，难以让用户看到界面效果' },
        { key: 'C', text: '只适用于需求完全明确、不会变更的项目' },
        { key: 'D', text: '必须等全部需求冻结后才能开始建原型' }
      ],
      answer: ['A'],
      note: '原型模型需求确认快，但频繁迭代易导致配置管理复杂、缺乏严格里程碑。'
    },
    {
      id: 'c2-s7', chapter: 2, type: 'single', num: 7,
      prompt: '瀑布模型最适合的场景是：',
      options: [
        { key: 'A', text: '需求模糊' },
        { key: 'B', text: '需求稳定不变' },
        { key: 'C', text: '高风险大型项目' },
        { key: 'D', text: '需要频繁看到界面效果' }
      ],
      answer: ['B'],
      note: '瀑布模型假设需求在前期已清晰且稳定，难以应对后期频繁变更。'
    },
    {
      id: 'c2-s8', chapter: 2, type: 'single', num: 8,
      prompt: '增量模型的核心特征是：',
      options: [
        { key: 'A', text: '对同一功能反复打磨优化' },
        { key: 'B', text: '逐个新增不同的功能模块' },
        { key: 'C', text: '每圈先做风险分析' },
        { key: 'D', text: '严格线性顺序推进' }
      ],
      answer: ['B'],
      note: '增量模型把系统拆分为多个功能构件，按优先级分批交付、逐个新增。'
    },
    {
      id: 'c2-s9', chapter: 2, type: 'single', num: 9,
      prompt: '关于 AI 与软件过程，符合课件观点的是：',
      options: [
        { key: 'A', text: 'AI 能完全替代人做需求评审' },
        { key: 'B', text: 'AI 能识别所有风险' },
        { key: 'C', text: 'AI 是工具，评审与判断仍需人负责' },
        { key: 'D', text: '敏捷拒绝一切工具' }
      ],
      answer: ['C'],
      note: 'AI 提升工程效率，但需求评审、风险把关与最终决策责任仍属于人。'
    },

    {
      id: 'c2-m1', chapter: 2, type: 'multi', num: 1,
      prompt: '第二章课件提到的软件维护类型包括：',
      options: [
        { key: 'A', text: '改正性维护' },
        { key: 'B', text: '适应性维护' },
        { key: 'C', text: '完善性维护' },
        { key: 'D', text: '预防性维护' }
      ],
      answer: ['A', 'B', 'C'],
      note: '按参考答案本题选 ABC（第二章课件仅重点提及前三类；第十章会进一步引入预防性维护）。'
    },
    {
      id: 'c2-m2', chapter: 2, type: 'multi', num: 2,
      prompt: '下列属于本章五种经典过程模型的有：',
      options: [
        { key: 'A', text: '瀑布模型' },
        { key: 'B', text: '原型模型' },
        { key: 'C', text: '迭代模型' },
        { key: 'D', text: '螺旋模型' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '五种经典模型：瀑布、原型、迭代、增量、螺旋模型。'
    },
    {
      id: 'c2-m3', chapter: 2, type: 'multi', num: 3,
      prompt: '课件指出，增量模型的优势包括：',
      options: [
        { key: 'A', text: '每个增量都有完整的工程管理流程（设计→编码→测试），质量可控' },
        { key: 'B', text: '按功能价值排优先级，高价值先交付，风险分散' },
        { key: 'C', text: '已实现的算法、代码可复用到后续增量构件中' },
        { key: 'D', text: '无需提前规划架构，各增量可随意拼装' }
      ],
      answer: ['A', 'B', 'C'],
      note: '增量模型仍需提前设计开放稳健的总体架构以容纳后续构件，故 D 错误。'
    },
    {
      id: 'c2-m4', chapter: 2, type: 'multi', num: 4,
      prompt: '选择软件过程模型的核心判断标准包括：',
      options: [
        { key: 'A', text: '需求是否清晰' },
        { key: 'B', text: '时间是否紧迫' },
        { key: 'C', text: '风险是否可控' },
        { key: 'D', text: '团队人数是否足够' }
      ],
      answer: ['A', 'B', 'C'],
      note: '核心选型维度聚焦需求清晰度、时间紧迫度与风险可控度三项。'
    },

    // ==================== 第三章 软件项目管理 ====================
    {
      id: 'c3-f1', chapter: 3, type: 'fill', num: 1,
      prompt: 'WBS 的中文名称是 ____。',
      blanks: [{ answer: '工作分解结构', accept: ['工作分解结构'] }],
      note: 'WBS = Work Breakdown Structure（工作分解结构）。'
    },
    {
      id: 'c3-f2', chapter: 3, type: 'fill', num: 2,
      prompt: '成本估算时，课件建议用功能估算法与人员投入法进行 ____，以互相印证。',
      blanks: [{ answer: '交叉校验', accept: ['交叉校验', '交叉验证'] }],
      note: '两种估算视角交叉校验，降低单一方法估算偏差。'
    },
    {
      id: 'c3-f3', chapter: 3, type: 'fill', num: 3,
      prompt: '风险优先级按“____ ×影响”进行排序。',
      blanks: [{ answer: '概率', accept: ['概率', '发生概率'] }],
      note: '风险暴露度 = 概率 × 影响。'
    },
    {
      id: 'c3-f4', chapter: 3, type: 'fill', num: 4,
      prompt: '文档必须带齐五个要素：名称、作者、状态、版本号和 ____。',
      blanks: [{ answer: '存放位置（路径/链接）', accept: ['存放位置', '路径', '链接', '路径/链接', '存放位置（路径/链接）', '存放位置(路径/链接)'] }],
      note: '五要素确保团队能快速定位唯一受控版本的文档。'
    },
    {
      id: 'c3-f5', chapter: 3, type: 'fill', num: 5,
      prompt: '质量管理不是最后检查，而是贯穿全过程的 ____ 环。',
      blanks: [{ answer: '反馈', accept: ['反馈'] }],
      note: '质量需要内建于每一阶段的持续评审与反馈闭环中。'
    },

    {
      id: 'c3-s1', chapter: 3, type: 'single', num: 1,
      prompt: '课件认为，项目失败通常不是因为能力不够，而是因为：',
      options: [
        { key: 'A', text: '设备落后' },
        { key: 'B', text: '缺少把工作结构化的管理系统' },
        { key: 'C', text: '时间太长' },
        { key: 'D', text: '客户太挑剔' }
      ],
      answer: ['B'],
      note: '项目管理的本质是通过结构化管理系统对齐目标、进度、风险与质量。'
    },
    {
      id: 'c3-s2', chapter: 3, type: 'single', num: 2,
      prompt: '小而精的项目小组，课件建议的沟通成本较低的人数是：',
      options: [
        { key: 'A', text: '3 人以内' },
        { key: 'B', text: '8 人以内' },
        { key: 'C', text: '15 人以内' },
        { key: 'D', text: '20 人以内' }
      ],
      answer: ['B'],
      note: '8 人以内的小组沟通路径可控，协作效率最高。'
    },
    {
      id: 'c3-s3', chapter: 3, type: 'single', num: 3,
      prompt: '主程序员制的主要风险是：',
      options: [
        { key: 'A', text: '沟通路径多、效率低' },
        { key: 'B', text: '单点依赖高' },
        { key: 'C', text: '管理层级过多' },
        { key: 'D', text: '文档缺失' }
      ],
      answer: ['B'],
      note: '主程序员承担核心技术与决策，一旦离岗或成为瓶颈将导致高单点依赖风险。'
    },
    {
      id: 'c3-s4', chapter: 3, type: 'single', num: 4,
      prompt: '关于里程碑，正确的说法是：',
      options: [
        { key: 'A', text: '里程碑就是一个日期' },
        { key: 'B', text: '里程碑必须有可检查的代表性成果' },
        { key: 'C', text: '里程碑不需要成果' },
        { key: 'D', text: '里程碑只在项目末尾设置' }
      ],
      answer: ['B'],
      note: '没有可验证交付物的“纯日期”不能称为有效里程碑。'
    },
    {
      id: 'c3-s5', chapter: 3, type: 'single', num: 5,
      prompt: '判断 WBS 是否拆到合适粒度，课件的标准是：',
      options: [
        { key: 'A', text: '任务名称足够简短' },
        { key: 'B', text: '每个任务工期都不超过一天' },
        { key: 'C', text: '每个任务只由一个人完成' },
        { key: 'D', text: '能用一句话说清“做完了没有”，任务有输入、输出、负责人和验收标准' }
      ],
      answer: ['D'],
      note: '合适粒度的工作包必须具备清晰输入、输出、负责人与可判定验收标准。'
    },
    {
      id: 'c3-s6', chapter: 3, type: 'single', num: 6,
      prompt: '功能估算法的主要风险是：',
      options: [
        { key: 'A', text: '客户看不懂报价' },
        { key: 'B', text: '预算紧张时客户砍掉“看似不重要”的功能' },
        { key: 'C', text: '过程完全不透明' },
        { key: 'D', text: '无法给出报价' }
      ],
      answer: ['B'],
      note: '按功能拆分报价时，客户容易误砍安全、日志、运维等隐性却关键的基础功能。'
    },
    {
      id: 'c3-s7', chapter: 3, type: 'single', num: 7,
      prompt: '风险应对四件套不包括：',
      options: [
        { key: 'A', text: '规避' },
        { key: 'B', text: '监控' },
        { key: 'C', text: '应急' },
        { key: 'D', text: '加班' }
      ],
      answer: ['D'],
      note: '风险应对通常围绕规避、减轻、监控、应急展开，盲目加班不是风险管理手段。'
    },
    {
      id: 'c3-s8', chapter: 3, type: 'single', num: 8,
      prompt: '在配置管理中，“每个里程碑冻结一个可交付状态，后续变更都从基线算起”描述的是：',
      options: [
        { key: 'A', text: '基线' },
        { key: 'B', text: '配置项' },
        { key: 'C', text: '变更记录' },
        { key: 'D', text: '可追溯' }
      ],
      answer: ['A'],
      note: '基线（Baseline）是经正式评审通过并冻结的配置状态，作为后续变更的基准点。'
    },
    {
      id: 'c3-s9', chapter: 3, type: 'single', num: 9,
      prompt: '课件列出的八类风险入口中，不包括下列哪一类：',
      options: [
        { key: 'A', text: '计划、管理' },
        { key: 'B', text: '需求、技术' },
        { key: 'C', text: '人员、产品' },
        { key: 'D', text: '财务、法务' }
      ],
      answer: ['D'],
      note: '课件八类项目风险入口聚焦工程维度，不包含财务、法务。'
    },
    {
      id: 'c3-s10', chapter: 3, type: 'single', num: 10,
      prompt: 'AI 项目管理工作台中，范围、优先级和上线决策必须：',
      options: [
        { key: 'A', text: '由 AI 决定' },
        { key: 'B', text: '由人拍板' },
        { key: 'C', text: '投票决定' },
        { key: 'D', text: '随机决定' }
      ],
      answer: ['B'],
      note: '范围取舍、优先级排序和上线放行承担业务与法律责任，必须由人拍板。'
    },

    {
      id: 'c3-m1', chapter: 3, type: 'multi', num: 1,
      prompt: '课件指出，出现进度偏差并定位原因后，可采取的调整动作包括：',
      options: [
        { key: 'A', text: '不查原因直接加人或加班' },
        { key: 'B', text: '并行化、调整资源，把非关键路径上的人调到关键路径' },
        { key: 'C', text: '重排里程碑，必要时砍范围或调时间基线' },
        { key: 'D', text: '同步客户与承诺，透明沟通新的交付预期' }
      ],
      answer: ['B', 'C', 'D'],
      note: '布鲁克斯法则警示：后期盲目加人反而增加沟通成本，应优先资源调配、重排基线与透明同步。'
    },
    {
      id: 'c3-m2', chapter: 3, type: 'multi', num: 2,
      prompt: '小而精项目小组的三类角色是：',
      options: [
        { key: 'A', text: '项目经理' },
        { key: 'B', text: '开发与测试' },
        { key: 'C', text: '配置与资料' },
        { key: 'D', text: '财务审计' }
      ],
      answer: ['A', 'B', 'C'],
      note: '核心三类角色：项目经理、开发与测试、配置与资料。'
    },
    {
      id: 'c3-m3', chapter: 3, type: 'multi', num: 3,
      prompt: '常见的团队管理机制包括：',
      options: [
        { key: 'A', text: '民主分权制' },
        { key: 'B', text: '主程序员制' },
        { key: 'C', text: '项目经理制' },
        { key: 'D', text: '自由放任制' }
      ],
      answer: ['A', 'B', 'C'],
      note: '软件工程经典三种团队组织模式：民主分权制、主程序员制、项目经理制（现代分层式）。'
    },
    {
      id: 'c3-m4', chapter: 3, type: 'multi', num: 4,
      prompt: '风险识别“三问”包括：',
      options: [
        { key: 'A', text: '什么可能让计划失效' },
        { key: 'B', text: '谁最早能观察到信号' },
        { key: 'C', text: '发生后谁有能力处理' },
        { key: 'D', text: '谁投入的资金最多' }
      ],
      answer: ['A', 'B', 'C'],
      note: '风险识别三问聚焦失效点、预警人与处置责任人。'
    },
    {
      id: 'c3-m5', chapter: 3, type: 'multi', num: 5,
      prompt: '针对“核心成员离职”风险，课件列举的韧性建设措施包括：',
      options: [
        { key: 'A', text: '知识共享机制与配置管理留痕' },
        { key: 'B', text: '新人培养计划' },
        { key: 'C', text: '备份负责人' },
        { key: 'D', text: '等离职发生后再临时招聘' }
      ],
      answer: ['A', 'B', 'C'],
      note: '韧性建设重在事前留痕、人才培养与双人备份，而非事后临时补救。'
    },

    // ==================== 第四章 基于计算机的系统工程 ====================
    {
      id: 'c4-f1', chapter: 4, type: 'fill', num: 1,
      prompt: 'C/S 结构的中文含义是 ____ /服务器结构。',
      blanks: [{ answer: '客户机', accept: ['客户机', '客户端'] }],
      note: 'C/S = Client / Server，即客户机/服务器结构。'
    },
    {
      id: 'c4-f2', chapter: 4, type: 'fill', num: 2,
      prompt: 'MVC 模式中，C 代表 ____。',
      blanks: [{ answer: '控制器（Controller）', accept: ['控制器', 'Controller', '控制器（Controller）', '控制器(Controller)'] }],
      note: 'MVC = Model（模型）- View（视图）- Controller（控制器）。'
    },
    {
      id: 'c4-f3', chapter: 4, type: 'fill', num: 3,
      prompt: '前端技术三要素是 HTML、CSS 和 ____。',
      blanks: [{ answer: 'JavaScript', accept: ['JavaScript', 'JS'] }],
      note: 'HTML 负责结构、CSS 负责表现、JavaScript 负责行为交互。'
    },
    {
      id: 'c4-f4', chapter: 4, type: 'fill', num: 4,
      prompt: '数据流图 DFD 中流动的只有 ____，并不包含控制过程。',
      blanks: [{ answer: '数据', accept: ['数据'] }],
      note: 'DFD 描述数据的流动与变换，不表示程序执行控制流或判断分支。'
    },
    {
      id: 'c4-f5', chapter: 4, type: 'fill', num: 5,
      prompt: '可行性分析从技术、经济和 ____ 三个维度展开。',
      blanks: [{ answer: '应用（操作）', accept: ['应用', '操作', '应用（操作）', '应用(操作)', '应用可行性', '操作可行性'] }],
      note: '可行性研究三大基本维度：技术可行性、经济可行性、应用（操作）可行性。'
    },

    {
      id: 'c4-s1', chapter: 4, type: 'single', num: 1,
      prompt: 'C/S 结构属于典型的几层结构：',
      options: [
        { key: 'A', text: '一层' },
        { key: 'B', text: '两层' },
        { key: 'C', text: '三层' },
        { key: 'D', text: '四层' }
      ],
      answer: ['B'],
      note: '传统 C/S 架构由客户机层与数据库服务器层构成，属于典型两层结构。'
    },
    {
      id: 'c4-s2', chapter: 4, type: 'single', num: 2,
      prompt: 'B/S 结构中客户机的特点是：',
      options: [
        { key: 'A', text: '需安装专用程序' },
        { key: 'B', text: '只需浏览器，无需安装程序' },
        { key: 'C', text: '需安装数据库' },
        { key: 'D', text: '需安装编译器' }
      ],
      answer: ['B'],
      note: 'B/S（Browser/Server）架构实现零客户端部署，只需通用浏览器即可访问。'
    },
    {
      id: 'c4-s3', chapter: 4, type: 'single', num: 3,
      prompt: '用例图是从系统的哪个角度定义功能需求的：',
      options: [
        { key: 'A', text: '内部实现' },
        { key: 'B', text: '外部' },
        { key: 'C', text: '底层代码' },
        { key: 'D', text: '数据库结构' }
      ],
      answer: ['B'],
      note: '用例图站在外部参与者（Actor）视角，描述系统对外提供的功能服务。'
    },
    {
      id: 'c4-s4', chapter: 4, type: 'single', num: 4,
      prompt: '用例关系中，被包含用例“一定执行”的是：',
      options: [
        { key: 'A', text: '泛化' },
        { key: 'B', text: '包含' },
        { key: 'C', text: '扩展' },
        { key: 'D', text: '依赖' }
      ],
      answer: ['B'],
      note: '包含（<<include>>）表示必选执行；扩展（<<extend>>）表示特定条件下的可选增强。'
    },
    {
      id: 'c4-s5', chapter: 4, type: 'single', num: 5,
      prompt: '依据数据流图的绘制原则，数据流不能从外部实体直接到数据存储，也不能从数据存储直接到外部实体，必须经过：',
      options: [
        { key: 'A', text: '加工' },
        { key: 'B', text: '数据流' },
        { key: 'C', text: '状态转换图' },
        { key: 'D', text: '用例' }
      ],
      answer: ['A'],
      note: '任何数据读写都必须通过加工（处理）节点完成。'
    },
    {
      id: 'c4-s6', chapter: 4, type: 'single', num: 6,
      prompt: '0 层数据流图把整个系统看作：',
      options: [
        { key: 'A', text: '多个加工' },
        { key: 'B', text: '编号为 0 的一个加工' },
        { key: 'C', text: '一个数据存储' },
        { key: 'D', text: '一个外部实体' }
      ],
      answer: ['B'],
      note: '0 层（顶层/高层）DFD 将整个系统抽象为一个编号为 0 的加工，体现系统与外部实体的数据接口。'
    },
    {
      id: 'c4-s7', chapter: 4, type: 'single', num: 7,
      prompt: '功能结构层次图描述的是：',
      options: [
        { key: 'A', text: '数据在系统中的流动方向' },
        { key: 'B', text: '对象在不同状态之间的切换' },
        { key: 'C', text: '系统中模块的调用关系和层次关系' },
        { key: 'D', text: '部门/角色间的业务流转' }
      ],
      answer: ['C'],
      note: 'A 为 DFD，B 为状态转换图，C 为功能结构层次图，D 为跨职能系统流程图。'
    },
    {
      id: 'c4-s8', chapter: 4, type: 'single', num: 8,
      prompt: '数据字典中，数据项是：',
      options: [
        { key: 'A', text: '动态数据' },
        { key: 'B', text: '不可再分的最小数据单元' },
        { key: 'C', text: '持久保存的数据集合' },
        { key: 'D', text: '加工逻辑' }
      ],
      answer: ['B'],
      note: '数据项（数据元素）是数据的最小组成单位；动态数据是数据流，持久集合是数据存储。'
    },
    {
      id: 'c4-s9', chapter: 4, type: 'single', num: 9,
      prompt: '可行性分析八步法的第一步是：',
      options: [
        { key: 'A', text: '业务建模' },
        { key: 'B', text: '复查系统的规模和目标' },
        { key: 'C', text: '编写可行性报告' },
        { key: 'D', text: '提交审核' }
      ],
      answer: ['B'],
      note: '可行性研究必须先复查并确认系统的规模和目标。'
    },
    {
      id: 'c4-s10', chapter: 4, type: 'single', num: 10,
      prompt: '可行性分析报告的结论需要从哪些方面给出：',
      options: [
        { key: 'A', text: '仅技术可行性' },
        { key: 'B', text: '技术、操作、经济、进度、风险五方面' },
        { key: 'C', text: '仅经济可行性' },
        { key: 'D', text: '仅进度安排' }
      ],
      answer: ['B'],
      note: '综合结论需全面覆盖技术、操作、经济、进度和风险五个维度。'
    },

    {
      id: 'c4-m1', chapter: 4, type: 'multi', num: 1,
      prompt: '计算机系统由下列哪些元素组成：',
      options: [
        { key: 'A', text: '硬件、软件' },
        { key: 'B', text: '数据资源、网络资源' },
        { key: 'C', text: '使用系统的人' },
        { key: 'D', text: '自然气候' }
      ],
      answer: ['A', 'B', 'C'],
      note: '计算机系统包含硬件、软件、数据/网络资源以及人机协同中的人。'
    },
    {
      id: 'c4-m2', chapter: 4, type: 'multi', num: 2,
      prompt: '用例图中行为者与用例之间的三种关系是：',
      options: [
        { key: 'A', text: '泛化' },
        { key: 'B', text: '包含' },
        { key: 'C', text: '扩展' },
        { key: 'D', text: '关联' }
      ],
      answer: ['A', 'B', 'C'],
      note: '按课件参考答案本题选 ABC（泛化、包含、扩展为重点考察的三类关系）。'
    },
    {
      id: 'c4-m3', chapter: 4, type: 'multi', num: 3,
      prompt: '数据流图 DFD 的四种基本符号包括：',
      options: [
        { key: 'A', text: '外部实体' },
        { key: 'B', text: '加工/处理' },
        { key: 'C', text: '数据存储' },
        { key: 'D', text: '数据流' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: 'DFD 四要素：外部实体、加工/处理、数据存储、数据流。'
    },
    {
      id: 'c4-m4', chapter: 4, type: 'multi', num: 4,
      prompt: '数据字典主要记录的内容包括：',
      options: [
        { key: 'A', text: '数据流' },
        { key: 'B', text: '数据项' },
        { key: 'C', text: '数据存储' },
        { key: 'D', text: '数据处理' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '数据字典四类条目：数据流、数据项、数据存储、数据处理。'
    },
    {
      id: 'c4-m5', chapter: 4, type: 'multi', num: 5,
      prompt: '课件中，用例图按由粗到细的粒度划分的等级包括：',
      options: [
        { key: 'A', text: '概述级：总体描述系统' },
        { key: 'B', text: '用户级：划分功能模块' },
        { key: 'C', text: '功能级：模块再细化，粒度最细' },
        { key: 'D', text: '实现级：描述类的具体实现代码' }
      ],
      answer: ['A', 'B', 'C'],
      note: '用例图粒度分三级：概述级、用户级、功能级，不涉及底层代码实现级。'
    },

    // ==================== 第五章 软件需求分析 ====================
    {
      id: 'c5-f1', chapter: 5, type: 'fill', num: 1,
      prompt: '软件需求分为业务需求、用户需求和 ____ 三个层次。',
      blanks: [{ answer: '功能需求', accept: ['功能需求'] }],
      note: '软件需求三层次：业务需求（Why）→ 用户需求（What）→ 功能需求（系统具体行为）。'
    },
    {
      id: 'c5-f2', chapter: 5, type: 'fill', num: 2,
      prompt: '需求分析阶段结束后，由系统分析员写出 ____。',
      blanks: [{ answer: '软件需求规格说明书（SRS）', accept: ['软件需求规格说明书', 'SRS', '软件需求规格说明书（SRS）', '软件需求规格说明书(SRS)', '需求规格说明书'] }],
      note: 'SRS（Software Requirements Specification）是需求分析的最终正式交付物。'
    },
    {
      id: 'c5-f3', chapter: 5, type: 'fill', num: 3,
      prompt: '结构化分析方法以 ____ 为核心，采用 E-R 图、DFD 和状态转换图等表达需求。',
      blanks: [{ answer: '数据字典', accept: ['数据字典'] }],
      note: '结构化分析模型以数据字典为核心，外围围绕 E-R 图、DFD 与状态转换图。'
    },
    {
      id: 'c5-f4', chapter: 5, type: 'fill', num: 4,
      prompt: 'E-R 图的三种基本成分是实体、属性和 ____。',
      blanks: [{ answer: '关系（联系）', accept: ['关系', '联系', '关系（联系）', '关系(联系)'] }],
      note: 'Entity-Relationship Diagram 三要素：实体、属性、关系（联系）。'
    },
    {
      id: 'c5-f5', chapter: 5, type: 'fill', num: 5,
      prompt: '第二范式在满足第一范式的基础上，要求消除 ____ 依赖。',
      blanks: [{ answer: '部分', accept: ['部分', '部分函数'] }],
      note: '2NF 消除非主属性对主键的部分依赖；3NF 消除非主属性对主键的传递依赖。'
    },

    {
      id: 'c5-s1', chapter: 5, type: 'single', num: 1,
      prompt: '需求分析的基本任务回答的核心问题是：',
      options: [
        { key: 'A', text: '怎样完成工作' },
        { key: 'B', text: '必须完成哪些工作' },
        { key: 'C', text: '何时完成工作' },
        { key: 'D', text: '由谁完成工作' }
      ],
      answer: ['B'],
      note: '需求分析解决“做什么”（必须完成哪些工作），软件设计解决“怎么做”。'
    },
    {
      id: 'c5-s2', chapter: 5, type: 'single', num: 2,
      prompt: '在结构化分析中，状态转换图对应的模型是：',
      options: [
        { key: 'A', text: '行为模型' },
        { key: 'B', text: '功能模型（数据流图）' },
        { key: 'C', text: '数据模型（实体关系图）' },
        { key: 'D', text: '过程模型（系统流程图）' }
      ],
      answer: ['A'],
      note: '结构化分析三模型：E-R 图（数据模型）、DFD（功能模型）、状态转换图（行为模型）。'
    },
    {
      id: 'c5-s3', chapter: 5, type: 'single', num: 3,
      prompt: '“秋千漫画”案例说明：',
      options: [
        { key: 'A', text: '需求会自动准确传递' },
        { key: 'B', text: '需求在层层转述中会失真，须反复确认' },
        { key: 'C', text: '原型对需求确认没有作用' },
        { key: 'D', text: '沟通在需求阶段不重要' }
      ],
      answer: ['B'],
      note: '经典的树上秋千漫画揭示了客户、分析、设计、开发间需求理解偏差与失真问题。'
    },
    {
      id: 'c5-s4', chapter: 5, type: 'single', num: 4,
      prompt: '业务需求对应下列哪个追问：',
      options: [
        { key: 'A', text: 'why（为什么做）' },
        { key: 'B', text: 'what（做什么）' },
        { key: 'C', text: 'how（怎么做）' },
        { key: 'D', text: 'when（何时做）' }
      ],
      answer: ['A'],
      note: '业务需求阐明组织为什么要开发该系统及其商业/业务目标。'
    },
    {
      id: 'c5-s5', chapter: 5, type: 'single', num: 5,
      prompt: '课件中，“说明软件系统不应该做什么”的需求属于：',
      options: [
        { key: 'A', text: '功能需求' },
        { key: 'B', text: '性能需求' },
        { key: 'C', text: '未来要求' },
        { key: 'D', text: '逆向需求' }
      ],
      answer: ['D'],
      note: '逆向需求明确界定系统禁止执行或不负责的范围，防止范围蔓延。'
    },
    {
      id: 'c5-s6', chapter: 5, type: 'single', num: 6,
      prompt: '结构化分析通常从数据流图的哪一端着手分析：',
      options: [
        { key: 'A', text: '输入端' },
        { key: 'B', text: '输出端' },
        { key: 'C', text: '中间层' },
        { key: 'D', text: '数据存储' }
      ],
      answer: ['B'],
      note: '从输出端（用户所需结果）反推所需的加工和输入数据，更不易遗漏。'
    },
    {
      id: 'c5-s7', chapter: 5, type: 'single', num: 7,
      prompt: 'E-R 图中能唯一确定一条数据记录的属性称为：',
      options: [
        { key: 'A', text: '外键' },
        { key: 'B', text: '标识符（主键）' },
        { key: 'C', text: '普通属性' },
        { key: 'D', text: '联系' }
      ],
      answer: ['B'],
      note: '标识符（主键）用于唯一标识实体集中的每一个实体实例。'
    },
    {
      id: 'c5-s8', chapter: 5, type: 'single', num: 8,
      prompt: '课件中“教师与课程”之间的“教”的联系属于：',
      options: [
        { key: 'A', text: '一对一' },
        { key: 'B', text: '一对多' },
        { key: 'C', text: '多对多' },
        { key: 'D', text: '没有联系' }
      ],
      answer: ['B'],
      note: '按课件案例及参考答案，一名教师可教多门课程，每门课对应一名任课教师，属一对多（1:N）。'
    },
    {
      id: 'c5-s9', chapter: 5, type: 'single', num: 9,
      prompt: '第三范式要求消除的是：',
      options: [
        { key: 'A', text: '部分依赖' },
        { key: 'B', text: '传递依赖' },
        { key: 'C', text: '数据重复' },
        { key: 'D', text: '主键约束' }
      ],
      answer: ['B'],
      note: '3NF 要求非主属性之间不存在依赖，即消除非主属性对主键的传递依赖。'
    },
    {
      id: 'c5-s10', chapter: 5, type: 'single', num: 10,
      prompt: '数据字典中的“数据存储”在数据库设计中对应：',
      options: [
        { key: 'A', text: '字段' },
        { key: 'B', text: '数据库表' },
        { key: 'C', text: '索引' },
        { key: 'D', text: '视图' }
      ],
      answer: ['B'],
      note: '数据存储映射为数据库表，数据项映射为表中的字段（列）。'
    },

    {
      id: 'c5-m1', chapter: 5, type: 'multi', num: 1,
      prompt: '软件需求的特点包括：',
      options: [
        { key: 'A', text: '模糊性' },
        { key: 'B', text: '不确定性' },
        { key: 'C', text: '变化性' },
        { key: 'D', text: '主观性' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '软件需求天然带有模糊性、不确定性、变化性与主观性。'
    },
    {
      id: 'c5-m2', chapter: 5, type: 'multi', num: 2,
      prompt: '需求分析的主要任务包括：',
      options: [
        { key: 'A', text: '确定综合要求' },
        { key: 'B', text: '分析数据要求' },
        { key: 'C', text: '抽象逻辑模型' },
        { key: 'D', text: '形成规格说明书' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '四项共同构成需求分析的完整任务链条。'
    },
    {
      id: 'c5-m3', chapter: 5, type: 'multi', num: 3,
      prompt: '需求验证需要检验的特性包括：',
      options: [
        { key: 'A', text: '正确性' },
        { key: 'B', text: '一致性' },
        { key: 'C', text: '完整性' },
        { key: 'D', text: '可验证性' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '需求验证聚焦正确性、一致性、完整性与可验证性（可测试性）。'
    },
    {
      id: 'c5-m4', chapter: 5, type: 'multi', num: 4,
      prompt: '需求获取的常用方法包括：',
      options: [
        { key: 'A', text: '访谈' },
        { key: 'B', text: '调查表' },
        { key: 'C', text: '实地考察' },
        { key: 'D', text: '快速原型法' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      note: '访谈、调查表、实地考察与快速原型法是需求获取四大常用技术。'
    },
    {
      id: 'c5-m5', chapter: 5, type: 'multi', num: 5,
      prompt: '课件指出，进行数据规范化的目的包括：',
      options: [
        { key: 'A', text: '消除冗余，避免同一信息在多处反复出现' },
        { key: 'B', text: '消除多义性，使实体中各属性含义清楚、唯一' },
        { key: 'C', text: '尽量保留属性中的重复组与组合项以增强表达能力' },
        { key: 'D', text: '允许同一属性具有多种含义以适应不同业务' }
      ],
      answer: ['A', 'B'],
      note: '规范化旨在消除冗余与多义性、实现概念单一化（排除重复组与组合项）。'
    }
  ];

  window.SE_BANK.chapters.push(...chaptersPart1);
  window.SE_BANK.objective.push(...objectivePart1);
})();
