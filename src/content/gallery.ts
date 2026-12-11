import type { L } from "@/i18n/config";

/**
 * Photos of the centre. Files live in /public/images/gallery.
 * To add a photo: save it there (about 1600px on the long side) and add a line below.
 */

export type GalleryCategory = "building" | "reception" | "consult" | "scan" | "care";

export type GalleryPhoto = {
  id: string;
  category: GalleryCategory;
  width: number;
  height: number;
  caption: L;
};

export const galleryText = {
  title: { en: "Gallery", mr: "छायाचित्रे", kn: "ಚಿತ್ರಸಂಪುಟ" },
  seoTitle: { en: "Photo gallery of the centre", mr: "केंद्राची छायाचित्रे", kn: "ಕೇಂದ್ರದ ಚಿತ್ರಸಂಪುಟ" },
  intro: {
    en: "A look inside Latur Fetal Medicine Centre: the building, the reception and waiting area, the consultation and scan rooms, and the team who will greet you.",
    mr: "लातूर फिटल मेडिसिन सेन्टरची एक झलक: इमारत, स्वागत कक्ष व प्रतीक्षा कक्ष, सल्ला व स्कॅन कक्ष आणि तुमचे स्वागत करणारी आमची टीम.",
    kn: "ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್‌ನ ಒಳನೋಟ: ಕಟ್ಟಡ, ಸ್ವಾಗತ ಮತ್ತು ಕಾಯುವ ಸ್ಥಳ, ಸಮಾಲೋಚನೆ ಮತ್ತು ಸ್ಕ್ಯಾನ್ ಕೊಠಡಿಗಳು ಹಾಗೂ ನಿಮ್ಮನ್ನು ಸ್ವಾಗತಿಸುವ ತಂಡ.",
  },
  homeTitle: { en: "Inside our centre", mr: "आमच्या केंद्रात एक फेरफटका", kn: "ನಮ್ಮ ಕೇಂದ್ರದ ಒಳಗೆ" },
  homeBody: {
    en: "Clean, calm rooms designed so that you feel at ease from the moment you walk in.",
    mr: "स्वच्छ व शांत कक्ष, जेणेकरून आत आल्या क्षणापासून तुम्हाला निश्चिंत वाटेल.",
    kn: "ಒಳಗೆ ಕಾಲಿಟ್ಟ ಕ್ಷಣದಿಂದಲೇ ನೀವು ನಿರಾಳವಾಗಿರುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಿದ ಸ್ವಚ್ಛ, ಶಾಂತ ಕೊಠಡಿಗಳು.",
  },
  viewAll: { en: "View full gallery", mr: "सर्व छायाचित्रे पहा", kn: "ಎಲ್ಲ ಚಿತ್ರಗಳನ್ನು ನೋಡಿ" },
  all: { en: "All", mr: "सर्व", kn: "ಎಲ್ಲ" },
  photos: { en: "{n} photos", mr: "{n} छायाचित्रे", kn: "{n} ಚಿತ್ರಗಳು" },
  open: { en: "Open photo: {caption}", mr: "छायाचित्र उघडा: {caption}", kn: "ಚಿತ್ರ ತೆರೆಯಿರಿ: {caption}" },
  close: { en: "Close", mr: "बंद करा", kn: "ಮುಚ್ಚಿ" },
  prev: { en: "Previous photo", mr: "मागील छायाचित्र", kn: "ಹಿಂದಿನ ಚಿತ್ರ" },
  next: { en: "Next photo", mr: "पुढील छायाचित्र", kn: "ಮುಂದಿನ ಚಿತ್ರ" },
  filter: { en: "Filter photos", mr: "छायाचित्रे निवडा", kn: "ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ" },
  aboutTitle: { en: "A calm space for every visit", mr: "प्रत्येक भेटीसाठी शांत वातावरण", kn: "ಪ್ರತಿ ಭೇಟಿಗೂ ಶಾಂತ ವಾತಾವರಣ" },
  aboutBody: {
    en: "From the front desk to the scan room, every space at the centre is kept clean, private and comfortable for mothers and families.",
    mr: "स्वागत कक्षापासून स्कॅन कक्षापर्यंत, केंद्रातील प्रत्येक जागा माता व कुटुंबियांसाठी स्वच्छ, खाजगी व आरामदायी ठेवली जाते.",
    kn: "ಸ್ವಾಗತ ಮೇಜಿನಿಂದ ಸ್ಕ್ಯಾನ್ ಕೊಠಡಿಯವರೆಗೆ, ಕೇಂದ್ರದ ಪ್ರತಿಯೊಂದು ಸ್ಥಳವನ್ನೂ ತಾಯಂದಿರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗಾಗಿ ಸ್ವಚ್ಛ, ಖಾಸಗಿ ಮತ್ತು ಆರಾಮದಾಯಕವಾಗಿ ಇರಿಸಲಾಗಿದೆ.",
  },
  findUsPhoto: { en: "Look for this entrance and signboard", mr: "हे प्रवेशद्वार व फलक शोधा", kn: "ಈ ಪ್ರವೇಶದ್ವಾರ ಮತ್ತು ನಾಮಫಲಕವನ್ನು ಗುರುತಿಸಿ" },
};

