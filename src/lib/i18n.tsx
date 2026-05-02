import * as React from "react";

export type Lang = "zh" | "en";

type Dict = Record<string, string>;

const zh: Dict = {
  // Promo bar
  "promo.1": "限时上线优惠 — 130 USDT/年（立省 60%）",
  "promo.2": "结账时使用代码 LAUNCH50",
  "promo.3": "优惠即将结束 — 即时激活",
  "promo.4": "已有 12,400+ 全球用户加入",
  "promo.5": "安全 USDT 支付 — TRC20 / BEP20",
  // Nav
  "nav.features": "功能",
  "nav.how": "使用方法",
  "nav.action": "实战演示",
  "nav.pricing": "价格",
  "nav.faq": "常见问题",
  "nav.cta": "立即获取",
  // Hero
  "hero.badge": "2026 年第一加密回执编辑器",
  "hero.title.a": "几秒钟内创建",
  "hero.title.b": "完美的加密回执",
  "hero.title.c": "。",
  "hero.desc": "最简洁、最逼真的 Binance、Trust Wallet、Coinbase 与 USDT TRC20 回执编辑器。被全球 12,400+ 专业人士信赖。",
  "hero.buy": "立即购买 — 130 USDT/年",
  "hero.download": "下载软件",
  "hero.demo": "观看演示",
  "hero.users": "活跃用户",
  // Hero visual
  "hv.success": "交易成功",
  "hv.network": "网络",
  "hv.from": "来自",
  "hv.to": "至",
  "hv.date": "日期",
  "hv.txid": "TxID",
  "hv.share": "分享回执",
  "hv.gen": "生成耗时",
  "hv.pixel": "像素级",
  "hv.real": "100% 逼真",
  // Logos
  "logos.title": "支持所有主流钱包与网络",
  // How it works
  "how.eyebrow": "使用方法",
  "how.title.a": "从零到回执仅需",
  "how.title.b": "6 个简单步骤",
  "how.title.c": "。",
  "how.desc": "一款专为速度而生的简洁编辑器。无需教程 — 一分钟内即可上手。",
  "how.step1.t": "选择币种",
  "how.step1.d": "一键从 USDT、BTC 或 ETH 中选择。",
  "how.step2.t": "充值或提现",
  "how.step2.d": "选择您要展示的交易类型。",
  "how.step3.t": "选择模板",
  "how.step3.d": "浏览现成的钱包样式并选择喜欢的模板。",
  "how.step4.t": "点击编辑",
  "how.step4.d": "一键打开编辑器 — 无需任何配置。",
  "how.step5.t": "填写并保存",
  "how.step5.d": "输入金额、地址、日期 — 即时保存。",
  "how.step6.t": "截图分享",
  "how.step6.d": "点击截图按钮，发送给您的客户。",
  "how.try": "立即试用",
  "how.avgtime": "平均耗时",
  "how.under": "不到 60 秒",
  // Features
  "feat.eyebrow": "功能",
  "feat.title.a": "让您看起来",
  "feat.title.b": "完全合法",
  "feat.title.c": "所需的一切。",
  "feat.1.t": "极速生成", "feat.1.d": "5 秒内生成任何回执。无需等待，无需摩擦。",
  "feat.2.t": "100% 逼真", "feat.2.d": "像素级复刻 — 字体、间距、哈希 ID、时间戳。",
  "feat.3.t": "支持所有主流钱包", "feat.3.d": "Binance、Trust Wallet、Coinbase、USDT TRC20/BEP20 等。",
  "feat.4.t": "任意币种", "feat.4.d": "USDT、BTC、ETH、BNB、TRX、SOL — 金额完全可定制。",
  "feat.5.t": "自定义时间戳", "feat.5.d": "设置任意日期、时间和交易确认状态。",
  "feat.6.t": "终身更新", "feat.6.d": "每月新增钱包与模板 — 全部包含。",
  // See in action
  "act.eyebrow": "实战演示",
  "act.title.a": "在我们的频道观看真实",
  "act.title.b": "教程",
  "act.title.c": "。",
  "act.desc": "一步一步的视频展示软件如何工作 — 每周更新。",
  "act.visit": "访问我们的频道",
  "act.v1": "如何生成 Binance USDT 回执",
  "act.v2": "30 秒完成 Trust Wallet TRC20 转账",
  "act.v3": "Coinbase 发送确认教程",
  // Templates
  "tpl.eyebrow": "模板",
  "tpl.title.a": "与",
  "tpl.title.b": "真实截图",
  "tpl.title.c": "无法区分。",
  "tpl.desc": "几十款像素级完美模板 — 每月自动更新。",
  // Pricing
  "price.eyebrow": "价格",
  "price.title.a": "一个价格。",
  "price.title.b": "全部解锁。",
  "price.plan": "PRO — 年度授权",
  "price.offer": "上线优惠 — 名额有限",
  "price.year": "/ 年",
  "price.month": "仅相当于",
  "price.month.b": "/月 — 随时取消",
  "price.best": "⚡ 最超值",
  "price.f1": "无限次回执生成",
  "price.f2": "全部钱包：Binance、Trust、Coinbase、USDT TRC20/BEP20 等",
  "price.f3": "自定义金额、日期、哈希、地址",
  "price.f4": "高清截图功能 — 一键捕获",
  "price.f5": "每月新增模板",
  "price.f6": "私密频道与优先客服",
  "price.f7": "整年终身更新",
  "price.cta": "立即获取 — 130 USDT",
  "price.contact": "联系客服",
  "price.secure": "安全 USDT 支付",
  "price.instant": "即时激活",
  "price.refund": "30 天退款保障",
  // FAQ
  "faq.eyebrow": "常见问题",
  "faq.title": "常见问题",
  "faq.q1": "支持哪些钱包？",
  "faq.a1": "Binance、Trust Wallet、Coinbase、USDT TRC20 与 BEP20、MetaMask、OKX 以及更多 — 全部包含。",
  "faq.q2": "付款后多久能拿到？",
  "faq.a2": "即时。USDT 链上确认后，60 秒内即可收到您的授权。",
  "faq.q3": "购买前可以先看看吗？",
  "faq.a3": "可以 — 访问我们的频道观看每个功能的分步教程视频。",
  "faq.q4": "有退款政策吗？",
  "faq.a4": "我们提供 7 天满意保证。若软件未达预期，请联系客服。",
  "faq.q5": "会持续新增模板吗？",
  "faq.a5": "会的 — 每月新增钱包模板并自动推送至您的账户。",
  // Final CTA
  "fin.title.a": "准备好生成您的第一张",
  "fin.title.b": "回执",
  "fin.title.c": "了吗？",
  "fin.desc": "加入全球 12,400+ 用户。终身更新。仅 130 USDT/年。",
  "fin.buy": "立即购买 — 130 USDT",
  "fin.channel": "访问频道",
  "fin.support": "联系客服",
  // Footer
  "footer.copy": "© 2026 CryptoReceiptPro 版权所有。",
  "footer.channel": "频道",
  "footer.support": "客服",
  "footer.pricing": "价格",
  "lang.label": "语言",
  "social.online": "人正在使用",
  "social.joined": "本周 240+ 新用户加入",
  "social.generated": "今日已生成 1,850+ 回执",
  "price.spots": "⚠ 优惠价名额仅剩 {n} 个 — 即将恢复原价",
  "price.encrypted": "端到端加密 · 无日志 · 匿名支付",
};

