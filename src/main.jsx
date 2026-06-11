import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  { label: '首页', href: '/' },
  { label: '产品方案', href: '/solutions' },
  { label: '土壤诊断', href: '/diagnosis' },
  { label: '案例展示', href: '/cases' },
  { label: 'FAQ', href: '/faq' },
  { label: '联系我们', href: '/contact' },
];

const painPoints = [
  '棚内番茄根系弱、白根少，反复死棵',
  '土壤酸化盐化，肥料越用越多、产量越来越不稳',
  '连作多年后板结、透气差，苗期缓苗慢',
  '青枯、枯萎、根腐等问题反复出现，单纯治病不彻底',
];

const solutionCards = [
  {
    icon: '🧪',
    title: '土壤酸化盐化修复方案',
    desc: '围绕 pH、EC、盐分累积与根际环境，制定冲施、调理、排盐与有机质提升组合方案。',
    points: ['适合老棚、重茬棚', '缓解烧根与黄叶', '重建根际缓冲能力'],
  },
  {
    icon: '🌱',
    title: '番茄根系急救方案',
    desc: '针对番茄软皮、根腐、白根少、坐果后衰弱等问题，先诊断根因，再做养根促根。',
    points: ['根系拍照初诊', '5-7 天观察恢复', '配套水肥调整建议'],
  },
  {
    icon: '💧',
    title: '连作障碍系统改土方案',
    desc: '从土壤结构、微生态、病原压力与水肥习惯切入，降低多年连作带来的综合风险。',
    points: ['板结透气差改善', '病原压力管理', '适配基地标准化管理'],
  },
];

const diagnosisSteps = [
  { title: '看症状', text: '记录作物、棚龄、茬口、死棵位置、黄叶与根系状态。' },
  { title: '查土壤', text: '重点看酸化、盐化、板结、湿度、肥害与根际环境。' },
  { title: '判根因', text: '区分土壤问题、病害问题、水肥问题和管理问题的主次。' },
  { title: '出方案', text: '给出救急处理、阶段改土、养根复壮和后续预防建议。' },
];

const cases = [
  {
    tag: '番茄案例',
    title: '辽宁番茄软皮死棵问题修复',
    location: '辽宁设施番茄基地',
    problem: '多年连作后番茄根系弱、软皮、死棵扩散，常规处理效果不稳定。',
    result: '通过根系诊断、土壤调理和养根复壮组合处理，棚内长势逐步恢复。',
  },
  {
    tag: '老棚修复',
    title: '豫北老棚酸化盐化综合调理',
    location: '河南延津 / 原阳周边',
    problem: '棚龄长，盐分累积、土壤板结，苗期缓苗慢，坐果后黄叶早衰。',
    result: '按棚况分层制定排盐、调酸、增有机质和水肥管理方案。',
  },
  {
    tag: '甜瓜根系',
    title: '内黄甜瓜盐害与根系恢复',
    location: '河南内黄',
    problem: '嫁接甜瓜出现大面积萎蔫，根系活力低，土壤盐害风险明显。',
    result: '先稳根救急，再调理土壤环境，帮助植株恢复生长势。',
  },
];


const RouterContext = React.createContext({ navigate: () => {} });

