import type { L } from "@/i18n/config";

export const genetics = {
  seo: {
    title: { en: "Genetic Counselling & Studies in Latur", mr: "लातूरमध्ये जनुकीय समुपदेशन व तपासण्या" },
    description: { en: "Genetic counselling, in person and online: Down, Edwards and Patau syndromes, thalassaemia, sickle cell disease and single gene disorders.", mr: "प्रत्यक्ष व ऑनलाइन जनुकीय समुपदेशन: डाऊन, एडवर्ड्स व पटाऊ सिंड्रोम, थॅलेसेमिया, सिकल सेल आजार व एकल जनुक विकार." },
  },
  title: { en: "Genetic studies and counselling", mr: "जनुकीय तपासण्या व समुपदेशन" },
  intro: { en: "Understanding inherited and chromosomal conditions, before and during pregnancy.", mr: "आनुवंशिक व गुणसूत्रीय विकार गर्भधारणेपूर्वी व गर्भावस्थेत समजून घेणे." },
  modesTitle: { en: "Two ways to consult", mr: "सल्ला घेण्याचे दोन मार्ग" },
  modes: [
    { id: "visit", title: { en: "At the centre", mr: "केंद्रात प्रत्यक्ष" }, body: { en: "Bring family details and reports. Tests and scans can be planned after the discussion.", mr: "कुटुंबाची माहिती व अहवाल आणा. चर्चेनंतर तपासण्या व स्कॅनचे नियोजन करता येते." } },
    { id: "online", title: { en: "Online consultation", mr: "ऑनलाइन सल्ला" }, body: { en: "A remote session for discussing reports and family risk. Call to arrange. Some situations need a visit.", mr: "अहवाल व कौटुंबिक जोखमीवर दूरस्थ चर्चा. वेळ ठरवण्यासाठी फोन करा. काही बाबतीत प्रत्यक्ष भेट आवश्यक असते." } },
  ],
  conditionsTitle: { en: "Conditions discussed", mr: "ज्या विकारांवर चर्चा होते" },
  conditions: [
    { id: "down", tag: { en: "Trisomy 21", mr: "ट्रायसोमी २१" }, title: { en: "Down syndrome", mr: "डाऊन सिंड्रोम" }, body: { en: "Caused by an extra copy of chromosome 21. Screening estimates the chance; a diagnostic test can confirm it.", mr: "२१ व्या गुणसूत्राची अतिरिक्त प्रत असल्याने होतो. स्क्रीनिंगने शक्यतेचा अंदाज येतो; निदान तपासणीने खात्री करता येते." } },
    { id: "edwards", tag: { en: "Trisomy 18", mr: "ट्रायसोमी १८" }, title: { en: "Edwards syndrome", mr: "एडवर्ड्स सिंड्रोम" }, body: { en: "An extra chromosome 18, usually associated with serious effects on several organs.", mr: "१८ वे गुणसूत्र अतिरिक्त असणे; सहसा अनेक अवयवांवर गंभीर परिणाम होतो." } },
    { id: "patau", tag: { en: "Trisomy 13", mr: "ट्रायसोमी १३" }, title: { en: "Patau syndrome", mr: "पटाऊ सिंड्रोम" }, body: { en: "An extra chromosome 13, usually associated with serious effects on the brain, heart and other organs.", mr: "१३ वे गुणसूत्र अतिरिक्त असणे; सहसा मेंदू, हृदय व इतर अवयवांवर गंभीर परिणाम होतो." } },
    { id: "thal", tag: { en: "Inherited blood disorder", mr: "आनुवंशिक रक्तविकार" }, title: { en: "Thalassaemia", mr: "थॅलेसेमिया" }, body: { en: "Reduced haemoglobin production. Carriers are usually well and are found by a blood test.", mr: "हिमोग्लोबिन कमी तयार होते. वाहक सहसा निरोगी असतात व रक्त तपासणीतून ओळखले जातात." } },
    { id: "sickle", tag: { en: "Inherited blood disorder", mr: "आनुवंशिक रक्तविकार" }, title: { en: "Sickle cell disease", mr: "सिकल सेल आजार" }, body: { en: "Red blood cells change shape, which can cause pain, anaemia and organ damage.", mr: "लाल रक्तपेशींचा आकार बदलतो; त्यामुळे वेदना, रक्तक्षय व अवयवांना इजा होऊ शकते." } },
    { id: "single", tag: { en: "One gene", mr: "एक जनुक" }, title: { en: "Single gene disorders", mr: "एकल जनुक विकार" }, body: { en: "Conditions caused by a change in one gene. Testing is planned around the family's known diagnosis.", mr: "एका जनुकातील बदलामुळे होणारे विकार. कुटुंबातील ज्ञात निदानानुसार तपासणी ठरवली जाते." } },
  ],
  testsTitle: { en: "Screening and diagnosis are different", mr: "स्क्रीनिंग व निदान यात फरक आहे" },
  columns: [{ en: "Question", mr: "प्रश्न" }, { en: "Screening test", mr: "स्क्रीनिंग तपासणी" }, { en: "Diagnostic test", mr: "निदान तपासणी" }],
  rows: [
    { id: "tells", cells: [{ en: "What it tells", mr: "काय समजते" }, { en: "How likely a condition is", mr: "विकार असण्याची शक्यता" }, { en: "Whether the tested condition is present", mr: "तपासलेला विकार आहे की नाही" }] },
    { id: "examples", cells: [{ en: "Examples", mr: "उदाहरणे" }, { en: "NT scan with dual marker, NIPT", mr: "ड्युअल मार्करसह एनटी स्कॅन, एनआयपीटी" }, { en: "CVS, amniocentesis", mr: "सीव्हीएस, अ‍ॅम्निओसेन्टेसिस" }] },
    { id: "risk", cells: [{ en: "Procedure risk", mr: "प्रक्रियेची जोखीम" }, { en: "No needle enters the womb", mr: "गर्भाशयात सुई जात नाही" }, { en: "Small risk, including miscarriage", mr: "गर्भपातासह थोडी जोखीम" }] },
  ],
};
