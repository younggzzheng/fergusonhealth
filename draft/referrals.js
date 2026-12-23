(() => {
  const zh = {
    qrAlt:'Ferguson Medical 微信二维码',qrHint:'微信扫码或保存后从相册识别，联系团队协调转诊。请勿直接发送患者病历。',
    skip:'跳转到正文',homeLabel:'Ferguson 女性健康首页',backToCare:'诊疗领域',languageLabel:'选择语言',bookNow:'预约咨询',
    label:'医生转诊指南 · 上海',title:'转诊至<br><em>吕明旭医生门诊</em>',
    intro:'如患者需要妇科评估、手术第二意见或更年期长期管理，您可以将预约链接发给患者，也可以联系团队咨询就诊安排。',
    copy:'复制患者预约链接',contact:'联系团队 ↓',photo:'吕明旭医生在讲台上发言',
    focus:'01　诊疗方向',when:'哪些情况适合转诊？',
    gyn:'妇科评估',gynBody:'异常子宫出血、盆腔痛、疑似子宫内膜异位症，或宫颈筛查结果异常。',
    surgery:'手术评估与第二意见',surgeryBody:'评估子宫肌瘤、子宫内膜息肉或卵巢囊肿，讨论是否适合宫腔镜或腹腔镜手术。',procedures:'妇科手术 →',
    hormones:'更年期与妇科内分泌',hormonesBody:'围绝经期症状、激素治疗方案选择、月经不规律及多囊卵巢综合征（PMOS，原称 PCOS）。',midlife:'更年期诊疗 →',
    doctor:'吕明旭医生',background:'02　专业背景',credentials:'吕明旭医生拥有美国妇产科专科认证，是美国妇产科医师学会会士（FACOG），在中美两国均有临床工作经验。',profile:'了解吕明旭医生 →',
    locations:'03　上海出诊地点',am:'美华丁香门诊部',amAddress:'华山路800号丁香公寓6号裙楼3层（镇宁路入口）',park:'百汇新天地医疗中心',parkAddress:'淮海中路138号上海广场3楼',
    coord:'转诊联络',privacy:'如需咨询就诊安排，请在邮件中留下您的姓名、所在医疗机构及联系方式。请勿在普通邮件中发送患者身份信息或病历。如需传递资料或沟通随访情况，请先联系团队了解相关流程及患者授权要求。',
    email:'邮件联系团队',booking:'患者预约入口 →',home:'返回 Ferguson 女性健康首页'
  };
  const result = document.getElementById('copy-result');
  const copy = document.getElementById('share-booking');
  const enTitle = document.title;
  const buttons = document.querySelectorAll('[data-language]');
  const updates = [...document.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-alt],[data-i18n-aria-label]')].map(el => {
    const attr = [...el.attributes].find(a => a.name.startsWith('data-i18n'));
    const key = {'data-i18n':'textContent','data-i18n-html':'innerHTML','data-i18n-alt':'alt','data-i18n-aria-label':'ariaLabel'}[attr.name];
    const original = el[key];
    return chinese => { el[key] = chinese ? zh[attr.value] : original; };
  });
  function show(code) {
    const chinese = code === 'zh';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    document.title = chinese ? '医生转诊指南 | 上海 Ferguson 女性健康' : enTitle;
    buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.language === document.documentElement.lang.slice(0,2))));
    updates.forEach(update => update(chinese));
    result.textContent = '';
  }
  buttons.forEach(b => b.onclick = () => {
    show(b.dataset.language);
    try { localStorage.setItem('ferguson-language', b.dataset.language); } catch {}
  });
  try { show(localStorage.getItem('ferguson-language')); } catch { show('en'); }
  copy.hidden = false;
  copy.onclick = async () => {
    const url = 'https://www.fergusonhealth.com/#locations';
    const chinese = document.documentElement.lang === 'zh-CN';
    try {
      await navigator.clipboard.writeText(url);
      result.textContent = chinese ? '预约链接已复制，可发给患者。' : 'Booking link copied. You can now send it to your patient.';
    } catch {
      result.textContent = (chinese ? '请复制此链接：' : 'Copy this link: ') + url;
    }
  };
})();
