import type { L } from "@/i18n/config";

/** Extra home-page and shared sections. Every text has English and Marathi. */

export const pathway = {
  title: { en: "Care from planning to the newborn period", mr: "नियोजनापासून नवजात शिशूच्या काळजीपर्यंत" },
  body: {
    en: "Pregnancy has stages, and different tests suit different weeks. Choose a stage to see what is commonly done then. Your own doctor decides what you need.",
    mr: "गर्भावस्थेचे टप्पे असतात आणि वेगवेगळ्या आठवड्यांना वेगवेगळ्या तपासण्या योग्य ठरतात. टप्पा निवडा आणि त्या काळात साधारणपणे काय केले जाते ते पहा. तुम्हाला काय गरजेचे आहे ते तुमचे डॉक्टर ठरवतात.",
  },
  railLabel: { en: "Pregnancy weeks", mr: "गर्भावस्थेचे आठवडे" },
  birth: { en: "Birth", mr: "जन्म" },
  after: { en: "After birth", mr: "जन्मानंतर" },
  commonly: { en: "Commonly offered in this stage", mr: "या टप्प्यात साधारणपणे उपलब्ध" },
  stages: [
    {
      id: "plan",
      range: [1, 10] as [number, number],
      name: { en: "Planning and early weeks", mr: "नियोजन व सुरुवातीचे आठवडे" },
      when: { en: "Before pregnancy to week 10", mr: "गर्भधारणेपूर्वी ते १०वा आठवडा" },
      body: {
        en: "A good time to talk about family history, earlier pregnancy losses or inherited conditions, and to plan the tests that may be advised later.",
        mr: "कौटुंबिक इतिहास, आधीचे गर्भपात किंवा आनुवंशिक विकारांविषयी बोलण्याची आणि पुढे सुचवल्या जाणाऱ्या तपासण्यांचे नियोजन करण्याची ही चांगली वेळ आहे.",
      },
      slugs: ["genetic-clinic", "fetal-clinic"],
    },
    {
      id: "early",
      range: [11, 17] as [number, number],
      name: { en: "First screening window", mr: "पहिली स्क्रीनिंग वेळ" },
      when: { en: "Weeks 11 to 17", mr: "११ ते १७ आठवडे" },
      body: {
        en: "Screening scans and blood markers estimate the chance of some conditions. If a diagnostic test is advised, counselling comes first.",
        mr: "स्क्रीनिंग स्कॅन व रक्त चाचण्यांमधून काही विकारांची शक्यता अंदाजे समजते. निदान चाचणी सुचवली गेल्यास आधी समुपदेशन केले जाते.",
      },
      slugs: ["nt-scan-dual-marker", "early-anomaly-scan", "chorionic-villus-biopsy", "preeclampsia-preterm-screening"],
    },
    {
      id: "mid",
      range: [18, 25] as [number, number],
      name: { en: "Detailed structure checks", mr: "सविस्तर रचना तपासणी" },
      when: { en: "Weeks 18 to 25", mr: "१८ ते २५ आठवडे" },
      body: {
        en: "The baby's organs are large enough to be examined closely. Heart, brain and other systems can be studied when advised.",
        mr: "बाळाचे अवयव जवळून तपासता येण्याइतके मोठे झालेले असतात. सल्ला दिल्यास हृदय, मेंदू व इतर संस्थांची सविस्तर तपासणी केली जाते.",
      },
      slugs: ["anomaly-scan", "genetic-sonogram", "fetal-echocardiography", "fetal-neurosonography", "amniocentesis"],
    },
    {
      id: "late",
      range: [26, 40] as [number, number],
      name: { en: "Growth and well-being", mr: "वाढ व कल्याण तपासणी" },
      when: { en: "Weeks 26 to birth", mr: "२६ व्या आठवड्यापासून प्रसूतीपर्यंत" },
      body: {
        en: "Growth and blood flow are followed, especially in high-risk pregnancies, so that the delivery can be planned with your obstetrician.",
        mr: "विशेषतः अतिजोखमीच्या गर्भावस्थेत बाळाची वाढ व रक्तप्रवाहाचा पाठपुरावा केला जातो, जेणेकरून प्रसूती तुमच्या प्रसूती तज्ज्ञांसोबत ठरवता येते.",
      },
      slugs: ["fetal-growth-scan", "fetal-doppler", "twin-clinic"],
    },
    {
      id: "baby",
      range: [41, 41] as [number, number],
      name: { en: "Newborn and child care", mr: "नवजात शिशू व बालकांची काळजी" },
      when: { en: "After birth", mr: "जन्मानंतर" },
      body: {
        en: "A consultant paediatrician and neonatologist practises at the centre, so questions about the baby can continue after delivery.",
        mr: "केंद्रात बालरोग व नवजात शिशु तज्ज्ञ सेवा देतात, त्यामुळे प्रसूतीनंतरही बाळाविषयीचे प्रश्न विचारता येतात.",
      },
      slugs: ["paediatric-clinic"],
    },
  ],
};

