import type { L } from "@/i18n/config";
import type { CategoryId } from "./services";

type Step = { title: L; body: L };

/** What usually happens, shown on each service page according to its category. */
export const processSteps: Record<CategoryId, Step[]> = {
  scans: [
    { title: { en: "Review", mr: "आढावा" }, body: { en: "Your referral, dates and earlier reports are checked.", mr: "डॉक्टरांची चिठ्ठी, तारखा व आधीचे अहवाल तपासले जातात." } },
    { title: { en: "Scan", mr: "स्कॅन" }, body: { en: "Gel is applied and a probe is moved over the skin. Some scans are done internally.", mr: "जेल लावून त्वचेवर प्रोब फिरवला जातो. काही स्कॅन अंतर्गत पद्धतीने केले जातात." } },
    { title: { en: "Measurements", mr: "मोजमाप" }, body: { en: "Images and measurements are recorded. The baby's position affects the time needed.", mr: "प्रतिमा व मोजमाप नोंदवले जातात. बाळाच्या स्थितीनुसार वेळ कमी-जास्त लागू शकतो." } },
    { title: { en: "Report", mr: "अहवाल" }, body: { en: "Findings and the limits of the scan are explained.", mr: "निष्कर्ष व स्कॅनच्या मर्यादा समजावल्या जातात." } },
  ],
  procedures: [
    { title: { en: "Counselling", mr: "समुपदेशन" }, body: { en: "The reason, risks, limits and alternatives are discussed.", mr: "कारण, जोखीम, मर्यादा व पर्यायांवर चर्चा होते." } },
    { title: { en: "Consent and checks", mr: "संमती व तपासण्या" }, body: { en: "Written consent, legal forms, blood group and required tests are completed.", mr: "लेखी संमती, कायदेशीर अर्ज, रक्तगट व आवश्यक तपासण्या पूर्ण केल्या जातात." } },
    { title: { en: "Procedure", mr: "प्रक्रिया" }, body: { en: "It is carried out under continuous ultrasound guidance with sterile precautions.", mr: "निर्जंतुक काळजी घेऊन सतत सोनोग्राफीच्या मार्गदर्शनाखाली केली जाते." } },
    { title: { en: "Aftercare", mr: "नंतरची काळजी" }, body: { en: "Warning signs, rest advice, Rh protection if needed and follow-up are explained.", mr: "धोक्याची लक्षणे, विश्रांती, गरज असल्यास आरएच संरक्षण व पाठपुरावा समजावला जातो." } },
  ],
  clinics: [
    { title: { en: "History", mr: "पूर्वइतिहास" }, body: { en: "Medical, pregnancy and family history are noted.", mr: "वैद्यकीय, गर्भावस्था व कौटुंबिक इतिहास नोंदवला जातो." } },
    { title: { en: "Assessment", mr: "मूल्यांकन" }, body: { en: "Reports are reviewed and any further examination is advised.", mr: "अहवाल पाहून आवश्यक पुढील तपासणी सुचवली जाते." } },
    { title: { en: "Discussion", mr: "चर्चा" }, body: { en: "Findings and options are explained, with time for questions.", mr: "निष्कर्ष व पर्याय समजावले जातात; प्रश्नांसाठी वेळ दिला जातो." } },
    { title: { en: "Plan", mr: "नियोजन" }, body: { en: "A follow-up plan is agreed and shared with your treating doctor as needed.", mr: "पाठपुरावा ठरवला जातो व गरजेनुसार उपचार करणाऱ्या डॉक्टरांना कळवला जातो." } },
  ],
};
