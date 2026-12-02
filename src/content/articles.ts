import type { L } from "@/i18n/config";

export type Visual = "inheritance" | "nt" | "compare";

export type Article = {
  slug: string;
  topic: L;
  title: L;
  summary: L;
  visual?: Visual;
  sections: { id: string; heading: L; body?: L; list?: L[] }[];
  /** Service slugs for further reading. */
  related: string[];
};

export const articles: Article[] = [
  {
    slug: "amniocentesis-and-cvs",
    topic: { en: "Prenatal diagnosis", mr: "प्रसूतिपूर्व निदान" },
    title: { en: "Amniocentesis and CVS: how they differ", mr: "अ‍ॅम्निओसेन्टेसिस व सीव्हीएस: फरक काय" },
    summary: { en: "Two tests that can check the baby's genes or chromosomes during pregnancy.", mr: "गर्भावस्थेत बाळाची जनुके किंवा गुणसूत्रे तपासू शकणाऱ्या दोन तपासण्या." },
    visual: "compare",
    related: ["amniocentesis", "chorionic-villus-biopsy", "genetic-clinic"],
    sections: [
      { id: "what", heading: { en: "What these tests do", mr: "या तपासण्या काय करतात" }, body: { en: "Both collect a small sample that carries the baby's genetic information. Amniocentesis takes fluid from around the baby. CVS takes tissue from the placenta. A laboratory then looks for the specific conditions agreed during counselling.", mr: "दोन्हींमध्ये बाळाची जनुकीय माहिती असलेला लहान नमुना घेतला जातो. अ‍ॅम्निओसेन्टेसिसमध्ये बाळाभोवतीचे पाणी, तर सीव्हीएसमध्ये वारेतील ऊती घेतल्या जातात. नंतर समुपदेशनात ठरलेले विकार प्रयोगशाळेत तपासले जातात." } },
      { id: "why", heading: { en: "Why a doctor may suggest one", mr: "डॉक्टर या तपासणीचा सल्ला का देतात" }, list: [
        { en: "A screening test shows a higher chance of a chromosomal condition", mr: "स्क्रीनिंगमध्ये गुणसूत्रीय विकाराची शक्यता जास्त आल्यास" },
        { en: "Both parents carry an inherited condition", mr: "दोन्ही पालक आनुवंशिक विकाराचे वाहक असल्यास" },
        { en: "A previous child had a genetic condition", mr: "आधीच्या अपत्याला जनुकीय विकार असल्यास" },
        { en: "An ultrasound finding needs a genetic explanation", mr: "सोनोग्राफीतील निष्कर्षाचे जनुकीय कारण शोधायचे असल्यास" },
      ] },
      { id: "risk", heading: { en: "Risks and limits", mr: "जोखीम व मर्यादा" }, body: { en: "Both are invasive and carry a small risk of miscarriage, bleeding, leaking fluid or infection. A normal result covers only what was tested. Ask for the risk figure that applies to you before deciding. Having the test is your choice.", mr: "दोन्ही तपासण्या शरीरात सुई घालून केल्या जातात; गर्भपात, रक्तस्राव, पाणी जाणे किंवा संसर्गाची थोडी जोखीम असते. सामान्य अहवाल फक्त तपासलेल्या बाबींपुरताच असतो. निर्णयापूर्वी तुमच्या बाबतीतील जोखीम विचारा. तपासणी करायची की नाही हा तुमचा निर्णय आहे." } },
      { id: "after", heading: { en: "Call your doctor after the test if", mr: "तपासणीनंतर डॉक्टरांना त्वरित कळवा" }, list: [
        { en: "You have fever or chills", mr: "ताप किंवा थंडी वाजत असल्यास" },
        { en: "There is bleeding or fluid leaking", mr: "रक्तस्राव किंवा पाणी जात असल्यास" },
        { en: "You have persistent or severe abdominal pain", mr: "पोटात सतत किंवा तीव्र वेदना होत असल्यास" },
      ] },
    ],
  },
  {
    slug: "thalassaemia-and-sickle-cell",
    topic: { en: "Inherited conditions", mr: "आनुवंशिक विकार" },
    title: { en: "Thalassaemia and sickle cell disease", mr: "थॅलेसेमिया व सिकल सेल आजार" },
    summary: { en: "How these blood disorders pass in families and why carrier testing matters.", mr: "हे रक्तविकार कुटुंबात कसे पुढे जातात आणि वाहक तपासणी का महत्त्वाची आहे." },
    visual: "inheritance",
    related: ["genetic-clinic", "chorionic-villus-biopsy", "amniocentesis"],
    sections: [
      { id: "what", heading: { en: "Two conditions of haemoglobin", mr: "हिमोग्लोबिनचे दोन विकार" }, body: { en: "Haemoglobin carries oxygen in red blood cells. In thalassaemia the body makes too little of it. In sickle cell disease the haemoglobin is altered, so red cells can become stiff and curved and block small blood vessels.", mr: "लाल रक्तपेशींतील हिमोग्लोबिन ऑक्सिजन वाहते. थॅलेसेमियामध्ये ते कमी तयार होते. सिकल सेल आजारात हिमोग्लोबिन बदललेले असल्याने पेशी ताठर व वक्र होऊन बारीक रक्तवाहिन्या अडवू शकतात." } },
      { id: "carrier", heading: { en: "Carriers usually feel well", mr: "वाहक सहसा निरोगी असतात" }, body: { en: "A carrier has one changed gene and one usual gene. Many people do not know they are carriers until they are tested. A blood count with haemoglobin analysis is commonly used, ideally before pregnancy or early in it. Partners should be tested if one is a carrier.", mr: "वाहकामध्ये एक बदललेले व एक सामान्य जनुक असते. तपासणी होईपर्यंत अनेकांना हे माहीत नसते. रक्त तपासणी व हिमोग्लोबिन विश्लेषण सहसा गर्भधारणेपूर्वी किंवा सुरुवातीला केले जाते. एक जोडीदार वाहक असल्यास दुसऱ्याचीही तपासणी करावी." } },
      { id: "test", heading: { en: "If both parents are carriers", mr: "दोन्ही पालक वाहक असल्यास" }, body: { en: "Genetic counselling explains the chances for each pregnancy. CVS or amniocentesis can test whether the baby has inherited the condition. Planning early leaves more time for these options.", mr: "प्रत्येक गर्भावस्थेतील शक्यता जनुकीय समुपदेशनात समजावली जाते. बाळाला विकार वारशाने मिळाला आहे का हे सीव्हीएस किंवा अ‍ॅम्निओसेन्टेसिसने तपासता येते. लवकर नियोजन केल्यास या पर्यायांसाठी अधिक वेळ मिळतो." } },
      { id: "care", heading: { en: "Care for an affected person", mr: "बाधित व्यक्तीची काळजी" }, body: { en: "Treatment depends on the type and severity. It may include regular transfusions, medicines to remove excess iron, hydroxyurea in sickle cell disease, infection prevention and, in selected cases, stem cell transplant. A blood specialist guides this care.", mr: "उपचार प्रकार व तीव्रतेनुसार ठरतात. नियमित रक्त संक्रमण, अतिरिक्त लोह काढणारी औषधे, सिकल सेल आजारात हायड्रॉक्सीयुरिया, संसर्ग प्रतिबंध आणि निवडक प्रकरणांत स्टेम सेल प्रत्यारोपण यांचा समावेश होऊ शकतो. रक्तरोग तज्ज्ञ मार्गदर्शन करतात." } },
    ],
  },
  {
    slug: "raised-nt-scan",
    topic: { en: "First trimester", mr: "पहिली तिमाही" },
    title: { en: "A raised NT result: what it means", mr: "एनटी माप वाढलेले आल्यास त्याचा अर्थ" },
    summary: { en: "A raised measurement signals a need to look further. It is not a diagnosis.", mr: "वाढलेले माप पुढील तपासणीची गरज दर्शवते. ते निदान नाही." },
    visual: "nt",
    related: ["nt-scan-dual-marker", "fetal-echocardiography", "genetic-clinic"],
    sections: [
      { id: "what", heading: { en: "What is measured", mr: "काय मोजले जाते" }, body: { en: "Nuchal translucency is a thin layer of fluid at the back of the baby's neck. It is measured between 11 weeks and 13 weeks 6 days, and is read against the baby's length.", mr: "बाळाच्या मानेमागील द्रवाचा पातळ थर म्हणजे न्युकल ट्रान्सल्युसन्सी. ११ आठवडे ते १३ आठवडे ६ दिवसांत त्याचे माप घेऊन बाळाच्या लांबीच्या तुलनेत पाहिले जाते." } },
      { id: "means", heading: { en: "What a higher value can be linked to", mr: "जास्त माप कशाशी संबंधित असू शकते" }, list: [
        { en: "Chromosomal conditions such as Down syndrome", mr: "डाऊन सिंड्रोमसारखे गुणसूत्रीय विकार" },
        { en: "Heart conditions", mr: "हृदयविकार" },
        { en: "Some other structural or genetic conditions", mr: "इतर काही रचनात्मक किंवा जनुकीय विकार" },
        { en: "No problem at all: many such babies are healthy, depending on the measurement and later findings", mr: "कोणताही विकार नसणे: माप व पुढील निष्कर्षांनुसार अशी अनेक बाळे निरोगी असतात" },
      ] },
      { id: "next", heading: { en: "Possible next steps", mr: "पुढील संभाव्य पावले" }, list: [
        { en: "Genetic counselling", mr: "जनुकीय समुपदेशन" },
        { en: "Blood screening such as NIPT, which is still a screening test", mr: "एनआयपीटीसारखी रक्त स्क्रीनिंग; हीसुद्धा स्क्रीनिंग तपासणीच आहे" },
        { en: "CVS or amniocentesis for diagnosis", mr: "निदानासाठी सीव्हीएस किंवा अ‍ॅम्निओसेन्टेसिस" },
        { en: "Detailed anomaly scan and fetal echocardiography later", mr: "नंतर सविस्तर अ‍ॅनोमली स्कॅन व फिटल इकोकार्डिओग्राफी" },
      ] },
      { id: "feel", heading: { en: "Take your questions with you", mr: "तुमचे प्रश्न सोबत घेऊन या" }, body: { en: "Waiting for results can be stressful. Write down your questions, bring a family member if you wish, and ask what each test can and cannot tell you.", mr: "अहवालाची वाट पाहणे तणावाचे असू शकते. प्रश्न लिहून ठेवा, हवे असल्यास कुटुंबीयांना सोबत आणा आणि प्रत्येक तपासणीतून काय समजते व काय समजत नाही ते विचारा." } },
    ],
  },
  {
    slug: "genetic-ultrasound",
    topic: { en: "Second trimester", mr: "दुसरी तिमाही" },
    title: { en: "Genetic ultrasound explained", mr: "जेनेटिक सोनोग्राफी समजून घ्या" },
    summary: { en: "A focused scan for signs that may suggest a genetic condition.", mr: "जनुकीय विकार सूचित करू शकणाऱ्या खुणांसाठी केला जाणारा विशेष स्कॅन." },
    related: ["genetic-sonogram", "anomaly-scan", "genetic-clinic"],
    sections: [
      { id: "what", heading: { en: "How it differs from a routine scan", mr: "नियमित स्कॅनपेक्षा वेगळेपण" }, body: { en: "Along with the usual structures, the doctor looks for specific markers such as certain measurements of limbs and features of the heart, face or kidneys. It is commonly done between 18 and 22 weeks.", mr: "नेहमीच्या अवयवरचनेसोबत हातपायांची विशिष्ट मापे आणि हृदय, चेहरा किंवा मूत्रपिंडाची वैशिष्ट्ये यांसारख्या खुणा पाहिल्या जातात. हा स्कॅन सहसा १८ ते २२ आठवड्यांत होतो." } },
      { id: "who", heading: { en: "When it may be advised", mr: "सल्ला केव्हा दिला जातो" }, list: [
        { en: "Higher maternal age", mr: "आईचे वय जास्त असणे" },
        { en: "A higher-risk screening result", mr: "स्क्रीनिंगमध्ये जास्त जोखीम" },
        { en: "A genetic condition in the family or an earlier pregnancy", mr: "कुटुंबात किंवा आधीच्या गर्भावस्थेत जनुकीय विकार" },
      ] },
      { id: "limit", heading: { en: "Important limits", mr: "महत्त्वाच्या मर्यादा" }, body: { en: "A marker can be seen in a healthy baby, and a baby with a genetic condition may show no marker. The scan cannot confirm a diagnosis. It never includes disclosure of the baby's sex.", mr: "निरोगी बाळातही एखादी खूण दिसू शकते आणि जनुकीय विकार असलेल्या बाळात खूण न दिसणेही शक्य आहे. या स्कॅनने निदान निश्चित होत नाही. बाळाचे लिंग कधीही सांगितले जात नाही." } },
    ],
  },
  {
    slug: "recurrent-pregnancy-loss",
    topic: { en: "Before the next pregnancy", mr: "पुढील गर्भधारणेपूर्वी" },
    title: { en: "Repeated pregnancy loss", mr: "वारंवार होणारा गर्भपात" },
    summary: { en: "Possible causes, the tests that may be advised, and why support matters.", mr: "संभाव्य कारणे, सुचवल्या जाऊ शकणाऱ्या तपासण्या आणि आधाराचे महत्त्व." },
    related: ["genetic-clinic", "gynaec-scan", "fetal-clinic"],
    sections: [
      { id: "what", heading: { en: "When to seek assessment", mr: "तपासणी केव्हा करावी" }, body: { en: "Doctors commonly advise assessment after two or more pregnancy losses. It is not your fault, and in many couples no single cause is found.", mr: "दोन किंवा अधिक गर्भपात झाल्यास डॉक्टर सहसा तपासणीचा सल्ला देतात. यात तुमचा दोष नाही आणि अनेक दाम्पत्यांत कोणतेही एक कारण सापडत नाही." } },
      { id: "causes", heading: { en: "Possible factors", mr: "संभाव्य कारणे" }, list: [
        { en: "Chromosome changes in the pregnancy or in a parent", mr: "गर्भातील किंवा पालकातील गुणसूत्रीय बदल" },
        { en: "Differences in the shape of the uterus, or fibroids", mr: "गर्भाशयाच्या आकारातील फरक किंवा गाठी" },
        { en: "Thyroid disease or poorly controlled diabetes", mr: "थायरॉईडचा आजार किंवा अनियंत्रित मधुमेह" },
        { en: "Antiphospholipid syndrome", mr: "अँटीफॉस्फोलिपिड सिंड्रोम" },
      ] },
      { id: "next", heading: { en: "What helps", mr: "काय उपयोगी ठरते" }, body: { en: "Treatment depends on what the tests show, so do not start medicines on your own. Plan the next pregnancy with your doctor. Counselling and family support can help with grief and worry.", mr: "उपचार तपासणीच्या निष्कर्षांवर अवलंबून असतात; त्यामुळे स्वतःहून औषधे सुरू करू नका. पुढील गर्भधारणेचे नियोजन डॉक्टरांसोबत करा. दुःख व काळजीसाठी समुपदेशन आणि कुटुंबाचा आधार उपयोगी ठरतो." } },
    ],
  },
  {
    slug: "female-infertility",
    topic: { en: "Women's health", mr: "महिला आरोग्य" },
    title: { en: "Difficulty conceiving in women", mr: "महिलांमधील गर्भधारणेतील अडचण" },
    summary: { en: "When to ask for help, common causes and how they are checked.", mr: "मदत केव्हा घ्यावी, सामान्य कारणे आणि त्यांची तपासणी." },
    related: ["gynaec-scan", "genetic-clinic"],
    sections: [
      { id: "when", heading: { en: "When to consult", mr: "सल्ला केव्हा घ्यावा" }, body: { en: "Consult after 12 months of regular unprotected intercourse without pregnancy, or after 6 months if the woman is over 35. Consult earlier if periods are very irregular or there is a known condition. Causes may involve either partner or both, so both should be assessed.", mr: "संरक्षणाशिवाय नियमित संबंध ठेवूनही १२ महिन्यांत गर्भधारणा न झाल्यास, किंवा महिलेचे वय ३५ पेक्षा जास्त असल्यास ६ महिन्यांनंतर सल्ला घ्या. पाळी खूप अनियमित असल्यास किंवा ज्ञात आजार असल्यास लवकर सल्ला घ्या. कारण कोणत्याही एका किंवा दोघांमध्ये असू शकते, म्हणून दोघांची तपासणी करावी." } },
      { id: "causes", heading: { en: "Common causes in women", mr: "महिलांमधील सामान्य कारणे" }, list: [
        { en: "Irregular ovulation, including polycystic ovary syndrome", mr: "पीसीओएससह अनियमित बीजोत्सर्जन" },
        { en: "Thyroid disorders", mr: "थायरॉईडचे विकार" },
        { en: "Blocked or damaged fallopian tubes", mr: "बंद किंवा इजा झालेल्या गर्भनलिका" },
        { en: "Endometriosis, fibroids or polyps", mr: "एंडोमेट्रिओसिस, गाठी किंवा पॉलिप" },
        { en: "Age-related decline in egg number and quality", mr: "वयानुसार बीजांची संख्या व गुणवत्ता कमी होणे" },
      ] },
      { id: "tests", heading: { en: "How it is checked", mr: "तपासणी कशी होते" }, body: { en: "Assessment may include history, hormone blood tests, ultrasound, a tube patency test and, in selected cases, laparoscopy. Treatment is chosen according to the cause.", mr: "तपासणीत पूर्वइतिहास, हार्मोन रक्त तपासण्या, सोनोग्राफी, गर्भनलिका तपासणी आणि निवडक प्रकरणांत लॅप्रोस्कोपी यांचा समावेश होऊ शकतो. कारणानुसार उपचार ठरतात." } },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const library = {
  seo: {
    title: { en: "Pregnancy & Genetics Health Library", mr: "गर्भावस्था व जनुकीय आरोग्य माहिती" },
    description: { en: "Plain-language articles on amniocentesis, CVS, thalassaemia, sickle cell disease, NT scan, pregnancy loss and infertility.", mr: "अ‍ॅम्निओसेन्टेसिस, सीव्हीएस, थॅलेसेमिया, सिकल सेल, एनटी स्कॅन, गर्भपात व वंध्यत्व यांवरील सोप्या भाषेतील लेख." },
  },
  title: { en: "Health library", mr: "आरोग्य माहिती" },
  intro: { en: "Plain-language reading for public awareness.", mr: "जनजागृतीसाठी सोप्या भाषेतील माहिती." },
  read: { en: "Read article", mr: "लेख वाचा" },
  inThis: { en: "In this article", mr: "या लेखात" },
  related: { en: "Related information", mr: "संबंधित माहिती" },
  education: { en: "Educational information only. Speak to a qualified doctor about your own situation.", mr: "ही केवळ शैक्षणिक माहिती आहे. तुमच्या परिस्थितीविषयी पात्र डॉक्टरांशी बोला." },
};

export const visuals = {
  compare: {
    title: { en: "Side by side", mr: "तुलना" },
    columns: [{ en: "Point", mr: "मुद्दा" }, { en: "CVS", mr: "सीव्हीएस" }, { en: "Amniocentesis", mr: "अ‍ॅम्निओसेन्टेसिस" }],
    rows: [
      { id: "when", cells: [{ en: "Usual timing", mr: "सहसा वेळ" }, { en: "About 11–14 weeks", mr: "सुमारे ११–१४ आठवडे" }, { en: "From about 15–16 weeks", mr: "सुमारे १५–१६ आठवड्यांनंतर" }] },
      { id: "sample", cells: [{ en: "Sample", mr: "नमुना" }, { en: "Placental tissue", mr: "वारेतील ऊती" }, { en: "Amniotic fluid", mr: "गर्भजल" }] },
      { id: "route", cells: [{ en: "Route", mr: "मार्ग" }, { en: "Through abdomen or cervix", mr: "पोटातून किंवा गर्भाशयमुखातून" }, { en: "Through abdomen", mr: "पोटातून" }] },
    ],
  },
  inheritance: {
    title: { en: "Chance in each pregnancy when both parents are carriers", mr: "दोन्ही पालक वाहक असल्यास प्रत्येक गर्भावस्थेतील शक्यता" },
    parts: [
      { id: "none", value: { en: "25%", mr: "२५%" }, label: { en: "Does not inherit the changed gene", mr: "बदललेले जनुक मिळत नाही" } },
      { id: "carrier", value: { en: "50%", mr: "५०%" }, label: { en: "Carrier, usually well", mr: "वाहक, सहसा निरोगी" } },
      { id: "affected", value: { en: "25%", mr: "२५%" }, label: { en: "Inherits the condition", mr: "विकार वारशाने मिळतो" } },
    ],
  },
  nt: {
    title: { en: "How an NT value is commonly read", mr: "एनटी माप सहसा कसे समजले जाते" },
    parts: [
      { id: "low", value: { en: "Below 2.5 mm", mr: "२.५ मिमी पेक्षा कमी" }, label: { en: "Usually within the expected range", mr: "सहसा अपेक्षित मर्यादेत" } },
      { id: "mid", value: { en: "2.5–3.5 mm", mr: "२.५–३.५ मिमी" }, label: { en: "Borderline: read with length and blood tests", mr: "सीमारेषेवर: लांबी व रक्त तपासणीसह विचार" } },
      { id: "high", value: { en: "Above 3.5 mm", mr: "३.५ मिमी पेक्षा जास्त" }, label: { en: "Raised: further testing is usually discussed", mr: "वाढलेले: सहसा पुढील तपासणीवर चर्चा" } },
    ],
    note: { en: "Cut-offs vary with the baby's length. Only your doctor can interpret your report.", mr: "बाळाच्या लांबीनुसार मर्यादा बदलतात. तुमच्या अहवालाचा अर्थ फक्त डॉक्टर सांगू शकतात." },
  },
};