export const glossary = {
  title: { en: "Tests explained in plain words", mr: "तपासण्या सोप्या शब्दांत" },
  body: {
    en: "Tap a card to turn it over. This is general information. Your doctor will explain what applies to you.",
    mr: "कार्ड उलटण्यासाठी त्यावर दाबा. ही सर्वसाधारण माहिती आहे. तुम्हाला काय लागू होते ते तुमचे डॉक्टर समजावतील.",
  },
  flip: { en: "Tap to read", mr: "वाचण्यासाठी दाबा" },
  back: { en: "Tap to go back", mr: "परत जाण्यासाठी दाबा" },
  terms: [
    {
      slug: "nt-scan-dual-marker",
      term: { en: "NT scan", mr: "एनटी स्कॅन" },
      when: { en: "Weeks 11 to 13+6", mr: "११ ते १३+६ आठवडे" },
      text: { en: "Measures the fluid at the back of the baby's neck. It is a screening test: it gives a chance, not a diagnosis.", mr: "बाळाच्या मानेमागील द्रवाची जाडी मोजली जाते. ही स्क्रीनिंग चाचणी आहे: ती शक्यता सांगते, निदान नाही." },
    },
    {
      slug: "nt-scan-dual-marker",
      term: { en: "Dual marker", mr: "ड्युअल मार्कर" },
      when: { en: "With the NT scan", mr: "एनटी स्कॅनसोबत" },
      text: { en: "A blood test that, with the scan and your age, helps estimate the chance of some chromosomal conditions.", mr: "रक्त चाचणी; स्कॅन व तुमचे वय यांसोबत काही गुणसूत्र विकारांची शक्यता अंदाजे सांगण्यास मदत होते." },
    },
    {
      slug: "anomaly-scan",
      term: { en: "Anomaly scan", mr: "अ‍ॅनोमली स्कॅन" },
      when: { en: "Weeks 18 to 20", mr: "१८ ते २० आठवडे" },
      text: { en: "A detailed scan of the baby's organs and structure. It cannot find every condition.", mr: "बाळाचे अवयव व रचनेची सविस्तर सोनोग्राफी. यात सर्वच विकार आढळतात असे नाही." },
    },
    {
      slug: "fetal-echocardiography",
      term: { en: "Fetal echo", mr: "फिटल इको" },
      when: { en: "Weeks 20 to 24", mr: "२० ते २४ आठवडे" },
      text: { en: "A close look at the baby's heart, its chambers, valves and rhythm, usually when your doctor advises it.", mr: "बाळाचे हृदय, त्याचे कप्पे, झडपा व ठोके यांची जवळून तपासणी; सहसा डॉक्टरांनी सुचवल्यास केली जाते." },
    },
    {
      slug: "fetal-doppler",
      term: { en: "Doppler", mr: "डॉप्लर" },
      when: { en: "Mostly weeks 26 to 38", mr: "बहुतेक वेळा २६ ते ३८ आठवडे" },
      text: { en: "Uses sound waves to study blood flow in the baby's and mother's vessels, often to follow growth.", mr: "ध्वनिलहरींच्या साहाय्याने बाळ व आईच्या रक्तवाहिन्यांतील रक्तप्रवाह तपासला जातो; बहुतेक वेळा वाढीच्या पाठपुराव्यासाठी." },
    },
    {
      slug: "amniocentesis",
      term: { en: "Amniocentesis", mr: "अ‍ॅम्निओसेन्टेसिस" },
      when: { en: "From week 16", mr: "१६ व्या आठवड्यापासून" },
      text: { en: "A diagnostic test. A small sample of the fluid around the baby is taken with a fine needle under ultrasound. It carries a small risk and is done only after counselling.", mr: "निदान चाचणी. सोनोग्राफीच्या मार्गदर्शनाखाली बारीक सुईने बाळाभोवतालच्या द्रवाचा थोडासा नमुना घेतला जातो. यात थोडी जोखीम असते व समुपदेशनानंतरच केली जाते." },
    },
    {
      slug: "chorionic-villus-biopsy",
      term: { en: "CVS", mr: "सीव्हीएस" },
      when: { en: "Weeks 11 to 14", mr: "११ ते १४ आठवडे" },
      text: { en: "A diagnostic test in which a tiny piece of the placenta is sampled. It is offered only when there is a medical reason.", mr: "निदान चाचणी; यात वारेचा लहानसा तुकडा नमुन्यासाठी घेतला जातो. वैद्यकीय कारण असेल तरच सुचवली जाते." },
    },
    {
      slug: "genetic-clinic",
      term: { en: "Genetic counselling", mr: "जनुकीय समुपदेशन" },
      when: { en: "Before or during pregnancy", mr: "गर्भधारणेपूर्वी किंवा दरम्यान" },
      text: { en: "A conversation about family history, test options and what results can and cannot tell you.", mr: "कौटुंबिक इतिहास, चाचण्यांचे पर्याय आणि निकाल काय सांगू शकतात व काय नाही यावरील चर्चा." },
    },
  ],
};

