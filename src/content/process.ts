import type { L } from "@/i18n/config";
import type { CategoryId } from "./services";

type Step = { title: L; body: L };

/** What usually happens, shown on each service page according to its category. */
export const processSteps: Record<CategoryId, Step[]> = {
  scans: [
    { title: { en: "Review", mr: "आढावा", kn: "ಪರಿಶೀಲನೆ" }, body: { en: "Your referral, dates and earlier reports are checked.", mr: "डॉक्टरांची चिठ्ठी, तारखा व आधीचे अहवाल तपासले जातात.", kn: "ನಿಮ್ಮ ರೆಫರಲ್, ದಿನಾಂಕಗಳು ಮತ್ತು ಹಿಂದಿನ ವರದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ." } },
    { title: { en: "Scan", mr: "स्कॅन", kn: "ಸ್ಕ್ಯಾನ್" }, body: { en: "Gel is applied and a probe is moved over the skin. Some scans are done internally.", mr: "जेल लावून त्वचेवर प्रोब फिरवला जातो. काही स्कॅन अंतर्गत पद्धतीने केले जातात.", kn: "ಜೆಲ್ ಹಚ್ಚಿ ಚರ್ಮದ ಮೇಲೆ ಪ್ರೋಬ್ ಅನ್ನು ಚಲಿಸಲಾಗುತ್ತದೆ. ಕೆಲವು ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ಆಂತರಿಕವಾಗಿ ಮಾಡಲಾಗುತ್ತದೆ." } },
    { title: { en: "Measurements", mr: "मोजमाप", kn: "ಅಳತೆಗಳು" }, body: { en: "Images and measurements are recorded. The baby's position affects the time needed.", mr: "प्रतिमा व मोजमाप नोंदवले जातात. बाळाच्या स्थितीनुसार वेळ कमी-जास्त लागू शकतो.", kn: "ಚಿತ್ರಗಳು ಮತ್ತು ಅಳತೆಗಳನ್ನು ದಾಖಲಿಸಲಾಗುತ್ತದೆ. ಮಗುವಿನ ಸ್ಥಾನವು ಬೇಕಾಗುವ ಸಮಯದ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ." } },
    { title: { en: "Report", mr: "अहवाल", kn: "ವರದಿ" }, body: { en: "Findings and the limits of the scan are explained.", mr: "निष्कर्ष व स्कॅनच्या मर्यादा समजावल्या जातात.", kn: "ಸಂಶೋಧನೆಗಳು ಮತ್ತು ಸ್ಕ್ಯಾನ್‌ನ ಮಿತಿಗಳನ್ನು ವಿವರಿಸಲಾಗುತ್ತದೆ." } },
  ],
  procedures: [
    { title: { en: "Counselling", mr: "समुपदेशन", kn: "ಸಮಾಲೋಚನೆ" }, body: { en: "The reason, risks, limits and alternatives are discussed.", mr: "कारण, जोखीम, मर्यादा व पर्यायांवर चर्चा होते.", kn: "ಕಾರಣ, ಅಪಾಯಗಳು, ಮಿತಿಗಳು ಮತ್ತು ಪರ್ಯಾಯಗಳನ್ನು ಚರ್ಚಿಸಲಾಗುತ್ತದೆ." } },
    { title: { en: "Consent and checks", mr: "संमती व तपासण्या", kn: "ಒಪ್ಪಿಗೆ ಮತ್ತು ಪರಿಶೀಲನೆಗಳು" }, body: { en: "Written consent, legal forms, blood group and required tests are completed.", mr: "लेखी संमती, कायदेशीर अर्ज, रक्तगट व आवश्यक तपासण्या पूर्ण केल्या जातात.", kn: "ಲಿಖಿತ ಒಪ್ಪಿಗೆ, ಕಾನೂನು ಫಾರ್ಮ್‌ಗಳು, ರಕ್ತದ ಗುಂಪು ಮತ್ತು ಅಗತ್ಯ ಪರೀಕ್ಷೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಲಾಗುತ್ತದೆ." } },
    { title: { en: "Procedure", mr: "प्रक्रिया", kn: "ಪ್ರಕ್ರಿಯೆ" }, body: { en: "It is carried out under continuous ultrasound guidance with sterile precautions.", mr: "निर्जंतुक काळजी घेऊन सतत सोनोग्राफीच्या मार्गदर्शनाखाली केली जाते.", kn: "ನಿರಂತರ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಸ್ವಚ್ಛತೆಯ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳೊಂದಿಗೆ ನಡೆಸಲಾಗುತ್ತದೆ." } },
    { title: { en: "Aftercare", mr: "नंतरची काळजी", kn: "ನಂತರದ ಆರೈಕೆ" }, body: { en: "Warning signs, rest advice, Rh protection if needed and follow-up are explained.", mr: "धोक्याची लक्षणे, विश्रांती, गरज असल्यास आरएच संरक्षण व पाठपुरावा समजावला जातो.", kn: "ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳು, ವಿಶ್ರಾಂತಿಯ ಸಲಹೆ, ಅಗತ್ಯವಿದ್ದರೆ ಆರ್‌ಎಚ್ ರಕ್ಷಣೆ ಮತ್ತು ಅನುಸರಣೆಯನ್ನು ವಿವರಿಸಲಾಗುತ್ತದೆ." } },
  ],
  clinics: [
    { title: { en: "History", mr: "पूर्वइतिहास", kn: "ಇತಿಹಾಸ" }, body: { en: "Medical, pregnancy and family history are noted.", mr: "वैद्यकीय, गर्भावस्था व कौटुंबिक इतिहास नोंदवला जातो.", kn: "ವೈದ್ಯಕೀಯ, ಗರ್ಭಾವಸ್ಥೆ ಮತ್ತು ಕುಟುಂಬದ ಇತಿಹಾಸವನ್ನು ದಾಖಲಿಸಲಾಗುತ್ತದೆ." } },
    { title: { en: "Assessment", mr: "मूल्यांकन", kn: "ಮೌಲ್ಯಮಾಪನ" }, body: { en: "Reports are reviewed and any further examination is advised.", mr: "अहवाल पाहून आवश्यक पुढील तपासणी सुचवली जाते.", kn: "ವರದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ ಹೆಚ್ಚಿನ ಪರೀಕ್ಷೆಯನ್ನು ಸೂಚಿಸಲಾಗುತ್ತದೆ." } },
    { title: { en: "Discussion", mr: "चर्चा", kn: "ಚರ್ಚೆ" }, body: { en: "Findings and options are explained, with time for questions.", mr: "निष्कर्ष व पर्याय समजावले जातात; प्रश्नांसाठी वेळ दिला जातो.", kn: "ಸಂಶೋಧನೆಗಳು ಮತ್ತು ಆಯ್ಕೆಗಳನ್ನು ವಿವರಿಸಲಾಗುತ್ತದೆ, ಪ್ರಶ್ನೆಗಳಿಗೆ ಸಮಯವಿರುತ್ತದೆ." } },
    { title: { en: "Plan", mr: "नियोजन", kn: "ಯೋಜನೆ" }, body: { en: "A follow-up plan is agreed and shared with your treating doctor as needed.", mr: "पाठपुरावा ठरवला जातो व गरजेनुसार उपचार करणाऱ्या डॉक्टरांना कळवला जातो.", kn: "ಅನುಸರಣಾ ಯೋಜನೆಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲಾಗುತ್ತದೆ ಮತ್ತು ಅಗತ್ಯವಿದ್ದಂತೆ ನಿಮ್ಮ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ." } },
  ],
};