function Link({ href, className, children, onClick, ...props }) {
  const { navigate } = React.useContext(RouterContext);
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (href.startsWith('/')) {
          event.preventDefault();
          navigate(href);
        }
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

const faqs = [
  ['大棚土壤修复是不是等于多用有机肥？', '不是。老棚问题通常是酸化、盐化、板结、病原压力和水肥习惯叠加，必须先诊断，再决定调酸、排盐、补碳、养根与控病的组合。'],
  ['番茄死棵反复出现，为什么单纯打药不彻底？', '很多番茄死棵的表象在病害，根因可能在根际环境。土壤不透气、盐分高、根系弱时，病害更容易反复，需要“诊断-改土-养根”一起做。'],
  ['多久能看到土壤修复效果？', '救急方案通常会设置 5-7 天观察点，看新根、叶色、萎蔫趋势和长势；系统改土需要按茬口持续管理。'],
  ['经销商可以合作吗？', '可以。坤淼第一阶段官网会承接种植户、农资经销商和设施农业服务商咨询，后续可扩展经销商招商与内容白皮书。'],
];

function ConsultationButton({ compact = false }) {
  return (
    <Link className={compact ? 'btn btn-ghost btn-small' : 'btn btn-primary'} href="/contact">
      立即咨询 <span aria-hidden="true">→</span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="坤淼土壤修复首页">
        <span className="brand-mark">坤</span>
        <span><strong>坤淼土壤修复</strong><small>GEO 官网系统</small></span>
      </Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="切换导航">
        {open ? '×' : '☰'}
      </button>
      <nav className={open ? 'nav nav-open' : 'nav'}>
        {navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
        <ConsultationButton compact />
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-pad">
      <div className="hero-copy">
        <span className="eyebrow">30年一线经验 · 大棚土壤修复工程技术服务</span>
        <h1>让大棚土壤先恢复，番茄根系才有底气。</h1>
        <p>坤淼面向蔬菜大棚种植户、农资经销商和基地负责人，提供酸化、盐化、板结、连作障碍、根系弱和死棵问题的诊断与修复方案。</p>
        <div className="hero-actions">
          <ConsultationButton />
          <Link className="btn btn-secondary" href="/diagnosis">先做土壤问题诊断</Link>
        </div>
        <div className="trust-row">
          {['诊断', '改土', '养根', '复壮'].map((item) => <span key={item}>✓{item}</span>)}
        </div>
      </div>
      <div className="hero-panel">
        <div className="scan-card">
          <span className="scan-icon" aria-hidden="true">🔬</span>
          <h3>五大学科综合判断</h3>
          <p>把土壤、根系、病害、水肥、棚室环境放在一起看，避免只看症状、不看根因。</p>
        </div>
        <div className="soil-meter"><span style={{ width: '72%' }} />酸化盐化风险评估</div>
        <div className="soil-meter"><span style={{ width: '86%' }} />根系恢复优先级</div>
        <div className="mini-grid">
          <strong>番茄</strong><strong>甜瓜</strong><strong>丝瓜</strong><strong>老棚</strong>
        </div>
      </div>
    </section>
  );
}

function PainSection() {
  return (
    <section className="section section-light">
      <div className="section-head">
        <span className="eyebrow">不是单点卖产品，而是解决棚里真实问题</span>
        <h2>这些情况，建议先做土壤与根系诊断</h2>
      </div>
      <div className="pain-grid">
        {painPoints.map((point) => <article className="pain-card" key={point}><span aria-hidden="true">✓</span>{point}</article>)}
      </div>
      <ConsultationStrip text="不确定是酸化、盐化还是病害？把棚龄、作物和根系照片发来，先帮你判断方向。" />
    </section>
  );
}

function Solutions() {
  return (
    <section id="solutions" className="section">
      <div className="section-head">
        <span className="eyebrow">产品方案页</span>
        <h2>从救急到长期改土的工程化方案</h2>
        <p>围绕大棚土壤修复核心场景，提供可解释、可执行、可复盘的解决方案。</p>
      </div>
      <div className="card-grid three">
        {solutionCards.map(({ icon, title, desc, points }) => (
          <article className="solution-card" key={title}>
            <span className="card-icon" aria-hidden="true">{icon}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
            <ConsultationButton compact />
          </article>
        ))}
      </div>
    </section>
  );
}

function Diagnosis() {
  return (
    <section id="diagnosis" className="section section-green">
      <div className="section-head left">
        <span className="eyebrow">土壤问题诊断页</span>
        <h2>4步判断大棚土壤问题：先定位根因，再决定怎么修复</h2>
      </div>
      <div className="timeline">
        {diagnosisSteps.map((step, index) => (
          <article className="step-card" key={step.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
      <div className="diagnosis-box">
        <span className="box-icon" aria-hidden="true">📋</span>
        <div>
          <h3>咨询时建议提供</h3>
          <p>作物品类、棚龄、种植年限、近期用肥用药、土壤照片、根系照片、发病区域和发生时间。</p>
        </div>
        <ConsultationButton />
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section id="cases" className="section">
      <div className="section-head">
        <span className="eyebrow">案例展示页</span>
        <h2>用番茄与老棚案例证明方案价值</h2>
      </div>
      <div className="case-list">
        {cases.map((item) => (
          <article className="case-card" key={item.title}>
            <span className="case-tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p className="case-location">{item.location}</p>
            <p><strong>问题：</strong>{item.problem}</p>
            <p><strong>处理方向：</strong>{item.result}</p>
            <ConsultationButton compact />
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="section section-light">
      <div className="section-head">
        <span className="eyebrow">FAQ 问题页</span>
        <h2>种植户和经销商最常问的问题</h2>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a]) => (
          <details key={q} open>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <ConsultationStrip text="还有具体棚室问题？留下联系方式，坤淼会按作物、土壤和根系情况给出初步判断。" />
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <span className="eyebrow">联系我们 / 留资表单页</span>
        <h2>提交棚室情况，获取初步诊断建议</h2>
        <p>适合大棚种植户、番茄基地负责人、农资经销商、设施农业服务商。表单为前台静态演示，后续可接入 CRM 或后台线索管理。</p>
        <div className="contact-methods">
          <span>☎ 电话/微信咨询入口</span>
          <span>🌿 大棚土壤修复方案咨询</span>
        </div>
      </div>
      <form className="lead-form" onSubmit={(e) => e.preventDefault()}>
        <label>您的称呼<input placeholder="例如：张老板 / 王经理" /></label>
        <label>联系方式<input placeholder="手机号或微信号" /></label>
        <label>身份<select defaultValue=""><option value="" disabled>请选择</option><option>大棚种植户</option><option>番茄基地负责人</option><option>农资经销商</option><option>设施农业服务商</option></select></label>
        <label>主要问题<textarea placeholder="例如：番茄死棵、土壤盐化、板结、根系弱、连作障碍……" rows="4" /></label>
        <button className="btn btn-primary" type="submit">提交诊断需求 <span aria-hidden="true">→</span></button>
      </form>
    </section>
  );
}

function ConsultationStrip({ text }) {
  return (
    <div className="consult-strip">
      <p>{text}</p>
      <ConsultationButton compact />
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <strong>济南坤淼土壤修复工程技术有限公司</strong>
      <p>聚焦大棚土壤修复、酸化盐化调理、连作障碍处理、根系诊断与番茄案例沉淀。</p>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <PainSection />
      <section className="section home-overview">
        <div className="section-head">
          <span className="eyebrow">第一阶段前台官网</span>
          <h2>为种植户、经销商和基地负责人提供清晰入口</h2>
          <p>首页负责建立信任，并分流到产品方案、土壤诊断、案例、FAQ 与咨询留资页面。</p>
        </div>
        <div className="card-grid three">
          <article className="solution-card"><h3>看方案</h3><p>了解酸化盐化修复、番茄根系急救与连作障碍改土。</p><Link className="btn btn-ghost btn-small" href="/solutions">进入产品方案 →</Link></article>
          <article className="solution-card"><h3>做诊断</h3><p>按症状、土壤、根因和方案四步判断棚室问题。</p><Link className="btn btn-ghost btn-small" href="/diagnosis">进入土壤诊断 →</Link></article>
          <article className="solution-card"><h3>看案例</h3><p>通过番茄、老棚和甜瓜案例理解坤淼处理逻辑。</p><Link className="btn btn-ghost btn-small" href="/cases">进入案例展示 →</Link></article>
        </div>
      </section>
    </>
  );
}

function App() {
  const normalizePath = () => (window.location.pathname === '/index.html' ? '/' : window.location.pathname);
  const [path, setPath] = React.useState(normalizePath);

  React.useEffect(() => {
    const handlePop = () => setPath(normalizePath());
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigate = (href) => {
    if (href !== path) {
      window.history.pushState({}, '', href);
      setPath(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const pages = {
    '/': <HomePage />,
    '/solutions': <Solutions />,
    '/diagnosis': <Diagnosis />,
    '/cases': <Cases />,
    '/faq': <FAQ />,
    '/contact': <Contact />,
  };

  return (
    <RouterContext.Provider value={{ navigate }}>
      <Header />
      <main>{pages[path] || <HomePage />}</main>
      <Footer />
    </RouterContext.Provider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