export const planner = {
  title: { en: "Visit planner", mr: "भेटीची तयारी" },
  body: {
    en: "Tick what you have ready before you come. The list is only on your screen and is not stored anywhere.",
    mr: "येण्यापूर्वी तुमच्याकडे काय तयार आहे ते निवडा. ही यादी फक्त तुमच्या स्क्रीनवर असते व कुठेही साठवली जात नाही.",
  },
  ready: { en: "{done} of {total} ready", mr: "{total} पैकी {done} तयार" },
  reset: { en: "Clear ticks", mr: "निवड पुसा" },
  print: { en: "Print list", mr: "यादी छापा" },
  allDone: { en: "Everything is ready.", mr: "सर्व तयार आहे." },
  items: [
    { id: "referral", title: { en: "Referral note", mr: "डॉक्टरांची चिठ्ठी" }, hint: { en: "From your treating doctor, if you have one.", mr: "उपचार करणाऱ्या डॉक्टरांकडून, असल्यास." } },
    { id: "scans", title: { en: "Earlier scan reports", mr: "आधीचे सोनोग्राफी अहवाल" }, hint: { en: "All reports from this pregnancy.", mr: "या गर्भावस्थेतील सर्व अहवाल." } },
    { id: "blood", title: { en: "Blood reports", mr: "रक्त तपासणी अहवाल" }, hint: { en: "Including blood group, if tested.", mr: "रक्तगट केला असल्यास त्यासह." } },
    { id: "id", title: { en: "Photo ID", mr: "फोटो ओळखपत्र" }, hint: { en: "Needed for the legally required forms.", mr: "कायद्याने आवश्यक अर्जांसाठी लागते." } },
    { id: "dates", title: { en: "Pregnancy dates", mr: "गर्भावस्थेच्या तारखा" }, hint: { en: "First day of your last period and any earlier dating scan.", mr: "शेवटच्या पाळीचा पहिला दिवस व आधीचा तारीख निश्चिती स्कॅन." } },
    { id: "medicines", title: { en: "Medicines list", mr: "औषधांची यादी" }, hint: { en: "Tablets, injections and supplements you take.", mr: "तुम्ही घेत असलेल्या गोळ्या, इंजेक्शन व पूरके." } },
    { id: "questions", title: { en: "Your questions", mr: "तुमचे प्रश्न" }, hint: { en: "Write them down so none are missed.", mr: "एकही राहू नये म्हणून लिहून आणा." } },
    { id: "companion", title: { en: "A family member", mr: "कुटुंबातील एक व्यक्ती" }, hint: { en: "Helpful for counselling and decisions.", mr: "समुपदेशन व निर्णयासाठी उपयुक्त." } },
  ],
};