export const galleryCategories: { id: GalleryCategory; title: L }[] = [
  { id: "building", title: { en: "Our building", mr: "आमची इमारत", kn: "ನಮ್ಮ ಕಟ್ಟಡ" } },
  { id: "reception", title: { en: "Reception & waiting", mr: "स्वागत व प्रतीक्षा कक्ष", kn: "ಸ್ವಾಗತ ಮತ್ತು ಕಾಯುವ ಸ್ಥಳ" } },
  { id: "consult", title: { en: "Consultation rooms", mr: "सल्ला कक्ष", kn: "ಸಮಾಲೋಚನಾ ಕೊಠಡಿಗಳು" } },
  { id: "scan", title: { en: "Scan & examination", mr: "स्कॅन व तपासणी कक्ष", kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಪರೀಕ್ಷಾ ಕೊಠಡಿ" } },
  { id: "care", title: { en: "Pharmacy & team", mr: "औषधालय व टीम", kn: "ಔಷಧಾಲಯ ಮತ್ತು ತಂಡ" } },
];

const P = 1067;
const W = 1600;
const tall = { width: P, height: W };
const wide = { width: W, height: P };

export const gallery: GalleryPhoto[] = [
  // Building
  { id: "building-front", category: "building", ...tall, caption: { en: "The centre's building", mr: "केंद्राची इमारत", kn: "ಕೇಂದ್ರದ ಕಟ್ಟಡ" } },
  { id: "building-entrance", category: "building", ...tall, caption: { en: "Main entrance", mr: "मुख्य प्रवेशद्वार", kn: "ಮುಖ್ಯ ಪ್ರವೇಶದ್ವಾರ" } },
  { id: "building-signboard", category: "building", ...tall, caption: { en: "Signboard at the gate", mr: "प्रवेशद्वारावरील फलक", kn: "ದ್ವಾರದಲ್ಲಿನ ನಾಮಫಲಕ" } },
  { id: "building-street", category: "building", ...tall, caption: { en: "View from the street", mr: "रस्त्यावरून दिसणारे दृश्य", kn: "ರಸ್ತೆಯಿಂದ ಕಾಣುವ ನೋಟ" } },
  { id: "entrance-staircase", category: "building", ...tall, caption: { en: "Staircase to the centre", mr: "केंद्राकडे जाणारा जिना", kn: "ಕೇಂದ್ರಕ್ಕೆ ಹೋಗುವ ಮೆಟ್ಟಿಲು" } },
  { id: "clinic-entry", category: "building", ...tall, caption: { en: "Entry to the centre", mr: "केंद्राचे प्रवेशद्वार", kn: "ಕೇಂದ್ರದ ಪ್ರವೇಶ" } },
  // Reception and waiting
  { id: "reception-desk", category: "reception", ...wide, caption: { en: "Reception desk", mr: "स्वागत कक्ष", kn: "ಸ್ವಾಗತ ಮೇಜು" } },
  { id: "reception-wide", category: "reception", ...wide, caption: { en: "Reception and enquiry", mr: "स्वागत व चौकशी", kn: "ಸ್ವಾಗತ ಮತ್ತು ವಿಚಾರಣೆ" } },
  { id: "front-desk", category: "reception", ...tall, caption: { en: "Front desk", mr: "नोंदणी कक्ष", kn: "ನೋಂದಣಿ ಮೇಜು" } },
  { id: "waiting-area", category: "reception", ...wide, caption: { en: "Waiting area", mr: "प्रतीक्षा कक्ष", kn: "ಕಾಯುವ ಸ್ಥಳ" } },
  { id: "waiting-lounge", category: "reception", ...wide, caption: { en: "Waiting lounge", mr: "प्रतीक्षा दालन", kn: "ಕಾಯುವ ಕೋಣೆ" } },
  { id: "waiting-bench", category: "reception", ...wide, caption: { en: "Seating for families", mr: "कुटुंबियांसाठी बैठक व्यवस्था", kn: "ಕುಟುಂಬಗಳಿಗೆ ಆಸನ ವ್ಯವಸ್ಥೆ" } },
  { id: "logo-glass", category: "reception", ...tall, caption: { en: "Our emblem: care begins before birth", mr: "आमचे बोधचिन्ह: काळजी जन्मापूर्वीच सुरू होते", kn: "ನಮ್ಮ ಲಾಂಛನ: ಆರೈಕೆ ಜನನಕ್ಕೂ ಮುನ್ನವೇ ಆರಂಭ" } },
  { id: "corridor", category: "reception", ...tall, caption: { en: "Corridor to the rooms", mr: "कक्षांकडे जाणारा मार्ग", kn: "ಕೊಠಡಿಗಳಿಗೆ ಹೋಗುವ ಹಜಾರ" } },
  { id: "corridor-long", category: "reception", ...tall, caption: { en: "Bright, wide corridor", mr: "प्रशस्त व प्रकाशमान मार्ग", kn: "ವಿಶಾಲ, ಬೆಳಕಿನ ಹಜಾರ" } },
  { id: "shrine-niche", category: "reception", ...tall, caption: { en: "Shrine at the entrance", mr: "प्रवेशाजवळील देवघर", kn: "ಪ್ರವೇಶದ ಬಳಿಯ ದೇವರ ಗೂಡು" } },
  // Consultation
  { id: "doctor-cabin", category: "consult", ...tall, caption: { en: "Doctor's consultation cabin", mr: "डॉक्टरांचा सल्ला कक्ष", kn: "ವೈದ್ಯರ ಸಮಾಲೋಚನಾ ಕೊಠಡಿ" } },
  { id: "doctor-room-door", category: "consult", ...tall, caption: { en: "Consultant's room", mr: "तज्ज्ञांचा कक्ष", kn: "ತಜ್ಞರ ಕೊಠಡಿ" } },
  { id: "doctor-nameplate", category: "consult", ...wide, caption: { en: "Dr. Padmavati Biyani, Fetal Medicine Consultant", mr: "डॉ. पद्मावती बियाणी, फिटल मेडिसिन तज्ज्ञ", kn: "ಡಾ. ಪದ್ಮಾವತಿ ಬಿಯಾನಿ, ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ತಜ್ಞೆ" } },
  { id: "counselling-lounge", category: "consult", ...tall, caption: { en: "Counselling lounge", mr: "समुपदेशन दालन", kn: "ಆಪ್ತಸಲಹಾ ಕೋಣೆ" } },
  { id: "counselling-room", category: "consult", ...tall, caption: { en: "Counselling room", mr: "समुपदेशन कक्ष", kn: "ಆಪ್ತಸಲಹಾ ಕೊಠಡಿ" } },
  { id: "counselling-desk", category: "consult", ...tall, caption: { en: "Consultation desk", mr: "सल्ला टेबल", kn: "ಸಮಾಲೋಚನಾ ಮೇಜು" } },
  { id: "counselling-seating", category: "consult", ...tall, caption: { en: "Seating for couples", mr: "जोडप्यांसाठी बैठक", kn: "ದಂಪತಿಗಳಿಗೆ ಆಸನ" } },
  { id: "counselling-view", category: "consult", ...tall, caption: { en: "A private, quiet room", mr: "खाजगी व शांत कक्ष", kn: "ಖಾಸಗಿ, ಶಾಂತ ಕೊಠಡಿ" } },
  // Scan and examination
  { id: "ultrasound-room", category: "scan", ...tall, caption: { en: "Ultrasound scan room", mr: "सोनोग्राफी कक्ष", kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಸ್ಕ್ಯಾನ್ ಕೊಠಡಿ" } },
  { id: "ultrasound-room-door", category: "scan", ...tall, caption: { en: "Ultrasound room entrance", mr: "सोनोग्राफी कक्षाचे प्रवेशद्वार", kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಕೊಠಡಿಯ ಪ್ರವೇಶ" } },
  { id: "scan-workstation", category: "scan", ...tall, caption: { en: "Reporting workstation", mr: "अहवाल तयार करण्याची जागा", kn: "ವರದಿ ತಯಾರಿಕಾ ಸ್ಥಳ" } },
  { id: "scan-room-wide", category: "scan", ...tall, caption: { en: "Scan and reporting room", mr: "स्कॅन व अहवाल कक्ष", kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ವರದಿ ಕೊಠಡಿ" } },
  { id: "examination-room", category: "scan", ...tall, caption: { en: "Examination room", mr: "तपासणी कक्ष", kn: "ಪರೀಕ್ಷಾ ಕೊಠಡಿ" } },
  { id: "examination-bed", category: "scan", ...tall, caption: { en: "Examination bed", mr: "तपासणीचा बेड", kn: "ಪರೀಕ್ಷಾ ಹಾಸಿಗೆ" } },
  { id: "procedure-room", category: "scan", ...tall, caption: { en: "Procedure room", mr: "प्रक्रिया कक्ष", kn: "ಪ್ರಕ್ರಿಯಾ ಕೊಠಡಿ" } },
  { id: "recovery-room", category: "scan", ...tall, caption: { en: "Rest and recovery room", mr: "विश्रांती कक्ष", kn: "ವಿಶ್ರಾಂತಿ ಕೊಠಡಿ" } },
  // Pharmacy and team
  { id: "pharmacy-counter", category: "care", ...tall, caption: { en: "Pharmacy counter", mr: "औषधालय काउंटर", kn: "ಔಷಧಾಲಯ ಕೌಂಟರ್" } },
  { id: "pharmacy-desk", category: "care", ...tall, caption: { en: "In-house pharmacy", mr: "केंद्रातील औषधालय", kn: "ಕೇಂದ್ರದೊಳಗಿನ ಔಷಧಾಲಯ" } },
  { id: "pharmacy-door", category: "care", ...tall, caption: { en: "Pharmacy entrance", mr: "औषधालयाचे प्रवेशद्वार", kn: "ಔಷಧಾಲಯದ ಪ್ರವೇಶ" } },
  { id: "team-front-office", category: "care", ...tall, caption: { en: "Our front-office team", mr: "आमची कार्यालयीन टीम", kn: "ನಮ್ಮ ಕಚೇರಿ ತಂಡ" } },
  { id: "team-records", category: "care", ...wide, caption: { en: "Keeping your records in order", mr: "तुमच्या नोंदी व्यवस्थित ठेवताना", kn: "ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಕ್ರಮವಾಗಿ ಇಡುತ್ತಿರುವುದು" } },
  { id: "records-desk", category: "care", ...wide, caption: { en: "Records and reports desk", mr: "नोंदी व अहवाल कक्ष", kn: "ದಾಖಲೆ ಮತ್ತು ವರದಿ ಮೇಜು" } },
  { id: "diploma-fetal-medicine", category: "care", ...wide, caption: { en: "Diploma in Maternal-Fetal Medicine", mr: "मॅटर्नल-फिटल मेडिसिन पदविका", kn: "ಮ್ಯಾಟರ್ನಲ್-ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಡಿಪ್ಲೊಮಾ" } },
  { id: "certificates-wall", category: "care", ...wide, caption: { en: "Training and registration certificates", mr: "प्रशिक्षण व नोंदणी प्रमाणपत्रे", kn: "ತರಬೇತಿ ಮತ್ತು ನೋಂದಣಿ ಪ್ರಮಾಣಪತ್ರಗಳು" } },
];

export const photo = (id: string) => {
  const p = gallery.find((g) => g.id === id);
  if (!p) throw new Error(`Unknown gallery photo: ${id}`);
  return p;
};

export const photoSrc = (id: string) => `/images/gallery/${id}.jpg`;

/** Photos shown on the home page preview, in order. */
export const homeGalleryIds = ["reception-desk", "ultrasound-room", "counselling-lounge", "building-front", "doctor-cabin"];
