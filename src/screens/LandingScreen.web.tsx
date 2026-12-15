import Head from 'expo-router/head'
import { LightThemeVars as P } from '../constants/theme'

export function LandingScreen() {
  return (
    <div className="zaad-landing" dir="rtl" lang="ar">
      <Head>
        <title>زاد | خطة غذائية مخصصة بوصفات سعودية وخليجية</title>
        <link rel="canonical" href="https://zaadk.app/" />
        <meta name="description" content="نظّم وجباتك مع زاد: إرشاد غذائي شخصي باستخدام معلوماتك الصحية وتفضيلاتك، بوصفات سعودية وخليجية ومتابعة يومية. تعرّف على زاد وابدأ رحلتك." />
        <meta property="og:title" content="زاد | خطة غذائية مخصصة، أقرب لاحتياجاتك ومائدتك" />
        <meta property="og:description" content="إرشاد غذائي بالعربي، ووصفات سعودية وخليجية ومتابعة يومية في مكان واحد." />
        <meta property="og:url" content="https://zaadk.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="ar_SA" />
      </Head>
      <style>{css}</style>
      <a className="skip-link" href="#landing-main">انتقل إلى المحتوى
      </a>
      <header>
        <nav className="wrap" aria-label="التنقل الرئيسي">
          <a className="logo" href="/">
            <span className="seed">
            </span>زاد
          </a>
          <div className="navlinks">
            <a href="#benefits">لماذا زاد؟
            </a>
            <a href="#how">كيف يعمل
            </a>
            <a href="#faq">الأسئلة الشائعة
            </a>
          </div>
          <div style={{"display": "flex", "alignItems": "center", "gap": "15px"}}>
            <a href="/register" className="btn">أنشئ حسابك
              <span>↖
              </span>
            </a>
          </div>
        </nav>
      </header>
      <main id="landing-main">
        <div className="wrap">
          <div className="hero">
            <div>
              <div className="tag">إرشاد غذائي بالعربي، ومن مطبخنا
              </div>
              <h1>خطة غذائية مخصصة،
                <br />
                <span>أقرب لاحتياجاتك ومائدتك.
                </span>
              </h1>
              <blockquote>زاد منصة عربية للإرشاد الغذائي الشخصي تساعدك على تنظيم اختياراتك اليومية باستخدام معلوماتك الصحية وتفضيلاتك، مع وصفات سعودية وخليجية ومتابعة وجباتك وتقاريرك وتقدمك، لتصبح قراراتك الغذائية أقرب إلى احتياجاتك وروتينك.
              </blockquote>
              <div className="actions">
                <a className="btn" href="#how">تعرّف على زاد
                  <span>←
                  </span>
                </a>
                <a className="btn outline" href="/register">أنشئ حسابك
                </a>
              </div>
              <div className="micro">أكلك المألوف · احتياجاتك الشخصية · خطوة أوضح كل يوم
              </div>
            </div>
            <div className="art" aria-label="رسم توضيحي لوجبة وبطاقات خطة غذائية">
              <div className="plate-bg">
                <div className="plate">
                  <div className="food">🥬 🍗 🍚
                  </div>
                </div>
                <span className="leaf">🌿
                </span>
              </div>
              <div className="float top">
                <strong>
                  <span className="check">✓
                  </span>تفاصيلك ضمن الصورة
                </strong>
                <span>اختيارات أقرب لاحتياجاتك
                </span>
              </div>
              <div className="float bottom">
                <span style={{"color": "var(--muted)", "fontSize": "11px"}}>على مائدتك اليوم
                </span>
                <strong>خيارات مألوفة، بتخطيط أوضح
                </strong>
                <div className="bars">
                  <i>
                  </i>
                  <i>
                  </i>
                  <i>
                  </i>
                  <i>
                  </i>
                </div>
              </div>
              <span className="caption">رسم توضيحي للتجربة، وليس توصية غذائية
              </span>
            </div>
          </div>
          <div className="ribbon">
            <span>✦ مصمم لتجربة عربية
            </span>
            <span>✦ وصفات سعودية وخليجية
            </span>
            <span>✦ تخصيص يبدأ من بياناتك
            </span>
          </div>
          <section>
            <div className="split">
              <div>
                <div className="eyebrow">من الأرقام إلى اختيارات يومية
                </div>
                <h2>تعرف أنك تحتاج تغيّر أكلك.
                  <br />لكن، من أين تبدأ؟
                </h2>
                <p>تستلم نتائج تحاليلك، ثم تبدأ الأسئلة: ماذا آكل؟ كيف أرتّب وجباتي؟ وهل أحتاج أتخلى عن الأكلات التي أحبها؟
                </p>
                <div className="pain">
                  <h3>النصائح كثيرة. تفاصيل يومك مختلفة.
                  </h3>
                  <p>تحويل الإرشادات العامة إلى فطور وغداء وعشاء يناسبك يحتاج تفاصيل تخصك أنت.
                  </p>
                </div>
              </div>
              <div className="solution">
                <div className="eyebrow">هنا تبدأ فكرة زاد
                </div>
                <h2>بيانات تخصك.
                  <br />ووجبات أقرب لحياتك.
                </h2>
                <p>يجمع زاد ملفك وتفضيلاتك وتقاريرك لمساعدتك على استكشاف الوجبات والوصفات وتسجيل تقدمك اليومي. وبوصفات من المطبخ السعودي والخليجي، تصبح البداية أقرب إلى الأكل الذي تعرفه.
                </p>
              </div>
            </div>
          </section>
          <section id="benefits" style={{"paddingTop": "0"}}>
            <div className="center">
              <div className="eyebrow">كل ميزة، لها مكان في يومك
              </div>
              <h2>حيرة أقل حول وجبتك القادمة
              </h2>
              <p>من المعلومات الصحية إلى خطة تستطيع استعراضها، خطوة بخطوة.
              </p>
            </div>
            <div className="cards">
              <article className="card">
                <div className="icon">⌁
                </div>
                <h3>تحاليلك ضمن الصورة
                </h3>
                <p>احتفظ بتقاريرك ضمن تجربتك، وراجع سياسة الخصوصية قبل مشاركتها.
                </p>
              </article>
              <article className="card">
                <div className="icon">◎
                </div>
                <h3>تفاصيلك تصنع الفرق
                </h3>
                <p>أدخل معلوماتك وتفضيلاتك لتجعل ملفك الغذائي أقرب إلى احتياجاتك.
                </p>
              </article>
              <article className="card">
                <div className="icon">▦
                </div>
                <h3>وجباتك أوضح
                </h3>
                <p>استكشف الوجبات وسجّل اختياراتك اليومية في مكان واحد.
                </p>
              </article>
              <article className="card">
                <div className="icon">♧
                </div>
                <h3>من مطبخنا
                </h3>
                <p>وصفات سعودية وخليجية أقرب إلى ذوقك ومائدتك المعتادة.
                </p>
              </article>
            </div>
            <div className="cta-strip">
              <div>
                <h3>خذ فكرة عن خطوتك التالية
                </h3>
                <p>تعرّف على طريقة زاد في ربط بياناتك باختيارات وجباتك.
                </p>
              </div>
              <a className="btn" href="#how">استكشف طريقة العمل ←
              </a>
            </div>
          </section>
        </div>
        <div className="quiet">
          <section className="wrap" id="how">
            <div className="center">
              <div className="eyebrow">رحلتك، ببساطة
              </div>
              <h2>ثلاث خطوات نحو مائدة أوضح
              </h2>
            </div>
            <div className="steps">
              <article className="step">
                <span className="number">٠١
                </span>
                <h3>عرّفنا باحتياجاتك
                </h3>
                <p>أنشئ حسابك وأدخل بياناتك الصحية وتفضيلاتك الغذائية.
                </p>
              </article>
              <article className="step">
                <span className="number">٠٢
                </span>
                <h3>أضف نتائج تحاليلك
                </h3>
                <p>أضف معلوماتك الصحية وتقاريرك إذا رغبت، بعد مراجعة سياسة الخصوصية.
                </p>
              </article>
              <article className="step">
                <span className="number">٠٣
                </span>
                <h3>استعرض وجباتك
                </h3>
                <p>استكشف الوجبات والوصفات وسجّل تقدمك، وناقش التغييرات الغذائية مع المختص عند الحاجة.
                </p>
              </article>
            </div>
          </section>
        </div>
        <div className="wrap">
          <section>
            <div className="center">
              <div className="eyebrow">اختر ما يخدم احتياجك
              </div>
              <h2>لكل طريقة مكانها
              </h2>
              <p>زاد يساعدك على تنظيم وجباتك. والتقييم السريري له مختصوه.
              </p>
            </div>
            <div className="scroll" tabIndex={0} role="region" aria-label="مقارنة طرق الدعم الغذائي">
              <table>
                <thead>
                  <tr>
                    <th scope="col">ما تحتاجه
                    </th>
                    <th scope="col">زاد
                    </th>
                    <th scope="col">وصفات عامة
                    </th>
                    <th scope="col">أخصائي تغذية
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>نقطة بداية شخصية
                    </td>
                    <td>بياناتك وتفضيلاتك
                    </td>
                    <td>اختيارك وبحثك الشخصي
                    </td>
                    <td>تقييم خلال الاستشارة
                    </td>
                  </tr>
                  <tr>
                    <td>تنظيم الوجبات
                    </td>
                    <td>وجبات وسجل متابعة
                    </td>
                    <td>تنسّقها بنفسك
                    </td>
                    <td>بحسب الخدمة المقدمة
                    </td>
                  </tr>
                  <tr>
                    <td>خيارات محلية
                    </td>
                    <td>تركيز سعودي وخليجي
                    </td>
                    <td>متاحة بالبحث
                    </td>
                    <td>بحسب خطة المختص
                    </td>
                  </tr>
                  <tr>
                    <td>التقييم السريري
                    </td>
                    <td>إرشاد معلوماتي
                    </td>
                    <td>لا توفر تقييمًا شخصيًا
                    </td>
                    <td>الأنسب للتقييم والمتابعة
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section id="faq" style={{"paddingTop": "10px"}}>
            <div className="center">
              <div className="eyebrow">قبل أن تبدأ
              </div>
              <h2>أسئلتك، بإجابات واضحة
              </h2>
            </div>
            <div className="faq">
              <details open>
                <summary>ما هو زاد؟
                </summary>
                <p>زاد منصة عربية للإرشاد الغذائي الشخصي تساعدك على تنظيم اختياراتك باستخدام معلوماتك الصحية وتفضيلاتك، مع وصفات سعودية وخليجية ومتابعة يومية.
                </p>
              </details>
              <details>
                <summary>هل أحتاج إلى تحاليل للبدء؟
                </summary>
                <p>يمكنك البدء بإكمال ملفك وتفضيلاتك واستكشاف الوصفات. إضافة تقرير التحاليل اختيارية، ويمكنك مراجعة سياسة الخصوصية داخل زاد قبل مشاركة معلوماتك الصحية.
                </p>
              </details>
              <details>
                <summary>هل يتضمن زاد وصفات سعودية وخليجية؟
                </summary>
                <p>يركز زاد على وصفات سعودية وخليجية ضمن تجربة تخطيط الوجبات، لمساعدتك على تنظيم أكلك باستخدام خيارات مألوفة.
                </p>
              </details>
              <details>
                <summary>هل زاد بديل عن الطبيب أو أخصائي التغذية؟
                </summary>
                <p>زاد أداة للإرشاد الغذائي المعلوماتي. التشخيص والعلاج وتعديل الأدوية وتقييم ملاءمة النظام الغذائي للحالات الطبية تحتاج إلى مختص مؤهل.
                </p>
              </details>
              <details>
                <summary>هل يمكنني استخدام زاد من المتصفح؟
                </summary>
                <p>يمكنك استخدام زاد من متصفح الهاتف أو الكمبيوتر. أنشئ حسابًا أو سجّل الدخول للوصول إلى تجربتك ومتابعة اختياراتك الغذائية.
                </p>
              </details>
              <details>
                <summary>هل يضمن زاد نزول الوزن أو تحسّن التحاليل؟
                </summary>
                <p>لا يضمن زاد نتائج صحية محددة. تختلف النتائج باختلاف الحالة الصحية والعادات والالتزام وعوامل أخرى، وتحتاج متابعة المؤشرات الصحية إلى تقييم المختص.
                </p>
              </details>
            </div>
            <p className="trust">وضوح من البداية: الإرشادات معلوماتية، والتخصيص يعتمد على بياناتك. راجع المختص بشأن أي تغيير غذائي مرتبط بحالتك الطبية.
              <a href="/privacy">اقرأ سياسة الخصوصية قبل مشاركة بياناتك.
              </a>
            </p>
          </section>
          <div className="final" id="start">
            <div className="eyebrow" style={{"color": "#cfdda9"}}>كل رحلة تبدأ بخطوة
            </div>
            <h2>خلّ وجبتك القادمة
              <br />بداية لاهتمام أكبر بنفسك.
            </h2>
            <p>بياناتك الصحية بداية. ومع زاد، تبدأ رحلة تنظيم وجباتك.
            </p>
            <div className="actions">
              <a className="btn light" href="/register">أنشئ حسابك في زاد ←
              </a>
              <a className="btn" style={{"borderColor": "#8aa794"}} href="/login">تسجيل الدخول
              </a>
            </div>
          </div>
        </div>
      </main>
      <footer>
        <a href="#" className="logo" style={{"fontSize": "30px"}}>
          <span className="seed" style={{"width": "18px", "height": "25px"}}>
          </span>زاد
        </a>
        <span>إرشاد غذائي بالعربي، ومن مطبخنا.
        </span>
        <span>
          <a href="/privacy">سياسة الخصوصية
          </a>· للإرشاد الغذائي فقط
        </span>
      </footer>
    </div>
  )
}