export const spotlight = {
  title: { en: "Meet your doctors", mr: "तुमच्या डॉक्टरांना भेटा" },
  body: {
    en: "Two consultants under one roof: one for the baby before birth, one for the baby after birth.",
    mr: "एकाच ठिकाणी दोन तज्ज्ञ: एक जन्मापूर्वीच्या बाळासाठी, दुसरे जन्मानंतरच्या बाळासाठी.",
  },
  before: { en: "Before birth", mr: "जन्मापूर्वी" },
  after: { en: "After birth", mr: "जन्मानंतर" },
  areas: { en: "Areas of practice", mr: "कार्यक्षेत्रे" },
  training: { en: "Training", mr: "प्रशिक्षण" },
  publications: { en: "Publications", mr: "शोधनिबंध" },
  full: { en: "Full profile", mr: "संपूर्ण माहिती" },
  photoNote: { en: "Photo", mr: "छायाचित्र" },
};

export const findUs = {
  title: { en: "Find the centre", mr: "केंद्र कसे शोधाल" },
  body: {
    en: "The centre is in Mitra Nagar, Latur, near the post office and next to Shamrao Patil Vidyalay.",
    mr: "केंद्र लातूरमधील मित्र नगर येथे, पोस्ट ऑफिसजवळ व शामराव पाटील विद्यालयाशेजारी आहे.",
  },
  hoursTitle: { en: "Weekly timings", mr: "आठवड्याच्या वेळा" },
  closed: { en: "Closed", mr: "बंद" },
  today: { en: "Today", mr: "आज" },
  landmarksTitle: { en: "Landmarks", mr: "खुणा" },
  landmarks: [
    { en: "Mitra Nagar Post Office", mr: "मित्र नगर पोस्ट ऑफिस" },
    { en: "Shamrao Patil Vidyalay (next door)", mr: "शामराव पाटील विद्यालय (शेजारी)" },
    { en: "Khori Galli, Mitra Nagar", mr: "खोरी गल्ली, मित्र नगर" },
  ],
  mapTitle: { en: "Map showing the centre's location", mr: "केंद्राचे ठिकाण दाखवणारा नकाशा" },
  days: [
    { en: "Monday", mr: "सोमवार" }, { en: "Tuesday", mr: "मंगळवार" }, { en: "Wednesday", mr: "बुधवार" },
    { en: "Thursday", mr: "गुरुवार" }, { en: "Friday", mr: "शुक्रवार" }, { en: "Saturday", mr: "शनिवार" }, { en: "Sunday", mr: "रविवार" },
  ] as L[],
  hoursRange: { en: "10:00 AM – 6:00 PM", mr: "सकाळी १०:०० – सायं. ६:००" },
};