const en: Dict = {
  "promo.1": "LIMITED LAUNCH OFFER — 130 USDT/year (Save 60%)",
  "promo.2": "Use code LAUNCH50 at checkout",
  "promo.3": "Offer ends soon — instant activation",
  "promo.4": "Join 12,400+ users worldwide",
  "promo.5": "Secure USDT payment — TRC20 / BEP20",
  "nav.features": "Features",
  "nav.how": "How it works",
  "nav.action": "See in Action",
  "nav.pricing": "Pricing",
  "nav.faq": "FAQ",
  "nav.cta": "Get Access",
  "hero.badge": "#1 Crypto Receipt Editor of 2026",
  "hero.title.a": "Create ",
  "hero.title.b": "flawless crypto receipts",
  "hero.title.c": " in seconds.",
  "hero.desc": "The cleanest, most realistic editor for Binance, Trust Wallet, Coinbase and USDT TRC20 receipts. Trusted by 12,400+ pros worldwide.",
  "hero.buy": "Buy Now — 130 USDT/year",
  "hero.download": "Download Software",
  "hero.demo": "Watch Demo",
  "hero.users": "active users",
  "hv.success": "Transaction Successful",
  "hv.network": "Network",
  "hv.from": "From",
  "hv.to": "To",
  "hv.date": "Date",
  "hv.txid": "TxID",
  "hv.share": "Share receipt",
  "hv.gen": "Generated in",
  "hv.pixel": "Pixel-perfect",
  "hv.real": "100% realistic",
  "logos.title": "Supports every major wallet & network",
  "how.eyebrow": "How it works",
  "how.title.a": "From zero to receipt in ",
  "how.title.b": "6 simple steps",
  "how.title.c": ".",
  "how.desc": "A clean editor designed for speed. No tutorials needed — anyone can master it in under a minute.",
  "how.step1.t": "Pick your coin",
  "how.step1.d": "Choose from USDT, BTC or ETH in one tap.",
  "how.step2.t": "Deposit or withdraw",
  "how.step2.d": "Select the type of transaction you want to display.",
  "how.step3.t": "Choose a template",
  "how.step3.d": "Browse ready-made wallet designs and pick your favorite.",
  "how.step4.t": "Click edit",
  "how.step4.d": "Open the editor with one click — no setup required.",
  "how.step5.t": "Fill in & save",
  "how.step5.d": "Enter the amount, address, date — then save instantly.",
  "how.step6.t": "Take screenshot",
  "how.step6.d": "Hit the screenshot button and send it to your client.",
  "how.try": "Try it now",
  "how.avgtime": "Avg. time",
  "how.under": "Under 60 seconds",
  "feat.eyebrow": "Features",
  "feat.title.a": "Everything you need to look ",
  "feat.title.b": "legit",
  "feat.title.c": ".",
  "feat.1.t": "Lightning fast", "feat.1.d": "Generate any receipt in under 5 seconds. No waiting, no friction.",
  "feat.2.t": "100% realistic", "feat.2.d": "Pixel-perfect replicas — fonts, spacing, hash IDs, timestamps.",
  "feat.3.t": "All major wallets", "feat.3.d": "Binance, Trust Wallet, Coinbase, USDT TRC20/BEP20 and more.",
  "feat.4.t": "Any currency", "feat.4.d": "USDT, BTC, ETH, BNB, TRX, SOL — fully customizable amounts.",
  "feat.5.t": "Custom timestamps", "feat.5.d": "Set any date, time and transaction confirmation status.",
  "feat.6.t": "Lifetime updates", "feat.6.d": "New wallets and templates added every month — included.",
  "act.eyebrow": "See in action",
  "act.title.a": "Watch real ",
  "act.title.b": "tutorials",
  "act.title.c": " on our channel.",
  "act.desc": "Step-by-step videos showing exactly how the software works — uploaded weekly.",
  "act.visit": "Visit Our Channel",
  "act.v1": "How to generate a Binance USDT receipt",
  "act.v2": "Trust Wallet TRC20 transfer in 30 seconds",
  "act.v3": "Coinbase send confirmation tutorial",
  "tpl.eyebrow": "Templates",
  "tpl.title.a": "Indistinguishable from the ",
  "tpl.title.b": "real thing",
  "tpl.title.c": ".",
  "tpl.desc": "Dozens of pixel-perfect templates — auto-updating every month.",
  "price.eyebrow": "Pricing",
  "price.title.a": "One price. ",
  "price.title.b": "Everything unlocked.",
  "price.plan": "PRO — Annual License",
  "price.offer": "Launch offer — limited spots",
  "price.year": "/ year",
  "price.month": "That's just",
  "price.month.b": "/month — cancel anytime",
  "price.best": "⚡ Best Value",
  "price.f1": "Unlimited receipts generation",
  "price.f2": "All wallets: Binance, Trust, Coinbase, USDT TRC20/BEP20 +",
  "price.f3": "Custom amounts, dates, hashes, addresses",
  "price.f4": "HD Screenshot function — capture in one tap",
  "price.f5": "New templates added monthly",
  "price.f6": "Private channel & priority support",
  "price.f7": "Lifetime updates for 1 full year",
  "price.cta": "Get Access Now — 130 USDT",
  "price.contact": "Contact Support",
  "price.secure": "Secure USDT payment",
  "price.instant": "Instant activation",
  "price.refund": "30-day money back",
  "faq.eyebrow": "FAQ",
  "faq.title": "Common questions",
  "faq.q1": "Which wallets are supported?",
  "faq.a1": "Binance, Trust Wallet, Coinbase, USDT TRC20 & BEP20, MetaMask, OKX, and many more — all included.",
  "faq.q2": "How fast do I get access after payment?",
  "faq.a2": "Instant. Once your USDT payment is confirmed on-chain, you receive your license within 60 seconds.",
  "faq.q3": "Can I see how it works before buying?",
  "faq.a3": "Yes — visit our channel to watch step-by-step tutorial videos of every feature.",
  "faq.q4": "Is there a refund policy?",
  "faq.a4": "We offer a 7-day satisfaction guarantee. Contact support if the software doesn't meet your expectations.",
  "faq.q5": "Do you add new templates?",
  "faq.a5": "Yes — new wallet templates are added every month and pushed to your account automatically.",
  "fin.title.a": "Ready to generate your first ",
  "fin.title.b": "receipt?",
  "fin.title.c": "",
  "fin.desc": "Join 12,400+ users worldwide. Lifetime updates. Just 130 USDT/year.",
  "fin.buy": "Buy Now — 130 USDT",
  "fin.channel": "Visit Channel",
  "fin.support": "Contact Support",
  "footer.copy": "© 2026 CryptoReceiptPro. All rights reserved.",
  "footer.channel": "Channel",
  "footer.support": "Support",
  "footer.pricing": "Pricing",
  "lang.label": "Language",
  "social.online": "people using right now",
  "social.joined": "240+ new users joined this week",
  "social.generated": "1,850+ receipts generated today",
  "price.spots": "⚠ Only {n} spots left at this price — price increases soon",
  "price.encrypted": "End-to-end encrypted · No logs · Anonymous payment",
};

const dicts: Record<Lang, Dict> = { zh, en };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };
const I18nContext = React.createContext<Ctx | null>(null);

const STORAGE_KEY = "crp_lang";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>("zh");

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === "zh" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    }
  }, [lang]);

  const setLang = React.useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch {}
  }, []);

  const t = React.useCallback((k: string) => dicts[lang][k] ?? dicts.en[k] ?? k, [lang]);

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = React.useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center rounded-full border border-border bg-card/70 backdrop-blur p-0.5 text-xs font-semibold ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang("zh")}
        aria-pressed={lang === "zh"}
        className={`px-2.5 py-1 rounded-full transition ${lang === "zh" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
      >
        中文
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-2.5 py-1 rounded-full transition ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
      >
        EN
      </button>
    </div>
  );
}