const css = `
.zaad-landing {
width:100%;height:100%;overflow:auto;


&{--green:${P.primary};--ink:${P.textPrimary};--muted:${P.textSecondary};--cream:${P.background};--line:${P.border};--lime:${P.limeSoft}}*{box-sizing:border-box}&{scroll-behavior:smooth;scroll-padding-top:90px}&{margin:0;background:var(--cream);color:var(--ink);font-family:IBMPlexArabic-Regular,Arial,sans-serif;font-size:17px;line-height:1.9}a{color:inherit;text-decoration:none}button{font:inherit}.wrap{max-width:1180px;margin:auto;padding:0 32px}header{border-bottom:1px solid var(--line);background:${P.background}ef;position:sticky;top:0;z-index:5;backdrop-filter:blur(12px)}nav{height:88px;display:flex;align-items:center;justify-content:space-between;gap:25px}.logo{font-weight:700;font-size:40px;letter-spacing:-3px;display:flex;align-items:center;gap:10px}.seed{display:inline-block;width:25px;height:34px;background:var(--green);border-radius:24px 3px 24px 3px;transform:rotate(-25deg)}.navlinks{display:flex;gap:32px;font-size:14px}.btn{display:inline-flex;justify-content:center;align-items:center;gap:20px;border-radius:9px;padding:12px 24px;background:var(--green);color:white;font-weight:600;font-size:15px;border:1px solid var(--green);cursor:pointer;min-height:48px}.btn.outline{background:transparent;color:var(--green);border-color:#c6cebd}.btn.light{background:var(--lime);color:var(--green);border-color:var(--lime)}.tag{font-size:13px;color:var(--green);font-weight:600;display:inline-flex;gap:9px;align-items:center}.tag:before{content:'';width:7px;height:7px;background:#90a95d;border-radius:50%}.hero{display:grid;grid-template-columns:1.05fr 1fr;gap:65px;align-items:center;padding:75px 0 60px}h1{font-size:57px;line-height:1.35;letter-spacing:-1.8px;margin:20px 0}h1 span{color:#789247}blockquote{margin:0;color:var(--muted);font-size:17px;line-height:2;max-width:560px}.actions{display:flex;gap:12px;margin-top:28px;flex-wrap:wrap}.micro{font-size:12px;color:var(--muted);margin-top:18px}.art{position:relative;padding:25px 18px 50px}.plate-bg{background:#e9eddd;min-height:435px;border-radius:180px 180px 25px 25px;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}.plate-bg:before{content:'';position:absolute;width:360px;height:360px;border:1px solid #cbd5b9;border-radius:50%}.plate{width:305px;height:305px;border-radius:50%;background:#fffdf4;box-shadow:0 22px 40px #33492620,inset 0 0 0 13px #f4f0e3;display:flex;align-items:center;justify-content:center;position:relative;transform:rotate(-12deg)}.food{width:242px;height:242px;border-radius:50%;background:conic-gradient(#5d813f 0 33%,#dbb276 33% 65%,#e7d6aa 65% 100%);overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:78px;letter-spacing:-22px;box-shadow:inset 0 0 35px #80692c24}.leaf{position:absolute;font-size:70px;left:8px;bottom:10px;transform:rotate(25deg)}.float{position:absolute;background:#fffef9;border:1px solid #eceee2;border-radius:13px;box-shadow:0 12px 30px #3044260b;padding:16px 20px;font-size:13px}.float strong{display:block;font-size:16px}.float.top{top:46px;right:-7px}.float.bottom{bottom:25px;left:-5px;min-width:230px}.check{display:inline-flex;background:#edf2df;color:var(--green);width:29px;height:29px;align-items:center;justify-content:center;border-radius:50%;margin-left:8px}.bars{display:flex;gap:5px;margin-top:10px}.bars i{height:6px;flex:1;border-radius:4px;background:#dce6bd}.bars i:last-child{background:#eeeede}.caption{font-size:10px;color:var(--muted);position:absolute;bottom:1px;right:35px}.ribbon{border-top:1px solid var(--line);border-bottom:1px solid var(--line);display:flex;justify-content:space-around;padding:23px 0;gap:15px;font-size:14px}.ribbon span{color:var(--green)}section{padding:82px 0}.eyebrow{font-size:12px;color:${P.textSecondary};font-weight:600;letter-spacing:1px}h2{font-size:35px;line-height:1.5;margin:10px 0 18px;letter-spacing:-.8px}p{margin:0 0 18px;color:var(--muted)}.center{text-align:center;max-width:700px;margin:0 auto 38px}.split{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:start}.pain{border-right:2px solid #c8d3ad;padding:0 25px}.pain h3{font-size:19px;margin:0 0 8px}.pain p{font-size:15px}.solution{background:#eff1e6;border-radius:18px;padding:35px}.solution p{margin-bottom:0}.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.card{padding:28px 23px;border:1px solid var(--line);border-radius:13px;background:#fffdf7}.icon{width:43px;height:43px;border-radius:12px;background:#edf0e2;display:flex;align-items:center;justify-content:center;font-size:23px;margin-bottom:22px}.card h3{font-size:18px;margin:0 0 12px}.card p{font-size:14px;margin:0}.quiet{background:#eff1e6}.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:44px}.step{border-top:1px solid #cdd5bd;padding-top:20px}.number{font-size:38px;color:${P.primary};font-weight:500}.step h3{font-size:21px;margin:10px 0}.step p{font-size:15px}.cta-strip{padding:35px 40px;border:1px solid var(--line);border-radius:14px;display:flex;align-items:center;justify-content:space-between;gap:25px;margin-top:40px}.cta-strip h3{margin:0;font-size:23px}.cta-strip p{margin:5px 0 0;font-size:14px}.scroll{overflow:auto}table{width:100%;border-collapse:collapse;font-size:14px;min-width:630px}td,th{padding:20px;text-align:right;border-bottom:1px solid var(--line)}th{font-weight:600}td:nth-child(2),th:nth-child(2){background:#eef1e3;color:var(--green)}.faq{max-width:800px;margin:auto}details{border-bottom:1px solid var(--line);padding:20px 0}summary{font-size:18px;font-weight:500;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:25px}summary:after{content:'+';color:#849766;font-size:24px}details[open] summary:after{content:'−'}details p{padding-top:13px;font-size:15px;max-width:700px;margin-bottom:0}.trust{text-align:center;font-size:13px;max-width:760px;margin:35px auto 0;color:var(--muted)}.final{background:var(--green);color:#fff;border-radius:20px;text-align:center;padding:65px 30px;margin:0 0 55px;position:relative;overflow:hidden}.final:before{content:'';width:350px;height:350px;border:1px solid #ffffff16;border-radius:50%;position:absolute;top:-180px;right:-100px}.final h2{font-size:38px}.final p{color:#d7e1d5}.final .actions{justify-content:center}footer{padding:30px 0;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--muted)}.preview{font-size:11px;background:#e9eddc;border-radius:5px;padding:3px 10px;letter-spacing:0}.proof{border:1px dashed #c8d1b7;border-radius:14px;text-align:center;padding:25px;font-size:14px;color:var(--muted);margin-top:35px}.proof strong{color:var(--green);display:block;margin-bottom:6px}a:focus-visible,summary:focus-visible{outline:3px solid #91a950;outline-offset:5px}@media(max-width:850px){.wrap{padding:0 22px}.hero{grid-template-columns:1fr;gap:15px;padding:40px 0}.hero h1{font-size:43px}.navlinks{display:none}nav{height:75px}.art{max-width:480px;width:100%;margin:auto}.cards{grid-template-columns:1fr 1fr}.split{grid-template-columns:1fr;gap:30px}.steps{grid-template-columns:1fr;gap:22px}section{padding:55px 0}h2{font-size:29px}.cta-strip{padding:25px;flex-direction:column;align-items:start}.ribbon{font-size:11px;flex-wrap:wrap}.final h2{font-size:30px}footer{gap:15px;flex-wrap:wrap}}@media(max-width:430px){.cards{grid-template-columns:1fr}.plate{width:260px;height:260px}.food{width:205px;height:205px}.plate-bg{min-height:365px}.float.top{right:0}.float.bottom{left:0}.hero h1{font-size:39px}.preview{display:none}.btn{padding:12px 18px}.art{padding-right:5px;padding-left:5px}}

.trust a{text-decoration:underline;text-underline-offset:4px}.skip-link{position:absolute;top:-100px;right:20px;z-index:20;background:var(--cream);padding:10px 20px}.skip-link:focus{top:10px}
@media(prefers-reduced-motion:reduce){&{scroll-behavior:auto}}
}
`