export const cta = {
  eyebrow: { en: "Plan your visit", mr: "तुमची भेट ठरवा" },
  title: { en: "Talk to the centre before you come", mr: "येण्यापूर्वी केंद्राशी बोला" },
  body: {
    en: "Tell us your pregnancy week and your doctor's advice. We will tell you which test suits that stage and what to bring.",
    mr: "तुमचा गर्भावस्थेचा आठवडा व डॉक्टरांचा सल्ला सांगा. त्या टप्प्याला कोणती तपासणी योग्य आहे व काय आणायचे ते आम्ही सांगू.",
  },
  steps: [
    { title: { en: "Call or message", mr: "फोन किंवा संदेश" }, body: { en: "Share your week of pregnancy.", mr: "तुमचा गर्भावस्थेचा आठवडा सांगा." } },
    { title: { en: "Get a time", mr: "वेळ ठरवा" }, body: { en: "We confirm a slot and the test.", mr: "आम्ही वेळ व तपासणी निश्चित करतो." } },
    { title: { en: "Come prepared", mr: "तयारीने या" }, body: { en: "Bring reports and photo ID.", mr: "अहवाल व फोटो ओळखपत्र आणा." } },
  ],
  call: { en: "Call", mr: "फोन करा" },
  whatsapp: { en: "WhatsApp", mr: "व्हॉट्सॲप" },
  visit: { en: "Visit", mr: "भेट द्या" },
  mail: { en: "Email", mr: "ई-मेल" },
  tapToCall: { en: "Tap a number to call", mr: "फोन करण्यासाठी क्रमांकावर दाबा" },
  waNote: { en: "Messages are read during centre hours. For urgent problems do not wait for a reply.", mr: "संदेश केंद्राच्या वेळेत वाचले जातात. तातडीच्या त्रासासाठी उत्तराची वाट पाहू नका." },
  checklistTitle: { en: "Keep ready", mr: "तयार ठेवा" },
  checklist: [
    { en: "Weeks of pregnancy", mr: "गर्भावस्थेचे आठवडे" },
    { en: "Doctor's advice or referral", mr: "डॉक्टरांचा सल्ला किंवा चिठ्ठी" },
    { en: "Earlier scan and blood reports", mr: "आधीचे सोनोग्राफी व रक्त अहवाल" },
  ],
};

export const floating = {
  whatsapp: { en: "Chat on WhatsApp", mr: "व्हॉट्सॲपवर संपर्क करा" },
  call: { en: "Call the centre", mr: "केंद्राला फोन करा" },
  map: { en: "Open the map", mr: "नकाशा उघडा" },
  message: {
    en: "Hello, I would like to know about an appointment at Latur Fetal Medicine Centre.",
    mr: "नमस्कार, मला लातूर फिटल मेडिसिन सेन्टर येथील भेटीच्या वेळेविषयी माहिती हवी आहे.",
  },
  group: { en: "Quick contact", mr: "जलद संपर्क" },
};

export const footer = {
  about: {
    en: "Fetal medicine, advanced ultrasonography, genetic studies, fetal procedures and newborn care in Latur.",
    mr: "लातूरमध्ये गर्भ वैद्यकशास्त्र, प्रगत सोनोग्राफी, जनुकीय तपासण्या, गर्भासंबंधी प्रक्रिया व नवजात शिशूंची काळजी.",
  },
  visit: { en: "Visit us", mr: "आम्हाला भेटा" },
  top: { en: "Back to top", mr: "वर जा" },
  designedBy: { en: "Designed and developed by", mr: "रचना व निर्मिती" },
  devTagline: { en: "Websites, software and digital solutions", mr: "वेबसाइट, सॉफ्टवेअर व डिजिटल सेवा" },
  devVisit: { en: "Visit codewinxitsolution.com", mr: "codewinxitsolution.com ला भेट द्या" },
  legal: { en: "Legal", mr: "कायदेशीर" },
};

