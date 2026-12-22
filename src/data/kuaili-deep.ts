export interface KuailiPlanAnalysis {
  id: string;
  tierGroup: '周期月付（IEPL 专线）' | '年付轻量（IEPL 专线）' | '一次性不限时（IPLC 专线）' | '定制静态住宅 IP';
  name: string;
  originalPriceLabel: string;
  discountedPriceLabel: string;
  trafficLabel: string;
  unitCostLabel: string;
  billingMechanism: string;
  bestFor: string;
  decisionNote: string;
}

export interface KuailiDecisionInsight {
  title: string;
  metricTag: string;
  summary: string;
  detail: string;
}

export interface KuailiClientMatrixRow {
  client: string;
  platforms: string;
  coreSupport: string;
  vlessAndMultiplier: string;
  setupDifficulty: string;
  recommendedRole: string;
}

export interface KuailiProfileItem {
  title: string;
  description: string;
}

export interface KuailiBoundaryItem {
  topic: string;
  factSummary: string;
  practicalAdvice: string;
}

export interface KuailiCheckoutStep {
  step: string;
  target: string;
  detail: string;
}

export interface KuailiDeepReview {
  overviewTitle: string;
  overviewLead: string;
  architectureHighlights: {
    title: string;
    body: string;
  }[];
  planAnalyses: KuailiPlanAnalysis[];
  mathAndUpgradeInsights: KuailiDecisionInsight[];
  clientMatrixIntro: string;
  clientMatrix: KuailiClientMatrixRow[];
  multiDevicePractice: string[];
  suitableProfiles: KuailiProfileItem[];
  unsuitableProfiles: KuailiProfileItem[];
  knownBoundaries: KuailiBoundaryItem[];
  checkoutChecklist: KuailiCheckoutStep[];
}

