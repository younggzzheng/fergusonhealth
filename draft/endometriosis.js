const endoChinese = {
  "a00": "当类似子宫内膜的组织在子宫以外生长时，就可能引起疼痛。疼痛有时从月经来潮前开始，经期结束后仍会持续。",
  "a01": "如果在性交时或之后感到盆腔深处疼痛，或排便、排尿时疼痛，尤其是症状随月经周期变化，请告诉医生。",
  "a02": "有些女性平时很少疼痛，甚至没有疼痛，直到因备孕困难就诊时才发现可能患有子宫内膜异位症。",
  "a10": "您可以从疼痛出现的时间、对生活的影响以及试过哪些有效的缓解方法谈起。如果有症状记录或以往的影像检查报告，也可以带来。",
  "a11": "超声有助于发现卵巢子宫内膜异位囊肿（巧克力囊肿）和部分深部子宫内膜异位症。超声结果正常也不能完全排除内异症。如果症状持续，可以和吕医生讨论下一步检查。",
  "a20": "止痛药可能有助于缓解痛经。如果您暂时没有怀孕计划，也可以和医生讨论使用激素治疗来减轻疼痛。",
  "a21": "如果您正在备孕，请在初诊时告诉吕医生。医生会结合您的年龄、备孕时间和卵巢手术史，与您讨论生育力评估。",
  "a22": "腹腔镜可用于诊断和治疗子宫内膜异位症。吕医生会与您讨论手术对疼痛和生育力可能产生的影响，包括剥除卵巢囊肿对卵巢储备功能的潜在影响。",
  "backHome": "返回 Ferguson 女性健康首页",
  "backToCare": "咨询领域",
  "bookNow": "预约咨询",
  "bookingBody": "您可以预约上海门诊，或通过微信联系团队安排线上咨询。",
  "bookingEyebrow": "预约咨询",
  "bookingTitle": "预约吕明旭医生",
  "clinicCta": "线下面诊",
  "estimate": "视频中的“约 40%”指不孕女性中患有子宫内膜异位症的比例。",
  "eyebrow": "吕明旭医生 · 上海",
  "guide": "英国 NICE 诊疗指南",
  "heading0": "哪些症状值得留意？",
  "heading1": "初诊时会做哪些评估？",
  "heading2": "您最想解决什么问题？",
  "homeLabel": "Ferguson 女性健康首页",
  "label0": "01　常见症状",
  "label1": "02　初诊评估",
  "label2": "03　治疗选择",
  "languageLabel": "选择语言",
  "lead": "痛经让您不得不取消约会，甚至请假休息吗？吕明旭医生会和您一起寻找疼痛的原因，根据您的日常生活和生育计划，讨论适合您的治疗方案。",
  "onlineCta": "线上咨询",
  "pageTitle": "上海子宫内膜异位症诊疗 | Ferguson 女性健康",
  "q00": "经期或非经期疼痛",
  "q01": "性交、排便或排尿时疼痛",
  "q02": "备孕遇到困难",
  "q10": "从您的感受谈起",
  "q11": "超声能发现什么？",
  "q20": "缓解疼痛",
  "q21": "准备怀孕",
  "q22": "是否需要手术？",
  "skip": "跳转到正文",
  "surgery": "了解妇科手术",
  "title": "子宫内膜异位症<br><em>诊疗与照护</em>",
  "video": "什么是子宫内膜异位症？",
  "who": "世界卫生组织估计为 25%–50%"
};
(() => {
  const buttons = document.querySelectorAll('[data-language]');
  function translate(language) {
    const chinese = language === 'zh';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    document.title = chinese ? endoChinese.pageTitle : englishTitle;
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
      const translated = endoChinese[el.getAttribute(attr)];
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
  try { translate((new URLSearchParams(location.search).get('lang') || localStorage.getItem('ferguson-language')) === 'zh' ? 'zh' : 'en'); } catch {}
})();