export const doctorsExtra = {
  togetherTitle: { en: "Before birth and after birth, in one place", mr: "जन्मापूर्वी व जन्मानंतर, एकाच ठिकाणी" },
  togetherBody: {
    en: "The two doctors work in different fields. Families can ask questions about the baby in the womb and, later, about the newborn without changing centre.",
    mr: "दोन्ही डॉक्टर वेगवेगळ्या क्षेत्रांत काम करतात. गर्भातील बाळाविषयी आणि नंतर नवजात शिशूविषयी कुटुंबांना केंद्र न बदलता प्रश्न विचारता येतात.",
  },
  steps: [
    { title: { en: "Scans and screening", mr: "स्कॅन व स्क्रीनिंग" }, body: { en: "Dr. Padmavati examines the baby with ultrasound and explains the findings.", mr: "डॉ. पद्मावती सोनोग्राफीने बाळाची तपासणी करून निष्कर्ष समजावतात." } },
    { title: { en: "Planning with your obstetrician", mr: "प्रसूती तज्ज्ञांसोबत नियोजन" }, body: { en: "Findings are shared so delivery can be planned with the doctor treating you.", mr: "प्रसूतीचे नियोजन करता यावे म्हणून निष्कर्ष तुमच्यावर उपचार करणाऱ्या डॉक्टरांना कळवले जातात." } },
    { title: { en: "The newborn", mr: "नवजात शिशू" }, body: { en: "Dr. Pramod looks after newborn and child health after delivery.", mr: "प्रसूतीनंतर डॉ. प्रमोद नवजात शिशू व बालकांच्या आरोग्याची काळजी घेतात." } },
  ],
  photoTitle: { en: "Doctor photographs", mr: "डॉक्टरांची छायाचित्रे" },
  pathTitle: { en: "Training and qualifications", mr: "प्रशिक्षण व पात्रता" },
  questionsTitle: { en: "Before you consult", mr: "सल्ला घेण्यापूर्वी" },
  questions: [
    { q: { en: "Do I need a referral?", mr: "चिठ्ठी आवश्यक आहे का?" }, a: { en: "A referral from your treating doctor helps, because it tells us why the test is advised. Please call if you do not have one.", mr: "उपचार करणाऱ्या डॉक्टरांची चिठ्ठी उपयुक्त असते कारण तपासणी का सुचवली ते त्यातून कळते. नसल्यास कृपया फोन करा." } },
    { q: { en: "Can my family come in with me?", mr: "कुटुंबातील व्यक्ती सोबत येऊ शकते का?" }, a: { en: "A family member is welcome for counselling. Please ask when you book about the examination room.", mr: "समुपदेशनासाठी कुटुंबातील व्यक्तीचे स्वागत आहे. तपासणी कक्षाविषयी वेळ ठरवताना विचारा." } },
    { q: { en: "Will you tell me the sex of the baby?", mr: "बाळाचे लिंग सांगितले जाईल का?" }, a: { en: "No. Sex determination is prohibited by law and is never done at the centre.", mr: "नाही. गर्भलिंग निदान कायद्याने प्रतिबंधित आहे व केंद्रात कधीही केले जात नाही." } },
  ],
};

