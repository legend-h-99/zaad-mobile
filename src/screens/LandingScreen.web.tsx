import { Link } from 'expo-router'
import Head from 'expo-router/head'
import { LightThemeVars as P } from '../constants/theme'

const benefits = [
  ['تقارير التحاليل', 'أضف تقريرك لفهم مؤشراته والاستفادة منها في اختياراتك الغذائية.'],
  ['اقتراحات الوجبات', 'نظّم يومك باقتراحات تراعي ملفك وتفضيلاتك الغذائية.'],
  ['وصفات سعودية وخليجية', 'اختَر من أطباق قريبة من مائدتك مع معلوماتها الغذائية.'],
  ['متابعة يومية', 'اجمع تقاريرك ووجباتك وسجل تقدمك في مكان واحد.'],
]
const steps = [
  ['أنشئ حسابك', 'سجّل في زاد وأكمل ملفك وتفضيلاتك الغذائية.'],
  ['أضف معلوماتك', 'أضف معلوماتك الصحية، وارفع تقريرك إذا رغبت بعد مراجعة سياسة الخصوصية.'],
  ['ابدأ باختيار يناسبك', 'استكشف الوجبات والوصفات، وسجّل تقدمك اليومي.'],
]
const questions = [
  ['ما هو زاد؟', 'زاد منصة عربية للإرشاد الغذائي الشخصي تساعدك على تنظيم اختياراتك الغذائية بناءً على معلوماتك الصحية وتفضيلاتك، مع وصفات سعودية وخليجية ومتابعة يومية.'],
  ['لمن يناسب زاد؟', 'زاد موجه للبالغين الراغبين في تنظيم غذائهم وفهم العلاقة بين معلوماتهم الصحية واختياراتهم اليومية. عند وجود حالة صحية، ناقش التغييرات الغذائية مع مختص.'],
  ['هل أحتاج إلى تحاليل للبدء؟', 'يمكنك البدء بإكمال ملفك وتفضيلاتك واستكشاف الوصفات. رفع تقرير التحاليل اختياري للاستفادة من مؤشراتك الصحية ضمن الإرشاد الغذائي.'],
  ['هل يقدم زاد تشخيصًا أو علاجًا؟', 'زاد لا يقدم تشخيصًا طبيًا ولا يصف علاجًا. الإرشاد الغذائي والنتائج الآلية لا تغني عن الطبيب أو أخصائي التغذية، ولا تستدعي تغيير دوائك من تلقاء نفسك.'],
  ['هل تتوفر وصفات من المطبخ المحلي؟', 'يوفر زاد وصفات سعودية وخليجية مع معلوماتها الغذائية لتسهيل المقارنة والاختيار وفق تفضيلاتك واحتياجاتك.'],
  ['كيف أراجع التعامل مع بياناتي؟', 'يمكنك مراجعة سياسة الخصوصية داخل زاد قبل مشاركة معلوماتك الصحية أو تقاريرك. أضف فقط المعلومات التي ترغب في استخدامها ضمن تجربتك.'],
  ['هل يمكنني استخدام زاد من المتصفح؟', 'يمكنك فتح زاد من متصفح الهاتف أو الكمبيوتر، وإنشاء حساب أو تسجيل الدخول للوصول إلى تجربتك.'],
]
function Actions() {
  return <div className="landing-actions"><Link className="landing-button primary" href="/(auth)/register">أنشئ حسابك في زاد</Link><Link className="landing-button secondary" href="/(auth)/login">تسجيل الدخول</Link></div>
}
export function LandingScreen() {
  return (
    <div className="zaad-landing" dir="rtl" lang="ar">
      <Head>
        <title>زاد | إرشاد غذائي شخصي ووصفات سعودية وخليجية</title>
        <link rel="canonical" href="https://zaad-mobile.pages.dev/" />
        <meta name="description" content="نظّم غذاءك مع زاد: إرشاد غذائي شخصي، وصفات سعودية وخليجية، ومتابعة وجباتك وتقاريرك في مكان واحد. تعرّف على طريقة الاستخدام وأنشئ حسابك." />
      </Head>
      <style>{css}</style>
      <a href="#landing-main" className="skip-link">انتقل إلى المحتوى</a>
      <header className="landing-header"><a className="landing-brand" href="/" aria-label="زاد، الصفحة الرئيسية">زاد<span>.</span></a><nav aria-label="التنقل الرئيسي"><a href="#how-it-works">كيف يعمل؟</a><Link href="/(auth)/login">تسجيل الدخول</Link></nav></header>
      <main id="landing-main">
        <section className="landing-hero" aria-labelledby="landing-title">
          <p className="landing-eyebrow">من صحتك… إلى صحنك</p>
          <h1 id="landing-title">إرشاد غذائي شخصي،<br /><span>قريب من مائدتك.</span></h1>
          <blockquote>زاد منصة عربية للإرشاد الغذائي الشخصي تساعدك على تحويل معلوماتك الصحية وتفضيلاتك إلى اختيارات يومية عملية، مع وصفات سعودية وخليجية ومتابعة وجباتك وتقاريرك وتقدمك في مكان واحد.</blockquote>
          <Actions /><p className="landing-small">غذاء يناسبك، كل يوم.</p>
          <div className="landing-highlight"><p>خطوة صغيرة، وعادة أفضل</p><h2>افهم احتياجك.<br />اختر وجبتك. تابع تقدمك.</h2><div className="landing-tags"><span>تفضيلاتك</span><span>وصفات محلية</span><span>متابعة يومية</span></div></div>
        </section>
        <section className="landing-section" aria-labelledby="problem-title"><p className="landing-eyebrow">نعرف الحيرة</p><h2 id="problem-title">بين أرقام التحاليل وسؤال: وش آكل اليوم؟</h2><p>قد تعرف أنك تحتاج إلى تنظيم غذائك، لكن تحويل النصائح العامة إلى وجبة مناسبة ليس سهلًا. تتفرق تقاريرك، وتحتار بين الوصفات، ويصعب عليك متابعة ما تغيّر في روتينك.</p></section>
        <section className="landing-section soft" aria-labelledby="solution-title"><p className="landing-eyebrow">هنا يأتي زاد</p><h2 id="solution-title">معلوماتك تصبح أقرب إلى يومك</h2><p>يجمع زاد ملفك وتفضيلاتك وتقاريرك في تجربة عربية تساعدك على استكشاف وجبات ووصفات مناسبة، ومتابعة اختياراتك خطوة بخطوة.</p></section>
        <section className="landing-section" aria-labelledby="benefits-title"><h2 id="benefits-title">ماذا تستفيد من زاد؟</h2><div className="landing-table-wrap"><table><caption>مميزات زاد وفائدتها في يومك</caption><thead><tr><th scope="col">الميزة</th><th scope="col">ما تعنيه لك</th></tr></thead><tbody>{benefits.map(([feature, benefit]) => <tr key={feature}><th scope="row">{feature}</th><td>{benefit}</td></tr>)}</tbody></table></div></section>
        <section className="landing-section soft" aria-labelledby="proof-title"><h2 id="proof-title">تجربة يمكنك تقييمها بنفسك</h2><p>لا نعرض هنا تقييمات أو أرقام استخدام غير موثّقة. ابدأ باستكشاف الوصفات وملفك الغذائي، وقيّم مدى ملاءمة زاد لروتينك.</p></section>
        <section className="landing-section landing-cta" aria-labelledby="mid-title"><h2 id="mid-title">ابدأ من وجبتك القادمة</h2><p>أنشئ حسابك، وخذ أول خطوة لتنظيم اختياراتك الغذائية.</p><Actions /></section>
        <section id="how-it-works" className="landing-section" aria-labelledby="steps-title"><p className="landing-eyebrow">كيف يعمل؟</p><h2 id="steps-title">ثلاث خطوات للبدء</h2><ol className="landing-steps">{steps.map(([title, text], index) => <li key={title}><span className="step-number" aria-hidden="true">{['١', '٢', '٣'][index]}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
        <section className="landing-section soft" aria-labelledby="comparison-title"><h2 id="comparison-title">اختر طريقة الدعم التي تحتاجها</h2><p>لكل خيار دور مختلف. زاد يساعدك على التنظيم اليومي، والمختص يقدم التقييم السريري.</p><div className="landing-table-wrap"><table><caption>مقارنة بين طرق تنظيم الغذاء</caption><thead><tr><th scope="col">احتياجك</th><th scope="col">زاد</th><th scope="col">نصائح عامة</th><th scope="col">أخصائي تغذية</th></tr></thead><tbody><tr><th scope="row">تنظيم يومي</th><td>ملف ووجبات وسجل متابعة</td><td>تحتاج إلى تنظيمها بنفسك</td><td>بحسب برنامج المتابعة</td></tr><tr><th scope="row">تفضيلاتك</th><td>تدخل ضمن ملفك</td><td>غير مخصصة عادةً</td><td>يناقشها معك مباشرة</td></tr><tr><th scope="row">تقييم سريري</th><td>لا يقدم تشخيصًا</td><td>لا تقدم تقييمًا فرديًا</td><td>الأنسب للتقييم الغذائي السريري</td></tr></tbody></table></div></section>
        <section className="landing-section" aria-labelledby="faq-title"><h2 id="faq-title">أسئلة شائعة عن زاد</h2><div className="landing-faq">{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
        <section className="landing-section soft" aria-labelledby="trust-title"><h2 id="trust-title">وضوح قبل كل خطوة</h2><div className="landing-trust"><div><h3>راجع قبل المشاركة</h3><p>اطّلع على سياسة الخصوصية داخل التطبيق قبل إضافة معلوماتك الصحية أو رفع تقاريرك.</p></div><div><h3>دعم غذائي بحدود واضحة</h3><p>اقتراحات زاد للإرشاد فقط. راجع مختصًا عند اتخاذ قرار يخص حالتك الصحية، ولا تغيّر علاجك بناءً على النتائج الآلية.</p></div></div></section>
        <section className="landing-section landing-cta" aria-labelledby="final-title"><p className="landing-eyebrow">مائدتك. اختياراتك. خطوتك القادمة.</p><h2 id="final-title">خلّ يومك يبدأ باختيار أوضح.</h2><p>ابدأ رحلتك مع زاد، أو سجّل الدخول لمتابعة تقدمك.</p><Actions /></section>
      </main>
      <footer className="landing-footer"><a href="/" className="landing-brand">زاد.</a><p>غذاء يناسبك، كل يوم.</p><small>للإرشاد الغذائي فقط. لا يغني عن استشارة مختص.</small></footer>
    </div>
  )
}
const css = `
.zaad-landing{width:100%;height:100%;overflow:auto;background:${P.background};color:${P.textPrimary};font-family:IBMPlexArabic-Regular,Arial,sans-serif;font-size:17px;line-height:1.9;scroll-behavior:smooth}
.zaad-landing *{box-sizing:border-box}.zaad-landing a{color:${P.primary};text-decoration:none}.zaad-landing :focus-visible{outline:3px solid ${P.primary};outline-offset:5px}.zaad-landing p{margin:0 0 16px;max-width:720px}.zaad-landing h1,.zaad-landing h2,.zaad-landing h3{font-family:IBMPlexArabic-Bold,Arial,sans-serif;line-height:1.5;margin:0 0 18px}.zaad-landing h2{font-size:30px}.zaad-landing h3{font-size:20px}.landing-header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 5%;border-bottom:1px solid ${P.border}}.landing-brand{font-family:IBMPlexArabic-Bold,Arial,sans-serif;font-size:40px;line-height:1.4}.landing-brand span{color:${P.coral}}.landing-header nav{display:flex;gap:24px;align-items:center;flex-wrap:wrap}.landing-header nav a{font-size:14px;min-height:44px;display:flex;align-items:center}.landing-hero{padding:64px 5% 40px}.zaad-landing .landing-eyebrow{font-size:14px;color:${P.primary};font-family:IBMPlexArabic-SemiBold,Arial,sans-serif;margin-bottom:14px}.zaad-landing h1{font-size:clamp(34px,5.5vw,62px);letter-spacing:-1px;margin-bottom:24px}.zaad-landing h1 span{color:${P.primary}}.zaad-landing blockquote{font-size:19px;max-width:760px;margin:0 0 28px;padding:0 18px 0 0;border-right:3px solid ${P.primaryBorder};color:${P.textSecondary};line-height:2}.landing-actions{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0 14px}.zaad-landing .landing-button{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 26px;border-radius:999px;font-family:IBMPlexArabic-SemiBold,Arial,sans-serif;font-size:16px}.zaad-landing .primary{background:${P.primary};color:${P.surface}}.zaad-landing .primary:hover{background:${P.primaryDark}}.zaad-landing .secondary{border:1px solid ${P.primaryBorder};background:${P.surface};color:${P.primary}}.zaad-landing .secondary:hover{background:${P.primaryLight}}.landing-small{font-size:13px;color:${P.textSecondary}}.landing-highlight{padding:32px;background:${P.mint};border-radius:24px;margin-top:38px}.landing-highlight h2{color:${P.primaryDark};font-size:32px}.landing-highlight p{font-size:14px;color:${P.primaryDark}}.landing-tags{display:flex;gap:10px;flex-wrap:wrap}.landing-tags span{font-size:13px;padding:5px 14px;border-radius:999px;background:${P.surface};color:${P.primaryDark}}.landing-section{padding:48px 5%;scroll-margin-top:20px}.landing-section>p{color:${P.textSecondary}}.soft{background:${P.surface}}.landing-table-wrap{overflow-x:auto;border:1px solid ${P.border};border-radius:16px;margin-top:24px}.zaad-landing table{border-collapse:collapse;width:100%;font-size:15px;text-align:right}.zaad-landing caption{text-align:right;padding:16px;background:${P.primaryLight};font-size:14px;color:${P.primaryDark}}.zaad-landing th,.zaad-landing td{padding:16px;vertical-align:top;border-bottom:1px solid ${P.border};min-width:115px}.zaad-landing thead{background:${P.primaryLight};color:${P.primaryDark}}.zaad-landing tbody th{font-family:IBMPlexArabic-SemiBold,Arial,sans-serif}.landing-cta{background:${P.mint};margin:16px 3%;border-radius:24px}.landing-steps{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin:28px 0 0;padding:0}.step-number{display:flex;align-items:center;justify-content:center;width:46px;height:46px;background:${P.limeSoft};color:${P.primaryDark};border-radius:50%;font-size:23px;margin-bottom:18px}.landing-steps p{font-size:15px;color:${P.textSecondary}}.landing-faq details{border-bottom:1px solid ${P.border};padding:18px 0}.landing-faq summary{cursor:pointer;font-family:IBMPlexArabic-SemiBold,Arial,sans-serif;min-height:44px;padding:6px 0}.landing-faq p{font-size:15px;margin:12px 0 8px;color:${P.textSecondary}}.landing-trust{display:grid;grid-template-columns:1fr 1fr;gap:32px}.landing-trust p{font-size:15px;color:${P.textSecondary}}.landing-footer{padding:32px 5%;border-top:1px solid ${P.border};margin-top:30px}.landing-footer p,.landing-footer small{color:${P.textSecondary};font-size:13px}.skip-link{position:absolute;top:-100px;right:16px;padding:12px;background:${P.surface};z-index:100}.skip-link:focus{top:10px}
@media(max-width:640px){.landing-header{padding:16px 22px}.landing-header nav{gap:14px}.landing-header nav a{font-size:12px}.landing-hero{padding:40px 22px 24px}.landing-section{padding:34px 22px}.zaad-landing h2{font-size:25px}.zaad-landing blockquote{font-size:17px}.landing-highlight{padding:24px}.landing-highlight h2{font-size:27px}.landing-actions{flex-direction:column}.landing-button{width:100%}.landing-steps,.landing-trust{grid-template-columns:1fr;gap:20px}.zaad-landing th,.zaad-landing td{padding:12px;font-size:13px}.landing-cta{margin:12px}.landing-footer{padding:28px 22px}}
@media(prefers-reduced-motion:reduce){.zaad-landing{scroll-behavior:auto}}
`
