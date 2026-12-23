(() => {
  'use strict';
  const zh = {
    endoEstimate: '视频中的“约 40%”指不孕女性中患有子宫内膜异位症的比例。', endoWHO: '世界卫生组织估计（25%–50%）', endoReview: '2025 年系统综述与荟萃分析（38%）',
    endoTitle: '什么是子宫内膜异位症？', endoLabel: '英文视频 · 0:58', endoNav: '子宫内膜异位症',
    boneSource: 'NIAMS · 骨质疏松', fertilitySource: 'ASRM · 生育力评估', proteinSource: 'NIA · 健康膳食规划',
    languageChoice: '选择语言', topicsLabel: '健康主题', skip: '跳转到正文', back: '返回首页', eyebrow: '文章与视频', title: '健康知识',
    intro: '阅读官方微信公众号文章、健康主题摘要，观看更年期系列视频。',
    libraryNav: '公众号文章', libraryTitle: '来自我们的官方微信公众号',
    libraryIntro: '按主题浏览，点击标题即可在新标签页打开公众号原文。',
    libraryLanguage: '以下为中文原文；如需英文文章，请选择 EN。',
    topicMenopause: '激素与更年期', topicWomen: '女性与综合健康', topicFertility: '生育力', topicAdolescent: '青少年健康', topicPrevention: '预防与疫苗',
    boneNav: '骨健康', fertilityNav: '生育力', proteinNav: '营养', videoNav: '更年期视频', overview: '文章摘要', reading: '延伸阅读：',
    boneTitle: '绝经后的无声骨流失',
    boneBody: '骨流失可能没有明显症状。绝经后，雌激素水平下降可能加速骨量减少；有时直到发生骨折，才发现骨质疏松。',
    boneBody2: '在问题出现之前，就值得关注骨健康。个人及家族病史、既往骨折和其他风险因素，有助于判断是否需要骨密度检查。规律进行负重和抗阻运动、摄入充足的钙与维生素D、不吸烟，都是保护骨健康的重要部分。',
    fertilityTitle: '35岁之后的生育力',
    fertilityBody: '生育力会随年龄变化，但某一个年龄或单项检查，无法概括每个人的情况。了解月经周期、病史和生育计划，有助于建立更清晰的孕前预期。',
    fertilityBody2: '孕前咨询可以讨论已有疾病、正在使用的药物，以及备孕的实际准备。如果迟迟没有怀孕，何时进行生育力评估取决于年龄及病史；已有相关问题的人，可能需要更早评估。',
    proteinTitle: '50岁之后，蛋白质比想象中更重要',
    proteinBody: '随着年龄增长，维持肌肉越来越重要。蛋白质是均衡饮食的一部分，与规律运动共同支持力量和日常活动能力。',
    proteinBody2: '鱼、蛋、奶类、瘦肉、豆类和豆制品，都可以成为日常蛋白质来源。多样化的饮食，比只关注某一种食物或补充剂更有意义。个体需求并不相同，尤其是患有肾脏疾病或其他疾病的人；调整饮食时，需要考虑这些情况。',
    series: '更年期系列 · 英语视频', videoTitle: '情绪波动，还是抑郁？了解两者的区别',
    videoIntro: '介绍更年期前后的情绪变化，以及为什么需要区分情绪波动与抑郁。',
    videoFallback: '您的浏览器不支持内嵌视频。', videoNote: '原视频为英语。请使用播放器控制播放、暂停和音量。',
    disclaimer: '内容仅供一般健康教育，不构成个体化医疗建议。文章摘要根据 Ferguson Health 提供的素材整理。个人健康问题应由具备资质的医疗专业人士评估。'
  };
  const fr = {
    endoEstimate: 'Environ 40 % des femmes confrontées à l’infertilité souffrent d’endométriose.', endoWHO: 'Estimation de l’OMS (25–50 %)', endoReview: 'Revue systématique et méta-analyse de 2025 (38 %)',
    endoTitle: 'Qu’est-ce que l’endométriose ?', endoLabel: 'Vidéo en anglais · 0:58', endoNav: 'Endométriose',
    boneSource: 'NIAMS · Ostéoporose', fertilitySource: 'ASRM · Évaluation de la fertilité', proteinSource: 'NIA · Planifier des repas sains',
    languageChoice: 'Choisir la langue', topicsLabel: 'Thèmes de santé', skip: 'Aller au contenu', back: 'Retour à l’accueil', eyebrow: 'Articles et vidéos', title: 'Mieux comprendre sa santé',
    intro: 'Découvrez les articles de notre compte officiel WeChat, de courts résumés et notre vidéo sur la ménopause.',
    libraryNav: 'Articles WeChat', libraryTitle: 'Notre compte officiel WeChat',
    libraryIntro: 'Parcourez les thèmes. Les liens ouvrent les articles originaux WeChat dans un nouvel onglet.',
    libraryLanguage: 'Les articles ci-dessous sont en anglais. Choisissez 中文 pour les articles en chinois.',
    topicMenopause: 'Hormones et ménopause', topicWomen: 'Santé des femmes et santé générale', topicFertility: 'Fertilité', topicAdolescent: 'Santé des adolescentes', topicPrevention: 'Prévention et vaccination',
    boneNav: 'Santé osseuse', fertilityNav: 'Fertilité', proteinNav: 'Nutrition', videoNav: 'Vidéo sur la ménopause', overview: 'Résumé de l’article', reading: 'Pour en savoir plus : ',
    boneTitle: 'La perte osseuse silencieuse après la ménopause',
    boneBody: 'La perte osseuse peut survenir sans symptômes évidents. Après la ménopause, la baisse du taux d’œstrogènes peut accélérer cette perte ; l’ostéoporose peut ne se révéler qu’à l’occasion d’une fracture.',
    boneBody2: 'Il est utile de parler de la santé osseuse avant qu’un problème n’apparaisse. Les antécédents personnels et familiaux, les fractures antérieures et d’autres facteurs de risque aident à déterminer si une mesure de la densité osseuse est indiquée. Une activité physique régulière en charge et contre résistance, un apport suffisant en calcium et en vitamine D, ainsi que l’absence de tabagisme contribuent à protéger les os.',
    fertilityTitle: 'La fertilité après 35 ans',
    fertilityBody: 'La fertilité évolue avec l’âge, mais ni un âge précis ni un examen isolé ne résument la situation d’une personne. Comprendre votre cycle menstruel, vos antécédents médicaux et vos projets peut vous aider à aborder une grossesse avec des attentes plus claires.',
    fertilityBody2: 'Un échange préconceptionnel peut porter sur les problèmes de santé existants, les médicaments et la préparation concrète à une grossesse. Si la grossesse tarde à venir, le moment d’une évaluation de la fertilité dépend de l’âge et des antécédents médicaux ; des problèmes déjà connus peuvent justifier une évaluation plus précoce.',
    proteinTitle: 'Après 50 ans, les protéines comptent plus que vous ne le pensez',
    proteinBody: 'Préserver les muscles devient important avec l’âge. Les protéines font partie d’une alimentation équilibrée qui soutient la force et les activités du quotidien, aux côtés d’une activité physique régulière.',
    proteinBody2: 'Poisson, œufs, produits laitiers, viande maigre, haricots et aliments à base de soja permettent d’intégrer des protéines aux repas quotidiens de différentes façons. Une alimentation variée est plus utile que de se concentrer sur un seul aliment ou complément. Les besoins individuels peuvent varier, notamment en cas de maladie rénale ou d’autres problèmes médicaux ; tout changement alimentaire doit en tenir compte.',
    series: 'Série sur la ménopause · Vidéo en anglais', videoTitle: 'Sautes d’humeur ou dépression ? Comprendre la différence',
    videoIntro: 'Une introduction aux changements d’humeur autour de la ménopause et à l’importance de distinguer sautes d’humeur et dépression.',
    videoFallback: 'Votre navigateur ne prend pas en charge la vidéo intégrée.', videoNote: 'La vidéo fournie est en anglais. Utilisez les commandes du lecteur pour lancer la lecture, faire une pause et régler le volume.',
    disclaimer: 'Ces contenus sont destinés à l’éducation générale et ne constituent pas un avis médical individuel. Les résumés d’articles sont adaptés de documents fournis par Ferguson Health. Vos questions de santé personnelles nécessitent une évaluation par un professionnel de santé qualifié.'
  };
  const de = {
    endoEstimate: 'Etwa 40 % der Frauen mit Infertilität haben Endometriose.', endoWHO: 'WHO-Schätzung (25–50 %)', endoReview: 'Systematische Übersicht und Metaanalyse 2025 (38 %)',
    endoTitle: 'Was ist Endometriose?', endoLabel: 'Video auf Englisch · 0:58', endoNav: 'Endometriose',
    boneSource: 'NIAMS · Osteoporose', fertilitySource: 'ASRM · Fertilitätsdiagnostik', proteinSource: 'NIA · Gesunde Mahlzeiten planen',
    languageChoice: 'Sprache wählen', topicsLabel: 'Gesundheitsthemen', skip: 'Zum Inhalt springen', back: 'Zur Startseite', eyebrow: 'Artikel und Videos', title: 'Gesundheit verstehen',
    intro: 'Entdecken Sie Artikel unseres offiziellen WeChat-Kontos, kurze Themenübersichten und unser Video zu den Wechseljahren.',
    libraryNav: 'WeChat-Artikel', libraryTitle: 'Von unserem offiziellen WeChat-Konto',
    libraryIntro: 'Entdecken Sie Artikel nach Thema. Die Links öffnen die WeChat-Originalartikel in einem neuen Tab.',
    libraryLanguage: 'Die folgenden Artikel sind auf Englisch. Wählen Sie 中文 für Artikel auf Chinesisch.',
    topicMenopause: 'Hormone und Wechseljahre', topicWomen: 'Frauengesundheit und allgemeine Gesundheit', topicFertility: 'Fertilität', topicAdolescent: 'Gesundheit von Jugendlichen', topicPrevention: 'Prävention und Impfungen',
    boneNav: 'Knochengesundheit', fertilityNav: 'Fertilität', proteinNav: 'Ernährung', videoNav: 'Wechseljahresvideo', overview: 'Artikelübersicht', reading: 'Weiterführende Informationen: ',
    boneTitle: 'Stiller Knochenverlust nach den Wechseljahren',
    boneBody: 'Knochenverlust kann ohne deutliche Symptome auftreten. Nach den Wechseljahren können niedrigere Östrogenspiegel den Knochenabbau beschleunigen; Osteoporose wird unter Umständen erst bei einem Knochenbruch erkennbar.',
    boneBody2: 'Es lohnt sich, über Knochengesundheit zu sprechen, bevor ein Problem entsteht. Die persönliche und familiäre Krankengeschichte, frühere Knochenbrüche und weitere Risikofaktoren helfen bei der Entscheidung, ob eine Knochendichtemessung sinnvoll ist. Regelmäßige Bewegung mit Belastung des Körpergewichts und Krafttraining, ausreichend Kalzium und Vitamin D sowie Nichtrauchen sind wichtige Bestandteile des Knochenschutzes.',
    fertilityTitle: 'Fertilität nach dem 35. Lebensjahr',
    fertilityBody: 'Die Fertilität verändert sich mit dem Alter, doch weder ein bestimmtes Alter noch ein einzelner Test beschreibt die gesamte individuelle Situation. Ihren Menstruationszyklus, Ihre Krankengeschichte und Ihre Pläne zu verstehen, kann helfen, eine Schwangerschaft mit klareren Erwartungen anzugehen.',
    fertilityBody2: 'Eine präkonzeptionelle Beratung kann bestehende Erkrankungen, Medikamente und die praktische Vorbereitung auf eine Schwangerschaft besprechen. Wenn eine Schwangerschaft länger auf sich warten lässt als erwartet, hängt der Zeitpunkt einer Fertilitätsdiagnostik vom Alter und der Krankengeschichte ab; bekannte Probleme können eine frühere Abklärung rechtfertigen.',
    proteinTitle: 'Nach 50 ist Eiweiß wichtiger, als Sie denken',
    proteinBody: 'Mit zunehmendem Alter wird der Erhalt der Muskulatur wichtig. Eiweiß trägt zu einer ausgewogenen Ernährung bei, die gemeinsam mit regelmäßiger körperlicher Aktivität Kraft und Alltagsaktivitäten unterstützt.',
    proteinBody2: 'Fisch, Eier, Milchprodukte, mageres Fleisch, Bohnen und Sojaprodukte bieten verschiedene Möglichkeiten, Eiweiß in die täglichen Mahlzeiten einzubauen. Eine abwechslungsreiche Ernährung ist hilfreicher als die Konzentration auf ein einzelnes Lebensmittel oder Nahrungsergänzungsmittel. Individuelle Bedürfnisse können unterschiedlich sein, besonders bei Nierenerkrankungen oder anderen medizinischen Problemen; Ernährungsänderungen sollten diese Bedürfnisse berücksichtigen.',
    series: 'Wechseljahresreihe · Video auf Englisch', videoTitle: 'Stimmungsschwankungen oder Depression? Den Unterschied verstehen',
    videoIntro: 'Eine Einführung in Stimmungsveränderungen rund um die Wechseljahre und warum die Unterscheidung zwischen Stimmungsschwankungen und Depression wichtig ist.',
    videoFallback: 'Ihr Browser unterstützt keine eingebetteten Videos.', videoNote: 'Das bereitgestellte Video ist auf Englisch. Mit den Bedienelementen können Sie die Wiedergabe starten, pausieren und die Lautstärke einstellen.',
    disclaimer: 'Nur zur allgemeinen Gesundheitsbildung, nicht als individuelle medizinische Beratung. Die Artikelübersichten wurden aus bereitgestellten Materialien von Ferguson Health erstellt. Ihre persönlichen Gesundheitsfragen erfordern eine Beurteilung durch eine qualifizierte medizinische Fachkraft.'
  };
  const es = {
    endoEstimate: 'Alrededor del 40 % de las mujeres con infertilidad tienen endometriosis.', endoWHO: 'Estimación de la OMS (25–50 %)', endoReview: 'Revisión sistemática y metaanálisis de 2025 (38 %)',
    endoTitle: '¿Qué es la endometriosis?', endoLabel: 'Vídeo en inglés · 0:58', endoNav: 'Endometriosis',
    boneSource: 'NIAMS · Osteoporosis', fertilitySource: 'ASRM · Evaluación de la fertilidad', proteinSource: 'NIA · Planificar comidas saludables',
    languageChoice: 'Elegir idioma', topicsLabel: 'Temas de salud', skip: 'Ir al contenido', back: 'Volver al inicio', eyebrow: 'Artículos y vídeos', title: 'Comprender tu salud',
    intro: 'Explora los artículos de nuestra cuenta oficial de WeChat, breves resúmenes y nuestro vídeo sobre la menopausia.',
    libraryNav: 'Artículos de WeChat', libraryTitle: 'Nuestra cuenta oficial de WeChat',
    libraryIntro: 'Explora los temas. Los enlaces abren los artículos originales de WeChat en una nueva pestaña.',
    libraryLanguage: 'Los artículos siguientes están en inglés. Elige 中文 para leer artículos en chino.',
    topicMenopause: 'Hormonas y menopausia', topicWomen: 'Salud de la mujer y salud general', topicFertility: 'Fertilidad', topicAdolescent: 'Salud adolescente', topicPrevention: 'Prevención y vacunación',
    boneNav: 'Salud ósea', fertilityNav: 'Fertilidad', proteinNav: 'Nutrición', videoNav: 'Vídeo sobre menopausia', overview: 'Resumen del artículo', reading: 'Para saber más: ',
    boneTitle: 'La pérdida ósea silenciosa después de la menopausia',
    boneBody: 'La pérdida ósea puede producirse sin síntomas evidentes. Después de la menopausia, la disminución de los niveles de estrógenos puede acelerar esta pérdida; la osteoporosis puede no hacerse evidente hasta que se produce una fractura.',
    boneBody2: 'Conviene hablar de la salud ósea antes de que aparezca un problema. Los antecedentes personales y familiares, las fracturas previas y otros factores de riesgo ayudan a decidir si es adecuada una prueba de densidad ósea. El ejercicio regular con carga de peso y de resistencia, un aporte suficiente de calcio y vitamina D y evitar el tabaco son aspectos importantes para proteger los huesos.',
    fertilityTitle: 'La fertilidad después de los 35 años',
    fertilityBody: 'La fertilidad cambia con la edad, pero ninguna edad concreta ni una única prueba describe por completo la situación de una persona. Comprender tu ciclo menstrual, tus antecedentes médicos y tus planes puede ayudarte a afrontar el embarazo con expectativas más claras.',
    fertilityBody2: 'Una conversación antes del embarazo puede abordar las enfermedades existentes, los medicamentos y la preparación práctica para la gestación. Si el embarazo tarda más de lo esperado, el momento de evaluar la fertilidad depende de la edad y los antecedentes médicos; los problemas ya conocidos pueden justificar una evaluación más temprana.',
    proteinTitle: 'Después de los 50, las proteínas importan más de lo que crees',
    proteinBody: 'Mantener la masa muscular es importante al envejecer. Las proteínas forman parte de una dieta equilibrada que, junto con la actividad física regular, apoya la fuerza y las actividades cotidianas.',
    proteinBody2: 'El pescado, los huevos, los lácteos, la carne magra, las legumbres y los alimentos de soja ofrecen distintas formas de incluir proteínas en las comidas diarias. Una dieta variada resulta más útil que centrarse en un solo alimento o suplemento. Las necesidades individuales pueden variar, especialmente en personas con enfermedades renales u otros problemas médicos; los cambios en la alimentación deben tener en cuenta esas necesidades.',
    series: 'Serie sobre menopausia · Vídeo en inglés', videoTitle: '¿Cambios de ánimo o depresión? Conoce la diferencia',
    videoIntro: 'Una introducción a los cambios de ánimo en torno a la menopausia y a la importancia de distinguirlos de la depresión.',
    videoFallback: 'Tu navegador no admite vídeo integrado.', videoNote: 'El vídeo proporcionado está en inglés. Utiliza los controles del reproductor para reproducir, pausar y ajustar el volumen.',
    disclaimer: 'Contenido para educación general, no para asesoramiento médico individual. Los resúmenes de artículos se han adaptado de materiales proporcionados por Ferguson Health. Tus dudas personales de salud requieren la evaluación de un profesional sanitario cualificado.'
  };
  window.FergusonLanguages.init({
    translations: { en: {}, zh, fr, de, es },
    titles: { en: 'Health insights · Ferguson Women’s Health', zh: '健康知识 · Ferguson Women’s Health', fr: 'Mieux comprendre sa santé · Ferguson Women’s Health', de: 'Gesundheit verstehen · Ferguson Women’s Health', es: 'Comprender tu salud · Ferguson Women’s Health' },
    onChange(code) {
      document.querySelectorAll('[data-wechat-library]').forEach(library => {
        library.hidden = library.dataset.wechatLibrary !== (code === 'zh' ? 'zh' : 'en');
      });
    }
  });
})();