export const aboutExtra = {
  offerTitle: { en: "What the centre offers", mr: "केंद्रात काय उपलब्ध आहे" },
  offerBody: { en: "Services fall into three groups. Each one is explained on its own page.", mr: "सेवांचे तीन गट आहेत. प्रत्येक सेवेची माहिती तिच्या स्वतंत्र पानावर आहे." },
  servicesCount: { en: "{n} services", mr: "{n} सेवा" },
  milestonesTitle: { en: "The centre at a glance", mr: "केंद्र एका दृष्टिक्षेपात" },
  milestones: [
    { k: { en: "2022", mr: "२०२२" }, title: { en: "Centre established", mr: "केंद्राची स्थापना" }, body: { en: "Opened at Mitra Nagar, Latur, to bring fetal medicine and advanced ultrasonography together.", mr: "गर्भ वैद्यकशास्त्र व प्रगत सोनोग्राफी एकत्र आणण्यासाठी मित्र नगर, लातूर येथे सुरू झाले." } },
    { k: { en: "2", mr: "२" }, title: { en: "Consultants", mr: "तज्ज्ञ डॉक्टर" }, body: { en: "One in maternal and fetal medicine, one in paediatrics and neonatology.", mr: "एक माता व गर्भ वैद्यकशास्त्रातील, एक बालरोग व नवजात शिशु क्षेत्रातील." } },
    { k: { en: "21", mr: "२१" }, title: { en: "Scans, procedures and clinics", mr: "स्कॅन, प्रक्रिया व क्लिनिक" }, body: { en: "From the first screening scan to newborn care.", mr: "पहिल्या स्क्रीनिंग स्कॅनपासून नवजात शिशूच्या काळजीपर्यंत." } },
    { k: { en: "2", mr: "२" }, title: { en: "Languages", mr: "भाषा" }, body: { en: "This website is available in English and Marathi.", mr: "हे संकेतस्थळ इंग्रजी व मराठीत उपलब्ध आहे." } },
  ],
  lawTitle: { en: "Law, consent and privacy", mr: "कायदा, संमती व गोपनीयता" },
  law: [
    { title: { en: "PC-PNDT Act", mr: "पीसीपीएनडीटी कायदा" }, body: { en: "The Act is followed in every examination. Sex determination is prohibited and is never done.", mr: "प्रत्येक तपासणीत कायद्याचे पालन केले जाते. गर्भलिंग निदान प्रतिबंधित आहे व कधीही केले जात नाही." } },
    { title: { en: "Written consent", mr: "लेखी संमती" }, body: { en: "Procedures are done only after counselling and written consent.", mr: "समुपदेशन व लेखी संमतीनंतरच प्रक्रिया केल्या जातात." } },
    { title: { en: "Confidential records", mr: "गोपनीय नोंदी" }, body: { en: "Your reports and personal details are kept confidential.", mr: "तुमचे अहवाल व वैयक्तिक माहिती गोपनीय ठेवली जाते." } },
    { title: { en: "Honest information", mr: "प्रामाणिक माहिती" }, body: { en: "This website follows the National Medical Commission's rules on advertising by doctors: factual information only.", mr: "हे संकेतस्थळ डॉक्टरांच्या जाहिरातीबाबत राष्ट्रीय वैद्यकीय आयोगाचे नियम पाळते: फक्त तथ्यात्मक माहिती." } },
  ],
};

export const contactExtra = {
  waysTitle: { en: "Ways to reach us", mr: "संपर्काचे मार्ग" },
  faqTitle: { en: "Before you visit", mr: "भेटीपूर्वी" },
};

export const serviceExtra = {
  askTitle: { en: "Questions you may want to ask", mr: "विचारण्यासारखे प्रश्न" },
  ask: {
    scans: [
      { en: "Why is this scan advised at this stage?", mr: "या टप्प्यावर हा स्कॅन का सुचवला आहे?" },
      { en: "What can this scan find, and what can it miss?", mr: "या स्कॅनमध्ये काय आढळू शकते व काय चुकू शकते?" },
      { en: "If something unusual is seen, what happens next?", mr: "काही वेगळे दिसल्यास पुढे काय होते?" },
      { en: "When will I get the report?", mr: "अहवाल केव्हा मिळेल?" },
    ],
    procedures: [
      { en: "Why is this procedure advised for me?", mr: "ही प्रक्रिया माझ्यासाठी का सुचवली आहे?" },
      { en: "What are the risks, and what are the alternatives?", mr: "जोखीम काय आहे व पर्याय कोणते?" },
      { en: "How should I rest and what warning signs should I watch for?", mr: "विश्रांती कशी घ्यावी व कोणती लक्षणे पाहावीत?" },
      { en: "When will the result come and who will explain it?", mr: "निकाल केव्हा येईल व तो कोण समजावेल?" },
    ],
    clinics: [
      { en: "What should I bring for the first visit?", mr: "पहिल्या भेटीला काय आणावे?" },
      { en: "Which tests may be advised and why?", mr: "कोणत्या तपासण्या सुचवल्या जाऊ शकतात व का?" },
      { en: "How will my treating doctor be kept informed?", mr: "माझ्या उपचार करणाऱ्या डॉक्टरांना कसे कळवले जाईल?" },
      { en: "When should I come back for follow-up?", mr: "पाठपुराव्यासाठी केव्हा यावे?" },
    ],
  } as Record<"scans" | "procedures" | "clinics", L[]>,
  sameWeeksTitle: { en: "Also around these weeks", mr: "याच आठवड्यांदरम्यान" },
};
