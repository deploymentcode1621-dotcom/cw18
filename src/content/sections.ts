import type { L } from "@/i18n/config";

/** Extra home-page and shared sections. Every text has English, Marathi and Kannada. */

export const pathway = {
  title: { en: "Care from planning to the newborn period", mr: "नियोजनापासून नवजात शिशूच्या काळजीपर्यंत", kn: "ಯೋಜನೆಯಿಂದ ನವಜಾತ ಅವಧಿಯವರೆಗಿನ ಆರೈಕೆ" },
  body: {
    en: "Pregnancy has stages, and different tests suit different weeks. Choose a stage to see what is commonly done then. Your own doctor decides what you need.",
    mr: "गर्भावस्थेचे टप्पे असतात आणि वेगवेगळ्या आठवड्यांना वेगवेगळ्या तपासण्या योग्य ठरतात. टप्पा निवडा आणि त्या काळात साधारणपणे काय केले जाते ते पहा. तुम्हाला काय गरजेचे आहे ते तुमचे डॉक्टर ठरवतात.",
    kn: "ಗರ್ಭಾವಸ್ಥೆಗೆ ಹಂತಗಳಿವೆ, ಮತ್ತು ವಿವಿಧ ವಾರಗಳಿಗೆ ವಿವಿಧ ಪರೀಕ್ಷೆಗಳು ಸೂಕ್ತ. ಆ ಸಮಯದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಏನು ಮಾಡಲಾಗುತ್ತದೆ ಎಂದು ನೋಡಲು ಒಂದು ಹಂತವನ್ನು ಆರಿಸಿ. ನಿಮಗೆ ಏನು ಬೇಕು ಎಂಬುದನ್ನು ನಿಮ್ಮ ವೈದ್ಯರೇ ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  },
  railLabel: { en: "Pregnancy weeks", mr: "गर्भावस्थेचे आठवडे", kn: "ಗರ್ಭಾವಸ್ಥೆಯ ವಾರಗಳು" },
  birth: { en: "Birth", mr: "जन्म", kn: "ಜನನ" },
  after: { en: "After birth", mr: "जन्मानंतर", kn: "ಜನನದ ನಂತರ" },
  commonly: { en: "Commonly offered in this stage", mr: "या टप्प्यात साधारणपणे उपलब्ध", kn: "ಈ ಹಂತದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ನೀಡಲಾಗುವವು" },
  stages: [
    {
      id: "plan",
      range: [1, 10] as [number, number],
      name: { en: "Planning and early weeks", mr: "नियोजन व सुरुवातीचे आठवडे", kn: "ಯೋಜನೆ ಮತ್ತು ಆರಂಭಿಕ ವಾರಗಳು" },
      when: { en: "Before pregnancy to week 10", mr: "गर्भधारणेपूर्वी ते १०वा आठवडा", kn: "ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲಿನಿಂದ ೧೦ನೇ ವಾರದವರೆಗೆ" },
      body: {
        en: "A good time to talk about family history, earlier pregnancy losses or inherited conditions, and to plan the tests that may be advised later.",
        mr: "कौटुंबिक इतिहास, आधीचे गर्भपात किंवा आनुवंशिक विकारांविषयी बोलण्याची आणि पुढे सुचवल्या जाणाऱ्या तपासण्यांचे नियोजन करण्याची ही चांगली वेळ आहे.",
        kn: "ಕುಟುಂಬದ ಇತಿಹಾಸ, ಹಿಂದಿನ ಗರ್ಭಸ್ರಾವಗಳು ಅಥವಾ ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳ ಬಗ್ಗೆ ಮಾತನಾಡಲು ಮತ್ತು ನಂತರ ಸೂಚಿಸಬಹುದಾದ ಪರೀಕ್ಷೆಗಳನ್ನು ಯೋಜಿಸಲು ಇದು ಒಳ್ಳೆಯ ಸಮಯ.",
      },
      slugs: ["genetic-clinic", "fetal-clinic"],
    },
    {
      id: "early",
      range: [11, 17] as [number, number],
      name: { en: "First screening window", mr: "पहिली स्क्रीनिंग वेळ", kn: "ಮೊದಲ ಸ್ಕ್ರೀನಿಂಗ್ ಅವಧಿ" },
      when: { en: "Weeks 11 to 17", mr: "११ ते १७ आठवडे", kn: "೧೧ ರಿಂದ ೧೭ನೇ ವಾರ" },
      body: {
        en: "Screening scans and blood markers estimate the chance of some conditions. If a diagnostic test is advised, counselling comes first.",
        mr: "स्क्रीनिंग स्कॅन व रक्त चाचण्यांमधून काही विकारांची शक्यता अंदाजे समजते. निदान चाचणी सुचवली गेल्यास आधी समुपदेशन केले जाते.",
        kn: "ಸ್ಕ್ರೀನಿಂಗ್ ಸ್ಕ್ಯಾನ್‌ಗಳು ಮತ್ತು ರಕ್ತದ ಮಾರ್ಕರ್‌ಗಳು ಕೆಲವು ಸ್ಥಿತಿಗಳ ಸಾಧ್ಯತೆಯನ್ನು ಅಂದಾಜು ಮಾಡುತ್ತವೆ. ರೋಗನಿರ್ಣಯ ಪರೀಕ್ಷೆಯನ್ನು ಸೂಚಿಸಿದರೆ, ಮೊದಲು ಸಮಾಲೋಚನೆ ನಡೆಯುತ್ತದೆ.",
      },
      slugs: ["nt-scan-dual-marker", "early-anomaly-scan", "chorionic-villus-biopsy", "preeclampsia-preterm-screening"],
    },
    {
      id: "mid",
      range: [18, 25] as [number, number],
      name: { en: "Detailed structure checks", mr: "सविस्तर रचना तपासणी", kn: "ವಿವರವಾದ ರಚನಾ ಪರಿಶೀಲನೆ" },
      when: { en: "Weeks 18 to 25", mr: "१८ ते २५ आठवडे", kn: "೧೮ ರಿಂದ ೨೫ನೇ ವಾರ" },
      body: {
        en: "The baby's organs are large enough to be examined closely. Heart, brain and other systems can be studied when advised.",
        mr: "बाळाचे अवयव जवळून तपासता येण्याइतके मोठे झालेले असतात. सल्ला दिल्यास हृदय, मेंदू व इतर संस्थांची सविस्तर तपासणी केली जाते.",
        kn: "ಮಗುವಿನ ಅಂಗಗಳು ನಿಕಟವಾಗಿ ಪರೀಕ್ಷಿಸುವಷ್ಟು ದೊಡ್ಡದಾಗಿರುತ್ತವೆ. ಸೂಚಿಸಿದರೆ ಹೃದಯ, ಮೆದುಳು ಮತ್ತು ಇತರ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಬಹುದು.",
      },
      slugs: ["anomaly-scan", "genetic-sonogram", "fetal-echocardiography", "fetal-neurosonography", "amniocentesis"],
    },
    {
      id: "late",
      range: [26, 40] as [number, number],
      name: { en: "Growth and well-being", mr: "वाढ व कल्याण तपासणी", kn: "ಬೆಳವಣಿಗೆ ಮತ್ತು ಯೋಗಕ್ಷೇಮ" },
      when: { en: "Weeks 26 to birth", mr: "२६ व्या आठवड्यापासून प्रसूतीपर्यंत", kn: "೨೬ನೇ ವಾರದಿಂದ ಜನನದವರೆಗೆ" },
      body: {
        en: "Growth and blood flow are followed, especially in high-risk pregnancies, so that the delivery can be planned with your obstetrician.",
        mr: "विशेषतः अतिजोखमीच्या गर्भावस्थेत बाळाची वाढ व रक्तप्रवाहाचा पाठपुरावा केला जातो, जेणेकरून प्रसूती तुमच्या प्रसूती तज्ज्ञांसोबत ठरवता येते.",
        kn: "ಬೆಳವಣಿಗೆ ಮತ್ತು ರಕ್ತಪರಿಚಲನೆಯನ್ನು ಗಮನಿಸಲಾಗುತ್ತದೆ, ವಿಶೇಷವಾಗಿ ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆಗಳಲ್ಲಿ, ಇದರಿಂದ ನಿಮ್ಮ ಪ್ರಸೂತಿ ತಜ್ಞರೊಂದಿಗೆ ಹೆರಿಗೆಯನ್ನು ಯೋಜಿಸಬಹುದು.",
      },
      slugs: ["fetal-growth-scan", "fetal-doppler", "twin-clinic"],
    },
    {
      id: "baby",
      range: [41, 41] as [number, number],
      name: { en: "Newborn and child care", mr: "नवजात शिशू व बालकांची काळजी", kn: "ನವಜಾತ ಶಿಶು ಮತ್ತು ಮಕ್ಕಳ ಆರೈಕೆ" },
      when: { en: "After birth", mr: "जन्मानंतर", kn: "ಜನನದ ನಂತರ" },
      body: {
        en: "A consultant paediatrician and neonatologist practises at the centre, so questions about the baby can continue after delivery.",
        mr: "केंद्रात बालरोग व नवजात शिशु तज्ज्ञ सेवा देतात, त्यामुळे प्रसूतीनंतरही बाळाविषयीचे प्रश्न विचारता येतात.",
        kn: "ಮಕ್ಕಳ ತಜ್ಞ ಮತ್ತು ನವಜಾತ ಶಿಶು ತಜ್ಞ ಸಲಹೆಗಾರರು ಕೇಂದ್ರದಲ್ಲಿ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಾರೆ; ಆದ್ದರಿಂದ ಹೆರಿಗೆಯ ನಂತರವೂ ಮಗುವಿನ ಬಗೆಗಿನ ಪ್ರಶ್ನೆಗಳು ಮುಂದುವರಿಯಬಹುದು.",
      },
      slugs: ["paediatric-clinic"],
    },
  ],
};

export const glossary = {
  title: { en: "Tests explained in plain words", mr: "तपासण्या सोप्या शब्दांत", kn: "ಪರೀಕ್ಷೆಗಳ ಸರಳ ವಿವರಣೆ" },
  body: {
    en: "Tap a card to turn it over. This is general information. Your doctor will explain what applies to you.",
    mr: "कार्ड उलटण्यासाठी त्यावर दाबा. ही सर्वसाधारण माहिती आहे. तुम्हाला काय लागू होते ते तुमचे डॉक्टर समजावतील.",
    kn: "ಕಾರ್ಡ್ ಅನ್ನು ತಿರುಗಿಸಲು ಅದರ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ. ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ. ನಿಮಗೆ ಯಾವುದು ಅನ್ವಯಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ವಿವರಿಸುತ್ತಾರೆ.",
  },
  flip: { en: "Tap to read", mr: "वाचण्यासाठी दाबा", kn: "ಓದಲು ಟ್ಯಾಪ್ ಮಾಡಿ" },
  back: { en: "Tap to go back", mr: "परत जाण्यासाठी दाबा", kn: "ಹಿಂದಕ್ಕೆ ಹೋಗಲು ಟ್ಯಾಪ್ ಮಾಡಿ" },
  terms: [
    {
      slug: "nt-scan-dual-marker",
      term: { en: "NT scan", mr: "एनटी स्कॅन", kn: "ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್" },
      when: { en: "Weeks 11 to 13+6", mr: "११ ते १३+६ आठवडे", kn: "೧೧ ರಿಂದ ೧೩+೬ ವಾರಗಳು" },
      text: { en: "Measures the fluid at the back of the baby's neck. It is a screening test: it gives a chance, not a diagnosis.", mr: "बाळाच्या मानेमागील द्रवाची जाडी मोजली जाते. ही स्क्रीनिंग चाचणी आहे: ती शक्यता सांगते, निदान नाही.", kn: "ಮಗುವಿನ ಕುತ್ತಿಗೆಯ ಹಿಂಭಾಗದ ದ್ರವವನ್ನು ಅಳೆಯುತ್ತದೆ. ಇದು ಸ್ಕ್ರೀನಿಂಗ್ ಪರೀಕ್ಷೆ: ಸಾಧ್ಯತೆಯನ್ನು ನೀಡುತ್ತದೆ, ರೋಗನಿರ್ಣಯವನ್ನಲ್ಲ." },
    },
    {
      slug: "nt-scan-dual-marker",
      term: { en: "Dual marker", mr: "ड्युअल मार्कर", kn: "ಡ್ಯುಯಲ್ ಮಾರ್ಕರ್" },
      when: { en: "With the NT scan", mr: "एनटी स्कॅनसोबत", kn: "ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್‌ನೊಂದಿಗೆ" },
      text: { en: "A blood test that, with the scan and your age, helps estimate the chance of some chromosomal conditions.", mr: "रक्त चाचणी; स्कॅन व तुमचे वय यांसोबत काही गुणसूत्र विकारांची शक्यता अंदाजे सांगण्यास मदत होते.", kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ನಿಮ್ಮ ವಯಸ್ಸಿನೊಂದಿಗೆ ಸೇರಿ ಕೆಲವು ವರ್ಣತಂತು ಸಂಬಂಧಿತ ಸ್ಥಿತಿಗಳ ಸಾಧ್ಯತೆಯನ್ನು ಅಂದಾಜು ಮಾಡಲು ನೆರವಾಗುವ ರಕ್ತ ಪರೀಕ್ಷೆ." },
    },
    {
      slug: "anomaly-scan",
      term: { en: "Anomaly scan", mr: "अ‍ॅनोमली स्कॅन", kn: "ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್" },
      when: { en: "Weeks 18 to 20", mr: "१८ ते २० आठवडे", kn: "೧೮ ರಿಂದ ೨೦ನೇ ವಾರ" },
      text: { en: "A detailed scan of the baby's organs and structure. It cannot find every condition.", mr: "बाळाचे अवयव व रचनेची सविस्तर सोनोग्राफी. यात सर्वच विकार आढळतात असे नाही.", kn: "ಮಗುವಿನ ಅಂಗಗಳು ಮತ್ತು ರಚನೆಯ ವಿವರವಾದ ಸ್ಕ್ಯಾನ್. ಇದು ಪ್ರತಿಯೊಂದು ಸ್ಥಿತಿಯನ್ನೂ ಪತ್ತೆ ಮಾಡಲಾರದು." },
    },
    {
      slug: "fetal-echocardiography",
      term: { en: "Fetal echo", mr: "फिटल इको", kn: "ಫೀಟಲ್ ಎಕೋ" },
      when: { en: "Weeks 20 to 24", mr: "२० ते २४ आठवडे", kn: "೨೦ ರಿಂದ ೨೪ನೇ ವಾರ" },
      text: { en: "A close look at the baby's heart, its chambers, valves and rhythm, usually when your doctor advises it.", mr: "बाळाचे हृदय, त्याचे कप्पे, झडपा व ठोके यांची जवळून तपासणी; सहसा डॉक्टरांनी सुचवल्यास केली जाते.", kn: "ಮಗುವಿನ ಹೃದಯ, ಅದರ ಕೋಣೆಗಳು, ಕವಾಟಗಳು ಮತ್ತು ಲಯದ ಸೂಕ್ಷ್ಮ ಪರೀಕ್ಷೆ; ಸಾಮಾನ್ಯವಾಗಿ ನಿಮ್ಮ ವೈದ್ಯರು ಸೂಚಿಸಿದಾಗ." },
    },
    {
      slug: "fetal-doppler",
      term: { en: "Doppler", mr: "डॉप्लर", kn: "ಡಾಪ್ಲರ್" },
      when: { en: "Mostly weeks 26 to 38", mr: "बहुतेक वेळा २६ ते ३८ आठवडे", kn: "ಹೆಚ್ಚಾಗಿ ೨೬ ರಿಂದ ೩೮ನೇ ವಾರ" },
      text: { en: "Uses sound waves to study blood flow in the baby's and mother's vessels, often to follow growth.", mr: "ध्वनिलहरींच्या साहाय्याने बाळ व आईच्या रक्तवाहिन्यांतील रक्तप्रवाह तपासला जातो; बहुतेक वेळा वाढीच्या पाठपुराव्यासाठी.", kn: "ಮಗು ಮತ್ತು ತಾಯಿಯ ರಕ್ತನಾಳಗಳಲ್ಲಿನ ರಕ್ತಪರಿಚಲನೆಯನ್ನು ಧ್ವನಿ ತರಂಗಗಳಿಂದ ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ, ಹೆಚ್ಚಾಗಿ ಬೆಳವಣಿಗೆಯನ್ನು ಗಮನಿಸಲು." },
    },
    {
      slug: "amniocentesis",
      term: { en: "Amniocentesis", mr: "अ‍ॅम्निओसेन्टेसिस", kn: "ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್" },
      when: { en: "From week 16", mr: "१६ व्या आठवड्यापासून", kn: "೧೬ನೇ ವಾರದಿಂದ" },
      text: { en: "A diagnostic test. A small sample of the fluid around the baby is taken with a fine needle under ultrasound. It carries a small risk and is done only after counselling.", mr: "निदान चाचणी. सोनोग्राफीच्या मार्गदर्शनाखाली बारीक सुईने बाळाभोवतालच्या द्रवाचा थोडासा नमुना घेतला जातो. यात थोडी जोखीम असते व समुपदेशनानंतरच केली जाते.", kn: "ರೋಗನಿರ್ಣಯ ಪರೀಕ್ಷೆ. ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಸೂಜಿಯಿಂದ ಮಗುವಿನ ಸುತ್ತಲಿನ ದ್ರವದ ಸಣ್ಣ ಮಾದರಿಯನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ. ಇದರಲ್ಲಿ ಸಣ್ಣ ಅಪಾಯವಿದೆ ಮತ್ತು ಸಮಾಲೋಚನೆಯ ನಂತರವೇ ಮಾಡಲಾಗುತ್ತದೆ." },
    },
    {
      slug: "chorionic-villus-biopsy",
      term: { en: "CVS", mr: "सीव्हीएस", kn: "ಸಿವಿಎಸ್" },
      when: { en: "Weeks 11 to 14", mr: "११ ते १४ आठवडे", kn: "೧೧ ರಿಂದ ೧೪ನೇ ವಾರ" },
      text: { en: "A diagnostic test in which a tiny piece of the placenta is sampled. It is offered only when there is a medical reason.", mr: "निदान चाचणी; यात वारेचा लहानसा तुकडा नमुन्यासाठी घेतला जातो. वैद्यकीय कारण असेल तरच सुचवली जाते.", kn: "ರೋಗನಿರ್ಣಯ ಪರೀಕ್ಷೆ; ಜರಾಯುವಿನ ಸಣ್ಣ ತುಂಡನ್ನು ಮಾದರಿಯಾಗಿ ತೆಗೆಯಲಾಗುತ್ತದೆ. ವೈದ್ಯಕೀಯ ಕಾರಣವಿದ್ದಾಗ ಮಾತ್ರ ಇದನ್ನು ಸೂಚಿಸಲಾಗುತ್ತದೆ." },
    },
    {
      slug: "genetic-clinic",
      term: { en: "Genetic counselling", mr: "जनुकीय समुपदेशन", kn: "ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆ" },
      when: { en: "Before or during pregnancy", mr: "गर्भधारणेपूर्वी किंवा दरम्यान", kn: "ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲು ಅಥವಾ ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ" },
      text: { en: "A conversation about family history, test options and what results can and cannot tell you.", mr: "कौटुंबिक इतिहास, चाचण्यांचे पर्याय आणि निकाल काय सांगू शकतात व काय नाही यावरील चर्चा.", kn: "ಕುಟುಂಬದ ಇತಿಹಾಸ, ಪರೀಕ್ಷೆಯ ಆಯ್ಕೆಗಳು ಮತ್ತು ಫಲಿತಾಂಶಗಳು ಏನನ್ನು ಹೇಳಬಲ್ಲವು, ಏನನ್ನು ಹೇಳಲಾರವು ಎಂಬ ಬಗ್ಗೆ ಮಾತುಕತೆ." },
    },
  ],
};

export const planner = {
  title: { en: "Visit planner", mr: "भेटीची तयारी", kn: "ಭೇಟಿ ಯೋಜಕ" },
  body: {
    en: "Tick what you have ready before you come. The list is only on your screen and is not stored anywhere.",
    mr: "येण्यापूर्वी तुमच्याकडे काय तयार आहे ते निवडा. ही यादी फक्त तुमच्या स्क्रीनवर असते व कुठेही साठवली जात नाही.",
    kn: "ಬರುವ ಮೊದಲು ನಿಮ್ಮ ಬಳಿ ಸಿದ್ಧವಿರುವುದನ್ನು ಟಿಕ್ ಮಾಡಿ. ಈ ಪಟ್ಟಿ ನಿಮ್ಮ ಪರದೆಯಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಿಯೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ.",
  },
  ready: { en: "{done} of {total} ready", mr: "{total} पैकी {done} तयार", kn: "{total} ರಲ್ಲಿ {done} ಸಿದ್ಧ" },
  reset: { en: "Clear ticks", mr: "निवड पुसा", kn: "ಟಿಕ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ" },
  print: { en: "Print list", mr: "यादी छापा", kn: "ಪಟ್ಟಿಯನ್ನು ಮುದ್ರಿಸಿ" },
  allDone: { en: "Everything is ready.", mr: "सर्व तयार आहे.", kn: "ಎಲ್ಲವೂ ಸಿದ್ಧವಾಗಿದೆ." },
  items: [
    { id: "referral", title: { en: "Referral note", mr: "डॉक्टरांची चिठ्ठी", kn: "ರೆಫರಲ್ ಚೀಟಿ" }, hint: { en: "From your treating doctor, if you have one.", mr: "उपचार करणाऱ्या डॉक्टरांकडून, असल्यास.", kn: "ನಿಮ್ಮ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರಿಂದ, ಇದ್ದರೆ." } },
    { id: "scans", title: { en: "Earlier scan reports", mr: "आधीचे सोनोग्राफी अहवाल", kn: "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ವರದಿಗಳು" }, hint: { en: "All reports from this pregnancy.", mr: "या गर्भावस्थेतील सर्व अहवाल.", kn: "ಈ ಗರ್ಭಾವಸ್ಥೆಯ ಎಲ್ಲ ವರದಿಗಳು." } },
    { id: "blood", title: { en: "Blood reports", mr: "रक्त तपासणी अहवाल", kn: "ರಕ್ತ ಪರೀಕ್ಷೆ ವರದಿಗಳು" }, hint: { en: "Including blood group, if tested.", mr: "रक्तगट केला असल्यास त्यासह.", kn: "ರಕ್ತದ ಗುಂಪು ಪರೀಕ್ಷಿಸಿದ್ದರೆ ಅದು ಸೇರಿದಂತೆ." } },
    { id: "id", title: { en: "Photo ID", mr: "फोटो ओळखपत्र", kn: "ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿ" }, hint: { en: "Needed for the legally required forms.", mr: "कायद्याने आवश्यक अर्जांसाठी लागते.", kn: "ಕಾನೂನಿನಿಂದ ಅಗತ್ಯವಿರುವ ಫಾರ್ಮ್‌ಗಳಿಗೆ ಬೇಕು." } },
    { id: "dates", title: { en: "Pregnancy dates", mr: "गर्भावस्थेच्या तारखा", kn: "ಗರ್ಭಾವಸ್ಥೆಯ ದಿನಾಂಕಗಳು" }, hint: { en: "First day of your last period and any earlier dating scan.", mr: "शेवटच्या पाळीचा पहिला दिवस व आधीचा तारीख निश्चिती स्कॅन.", kn: "ನಿಮ್ಮ ಕೊನೆಯ ಮುಟ್ಟಿನ ಮೊದಲ ದಿನ ಮತ್ತು ಹಿಂದಿನ ಯಾವುದೇ ದಿನಾಂಕ ನಿರ್ಧರಿಸುವ ಸ್ಕ್ಯಾನ್." } },
    { id: "medicines", title: { en: "Medicines list", mr: "औषधांची यादी", kn: "ಔಷಧಿಗಳ ಪಟ್ಟಿ" }, hint: { en: "Tablets, injections and supplements you take.", mr: "तुम्ही घेत असलेल्या गोळ्या, इंजेक्शन व पूरके.", kn: "ನೀವು ತೆಗೆದುಕೊಳ್ಳುವ ಮಾತ್ರೆಗಳು, ಇಂಜೆಕ್ಷನ್‌ಗಳು ಮತ್ತು ಪೂರಕಗಳು." } },
    { id: "questions", title: { en: "Your questions", mr: "तुमचे प्रश्न", kn: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು" }, hint: { en: "Write them down so none are missed.", mr: "एकही राहू नये म्हणून लिहून आणा.", kn: "ಯಾವುದೂ ಬಿಟ್ಟುಹೋಗದಂತೆ ಅವುಗಳನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ." } },
    { id: "companion", title: { en: "A family member", mr: "कुटुंबातील एक व्यक्ती", kn: "ಕುಟುಂಬದ ಒಬ್ಬ ಸದಸ್ಯರು" }, hint: { en: "Helpful for counselling and decisions.", mr: "समुपदेशन व निर्णयासाठी उपयुक्त.", kn: "ಸಮಾಲೋಚನೆ ಮತ್ತು ನಿರ್ಧಾರಗಳಿಗೆ ಸಹಾಯಕ." } },
  ],
};

export const spotlight = {
  title: { en: "Meet your doctors", mr: "तुमच्या डॉक्टरांना भेटा", kn: "ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ" },
  body: {
    en: "Two consultants under one roof: one for the baby before birth, one for the baby after birth.",
    mr: "एकाच ठिकाणी दोन तज्ज्ञ: एक जन्मापूर्वीच्या बाळासाठी, दुसरे जन्मानंतरच्या बाळासाठी.",
    kn: "ಒಂದೇ ಸೂರಿನಡಿ ಇಬ್ಬರು ಸಲಹೆಗಾರರು: ಒಬ್ಬರು ಹುಟ್ಟುವ ಮೊದಲು ಮಗುವಿಗೆ, ಇನ್ನೊಬ್ಬರು ಹುಟ್ಟಿದ ನಂತರ ಮಗುವಿಗೆ.",
  },
  before: { en: "Before birth", mr: "जन्मापूर्वी", kn: "ಹುಟ್ಟುವ ಮೊದಲು" },
  after: { en: "After birth", mr: "जन्मानंतर", kn: "ಹುಟ್ಟಿದ ನಂತರ" },
  areas: { en: "Areas of practice", mr: "कार्यक्षेत्रे", kn: "ಅಭ್ಯಾಸದ ಕ್ಷೇತ್ರಗಳು" },
  training: { en: "Training", mr: "प्रशिक्षण", kn: "ತರಬೇತಿ" },
  publications: { en: "Publications", mr: "शोधनिबंध", kn: "ಪ್ರಕಟಣೆಗಳು" },
  full: { en: "Full profile", mr: "संपूर्ण माहिती", kn: "ಸಂಪೂರ್ಣ ಪ್ರೊಫೈಲ್" },
  photoNote: { en: "Photo", mr: "छायाचित्र", kn: "ಫೋಟೋ" },
};

export const findUs = {
  title: { en: "Find the centre", mr: "केंद्र कसे शोधाल", kn: "ಕೇಂದ್ರವನ್ನು ಹುಡುಕಿ" },
  body: {
    en: "The centre is in Mitra Nagar, Latur, near the post office and next to Shamrao Patil Vidyalay.",
    mr: "केंद्र लातूरमधील मित्र नगर येथे, पोस्ट ऑफिसजवळ व शामराव पाटील विद्यालयाशेजारी आहे.",
    kn: "ಕೇಂದ್ರವು ಲಾತೂರ್‌ನ ಮಿತ್ರ ನಗರದಲ್ಲಿ, ಅಂಚೆ ಕಚೇರಿಯ ಹತ್ತಿರ ಮತ್ತು ಶ್ಯಾಮರಾವ್ ಪಾಟೀಲ್ ವಿದ್ಯಾಲಯದ ಪಕ್ಕದಲ್ಲಿದೆ.",
  },
  hoursTitle: { en: "Weekly timings", mr: "आठवड्याच्या वेळा", kn: "ವಾರದ ಸಮಯಗಳು" },
  closed: { en: "Closed", mr: "बंद", kn: "ಮುಚ್ಚಿದೆ" },
  today: { en: "Today", mr: "आज", kn: "ಇಂದು" },
  landmarksTitle: { en: "Landmarks", mr: "खुणा", kn: "ಹತ್ತಿರದ ಗುರುತುಗಳು" },
  landmarks: [
    { en: "Mitra Nagar Post Office", mr: "मित्र नगर पोस्ट ऑफिस", kn: "ಮಿತ್ರ ನಗರ ಅಂಚೆ ಕಚೇರಿ" },
    { en: "Shamrao Patil Vidyalay (next door)", mr: "शामराव पाटील विद्यालय (शेजारी)", kn: "ಶ್ಯಾಮರಾವ್ ಪಾಟೀಲ್ ವಿದ್ಯಾಲಯ (ಪಕ್ಕದಲ್ಲೇ)" },
    { en: "Khori Galli, Mitra Nagar", mr: "खोरी गल्ली, मित्र नगर", kn: "ಖೋರಿ ಗಲ್ಲಿ, ಮಿತ್ರ ನಗರ" },
  ],
  mapTitle: { en: "Map showing the centre's location", mr: "केंद्राचे ठिकाण दाखवणारा नकाशा", kn: "ಕೇಂದ್ರದ ಸ್ಥಳವನ್ನು ತೋರಿಸುವ ನಕ್ಷೆ" },
  days: [
    { en: "Monday", mr: "सोमवार", kn: "ಸೋಮವಾರ" }, { en: "Tuesday", mr: "मंगळवार", kn: "ಮಂಗಳವಾರ" }, { en: "Wednesday", mr: "बुधवार", kn: "ಬುಧವಾರ" },
    { en: "Thursday", mr: "गुरुवार", kn: "ಗುರುವಾರ" }, { en: "Friday", mr: "शुक्रवार", kn: "ಶುಕ್ರವಾರ" }, { en: "Saturday", mr: "शनिवार", kn: "ಶನಿವಾರ" }, { en: "Sunday", mr: "रविवार", kn: "ಭಾನುವಾರ" },
  ] as L[],
  hoursRange: { en: "10:00 AM – 6:00 PM", mr: "सकाळी १०:०० – सायं. ६:००", kn: "ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ – ಸಂಜೆ ೬:೦೦" },
};

export const cta = {
  eyebrow: { en: "Plan your visit", mr: "तुमची भेट ठरवा", kn: "ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ" },
  title: { en: "Talk to the centre before you come", mr: "येण्यापूर्वी केंद्राशी बोला", kn: "ಬರುವ ಮೊದಲು ಕೇಂದ್ರದೊಂದಿಗೆ ಮಾತನಾಡಿ" },
  body: {
    en: "Tell us your pregnancy week and your doctor's advice. We will tell you which test suits that stage and what to bring.",
    mr: "तुमचा गर्भावस्थेचा आठवडा व डॉक्टरांचा सल्ला सांगा. त्या टप्प्याला कोणती तपासणी योग्य आहे व काय आणायचे ते आम्ही सांगू.",
    kn: "ನಿಮ್ಮ ಗರ್ಭಾವಸ್ಥೆಯ ವಾರ ಮತ್ತು ನಿಮ್ಮ ವೈದ್ಯರ ಸಲಹೆಯನ್ನು ತಿಳಿಸಿ. ಆ ಹಂತಕ್ಕೆ ಯಾವ ಪರೀಕ್ಷೆ ಸೂಕ್ತ ಮತ್ತು ಏನನ್ನು ತರಬೇಕು ಎಂದು ನಾವು ತಿಳಿಸುತ್ತೇವೆ.",
  },
  steps: [
    { title: { en: "Call or message", mr: "फोन किंवा संदेश", kn: "ಕರೆ ಮಾಡಿ ಅಥವಾ ಸಂದೇಶ ಕಳುಹಿಸಿ" }, body: { en: "Share your week of pregnancy.", mr: "तुमचा गर्भावस्थेचा आठवडा सांगा.", kn: "ನಿಮ್ಮ ಗರ್ಭಾವಸ್ಥೆಯ ವಾರವನ್ನು ತಿಳಿಸಿ." } },
    { title: { en: "Get a time", mr: "वेळ ठरवा", kn: "ಸಮಯ ಪಡೆಯಿರಿ" }, body: { en: "We confirm a slot and the test.", mr: "आम्ही वेळ व तपासणी निश्चित करतो.", kn: "ನಾವು ಸಮಯ ಮತ್ತು ಪರೀಕ್ಷೆಯನ್ನು ದೃಢೀಕರಿಸುತ್ತೇವೆ." } },
    { title: { en: "Come prepared", mr: "तयारीने या", kn: "ಸಿದ್ಧರಾಗಿ ಬನ್ನಿ" }, body: { en: "Bring reports and photo ID.", mr: "अहवाल व फोटो ओळखपत्र आणा.", kn: "ವರದಿಗಳು ಮತ್ತು ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿಯನ್ನು ತನ್ನಿ." } },
  ],
  call: { en: "Call", mr: "फोन करा", kn: "ಕರೆ ಮಾಡಿ" },
  whatsapp: { en: "WhatsApp", mr: "व्हॉट्सॲप", kn: "ವಾಟ್ಸ್‌ಆ್ಯಪ್" },
  visit: { en: "Visit", mr: "भेट द्या", kn: "ಭೇಟಿ" },
  mail: { en: "Email", mr: "ई-मेल", kn: "ಇಮೇಲ್" },
  tapToCall: { en: "Tap a number to call", mr: "फोन करण्यासाठी क्रमांकावर दाबा", kn: "ಕರೆ ಮಾಡಲು ಸಂಖ್ಯೆಯ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ" },
  waNote: { en: "Messages are read during centre hours. For urgent problems do not wait for a reply.", mr: "संदेश केंद्राच्या वेळेत वाचले जातात. तातडीच्या त्रासासाठी उत्तराची वाट पाहू नका.", kn: "ಕೇಂದ್ರದ ಸಮಯದಲ್ಲಿ ಸಂದೇಶಗಳನ್ನು ಓದಲಾಗುತ್ತದೆ. ತುರ್ತು ಸಮಸ್ಯೆಗಳಿಗೆ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ." },
  checklistTitle: { en: "Keep ready", mr: "तयार ठेवा", kn: "ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ" },
  checklist: [
    { en: "Weeks of pregnancy", mr: "गर्भावस्थेचे आठवडे", kn: "ಗರ್ಭಾವಸ್ಥೆಯ ವಾರಗಳು" },
    { en: "Doctor's advice or referral", mr: "डॉक्टरांचा सल्ला किंवा चिठ्ठी", kn: "ವೈದ್ಯರ ಸಲಹೆ ಅಥವಾ ರೆಫರಲ್" },
    { en: "Earlier scan and blood reports", mr: "आधीचे सोनोग्राफी व रक्त अहवाल", kn: "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ರಕ್ತ ಪರೀಕ್ಷೆ ವರದಿಗಳು" },
  ],
};

export const floating = {
  whatsapp: { en: "Chat on WhatsApp", mr: "व्हॉट्सॲपवर संपर्क करा", kn: "ವಾಟ್ಸ್‌ಆ್ಯಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ" },
  call: { en: "Call the centre", mr: "केंद्राला फोन करा", kn: "ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ" },
  map: { en: "Open the map", mr: "नकाशा उघडा", kn: "ನಕ್ಷೆ ತೆರೆಯಿರಿ" },
  message: {
    en: "Hello, I would like to know about an appointment at Latur Fetal Medicine Centre.",
    mr: "नमस्कार, मला लातूर फिटल मेडिसिन सेन्टर येथील भेटीच्या वेळेविषयी माहिती हवी आहे.",
    kn: "ನಮಸ್ಕಾರ, ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್‌ನಲ್ಲಿ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ.",
  },
  group: { en: "Quick contact", mr: "जलद संपर्क", kn: "ತ್ವರಿತ ಸಂಪರ್ಕ" },
};

export const footer = {
  about: {
    en: "Fetal medicine, advanced ultrasonography, genetic studies, fetal procedures and newborn care in Latur.",
    mr: "लातूरमध्ये गर्भ वैद्यकशास्त्र, प्रगत सोनोग्राफी, जनुकीय तपासण्या, गर्भासंबंधी प्रक्रिया व नवजात शिशूंची काळजी.",
    kn: "ಲಾತೂರ್‌ನಲ್ಲಿ ಫೀಟಲ್ ಮೆಡಿಸಿನ್, ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿ, ಆನುವಂಶಿಕ ಅಧ್ಯಯನಗಳು, ಭ್ರೂಣದ ಪ್ರಕ್ರಿಯೆಗಳು ಮತ್ತು ನವಜಾತ ಶಿಶುವಿನ ಆರೈಕೆ.",
  },
  visit: { en: "Visit us", mr: "आम्हाला भेटा", kn: "ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ" },
  top: { en: "Back to top", mr: "वर जा", kn: "ಮೇಲಕ್ಕೆ ಹೋಗಿ" },
  designedBy: { en: "Designed and developed by", mr: "रचना व निर्मिती", kn: "ವಿನ್ಯಾಸ ಮತ್ತು ಅಭಿವೃದ್ಧಿ:" },
  devTagline: { en: "Websites, software and digital solutions", mr: "वेबसाइट, सॉफ्टवेअर व डिजिटल सेवा", kn: "ವೆಬ್‌ಸೈಟ್‌ಗಳು, ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು" },
  devVisit: { en: "Visit codewinxitsolution.com", mr: "codewinxitsolution.com ला भेट द्या", kn: "codewinxitsolution.com ಗೆ ಭೇಟಿ ನೀಡಿ" },
  legal: { en: "Legal", mr: "कायदेशीर", kn: "ಕಾನೂನು" },
};

export const doctorsExtra = {
  togetherTitle: { en: "Before birth and after birth, in one place", mr: "जन्मापूर्वी व जन्मानंतर, एकाच ठिकाणी", kn: "ಹುಟ್ಟುವ ಮೊದಲು ಮತ್ತು ಹುಟ್ಟಿದ ನಂತರ, ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ" },
  togetherBody: {
    en: "The two doctors work in different fields. Families can ask questions about the baby in the womb and, later, about the newborn without changing centre.",
    mr: "दोन्ही डॉक्टर वेगवेगळ्या क्षेत्रांत काम करतात. गर्भातील बाळाविषयी आणि नंतर नवजात शिशूविषयी कुटुंबांना केंद्र न बदलता प्रश्न विचारता येतात.",
    kn: "ಇಬ್ಬರು ವೈದ್ಯರು ಬೇರೆ ಬೇರೆ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಕುಟುಂಬಗಳು ಗರ್ಭದಲ್ಲಿರುವ ಮಗುವಿನ ಬಗ್ಗೆ ಮತ್ತು ನಂತರ ನವಜಾತ ಶಿಶುವಿನ ಬಗ್ಗೆ ಕೇಂದ್ರ ಬದಲಾಯಿಸದೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಬಹುದು.",
  },
  steps: [
    { title: { en: "Scans and screening", mr: "स्कॅन व स्क्रीनिंग", kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಸ್ಕ್ರೀನಿಂಗ್" }, body: { en: "Dr. Padmavati examines the baby with ultrasound and explains the findings.", mr: "डॉ. पद्मावती सोनोग्राफीने बाळाची तपासणी करून निष्कर्ष समजावतात.", kn: "ಡಾ. ಪದ್ಮಾವತಿ ಅವರು ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮೂಲಕ ಮಗುವನ್ನು ಪರೀಕ್ಷಿಸಿ ಸಂಶೋಧನೆಗಳನ್ನು ವಿವರಿಸುತ್ತಾರೆ." } },
    { title: { en: "Planning with your obstetrician", mr: "प्रसूती तज्ज्ञांसोबत नियोजन", kn: "ನಿಮ್ಮ ಪ್ರಸೂತಿ ತಜ್ಞರೊಂದಿಗೆ ಯೋಜನೆ" }, body: { en: "Findings are shared so delivery can be planned with the doctor treating you.", mr: "प्रसूतीचे नियोजन करता यावे म्हणून निष्कर्ष तुमच्यावर उपचार करणाऱ्या डॉक्टरांना कळवले जातात.", kn: "ನಿಮಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವೈದ್ಯರೊಂದಿಗೆ ಹೆರಿಗೆಯನ್ನು ಯೋಜಿಸಲು ಸಂಶೋಧನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ." } },
    { title: { en: "The newborn", mr: "नवजात शिशू", kn: "ನವಜಾತ ಶಿಶು" }, body: { en: "Dr. Pramod looks after newborn and child health after delivery.", mr: "प्रसूतीनंतर डॉ. प्रमोद नवजात शिशू व बालकांच्या आरोग्याची काळजी घेतात.", kn: "ಹೆರಿಗೆಯ ನಂತರ ನವಜಾತ ಶಿಶು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯವನ್ನು ಡಾ. ಪ್ರಮೋದ್ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ." } },
  ],
  photoTitle: { en: "Doctor photographs", mr: "डॉक्टरांची छायाचित्रे", kn: "ವೈದ್ಯರ ಛಾಯಾಚಿತ್ರಗಳು" },
  pathTitle: { en: "Training and qualifications", mr: "प्रशिक्षण व पात्रता", kn: "ತರಬೇತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆಗಳು" },
  questionsTitle: { en: "Before you consult", mr: "सल्ला घेण्यापूर्वी", kn: "ಸಮಾಲೋಚನೆಗೆ ಮೊದಲು" },
  questions: [
    { q: { en: "Do I need a referral?", mr: "चिठ्ठी आवश्यक आहे का?", kn: "ನನಗೆ ರೆಫರಲ್ ಬೇಕೇ?" }, a: { en: "A referral from your treating doctor helps, because it tells us why the test is advised. Please call if you do not have one.", mr: "उपचार करणाऱ्या डॉक्टरांची चिठ्ठी उपयुक्त असते कारण तपासणी का सुचवली ते त्यातून कळते. नसल्यास कृपया फोन करा.", kn: "ನಿಮ್ಮ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರ ರೆಫರಲ್ ಸಹಾಯಕ, ಏಕೆಂದರೆ ಪರೀಕ್ಷೆಯನ್ನು ಏಕೆ ಸೂಚಿಸಲಾಗಿದೆ ಎಂದು ಅದು ನಮಗೆ ತಿಳಿಸುತ್ತದೆ. ಇಲ್ಲದಿದ್ದರೆ ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ." } },
    { q: { en: "Can my family come in with me?", mr: "कुटुंबातील व्यक्ती सोबत येऊ शकते का?", kn: "ನನ್ನ ಕುಟುಂಬದವರು ನನ್ನೊಂದಿಗೆ ಒಳಗೆ ಬರಬಹುದೇ?" }, a: { en: "A family member is welcome for counselling. Please ask when you book about the examination room.", mr: "समुपदेशनासाठी कुटुंबातील व्यक्तीचे स्वागत आहे. तपासणी कक्षाविषयी वेळ ठरवताना विचारा.", kn: "ಸಮಾಲೋಚನೆಗೆ ಕುಟುಂಬದ ಸದಸ್ಯರಿಗೆ ಸ್ವಾಗತ. ಪರೀಕ್ಷಾ ಕೊಠಡಿಯ ಬಗ್ಗೆ ಬುಕ್ ಮಾಡುವಾಗ ಕೇಳಿ." } },
    { q: { en: "Will you tell me the sex of the baby?", mr: "बाळाचे लिंग सांगितले जाईल का?", kn: "ನೀವು ಮಗುವಿನ ಲಿಂಗವನ್ನು ತಿಳಿಸುತ್ತೀರಾ?" }, a: { en: "No. Sex determination is prohibited by law and is never done at the centre.", mr: "नाही. गर्भलिंग निदान कायद्याने प्रतिबंधित आहे व केंद्रात कधीही केले जात नाही.", kn: "ಇಲ್ಲ. ಲಿಂಗ ಪತ್ತೆ ಕಾನೂನಿನಿಂದ ನಿಷೇಧಿಸಲಾಗಿದೆ ಮತ್ತು ಕೇಂದ್ರದಲ್ಲಿ ಎಂದಿಗೂ ಮಾಡುವುದಿಲ್ಲ." } },
  ],
};

export const aboutExtra = {
  offerTitle: { en: "What the centre offers", mr: "केंद्रात काय उपलब्ध आहे", kn: "ಕೇಂದ್ರವು ಏನು ನೀಡುತ್ತದೆ" },
  offerBody: { en: "Services fall into three groups. Each one is explained on its own page.", mr: "सेवांचे तीन गट आहेत. प्रत्येक सेवेची माहिती तिच्या स्वतंत्र पानावर आहे.", kn: "ಸೇವೆಗಳು ಮೂರು ಗುಂಪುಗಳಾಗಿವೆ. ಪ್ರತಿಯೊಂದನ್ನೂ ಅದರದೇ ಆದ ಪುಟದಲ್ಲಿ ವಿವರಿಸಲಾಗಿದೆ." },
  servicesCount: { en: "{n} services", mr: "{n} सेवा", kn: "{n} ಸೇವೆಗಳು" },
  milestonesTitle: { en: "The centre at a glance", mr: "केंद्र एका दृष्टिक्षेपात", kn: "ಕೇಂದ್ರದ ಒಂದು ನೋಟ" },
  milestones: [
    { k: { en: "2022", mr: "२०२२", kn: "೨೦೨೨" }, title: { en: "Centre established", mr: "केंद्राची स्थापना", kn: "ಕೇಂದ್ರ ಸ್ಥಾಪನೆ" }, body: { en: "Opened at Mitra Nagar, Latur, to bring fetal medicine and advanced ultrasonography together.", mr: "गर्भ वैद्यकशास्त्र व प्रगत सोनोग्राफी एकत्र आणण्यासाठी मित्र नगर, लातूर येथे सुरू झाले.", kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಮತ್ತು ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿಯನ್ನು ಒಂದೆಡೆ ತರಲು ಲಾತೂರ್‌ನ ಮಿತ್ರ ನಗರದಲ್ಲಿ ಆರಂಭವಾಯಿತು." } },
    { k: { en: "2", mr: "२", kn: "೨" }, title: { en: "Consultants", mr: "तज्ज्ञ डॉक्टर", kn: "ಸಲಹೆಗಾರರು" }, body: { en: "One in maternal and fetal medicine, one in paediatrics and neonatology.", mr: "एक माता व गर्भ वैद्यकशास्त्रातील, एक बालरोग व नवजात शिशु क्षेत्रातील.", kn: "ಒಬ್ಬರು ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯದಲ್ಲಿ, ಇನ್ನೊಬ್ಬರು ಮಕ್ಕಳ ಮತ್ತು ನವಜಾತ ಶಿಶು ವೈದ್ಯಕೀಯದಲ್ಲಿ." } },
    { k: { en: "21", mr: "२१", kn: "೨೧" }, title: { en: "Scans, procedures and clinics", mr: "स्कॅन, प्रक्रिया व क्लिनिक", kn: "ಸ್ಕ್ಯಾನ್‌ಗಳು, ಪ್ರಕ್ರಿಯೆಗಳು ಮತ್ತು ಕ್ಲಿನಿಕ್‌ಗಳು" }, body: { en: "From the first screening scan to newborn care.", mr: "पहिल्या स्क्रीनिंग स्कॅनपासून नवजात शिशूच्या काळजीपर्यंत.", kn: "ಮೊದಲ ಸ್ಕ್ರೀನಿಂಗ್ ಸ್ಕ್ಯಾನ್‌ನಿಂದ ನವಜಾತ ಶಿಶುವಿನ ಆರೈಕೆಯವರೆಗೆ." } },
    { k: { en: "3", mr: "३", kn: "೩" }, title: { en: "Languages", mr: "भाषा", kn: "ಭಾಷೆಗಳು" }, body: { en: "This website is available in English, Marathi and Kannada.", mr: "हे संकेतस्थळ इंग्रजी, मराठी व कन्नडमध्ये उपलब्ध आहे.", kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಇಂಗ್ಲಿಷ್, ಮರಾಠಿ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯವಿದೆ." } },
  ],
  lawTitle: { en: "Law, consent and privacy", mr: "कायदा, संमती व गोपनीयता", kn: "ಕಾನೂನು, ಒಪ್ಪಿಗೆ ಮತ್ತು ಗೌಪ್ಯತೆ" },
  law: [
    { title: { en: "PC-PNDT Act", mr: "पीसीपीएनडीटी कायदा", kn: "ಪಿಸಿ-ಪಿಎನ್‌ಡಿಟಿ ಕಾಯ್ದೆ" }, body: { en: "The Act is followed in every examination. Sex determination is prohibited and is never done.", mr: "प्रत्येक तपासणीत कायद्याचे पालन केले जाते. गर्भलिंग निदान प्रतिबंधित आहे व कधीही केले जात नाही.", kn: "ಪ್ರತಿ ಪರೀಕ್ಷೆಯಲ್ಲೂ ಕಾಯ್ದೆಯನ್ನು ಪಾಲಿಸಲಾಗುತ್ತದೆ. ಲಿಂಗ ಪತ್ತೆ ನಿಷೇಧಿಸಲಾಗಿದೆ ಮತ್ತು ಎಂದಿಗೂ ಮಾಡುವುದಿಲ್ಲ." } },
    { title: { en: "Written consent", mr: "लेखी संमती", kn: "ಲಿಖಿತ ಒಪ್ಪಿಗೆ" }, body: { en: "Procedures are done only after counselling and written consent.", mr: "समुपदेशन व लेखी संमतीनंतरच प्रक्रिया केल्या जातात.", kn: "ಸಮಾಲೋಚನೆ ಮತ್ತು ಲಿಖಿತ ಒಪ್ಪಿಗೆಯ ನಂತರವೇ ಪ್ರಕ್ರಿಯೆಗಳನ್ನು ಮಾಡಲಾಗುತ್ತದೆ." } },
    { title: { en: "Confidential records", mr: "गोपनीय नोंदी", kn: "ಗೋಪ್ಯ ದಾಖಲೆಗಳು" }, body: { en: "Your reports and personal details are kept confidential.", mr: "तुमचे अहवाल व वैयक्तिक माहिती गोपनीय ठेवली जाते.", kn: "ನಿಮ್ಮ ವರದಿಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ಗೋಪ್ಯವಾಗಿ ಇಡಲಾಗುತ್ತದೆ." } },
    { title: { en: "Honest information", mr: "प्रामाणिक माहिती", kn: "ಪ್ರಾಮಾಣಿಕ ಮಾಹಿತಿ" }, body: { en: "This website follows the National Medical Commission's rules on advertising by doctors: factual information only.", mr: "हे संकेतस्थळ डॉक्टरांच्या जाहिरातीबाबत राष्ट्रीय वैद्यकीय आयोगाचे नियम पाळते: फक्त तथ्यात्मक माहिती.", kn: "ಈ ವೆಬ್‌ಸೈಟ್ ವೈದ್ಯರ ಜಾಹೀರಾತಿನ ಬಗ್ಗೆ ರಾಷ್ಟ್ರೀಯ ವೈದ್ಯಕೀಯ ಆಯೋಗದ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುತ್ತದೆ: ವಾಸ್ತವಿಕ ಮಾಹಿತಿ ಮಾತ್ರ." } },
  ],
};

export const contactExtra = {
  waysTitle: { en: "Ways to reach us", mr: "संपर्काचे मार्ग", kn: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುವ ಮಾರ್ಗಗಳು" },
  faqTitle: { en: "Before you visit", mr: "भेटीपूर्वी", kn: "ಭೇಟಿಗೆ ಮೊದಲು" },
};

export const serviceExtra = {
  askTitle: { en: "Questions you may want to ask", mr: "विचारण्यासारखे प्रश्न", kn: "ನೀವು ಕೇಳಬಹುದಾದ ಪ್ರಶ್ನೆಗಳು" },
  ask: {
    scans: [
      { en: "Why is this scan advised at this stage?", mr: "या टप्प्यावर हा स्कॅन का सुचवला आहे?", kn: "ಈ ಹಂತದಲ್ಲಿ ಈ ಸ್ಕ್ಯಾನ್ ಅನ್ನು ಏಕೆ ಸೂಚಿಸಲಾಗಿದೆ?" },
      { en: "What can this scan find, and what can it miss?", mr: "या स्कॅनमध्ये काय आढळू शकते व काय चुकू शकते?", kn: "ಈ ಸ್ಕ್ಯಾನ್ ಏನನ್ನು ಪತ್ತೆ ಮಾಡಬಲ್ಲದು, ಏನನ್ನು ತಪ್ಪಿಸಬಹುದು?" },
      { en: "If something unusual is seen, what happens next?", mr: "काही वेगळे दिसल्यास पुढे काय होते?", kn: "ಅಸಾಮಾನ್ಯವಾದುದು ಕಂಡುಬಂದರೆ ಮುಂದೇನಾಗುತ್ತದೆ?" },
      { en: "When will I get the report?", mr: "अहवाल केव्हा मिळेल?", kn: "ವರದಿ ಯಾವಾಗ ಸಿಗುತ್ತದೆ?" },
    ],
    procedures: [
      { en: "Why is this procedure advised for me?", mr: "ही प्रक्रिया माझ्यासाठी का सुचवली आहे?", kn: "ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನನಗೆ ಏಕೆ ಸೂಚಿಸಲಾಗಿದೆ?" },
      { en: "What are the risks, and what are the alternatives?", mr: "जोखीम काय आहे व पर्याय कोणते?", kn: "ಅಪಾಯಗಳೇನು, ಪರ್ಯಾಯಗಳೇನು?" },
      { en: "How should I rest and what warning signs should I watch for?", mr: "विश्रांती कशी घ्यावी व कोणती लक्षणे पाहावीत?", kn: "ನಾನು ಹೇಗೆ ವಿಶ್ರಾಂತಿ ಪಡೆಯಬೇಕು ಮತ್ತು ಯಾವ ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಬೇಕು?" },
      { en: "When will the result come and who will explain it?", mr: "निकाल केव्हा येईल व तो कोण समजावेल?", kn: "ಫಲಿತಾಂಶ ಯಾವಾಗ ಬರುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ಯಾರು ವಿವರಿಸುತ್ತಾರೆ?" },
    ],
    clinics: [
      { en: "What should I bring for the first visit?", mr: "पहिल्या भेटीला काय आणावे?", kn: "ಮೊದಲ ಭೇಟಿಗೆ ನಾನು ಏನನ್ನು ತರಬೇಕು?" },
      { en: "Which tests may be advised and why?", mr: "कोणत्या तपासण्या सुचवल्या जाऊ शकतात व का?", kn: "ಯಾವ ಪರೀಕ್ಷೆಗಳನ್ನು ಸೂಚಿಸಬಹುದು ಮತ್ತು ಏಕೆ?" },
      { en: "How will my treating doctor be kept informed?", mr: "माझ्या उपचार करणाऱ्या डॉक्टरांना कसे कळवले जाईल?", kn: "ನನ್ನ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರಿಗೆ ಹೇಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ?" },
      { en: "When should I come back for follow-up?", mr: "पाठपुराव्यासाठी केव्हा यावे?", kn: "ಅನುಸರಣೆಗೆ ನಾನು ಯಾವಾಗ ಮತ್ತೆ ಬರಬೇಕು?" },
    ],
  } as Record<"scans" | "procedures" | "clinics", L[]>,
  sameWeeksTitle: { en: "Also around these weeks", mr: "याच आठवड्यांदरम्यान", kn: "ಈ ವಾರಗಳ ಆಸುಪಾಸಿನಲ್ಲಿರುವ ಇತರ ಸೇವೆಗಳು" },
};
