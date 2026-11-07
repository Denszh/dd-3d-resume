// Water Lu 官网文案（中文 / English）。隐私政策和使用条款正文在 waterluLegal.json，与 App 内同一份。
export type WaterluLanguage = 'zh' | 'en'

export const WATERLU_EMAIL = 'support-waterlu@dengzh.site'
// 上架后填 App Store 链接；为空时按钮显示「即将上架」
export const WATERLU_APP_STORE_URL = ''

export const waterluAsset = (path: string) => `${import.meta.env.BASE_URL}waterlu/${path}`

export const HERO_BADGES = ['oce_whaleking', 'pol_penguin', 'cor_clownfish', 'gal_saturn', 'gar_sunflower', 'spr_butterfly']
export const MARQUEE_BADGES = [
  'oce_whaleking', 'oce_turtle', 'oce_seahorse', 'gar_sunflower', 'gar_lifetree', 'gar_tulip', 'pol_penguin', 'pol_aurora', 'pol_icecrown',
  'cor_clownfish', 'cor_jellyfish', 'cor_castle', 'gal_saturn', 'gal_rocket', 'gal_guardian', 'sum_watermelon', 'sum_fireworks', 'aut_mooncake',
  'aut_harvestmoon', 'win_snowlulu', 'spr_butterfly', 'spr_springlulu', 'dri_tea', 'hol_waterday', 'hol_christmas', 'ach_anniv_1', 'oce_msgbottle', 'cor_puffer',
]

type Feature = { kicker: string; title: string; body: string; badges: string[] }
type PromiseItem = { kicker: string; title: string; body: string }
type Faq = { q: string; a: string }

export type WaterluCopy = {
  documentTitle: string
  description: string
  nav: { features: string; support: string; privacy: string; terms: string }
  heroTag: string
  heroTitle: [string, string]
  heroBody: string
  download: string
  comingSoon: string
  faqButton: string
  checks: string[]
  legendTag: string
  legendName: string
  featuresTitle: string
  features: Feature[]
  stepsTitle: string
  steps: { title: string; body: string }[]
  collectionKicker: string
  collectionTitle: string
  collectionBody: string
  promises: PromiseItem[]
  privacyLink: string
  finalTitle: string
  footerTagline: string
  footerSupport: string
  footerContact: string
  supportTitle: string
  supportLead: string
  contactTitle: string
  contactBody: string
  contactButton: string
  attachTitle: string
  attachBody: string[]
  faqs: Faq[]
  legalUpdated: string
  legalEffective: string
  legalQuestion: string
  legalToc: string
  backToTop: string
  shotAlt: string
}

