/* Document Control services page — bilingual (English / Arabic), no build step.
   The WhatsApp links are built here so the prefilled message always matches
   the language the visitor is reading. */

(function () {
  'use strict';

  var PHONE = '201061243670';

  var WA_MESSAGE = {
    en: 'Hello Hussein, I saw your document control services page and I would like to ask about working together on a project.',
    ar: 'السلام عليكم حسين، شفت صفحة خدمات ضبط المستندات وعايز أستفسر عن شغل في مشروع.'
  };

  var I18N = {
    en: {
      docTitle: 'Document Control Services — Hussein Abdallah',
      metaDesc: 'Document control services for construction projects: document registers, transmittals and submittals, numbering and revision control, QA/QC documentation under ISO 9001, Aconex and SharePoint, Excel and Power BI status reports.',
      brandRole: 'Document Control',
      heroEyebrow: 'Document control · construction projects',
      heroTitle: 'Document control that holds up when the project gets busy.',
      heroLead: 'I am Hussein Abdallah, a document controller with about five years on construction and telecom projects. I set up document registers that stay accurate, keep numbering and revisions under control, and turn the paperwork into status reports you can act on.',
      ctaWhatsApp: 'Message me on WhatsApp',
      ctaServices: 'See what I do',
      heroNote: 'Based in Egypt. I work in Arabic and English.',
      servicesEyebrow: 'Services',
      servicesTitle: 'What I can take off your desk',
      s1Title: 'Document registers',
      s1Body: 'A register that actually matches the project: document number, revision, status, dates and who holds which copy. Transmittal and submittal logs that stay current instead of falling a month behind.',
      s2Title: 'Numbering and revision control',
      s2Body: 'One numbering convention for the whole project, applied the same way by everyone, with a revision trail that shows what changed, when, and which copy is current.',
      s3Title: 'Transmittals and submittals',
      s3Body: 'Preparing, sending and closing transmittals and submittals, with a log that answers the only question that matters on site: what was sent, when, to whom, and what came back.',
      s4Title: 'QA/QC documentation under ISO 9001',
      s4Body: 'Inspection and test plans, material inspection requests, non-conformance reports and the records behind them, kept in the shape an auditor expects to find.',
      s5Title: 'Aconex and SharePoint',
      s5Body: 'Setting up and running the document control side of Aconex and SharePoint: folder structure, permissions, metadata and the workflows that move documents between the people who need them.',
      s6Title: 'Excel and Power BI status reports',
      s6Body: 'Status reports and dashboards built from the register itself: what is overdue, what is waiting for a reply, what is stuck and for how long, and which discipline is holding the project up.',
      howEyebrow: 'How it works',
      howTitle: 'Three steps, no surprises',
      how1Title: 'Tell me what you have',
      how1Body: 'Project size, the system you work on, and the problem: a messy register, no numbering convention, or no reporting at all.',
      how2Title: 'We agree the scope',
      how2Body: 'What I deliver, in which format, and by when. Written down before anything starts, so we both know what done looks like.',
      how3Title: 'You get files you can run',
      how3Body: 'A working register, template or report, with a short walkthrough so your team can keep it going after I hand it over.',
      aboutEyebrow: 'About',
      aboutTitle: 'Who you would be working with',
      aboutBody1: 'I have worked as a document controller since late 2021, on construction projects where the register, the transmittals and the submittals decide whether the project moves or waits. Before that I worked in data analysis and technical support, which is where the Excel and Power BI side comes from.',
      aboutBody2: 'I work in Arabic and English, and I explain document control in Arabic on YouTube, because most of what goes wrong on site is a rule nobody explained.',
      aboutYouTube: 'My YouTube channel',
      toolsTitle: 'Tools I work in',
      freeEyebrow: 'Free, for anyone in the field',
      freeTitle: 'Two things I built for document controllers',
      free1Title: 'Document Number Generator',
      free1Body: 'Pick the project, originator, discipline, type, sequence and revision, and get a correct document number with a copy button. Works offline, Arabic and English.',
      openTool: 'Open the tool',
      free2Title: 'HoH on YouTube',
      free2Body: 'Short Arabic videos on the parts of document control that trip people up: transmittal vs submittal, revision and status, and what happens when an old copy reaches site.',
      openChannel: 'Watch the channel',
      contactTitle: 'Have a register that needs fixing?',
      contactBody: 'Send me a message with the project and the problem. I will tell you honestly whether it is something I can take on.',
      contactNote: 'WhatsApp is the fastest way to reach me. The message opens with a few words already written.',
      footerName: 'Hussein Abdallah',
      footerRole: 'Document Controller, Egypt'
    },
    ar: {
      docTitle: 'خدمات ضبط المستندات — حسين عبدالله',
      metaDesc: 'خدمات ضبط المستندات لمشاريع المقاولات: سجلات المستندات، والإرساليات والمستندات المقدمة، والترقيم وضبط المراجعات، وتوثيق الجودة وفق ISO 9001، وAconex وSharePoint، وتقارير الحالة على Excel وPower BI.',
      brandRole: 'ضبط المستندات',
      heroEyebrow: 'ضبط المستندات · مشاريع المقاولات',
      heroTitle: 'ضبط المستندات في المشاريع، من أول رقم حتى آخر تقرير.',
      heroLead: 'أنا حسين عبدالله، مراقب مستندات بخبرة تقارب خمس سنوات في مشاريع المقاولات والاتصالات. أُعِدّ سجلات مستندات دقيقة، وأضبط الترقيم والمراجعات، وأحوّل المستندات إلى تقارير حالة يمكن الاعتماد عليها.',
      ctaWhatsApp: 'راسلني على واتساب',
      ctaServices: 'اعرف الخدمات',
      heroNote: 'مقرّي في مصر، وأعمل بالعربية والإنجليزية.',
      servicesEyebrow: 'الخدمات',
      servicesTitle: 'ما أستطيع أن أتولاه عنك',
      s1Title: 'سجلات المستندات',
      s1Body: 'سجل يطابق المشروع فعليًا: رقم المستند، والمراجعة، والحالة، والتواريخ، ومن يحمل أي نسخة. وسجلات الإرساليات والمستندات المقدمة تبقى محدَّثة بدل أن تتأخر شهرًا.',
      s2Title: 'الترقيم وضبط المراجعات',
      s2Body: 'نظام ترقيم واحد للمشروع كله، يُطبَّق بالطريقة نفسها عند الجميع، مع مسار مراجعات يوضح ما تغيّر ومتى وأي نسخة هي السارية.',
      s3Title: 'الإرساليات والمستندات المقدمة',
      s3Body: 'تجهيز الإرساليات والمستندات المقدمة وإرسالها وإغلاقها، مع سجل يجيب عن السؤال الوحيد المهم في الموقع: ماذا أُرسل، ومتى، وإلى مَن، وماذا عاد.',
      s4Title: 'توثيق الجودة وفق ISO 9001',
      s4Body: 'خطط الفحص والاختبار، وطلبات فحص المواد، وتقارير عدم المطابقة، والسجلات التي تقف خلفها، بالشكل الذي يتوقع المدقق أن يجده.',
      s5Title: 'Aconex و SharePoint',
      s5Body: 'إعداد وتشغيل جانب ضبط المستندات في Aconex وSharePoint: هيكل المجلدات، والصلاحيات، والبيانات الوصفية، ومسارات العمل التي تنقل المستندات بين من يحتاجها.',
      s6Title: 'تقارير الحالة ولوحات المعلومات',
      s6Body: 'تقارير حالة ولوحات معلومات مبنية من السجل نفسه: ما تأخر، وما ينتظر ردًا، وما توقف ومنذ متى، وأي تخصص يُعطّل المشروع.',
      howEyebrow: 'كيف نعمل',
      howTitle: 'ثلاث خطوات، بلا مفاجآت',
      how1Title: 'أخبرني بما لديك',
      how1Body: 'حجم المشروع، والنظام الذي تعملون عليه، والمشكلة: سجل غير منظّم، أو ترقيم غير موحّد، أو غياب التقارير.',
      how2Title: 'نتفق على نطاق العمل',
      how2Body: 'ما سأسلّمه، وبأي صيغة، وفي أي موعد. مكتوبًا قبل البدء، حتى نعرف معًا كيف يبدو الإنجاز.',
      how3Title: 'تستلم ملفات جاهزة للعمل',
      how3Body: 'سجل أو قالب أو تقرير جاهز، مع شرح قصير حتى يستمر فريقك عليه بعد التسليم.',
      aboutEyebrow: 'نبذة',
      aboutTitle: 'مع مَن ستعمل',
      aboutBody1: 'أعمل مراقب مستندات منذ أواخر 2021، في مشاريع إنشاءات يحكم فيها السجل والإرساليات والمستندات المقدمة ما إذا كان المشروع يتقدم أم ينتظر. وقبل ذلك عملت في تحليل البيانات والدعم الفني، ومن هناك جاءت خبرتي في Excel وPower BI.',
      aboutBody2: 'أعمل بالعربية والإنجليزية، وأشرح ضبط المستندات بالعربية على يوتيوب، لأن أكثر ما يتعطّل في الموقع سببه قاعدة لم يشرحها أحد.',
      aboutYouTube: 'قناتي على يوتيوب',
      toolsTitle: 'أدوات أعمل بها',
      freeEyebrow: 'مجانًا لكل من يعمل في المجال',
      freeTitle: 'شيئان صنعتهما لمراقبي المستندات',
      free1Title: 'مولّد أرقام المستندات',
      free1Body: 'اختر المشروع والجهة والتخصص والنوع والمسلسل والمراجعة، واحصل على رقم مستند صحيح مع زر نسخ. يعمل دون إنترنت، بالعربية والإنجليزية.',
      openTool: 'افتح الأداة',
      free2Title: 'HoH على يوتيوب',
      free2Body: 'فيديوهات قصيرة بالعربية عن أجزاء ضبط المستندات التي يتعثّر فيها الناس: الفرق بين الإرسالية والمستند المقدَّم، والمراجعة والحالة، وما يحدث عندما تصل نسخة قديمة إلى الموقع.',
      openChannel: 'شاهد القناة',
      contactTitle: 'لديك سجل يحتاج إلى إصلاح؟',
      contactBody: 'أرسل لي رسالة فيها المشروع والمشكلة، وسأخبرك بصراحة إن كان هذا عملًا أستطيع توليه.',
      contactNote: 'واتساب أسرع وسيلة للوصول إليّ. الرسالة تُفتح وفيها بضع كلمات مكتوبة.',
      footerName: 'حسين عبدالله',
      footerRole: 'مراقب مستندات، مصر'
    }
  };

  var state = { lang: 'en' };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function whatsappHref(lang) {
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(WA_MESSAGE[lang] || WA_MESSAGE.en);
  }

  function applyLang(lang) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    var dict = I18N[state.lang];

    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.docTitle;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict.metaDesc);

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-wa]'), function (link) {
      link.setAttribute('href', whatsappHref(state.lang));
      if (!link.hasAttribute('data-wa-keep-target')) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener');
      }
    });

    var en = document.getElementById('lang-en');
    var ar = document.getElementById('lang-ar');
    en.classList.toggle('is-active', state.lang === 'en');
    ar.classList.toggle('is-active', state.lang === 'ar');
    en.setAttribute('aria-pressed', String(state.lang === 'en'));
    ar.setAttribute('aria-pressed', String(state.lang === 'ar'));

    try { localStorage.setItem('dcs.lang', state.lang); } catch (e) { /* storage can be blocked */ }
  }

  document.getElementById('lang-en').addEventListener('click', function () { applyLang('en'); });
  document.getElementById('lang-ar').addEventListener('click', function () { applyLang('ar'); });

  var params = new URLSearchParams(window.location.search);
  var stored = null;
  try { stored = localStorage.getItem('dcs.lang'); } catch (e) { stored = null; }
  var param = params.get('lang');

  applyLang(param === 'ar' || param === 'en' ? param : (stored || 'en'));
})();
