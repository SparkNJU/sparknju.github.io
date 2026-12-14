import type { Locale } from './config';

interface ProjectCopy {
  title: string;
  label: string;
  description: string;
  technologies: string[];
  href?: string;
}

interface Translation {
  meta: {
    title: string;
    description: string;
  };
  ui: {
    skipToContent: string;
    primaryNavigation: string;
    homeAriaLabel: string;
    languageSwitchLabel: string;
    languageSwitchAria: string;
    footerBeforeAstro: string;
    footerAfterAstro: string;
    focusAriaLabel: string;
    technologyAriaLabel: string;
    navigation: Array<{ label: string; section: string }>;
  };
  home: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    intro: string;
    primaryAction: string;
    secondaryAction: string;
    note: string;
    focusEyebrow: string;
    focusQuestion: string;
    focusPoints: string[];
    workEyebrow: string;
    workTitle: string;
    workDescription: string;
    projects: ProjectCopy[];
    researchEyebrow: string;
    researchTitle: string;
    researchItems: Array<{ title: string; description: string }>;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutParagraphs: string[];
  };
}

export const translations: Record<Locale, Translation> = {
  'zh-CN': {
    meta: {
      title: 'Spark Zhang · Agent Harness, Memory & Context',
      description:
        'Spark Zhang（Yaoyu Zhang）的个人主页，关注 Agent Harness、Agentic Context Engineering 与 Agentic Memory，记录项目、研究和技术实践。',
    },
    ui: {
      skipToContent: '跳转到正文',
      primaryNavigation: '主导航',
      homeAriaLabel: 'Spark Zhang 首页',
      languageSwitchLabel: 'English',
      languageSwitchAria: 'Switch to English',
      footerBeforeAstro: '使用 ',
      footerAfterAstro: ' 构建，保持好奇。',
      focusAriaLabel: '当前关注',
      technologyAriaLabel: '相关技术',
      navigation: [
        { label: '精选工作', section: 'selected-work' },
        { label: '研究兴趣', section: 'research' },
        { label: '关于我', section: 'about' },
      ],
    },
    home: {
      eyebrow: 'Spark Zhang · @SparkNJU',
      headlinePrefix: 'Agent Harness,',
      headlineAccent: 'Memory & Context.',
      intro:
        '我是 Spark，南京大学软件工程本科生，已推免至清华大学深圳国际研究生院电子信息专业，预计于 2027 年 9 月入学。目前在枢宇科技开发面向集成电路设计自动化的 Agent 系统 Orvix。',
      primaryAction: '访问我的 GitHub',
      secondaryAction: '查看精选工作',
      note: '南京大学 → 清华大学 · 预计 2027 年入学',
      focusEyebrow: '当前关注的问题',
      focusQuestion: 'Agent 如何可靠地完成长程任务？',
      focusPoints: [
        'Tool Selection · 选择并调用合适的工具',
        'Context Adaptation · 让上下文随任务持续演化',
        'Memory Evolution · 沉淀、链接并复用经验',
      ],
      workEyebrow: '精选工作与项目',
      workTitle: '构建实用的 Agent 系统。',
      workDescription: '覆盖 Agent 基础设施、开发者工具与 AI 辅助工程的项目实践。',
      projects: [
        {
          title: 'Orvix',
          label: '未开源项目 · Agent 系统',
          description:
            'Orvix 是面向集成电路设计自动化的多智能体系统。用户可以通过命令行、Web 和 IDE 调用设计工具，并通过插件和 Skills 扩展工作流。',
          technologies: ['Multi-Agent', 'IC 设计自动化'],
        },
        {
          title: 'SparkCode',
          label: '开源项目 · TypeScript / Node.js',
          description:
            '一个不依赖 Agent 框架、从零实现的编程智能体，具备工具执行、上下文压缩、会话持久化和终端交互界面。',
          technologies: ['Agent Harness', 'Terminal UI'],
          href: 'https://github.com/SparkNJU/SparkCode',
        },
        {
          title: 'Web-AIEDA',
          label: '科研项目 · Java / TypeScript / Vue',
          description:
            '在清华大学科研实习期间开发的 AI 电子设计自动化平台，结合全栈工程、模块化 Agent 工作流与流式交互。',
          technologies: ['Full Stack', 'Streaming Interactions'],
          href: 'https://github.com/SparkNJU/Web-AIEDA',
        },
      ],
      researchEyebrow: '研究兴趣',
      researchTitle: '从模型能力，到可靠的 Agent 协作。',
      researchItems: [
        {
          title: 'Agent Harness',
          description: '研究 Tool Calling、执行环境与任务编排，为 Long-Horizon Agents 提供可靠运行基础。',
        },
        {
          title: 'Agentic Context Engineering',
          description: '研究 Context Adaptation、动态组织与增量更新，让上下文能够随任务持续演化。',
        },
        {
          title: 'Agentic Memory',
          description: '研究记忆的动态组织、链接与演化，让 Agent 能跨任务积累并复用经验。',
        },
      ],
      aboutEyebrow: '关于我',
      aboutTitle: '以研究的心态做工程。',
      aboutParagraphs: [
        '我欢迎科研、开源与技术合作。近期工作涵盖 Agent 算法、前后端开发、自动化评估与开发者体验。',
        '在南京大学，我的软件工程专业推免排名为第一（1/226）；已推免至清华大学深圳国际研究生院电子信息专业，预计于 2027 年 9 月入学。',
      ],
    },
  },
  en: {
    meta: {
      title: 'Spark Zhang · Agent Harness, Memory & Context',
      description:
        'The personal site of Yaoyu Zhang (Spark), focused on agent harnesses, agentic context engineering, and agentic memory.',
    },
    ui: {
      skipToContent: 'Skip to content',
      primaryNavigation: 'Primary navigation',
      homeAriaLabel: 'Spark Zhang, home',
      languageSwitchLabel: '简体中文',
      languageSwitchAria: '切换到简体中文',
      footerBeforeAstro: 'Built with ',
      footerAfterAstro: ' and curiosity.',
      focusAriaLabel: 'Current focus',
      technologyAriaLabel: 'Technologies',
      navigation: [
        { label: 'Selected work', section: 'selected-work' },
        { label: 'Research', section: 'research' },
        { label: 'About', section: 'about' },
      ],
    },
    home: {
      eyebrow: 'Yaoyu Zhang · @SparkNJU',
      headlinePrefix: 'Agent Harness,',
      headlineAccent: 'Memory & Context.',
      intro:
        'I’m Spark, a Software Engineering undergraduate at Nanjing University and an incoming master’s student at Tsinghua University SIGS. At Orvix, I develop AI agents for IC design automation.',
      primaryAction: 'Explore my GitHub',
      secondaryAction: 'View selected work',
      note: 'NJU → Tsinghua SIGS · Incoming 2027',
      focusEyebrow: 'Current question',
      focusQuestion: 'How can agents work reliably over long tasks?',
      focusPoints: [
        'Tool Selection · Select and use the right tools',
        'Context Adaptation · Evolve context as work progresses',
        'Memory Evolution · Accumulate and reuse experience',
      ],
      workEyebrow: 'Selected work',
      workTitle: 'Building practical agent systems.',
      workDescription:
        'Projects across agent infrastructure, developer tools, and AI-assisted engineering.',
      projects: [
        {
          title: 'Orvix',
          label: 'Private project · Agent systems',
          description:
            'A multi-agent system for IC design automation, with extensible workflows across the command line, web, and IDE.',
          technologies: ['Multi-agent', 'IC design automation'],
        },
        {
          title: 'SparkCode',
          label: 'Open source · TypeScript / Node.js',
          description:
            'A coding agent built from scratch without agent frameworks, featuring tool execution, context compaction, and session persistence.',
          technologies: ['Agent harness', 'Terminal UI'],
          href: 'https://github.com/SparkNJU/SparkCode',
        },
        {
          title: 'Web-AIEDA',
          label: 'Research project · Java / TypeScript / Vue',
          description:
            'An AI-assisted electronic design automation platform combining full-stack engineering with modular agent workflows.',
          technologies: ['Full stack', 'Streaming interactions'],
          href: 'https://github.com/SparkNJU/Web-AIEDA',
        },
      ],
      researchEyebrow: 'Research interests',
      researchTitle: 'From capable models to dependable collaborators.',
      researchItems: [
        {
          title: 'Agent Harness',
          description:
            'Tool calling, execution environments, and orchestration for reliable long-horizon agents.',
        },
        {
          title: 'Agentic Context Engineering',
          description:
            'Context adaptation, structured updates, and evolving contexts for long-horizon tasks.',
        },
        {
          title: 'Agentic Memory',
          description: 'Dynamic organization, linking, and evolution of memories across tasks.',
        },
      ],
      aboutEyebrow: 'About me',
      aboutTitle: 'Engineering with a research mindset.',
      aboutParagraphs: [
        'I’m interested in research, open source, and technical collaboration. My recent work spans agent algorithms, full-stack development, automated evaluation, and developer experience.',
        'At Nanjing University, I ranked first of 226 in Software Engineering for graduate admission by recommendation. I expect to begin my master’s studies in Electronic Information at Tsinghua SIGS in September 2027.',
      ],
    },
  },
};