export const waterluSite: Record<WaterluLanguage, WaterluCopy> = {
  zh: {
    documentTitle: 'Water Lu · 喝一口水，养一片海',
    description: 'Water Lu 是一个像素风的喝水记录 App。每喝一口，杯里的露露就长大一点；每天喝满，海上就会漂来一个装着收藏的瓶子。',
    nav: { features: '功能', support: '支持', privacy: '隐私政策', terms: '使用条款' },
    heroTag: 'iPhone · Apple Watch',
    heroTitle: ['喝一口水，', '养一片海。'],
    heroBody: 'Water Lu 是一个像素风的喝水记录 App。每喝一口，杯里的露露就长大一点；每天喝满，海上就会漂来一个装着收藏的瓶子。',
    download: 'App Store 下载',
    comingSoon: '即将上架 App Store',
    faqButton: '常见问题',
    checks: ['无账号', '无广告', '无追踪', '数据在你的设备和 iCloud'],
    legendTag: '传说',
    legendName: '星海鲸王',
    featuresTitle: '为什么喝得下去',
    features: [
      { kicker: '01 · 记录', title: '一口也算数', body: '点一下记一杯，按住选抿一口、一大口、一瓶。小组件、控制中心、Apple Watch、Siri 都能记；咖啡、茶、奶茶按比例计入。', badges: ['dri_tea'] },
      { kicker: '02 · 漂流瓶', title: '每天喝满，海上漂来一个瓶子', body: '打开漂流瓶，开出一件像素收藏。喝得越均匀，越容易开出稀有、史诗和传说。概率在 App 里公开。', badges: ['oce_msgbottle', 'oce_whaleking', 'cor_clownfish'] },
      { kicker: '03 · 养成', title: '露露跟着你长大', body: '你喝的每一口水都是露露的成长值。15 级分支进化，走哪条路由你最近 30 天的喝水习惯决定。', badges: [] },
      { kicker: '04 · 长线', title: '一年、两年也收不完', body: '五片海逐步开放，四季限定每年回来，节日和节气盖年份印章，每件收藏还有 5 种配色。', badges: ['sum_watermelon', 'aut_mooncake', 'win_snowlulu', 'spr_butterfly'] },
    ],
    stepsTitle: '一天是这样过的',
    steps: [
      { title: '早上，第一杯', body: '起床喝一杯，露露从杯底浮上来。' },
      { title: '白天，分开喝', body: '五个时段都喝到，今天的瓶子就会很亮。' },
      { title: '喝满，瓶子靠岸', body: '拔出瓶塞，开出今天的收藏和一张纸条。' },
      { title: '晚上，看看海', body: '统计页往下拉，潮水跟着你喝的水在涨。' },
    ],
    collectionKicker: '194 COLLECTIBLES',
    collectionTitle: '194 件像素收藏，每一件都是你喝出来的',
    collectionBody: '海洋、花园、极地、珊瑚、星河五片海，饮品小馆，四季限定，节日与节气，成就与周年。集齐套装，露露的海里会多一件摆设。',
    promises: [
      { kicker: 'PRIVACY', title: '你的数据只属于你', body: '没有账号，没有第三方 SDK。记录保存在你的设备，开启同步时存在你自己的 iCloud。' },
      { kicker: 'HEALTHY', title: '不鼓励猛灌', body: '超过目标 1.5 倍不再加分，一小时喝太多会提醒你慢一点。均匀地喝，比喝得多更重要。' },
      { kicker: 'FAIR', title: '收藏不卖钱', body: '所有收藏只能靠喝水获得，没有内购抽卡。随机概率在 App 里完整公开。' },
    ],
    privacyLink: '隐私政策 ›',
    finalTitle: '今天，从第一口水开始。',
    footerTagline: '像素风喝水记录 · iPhone 与 Apple Watch',
    footerSupport: '支持与反馈',
    footerContact: '联系我们',
    supportTitle: '支持与反馈',
    supportLead: '常见问题都在这里。没找到答案，直接写信给我们。',
    contactTitle: '联系我们',
    contactBody: '功能建议、问题反馈或隐私相关请求，请发送邮件。我们会在 15 个工作日内回复。',
    contactButton: '写邮件给我们',
    attachTitle: '反馈问题时请附上',
    attachBody: ['App 版本（设置页底部）', 'iPhone 型号和 iOS 版本', '问题出现的步骤或截图', '从 App 内「联系作者」发送会自动附上前两项。'],
    faqs: [
      { q: '怎么记录和修改喝水？', a: '在「今天」页点「喝一杯」记一杯；按住按钮可以选其他容量。点杯子下方的数字打开当天记录，左滑任意一条可以改量、改饮品或删除。' },
      { q: '提醒没有响怎么办？', a: '请确认：设置里已打开「开启喝水提醒」；iPhone「设置 → 通知 → Water Lu」允许通知；当前时间在你设置的起床到睡觉之间；刚喝过水时，提醒会自动往后顺延。' },
      { q: '换新手机，数据怎么迁移？', a: '打开「iCloud 同步」（默认开启）并登录同一 Apple 账户，新手机安装后会自动同步。也可以在「设置 → 导出备份」导出文件，再在新手机上导入。' },
      { q: 'Apple Watch 上的记录没有同步？', a: '请确认手表与 iPhone 已配对并在附近，两边都打开过 Water Lu。手表上记的水会在连接后自动同步到 iPhone。' },
      { q: '如何写入 Apple 健康？', a: '在「设置 → 设备与数据」打开「写入 Apple 健康」并允许授权。Water Lu 只写入饮水量，不读取健康里的其他数据。' },
      { q: '漂流瓶和收藏是怎么来的？', a: '每天喝满目标，就会漂来一个瓶子。品质由喝得是否均匀、最近 30 天是否坚持、累计喝满天数决定，概率在图鉴页的「?」里公开。收藏不能购买。' },
      { q: '怎么删除我的数据？', a: '删除 App 即删除这台设备上的数据。iCloud 中的数据可在 iPhone「设置 → [你的名字] → iCloud → 管理储存空间」中删除。' },
      { q: 'Water Lu 收费吗？', a: '以 App Store 页面显示为准。Water Lu 没有订阅、没有内购、没有广告。' },
    ],
    legalUpdated: '最后更新',
    legalEffective: '生效日期',
    legalQuestion: '对本文件有疑问？',
    legalToc: '目录',
    backToTop: '回到顶部',
    shotAlt: 'Water Lu 今天页面截图',
  },
  en: {
    documentTitle: 'Water Lu · Sip by sip, grow an ocean',
    description: 'Water Lu is a pixel-art water tracker. Every sip helps Lulu grow, and every full day a drift bottle with a collectible washes ashore.',
    nav: { features: 'Features', support: 'Support', privacy: 'Privacy', terms: 'Terms' },
    heroTag: 'iPhone · Apple Watch',
    heroTitle: ['Sip by sip,', 'grow an ocean.'],
    heroBody: 'Water Lu is a pixel-art water tracker. Every sip helps Lulu grow, and every day you hit your goal, a drift bottle with a collectible washes ashore.',
    download: 'Download on the App Store',
    comingSoon: 'Coming soon to the App Store',
    faqButton: 'FAQ',
    checks: ['No account', 'No ads', 'No tracking', 'Data stays on your device and iCloud'],
    legendTag: 'Legendary',
    legendName: 'Star Whale King',
    featuresTitle: 'Why you will keep drinking',
    features: [
      { kicker: '01 · Log', title: 'Every sip counts', body: 'Tap to log a cup, hold for a sip, a big gulp or a bottle. Log from widgets, Control Center, Apple Watch or Siri. Coffee, tea and milk tea count by ratio.', badges: ['dri_tea'] },
      { kicker: '02 · Drift bottles', title: 'Hit your goal, a bottle drifts in', body: 'Open the bottle to find a pixel collectible. The more evenly you drink, the better your odds of Rare, Epic and Legendary. All odds are shown in the app.', badges: ['oce_msgbottle', 'oce_whaleking', 'cor_clownfish'] },
      { kicker: '03 · Growth', title: 'Lulu grows with you', body: 'Every sip is growth for Lulu. At Lv.15 Lulu evolves into a branch form chosen by how you drank over the last 30 days.', badges: [] },
      { kicker: '04 · Long run', title: 'Years of collecting', body: 'Five seas open one by one, seasonal sets return every year, holidays add year stamps, and every collectible comes in 5 colors.', badges: ['sum_watermelon', 'aut_mooncake', 'win_snowlulu', 'spr_butterfly'] },
    ],
    stepsTitle: 'A day with Lulu',
    steps: [
      { title: 'Morning, first glass', body: 'One glass after waking and Lulu floats up from the bottom.' },
      { title: 'Daytime, spread it out', body: 'Drink in all five time slots and today’s bottle will glow.' },
      { title: 'Goal done, bottle ashore', body: 'Pull the cork for today’s collectible and a note.' },
      { title: 'Evening, visit the sea', body: 'Pull down on Stats and watch the tide rise with your water.' },
    ],
    collectionKicker: '194 COLLECTIBLES',
    collectionTitle: '194 pixel collectibles, each one earned by drinking',
    collectionBody: 'Five seas — Ocean, Garden, Polar, Coral and Galaxy — plus the Drink Café, seasonal limited sets, holidays and anniversaries. Complete a set and Lulu’s sea gets a new decoration.',
    promises: [
      { kicker: 'PRIVACY', title: 'Your data stays yours', body: 'No account and no third-party SDKs. Records stay on your device, and in your own iCloud when sync is on.' },
      { kicker: 'HEALTHY', title: 'No chugging', body: 'Anything over 1.5× your goal earns nothing extra, and drinking too much in an hour gets a gentle warning. Even beats more.' },
      { kicker: 'FAIR', title: 'Nothing to buy', body: 'Collectibles can only be earned by drinking — no loot boxes, no in-app purchases. All odds are public in the app.' },
    ],
    privacyLink: 'Privacy Policy ›',
    finalTitle: 'Start with your first sip today.',
    footerTagline: 'Pixel-art water tracker · iPhone & Apple Watch',
    footerSupport: 'Support',
    footerContact: 'Contact',
    supportTitle: 'Support',
    supportLead: 'Answers to common questions. Can’t find yours? Email us.',
    contactTitle: 'Contact us',
    contactBody: 'For feature ideas, bug reports or privacy requests, please email us. We reply within 15 business days.',
    contactButton: 'Email us',
    attachTitle: 'When reporting a problem, include',
    attachBody: ['App version (bottom of Settings)', 'iPhone model and iOS version', 'Steps to reproduce or a screenshot', 'Emails sent from “Contact the developer” in the app include the first two automatically.'],
    faqs: [
      { q: 'How do I log and edit water?', a: 'On Today, tap “One cup” to log a cup, or hold the button for other amounts. Tap the number under the cup to open today’s log, then swipe left on any record to change the amount or drink, or delete it.' },
      { q: 'Reminders aren’t showing up', a: 'Check that Water Reminders is on in Settings, that notifications are allowed in iOS Settings > Notifications > Water Lu, and that the current time is between your wake-up time and bedtime. Reminders are pushed back automatically if you just drank.' },
      { q: 'How do I move my data to a new iPhone?', a: 'Keep iCloud sync on (it is on by default) and sign in with the same Apple Account — your data syncs after you install the app. You can also export a backup in Settings and import it on the new iPhone.' },
      { q: 'Apple Watch records aren’t syncing', a: 'Make sure your watch is paired and near your iPhone, and that you have opened Water Lu on both. Water logged on the watch syncs to your iPhone once they connect.' },
      { q: 'How do I write to Apple Health?', a: 'Turn on “Write to Apple Health” in Settings > Devices and Data and allow access. Water Lu only writes water intake and never reads other Health data.' },
      { q: 'Where do drift bottles and collectibles come from?', a: 'Every day you hit your goal, a bottle drifts in. Its quality depends on how evenly you drink, your consistency over the last 30 days and your total full days. Odds are shown under “?” in the collection. Collectibles cannot be bought.' },
      { q: 'How do I delete my data?', a: 'Deleting the app deletes the data on that device. Data in iCloud can be deleted in iOS Settings > [your name] > iCloud > Manage Storage.' },
      { q: 'Does Water Lu cost anything?', a: 'See the App Store listing for pricing. Water Lu has no subscriptions, no in-app purchases and no ads.' },
    ],
    legalUpdated: 'Last updated',
    legalEffective: 'Effective',
    legalQuestion: 'Questions about this document?',
    legalToc: 'Contents',
    backToTop: 'Back to top',
    shotAlt: 'Water Lu screenshot',
  },
}
