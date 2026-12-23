const pmosChinese = {
  "pageTitle": "多囊卵巢综合征 PMOS（PCOS） | 上海 Ferguson 女性健康",
  "eyebrow": "吕明旭医生 · 上海",
  "title": "多囊卵巢综合征<br><em>PMOS（原称 PCOS）</em>",
  "lead": "月经隔几个月才来一次？痘痘反复发作？想怀孕，却不知道何时排卵？吕明旭医生会和您一起梳理原因，商量先解决哪个问题。",
  "changesEyebrow": "01　诊断",
  "changesTitle": "我可能有<br><em>PMOS 吗？</em>",
  "changesBodyHeading": "为什么改名？",
  "changesBody": "PMOS 是多囊卵巢综合征（PCOS）的新英文简称。新名称强调，除了排卵，这种疾病还可能影响激素水平和血糖调节。",
  "changesNoteHeading": "成年人如何确诊？",
  "changesNote": "医生会先排除其他原因，再看是否符合以下三项中的至少两项。第一，排卵不规律或不排卵。第二，有面部粗毛增多等雄激素过多的表现，或血检提示雄激素升高。第三，超声提示卵巢呈多囊样改变。",
  "changesRiskHeading": "一定要做超声吗？",
  "changesRisk": "仅凭超声不能确诊。如果月经不规律，同时有明确的雄激素过多表现或化验依据，医生可能无需借助超声就能做出诊断。青少年的评估标准有所不同。",
  "scopeEyebrow": "02　治疗选择",
  "scopeTitle": "您最想<em>改善什么？</em>",
  "periTitle": "月经间隔过长",
  "periBody": "如果几个月不来月经，可以和医生讨论如何保护子宫内膜。医生会结合您的健康状况和生育计划，评估周期性使用孕激素或复方口服避孕药是否合适。",
  "hormoneTitle": "痤疮与多毛",
  "hormoneBody": "您可以说说哪些变化最困扰您。皮肤治疗、脱毛和激素类药物各有特点，备孕计划也会影响治疗选择。",
  "wellbeingTitle": "备孕与排卵",
  "wellbeingBody": "排卵不规律会让受孕时机难以把握。许多有 PMOS 的女性可以自然怀孕。如果很少排卵，可以与医生讨论生育力评估及促排卵治疗。",
  "intimateTitle": "血糖与心血管健康",
  "intimateBody": "无论体重如何，PMOS 都可能增加患 2 型糖尿病的风险。即使没有不适，也可以和医生商量何时检查血压、血脂和血糖。",
  "longTermTitle": "饮食与运动",
  "longTermBody": "没有一种饮食方案适合所有 PMOS 患者。可以从日常生活中容易坚持的小改变开始，比如晚饭后散步。即使体重没有变化，运动也有益于健康。",
  "boneTitle": "情绪与自我感受",
  "boneBody": "外貌的变化或对生育的担忧都可能影响心情。如果焦虑或情绪低落已经影响日常生活，您可以在就诊时提出，和医生讨论可以获得哪些帮助。",
  "stepsEyebrow": "03　初次就诊",
  "stepsTitle": "就诊前<em>准备些什么？</em>",
  "step1Title": "月经记录",
  "step1Body": "有月经记录可以带来。如果没有，大致回忆一下平时的周期和最长间隔即可。",
  "step2Title": "既往报告与用药",
  "step2Body": "带上已有的超声和验血报告，以及正在使用的药物和补充剂清单。没有做过检查也可以直接预约。",
  "step3Title": "最想问的问题",
  "step3Body": "“不吃避孕药也能调理月经吗？”“怎么知道自己有没有排卵？”就从您最关心的问题聊起。",
  "bookingEyebrow": "预约咨询",
  "bookingTitle": "预约吕明旭医生",
  "bookingBody": "您可以预约上海门诊，或通过微信联系团队安排线上咨询。",
  "languageLabel": "选择语言",
  "homeLabel": "Ferguson 女性健康首页",
  "skip": "跳转到正文",
  "backToCare": "咨询领域",
  "bookNow": "预约咨询",
  "heroAlt": "吕明旭医生与同事一起讨论资料",
  "clinicCta": "线下面诊",
  "onlineCta": "线上咨询",
  "backHome": "返回 Ferguson 女性健康首页",
  "sources": "延伸阅读",
  "guideline": "PMOS 国际指南",
  "who": "世界卫生组织科普资料"
};
(() => {
  const buttons = document.querySelectorAll('[data-language]');
  function translate(language) {
    const chinese = language === 'zh';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    document.title = chinese ? pmosChinese.pageTitle : englishTitle;
    for (const update of updates) update(chinese);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === language)));
  }
  const englishTitle = document.title;
  const updates = [];
  for (const suffix of ['', '-html', '-alt', '-aria-label']) {
    const attr = 'data-i18n' + suffix;
    document.querySelectorAll('[' + attr + ']').forEach(el => {
      const name = suffix.slice(1);
      const property = !name ? 'textContent' : name === 'html' ? 'innerHTML' : null;
      const original = property ? el[property] : el.getAttribute(name);
      const translated = pmosChinese[el.getAttribute(attr)];
      updates.push(chinese => {
        const value = chinese ? translated : original;
        if (property) el[property] = value;
        else el.setAttribute(name, value);
      });
    });
  }
  buttons.forEach(b => b.onclick = () => {
    translate(b.dataset.language);
    try { localStorage.setItem('ferguson-language', b.dataset.language); } catch {}
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  try { translate(localStorage.getItem('ferguson-language') === 'zh' ? 'zh' : 'en'); } catch {}
})();