export const KUAILI_DEEP_REVIEW: KuailiDeepReview = {
  overviewTitle: '快狸（Kuaili）全系产品线与技术架构深度解析',
  overviewLead:
    '快狸自 2023 年运营以来，形成了覆盖周期月付、轻量年付、永久不限时与美国静态住宅 IP 的四条清晰产品线，共 7 个在售档位。与其他只提供单一月付或高倍率折算的服务不同，快狸的核心特点集中在三个可量化的工程参数：全系采用 VLESS 协议、标注 60+ 节点且全节点按 1 倍倍率计费、同时不限制在线客户端数量。下文从真实账面成本、跨档位升级临界点、多端客户端兼容性以及使用边界四个维度展开拆解，帮助你在下单前准确匹配自己的流量曲线与设备组合。',
  architectureHighlights: [
    {
      title: 'VLESS 协议与全节点 1 倍倍率的实际价值',
      body: '快狸全系采用 VLESS 协议，相比早期加密开销偏高的传统协议，在移动端低功耗芯片与桌面端高并发连接下具备更轻量的握手与转发表现。更直接影响账面成本的是“全节点 1 倍倍率”规则：不少同类服务会将专线或热门地区节点设为 1.5 倍、2 倍甚至 3 倍扣流，导致 150GB 标称额度实际只能消耗 50GB 至 100GB；而在 1 倍倍率体系下，无论切换到香港、台湾、日本、新加坡还是欧美节点，实际消耗与账面流量保持 1:1 对应，预算核算更透明。',
    },
    {
      title: 'IEPL 与 IPLC 双专线分层逻辑',
      body: '快狸在产品结构上将日常周期套餐与永久备用套餐做了线路分层：小狸、灵狸、天狸与森狸四款周期套餐标注 IEPL 专线并结合三网优化，面向高频办公、科研检索与多设备持续在线；狸王 100G 与 300G 一次性套餐则标注全 IPLC 专线，强调跨周期保留额度与稳定的跨境传输表现。两种专线架构在晚高峰稳定性上普遍优于普通公网直连中转，但实际延迟与吞吐依然取决于用户本地宽带运营商、Wi-Fi 或 5G 末梢质量以及目标站点自身负载。',
    },
    {
      title: '“每 30 天刷新”与自然月重置的差异',
      body: '快狸的周期月付（小狸、灵狸、天狸）及森狸年付均采用“每 30 天刷新”机制，而非固定在每月 1 日清零。这意味着你的刷新日以开通时间起每满 30 天滚动计算：遇到 31 天的大月，下一次刷新日期会提前 1 天；遇到 28 天的二月，则会顺延 2 天。对于习惯月底集中同步云盘或下载大型数据集的用户，建议在客户端内开启流量提醒，避免误按自然月估算余量。',
    },
    {
      title: '不限同时在线设备数的多端协同意义',
      body: '在电脑办公与手机随身访问并存的常态下，设备数限制往往比流量本身更容易引发掉线或踢号问题。快狸明确标注不限制同时在线客户端数量，允许个人将同一份订阅同步配置在 Windows 台式机、macOS 笔记本、iPhone、Android 手机与平板电脑上，无需为第二台设备重复付费。但需注意，多端共享的是同一个账户的周期总流量，后台自动更新、云相册同步与视频清晰度自适应会共同消耗额度。',
    },
  ],
  planAnalyses: [
    {
      id: 'kuaili-xiaoli',
      tierGroup: '周期月付（IEPL 专线）',
      name: '小狸基础版',
      originalPriceLabel: '¥22/月',
      discountedPriceLabel: '¥17.60/月（优惠码 kl888 8 折参考）',
      trafficLabel: '150GB / 每 30 天刷新',
      unitCostLabel: '折后约 ¥0.117/GB（原价约 ¥0.147/GB）',
      billingMechanism: '支持月付、季付、半年付、年付；全节点 1 倍倍率；不限同时在线设备。',
      bestFor: '电脑与手机双端日常使用、网页检索、常规 AI 对话、文档协作及轻中度流媒体观看。',
      decisionNote:
        '作为快狸的基准入门档，150GB 按 30 天均摊约合每天 5GB。在 1 倍倍率不打折的前提下，足够覆盖绝大多数个人用户的日常网页、开发文档、社交软件与每周数小时 1080P 视频需求，是首次上手快狸试错成本最均衡的起点。',
    },
    {
      id: 'kuaili-lingli',
      tierGroup: '周期月付（IEPL 专线）',
      name: '灵狸标准版',
      originalPriceLabel: '¥35/月',
      discountedPriceLabel: '¥28/月（优惠码 kl888 8 折参考）',
      trafficLabel: '300GB / 每 30 天刷新',
      unitCostLabel: '折后约 ¥0.093/GB（原价约 ¥0.117/GB）',
      billingMechanism: '每 30 天刷新 300GB；IEPL 专线；全节点 1 倍倍率；不限同时在线设备。',
      bestFor: '高频远程办公、多设备全家或个人四端并发、频繁拉取海外代码库与镜像、日常高清流媒体用户。',
      decisionNote:
        '灵狸是快狸周期月付系列中单 GB 成本最低的档位：相比小狸，折后月费仅增加 ¥10.40（涨幅约 59%），但每 30 天可用流量直接翻倍至 300GB，单价从 ¥0.117/GB 降至 ¥0.093/GB。只要你的月均消耗稳定超过 160GB，直接选灵狸比购买小狸后再临时加购或重置更划算。',
    },
    {
      id: 'kuaili-tianli',
      tierGroup: '周期月付（IEPL 专线）',
      name: '天狸顶配版',
      originalPriceLabel: '¥130/月',
      discountedPriceLabel: '¥104/月（优惠码 kl888 8 折参考）',
      trafficLabel: '1000GB / 每 30 天刷新',
      unitCostLabel: '折后约 ¥0.104/GB（原价 ¥0.130/GB）',
      billingMechanism: '每 30 天刷新 1000GB（1TB）；IEPL 专线；全节点 1 倍倍率；不限同时在线设备。',
      bestFor: '重度 4K 流媒体、大体积云端素材回传、跨境运营多终端高频同步及小型工作室共享。',
      decisionNote:
        '从单位流量价格看，天狸折后 ¥0.104/GB 略高于灵狸的 ¥0.093/GB，但它的价值在于单账号 1TB 的高天花板与省心管理：无需拆分多个账号轮换订阅，也不必在月中担心触发流量耗尽断连，适合明确月耗 500GB 以上的重度流量型用户。',
    },
    {
      id: 'kuaili-senli',
      tierGroup: '年付轻量（IEPL 专线）',
      name: '森狸年付小套餐',
      originalPriceLabel: '¥120/年',
      discountedPriceLabel: '¥96/年（优惠码 kl888 8 折参考，折合 ¥8.00/月）',
      trafficLabel: '每 30 天刷新 66GB（全年 12 周期累计 792GB）',
      unitCostLabel: '折后约 ¥0.121/GB（年付一次性支付）',
      billingMechanism: '按年一次性支付 ¥120/年（折后参考 ¥96/年），不可等同于按月 ¥8 单买；每 30 天刷新 66GB。',
      bestFor: '长期轻量查阅资料、邮件收发、AI 文本工具日常辅助、月耗稳定在 50GB 以内的稳健用户。',
      decisionNote:
        '森狸的核心优势是全年总支出低：折后 ¥96/年相比连续 12 个月购买小狸（¥17.60 × 12 = ¥211.20/年）可节省 ¥115.20。但务必清楚两项前提：其一，它必须按年一次性付款，不支持单月 ¥8 试用；其二，每 30 天 66GB（日均约 2.2GB）不适合高频观看高码率视频或下载大型系统镜像。',
    },
    {
      id: 'kuaili-liwang-100',
      tierGroup: '一次性不限时（IPLC 专线）',
      name: '狸王永久不限时 100G',
      originalPriceLabel: '¥99 一次性',
      discountedPriceLabel: '优惠码是否适用以结算页为准',
      trafficLabel: '100GB 总流量（不限时，不按月重置）',
      unitCostLabel: '¥0.990/GB',
      billingMechanism: '一次性付款 ¥99，全 IPLC 专线，流量用完为止，不按月清零。',
      bestFor: '已有主力订阅需要第二条 IPLC 备用线路、或仅偶尔出差/应急查资料的极低频用户。',
      decisionNote:
        '按单 GB 价格计算，狸王 100G（¥0.990/GB）约是小狸折后单价（¥0.117/GB）的 8.5 倍、灵狸（¥0.093/GB）的 10.6 倍。因此它绝不是高流量日常主力的平替，其经济性只体现在“长周期低消耗”场景：例如每月仅用 8GB 至 12GB、分 8 到 12 个月慢慢用完，或专门作为关键会议与主力故障时的兜底专线。',
    },
    {
      id: 'kuaili-liwang-300',
      tierGroup: '一次性不限时（IPLC 专线）',
      name: '狸王永久不限时 300G',
      originalPriceLabel: '¥296 一次性',
      discountedPriceLabel: '优惠码是否适用以结算页为准',
      trafficLabel: '300GB 总流量（不限时，不按月重置）',
      unitCostLabel: '¥0.987/GB',
      billingMechanism: '一次性付款 ¥296，全 IPLC 专线，300GB 总池不按月重置。',
      bestFor: '需要长期持有大容量 IPLC 储备池、跨年度间歇性使用且不愿管理月度续费的用户。',
      decisionNote:
        '狸王 300G 相比购买三份狸王 100G（¥99 × 3 = ¥297）仅便宜 ¥1，单价由 ¥0.990/GB 微降至 ¥0.987/GB，并没有明显的批发折扣梯度。如果你并不确定自己未来一两年的实际消耗速度，先入 100G 档位控制一次性沉没成本，通常比直接压入 ¥296 更稳妥。',
    },
    {
      id: 'kuaili-us-isp',
      tierGroup: '定制静态住宅 IP',
      name: '美国静态家宽定制',
      originalPriceLabel: '标价 ¥700',
      discountedPriceLabel: '支持流量重置享 8 折（优惠码适用性以结算页为准）',
      trafficLabel: '500GB（计费周期以结算页为准）',
      unitCostLabel: '不参与常规月付单价比较',
      billingMechanism: '提供美国静态住宅 IP 出口，支持流量重置享 8 折；资料中同时存在一次性与月付两种周期表述，下单前以结算页为准。',
      bestFor: '对美国固定住宅 IP 归属与长期登录环境一致性有刚性要求的跨境业务、社媒或特定平台运营场景。',
      decisionNote:
        '该档位面向的是“出口 IP 属性”而非普通流量性价比，普通翻墙浏览、追剧或常规 AI 对话完全不需要为此溢价买单。由于当前公开资料中对该套餐的计费周期同时出现一次性与月付两种说法，本站不将其纳入月付性价比排行，务必在结算页确认实际周期与续费条款后再付款。',
    },
  ],
  mathAndUpgradeInsights: [
    {
      title: '月付三档的真实单价拐点：灵狸才是性价比甜点',
      metricTag: '¥0.093/GB 最低单价',
      summary: '在周期月付系列中，单价曲线呈“先降后微升”形态：小狸 ¥0.117/GB → 灵狸 ¥0.093/GB → 天狸 ¥0.104/GB。',
      detail:
        '如果你每月实际流量在 100GB 至 140GB 之间，选小狸（折后 ¥17.60/月）总支出最低；一旦因为多设备共享或高清视频导致月耗接近 150GB 上限，升级到灵狸（折后 ¥28/月，300GB）不仅能彻底消除流量焦虑，还把每 GB 边际成本压低了约 20.5%。反观天狸（折后 ¥104/月，1000GB），其单价略高于灵狸，只有当你单月稳定超过 600GB 且希望单订阅统一管理时，才具备明确必要性。',
    },
    {
      title: '森狸年付与小狸月付的盈亏平衡点',
      metricTag: '¥96/年 vs ¥211.20/年',
      summary: '森狸折后年付 ¥96 相当于 5.45 个月的小狸折后月费，但是每 30 天流量上限仅为小狸的 44%。',
      detail:
        '选择森狸的核心判断标准不是“折合每月 8 元很便宜”，而是你的月均流量是否长期稳定低于 55GB，且能够接受一次性支付 ¥96（原价 ¥120）。若你是首次接触快狸，更稳妥的做法是先用小狸月付体验 1 个周期（¥17.60），在客户端统计自己真实的 30 天消耗量；如果实测仅用了 30GB 至 50GB 且本地宽带路由表现满意，次周期再转森狸年付，既能验证线路契合度，又能规避提前锁定一整年的机会成本。',
    },
    {
      title: '狸王不限时系列的正确数学定位：按“月均用量”决定是否值得买',
      metricTag: '临界点约 15GB/月',
      summary: '狸王 100G 售价 ¥99，与 5.6 个月的小狸折后总花费（¥98.56，累计 840GB）几乎持平。',
      detail:
        '这组数字直接给出了清晰的分水岭：如果你在 6 个月内就会用完 100GB（即月均超过 16.7GB），买狸王 100G 的总花费高于同期续费小狸，且可支配流量少了 740GB；只有当你月均流量低于 10GB 至 15GB、预计 100GB 可以横跨 8 至 18 个月，或者你需要一条完全独立的 IPLC 备用订阅在主力故障时应急，狸王不限时系列才体现出“不过期、零月租负担”的独特价值。',
    },
    {
      title: '组合打法：主力周期套餐 + 狸王 100G 备用储备',
      metricTag: '高频主力 + 应急储备',
      summary: '对远程办公或跨境业务连续性要求较高的用户，可按“日常周期套餐 + 狸王 100G 一次性 IPLC 储备”分层安排预算。',
      detail:
        '日常 95% 以上的网页浏览、办公与视频流量通过小狸或灵狸月付周期套餐承接；仅在低频差旅或需要单独保留不限时 IPLC 流量池时考虑狸王 100G。平时不按月扣费，也无需频繁调整配置，兼顾了日常单价与应急弹性。',
    },
  ],
  clientMatrixIntro:
    '快狸目前实际提供四端专用使用方案：Windows、macOS 与 Android 均通过快狸自研专用客户端使用，iPhone / iPad 通过配套应用 Nextin（App Store 开发者 NEXTIN INC）并按照快狸 iOS 使用指引完成设置。以下按四大设备平台梳理各自的安装要点与隐私注意事项，减少在聊天工具或第三方转换网站传递敏感配置的风险。',
  clientMatrix: [
    {
      client: '快狸 Windows 自研专用客户端',
      platforms: 'Windows 10 / 11（x64 / ARM64，以品牌官网提供版本为准）',
      coreSupport: '登录账户即可获取对应线路，免去手动寻找与拼接配置文件',
      vlessAndMultiplier: '原生适配 VLESS 与全节点 1 倍倍率体系',
      setupDifficulty: '极低（下载安装、登录即用）',
      recommendedRole: 'Windows 台式机与笔记本主力方案，适合希望减少繁琐参数设置的用户。',
    },
    {
      client: '快狸 macOS 自研专用客户端',
      platforms: 'macOS（安装前请核对 Apple 芯片 M 系列或 Intel 架构版本）',
      coreSupport: '按品牌官方指引完成系统权限授权即可使用',
      vlessAndMultiplier: '原生适配 VLESS 与全节点 1 倍倍率体系',
      setupDifficulty: '极低（核对芯片版本后按向导完成安装）',
      recommendedRole: 'MacBook 与 iMac 日常主力方案，避免在多套配置工具间来回切换。',
    },
    {
      client: '快狸 Android 自研专用客户端',
      platforms: 'Android 手机与平板',
      coreSupport: '通过品牌官方渠道获取对应 APK 安装包并登录使用',
      vlessAndMultiplier: '原生适配 VLESS 与全节点 1 倍倍率体系',
      setupDifficulty: '极低（认准官方来源安装并按提示放行后台权限）',
      recommendedRole: '安卓手机日常使用方案，减少跨应用复制配置信息的操作。',
    },
    {
      client: 'Nextin（快狸 iOS 配套客户端）',
      platforms: 'iPhone / iPad（App Store 开发者 NEXTIN INC）',
      coreSupport: '按照快狸提供的 iOS 使用指引完成配套登录与设置',
      vlessAndMultiplier: '配合快狸 iOS 方案使用，支持多设备账户体系',
      setupDifficulty: '低（在 App Store 核对开发者 NEXTIN INC 后按指引配置）',
      recommendedRole: 'iPhone 与 iPad 配套使用方案，渠道清晰且便于统一核验来源。',
    },
  ],
  multiDevicePractice: [
    '电脑端（Windows / macOS）与手机端（Android / iOS Nextin）均应从品牌官方渠道或正版 App Store 获取对应版本，切勿通过搜索引擎广告位或陌生网盘下载未知安装包。',
    '快狸资料标注不限制同时使用客户端数量，多台设备登录同一账户时建议开启设备与账户安全保护，避免在公共或借用设备上保留自动登录状态。',
    '使用专用客户端可减少在聊天窗口、第三方在线转换站点反复复制敏感配置的操作，但如遇到故障需要联系客服，仍应先对账户邮箱、登录凭据与日志截图做脱敏处理。',
    '定期在用户中心核对剩余额度与下一次 30 天刷新日期，尤其在多台设备共同开启云相册或自动备份功能时，容易在无感状态下消耗数十 GB 流量。',
  ],
  suitableProfiles: [
    {
      title: '电脑 + 手机多设备日常均衡用户（首选小狸 / 灵狸）',
      description:
        '需要同时在笔记本、台式机、iPhone 或 Android 手机上保持稳定在线，重视不限设备数与 1 倍倍率透明计费，月耗在 100GB 至 300GB 区间。',
    },
    {
      title: '长期轻量查阅与 AI 辅助用户（首选森狸年付）',
      description:
        '每月流量稳定低于 60GB，主要用于学术检索、邮件、开发文档与文字型 AI 工具，愿意通过年付一次性支付 ¥96（折后参考）换取更低的年度总成本。',
    },
    {
      title: '需要第二条 IPLC 兜底线路的备用用户（首选狸王 100G）',
      description:
        '已有主力月付订阅，或者使用频率极低、仅在差旅与应急时段连网，希望一次性买入 100GB 不限时 IPLC 流量池长期备存。',
    },
    {
      title: '有明确美国静态住宅 IP 需求的专项业务用户',
      description:
        '对固定住宅出口 IP 有刚性业务要求，并能够在下单前亲自在结算页核实美国静态家宽定制的计费周期与重置规则。',
    },
  ],
  unsuitableProfiles: [
    {
      title: '追求 10 元以下按月单买的极低预算用户',
      description:
        '快狸折合 ¥8.00/月的森狸方案必须按年一次性支付，不能按单月 8 元购买；纯月付最低门槛为小狸原价 ¥22/月（优惠码 kl888 8 折参考 ¥17.60/月）。',
    },
    {
      title: '把一次性不限时套餐当成廉价大流量主力的用户',
      description:
        '狸王 100G/300G 单价约 ¥0.987–¥0.990/GB，适合低频备用而非高频刷剧；若每月流量超过 20GB 且持续使用，直接选择月付系列经济性高出数倍。',
    },
    {
      title: '需要运营商级 SLA 保底独享带宽的企业专线采购',
      description:
        '消费级共享节点标注的 2.5Gbps 峰值属于端口或节点池上限，无法等同于个人独享保底吞吐，对丢包率与带宽有合同级 SLA 要求的企业应采购商业运营商专线。',
    },
    {
      title: '不愿在结算页二次确认细则就直接大额年付或定制的用户',
      description:
        '特别是涉及优惠码适用范围（如狸王系列）与计费周期表述存在差异的美国静态家宽定制档位，下单前不核对结算页极易产生预期偏差。',
    },
  ],
  knownBoundaries: [
    {
      topic: '台湾节点数量口径差异说明',
      factSummary:
        '当前收集的公开资料中，对快狸台湾地区可用节点数量存在不同口径的表述，本站不强行采信单一数字，仅确认台湾在服务商覆盖地区清单之内。',
      practicalAdvice:
        '如果你的业务高度依赖特定数量的台湾节点做负载均衡，建议先以小狸月付起步，在用户中心实际拉取订阅列表后查看当下在线节点明细。',
    },
    {
      topic: '标称峰值 2.5Gbps 不等同于个人实得下载速度',
      factSummary:
        '服务商资料提及单节点标称峰值可达 2.5Gbps，该数值反映的是服务器端端口或单节点承载上限，并非对任意用户单线程实得速率的保底承诺。',
      practicalAdvice:
        '实际可达速率受本地宽带签约带宽、晚高峰运营商国际出口与路由拥塞、客户端设备加密性能及目标服务器限速共同影响，请结合自身网络环境理性评估。',
    },
    {
      topic: '流媒体解锁与 AI 平台访问的动态性',
      factSummary:
        '服务商资料标注支持常见流媒体（Netflix、Disney+）与 AI 工具（ChatGPT、Gemini、TikTok），但此类平台的 IP 风控与地区策略会持续更新。',
      practicalAdvice:
        '若某个地区节点在特定时段出现流媒体仅显示自制剧或 AI 提示风控验证，通常属于出口 IP 被目标平台临时标记，切换同区域其他节点或相邻地区（如日本、新加坡、美国）即可排查。',
    },
    {
      topic: '优惠码适用范围与美国静态家宽计费周期边界',
      factSummary:
        '优惠码 kl888 8 折在周期套餐（小狸、灵狸、天狸、森狸）中具备明确折后参考价；狸王永久不限时系列的优惠码适用性，以及美国静态家宽定制的计费周期（资料中同时出现一次性与月付两种表述），均以结算页实时规则为准。',
      practicalAdvice:
        '在输入优惠码并提交订单前的最后一步，务必核对结算页显示的实付总价、扣费周期与流量刷新说明，保留订单截图以备后续核查。',
    },
  ],
  checkoutChecklist: [
    {
      step: '01',
      target: '核对周期与实付总额',
      detail: '确认所选档位属于每 30 天刷新的周期月付、按年一次性支付的森狸，还是不按月重置的狸王永久流量包；若选美国静态家宽，务必在结算页确认是一次性还是月付计费。',
    },
    {
      step: '02',
      target: '输入并验证优惠码 kl888',
      detail: '在结账页优惠码栏填入 kl888 后点击应用，观察应付金额是否按 8 折刷新（例如小狸 ¥22 → ¥17.60、灵狸 ¥35 → ¥28、天狸 ¥130 → ¥104、森狸 ¥120 → ¥96）；若购买狸王系列，以页面是否支持折扣为准。',
    },
    {
      step: '03',
      target: '确认刷新机制与流量预估',
      detail: '记录开通日期作为每 30 天刷新的起始基准，并评估电脑与手机所有待接入设备的月度总消耗，避免因选错小流量档位导致月中额外重置。',
    },
    {
      step: '04',
      target: '提前准备目标端客户端',
      detail: 'iOS 用户需提前确认是否具备非国区 Apple ID 以安装 Shadowrocket 或 Hiddify；Windows、macOS 与 Android 用户可直接下载 Clash Verge Rev、v2rayN、FlClash、v2rayNG 或快狸自研客户端。',
    },
    {
      step: '05',
      target: '首次导入后做基础连通与分流验证',
      detail: '购买后在用户中心复制对应客户端格式的订阅链接，先在规则模式下测试国内网站直连与常用海外节点延迟，确认无误后再同步到其余设备。',
    },
  ],
};
