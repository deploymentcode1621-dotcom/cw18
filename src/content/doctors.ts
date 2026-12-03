import type { L } from "@/i18n/config";

export type Doctor = {
  id: string;
  initials: string;
  name: L;
  /** Degrees. NMC guidelines allow recognised qualifications only. */
  qualifications: string;
  /** Training certificates, listed separately from degrees. */
  certificates: L[];
  education: L[];
  role: L;
  focus: L[];
  fmfId?: string;
  /** Medical council registration number. Hidden while empty. */
  registrationNo: string;
  /** Optional photo path inside /public. NMC clause 9.2 bars promotional use of a doctor's photo. */
  photo: string;
  /** Short factual introduction. */
  bio: L;
  /** Titles of papers as listed on the centre's existing website. Journal details to be added by the doctor. */
  publications: L[];
};

export const doctors: Doctor[] = [
  {
    id: "padmavati",
    initials: "PT",
    name: { en: "Dr. Padmavati Biyani Toshniwal", mr: "डॉ. पद्मावती बियाणी तोष्णीवाल", kn: "ಡಾ. ಪದ್ಮಾವತಿ ಬಿಯಾನಿ ತೋಷ್ಣಿವಾಲ್" },
    qualifications: "MBBS, DNB (OBGY)",
    certificates: [
      { en: "Diploma in Fetal and Maternal Medicine", mr: "फिटल व मॅटर्नल मेडिसिन पदविका", kn: "ಫೀಟಲ್ ಮತ್ತು ಮೆಟರ್ನಲ್ ಮೆಡಿಸಿನ್ ಡಿಪ್ಲೊಮಾ" },
      { en: "FMF, ICOG and UKSH certified", mr: "एफएमएफ, आयसीओजी व यूकेएसएच प्रमाणित", kn: "ಎಫ್‌ಎಂಎಫ್, ಐಸಿಒಜಿ ಮತ್ತು ಯುಕೆಎಸ್‌ಹೆಚ್ ಪ್ರಮಾಣೀಕೃತ" },
    ],
    education: [
      { en: "MBBS: MIT Medical College, Latur", mr: "एमबीबीएस: एमआयटी वैद्यकीय महाविद्यालय, लातूर", kn: "ಎಂಬಿಬಿಎಸ್: ಎಂಐಟಿ ವೈದ್ಯಕೀಯ ಕಾಲೇಜು, ಲಾತೂರ್" },
      { en: "DNB (Obstetrics and Gynaecology): Jehangir Hospital, Pune", mr: "डीएनबी (प्रसूती व स्त्रीरोग): जहांगीर रुग्णालय, पुणे", kn: "ಡಿಎನ್‌ಬಿ (ಪ್ರಸೂತಿ ಮತ್ತು ಸ್ತ್ರೀರೋಗ): ಜಹಾಂಗೀರ್ ಆಸ್ಪತ್ರೆ, ಪುಣೆ" },
    ],
    role: { en: "Consultant in Maternal and Fetal Medicine", mr: "माता व गर्भ वैद्यकशास्त्र सल्लागार", kn: "ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯ ಸಲಹೆಗಾರರು" },
    focus: [
      { en: "Fetal medicine and advanced ultrasonography", mr: "गर्भ वैद्यकशास्त्र व प्रगत सोनोग्राफी", kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಮತ್ತು ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿ" },
      { en: "Invasive fetal procedures", mr: "गर्भासंबंधी इन्व्हेसिव्ह प्रक्रिया", kn: "ಭ್ರೂಣದ ಇನ್‌ವೇಸಿವ್ ಪ್ರಕ್ರಿಯೆಗಳು" },
      { en: "High-risk pregnancy", mr: "अतिजोखमीची गर्भावस्था", kn: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆ" },
    ],
    fmfId: "231603",
    registrationNo: "",
    photo: "/images/doctors/dr-padmavati.jpg",
    bio: {
      en: "Founder of the centre. Works in maternal and fetal medicine, with training in fetal and maternal medicine certified by FMF, ICOG and UKSH.",
      mr: "केंद्राच्या संस्थापिका. माता व गर्भ वैद्यकशास्त्रात कार्यरत; एफएमएफ, आयसीओजी व यूकेएसएच प्रमाणित फिटल व मॅटर्नल मेडिसिन प्रशिक्षण.",
      kn: "ಕೇಂದ್ರದ ಸ್ಥಾಪಕರು. ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯ ಕ್ಷೇತ್ರದಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಾರೆ; ಎಫ್‌ಎಂಎಫ್, ಐಸಿಒಜಿ ಮತ್ತು ಯುಕೆಎಸ್‌ಹೆಚ್ ಪ್ರಮಾಣೀಕೃತ ಫೀಟಲ್ ಮತ್ತು ಮೆಟರ್ನಲ್ ಮೆಡಿಸಿನ್ ತರಬೇತಿ ಪಡೆದಿದ್ದಾರೆ.",
    },
    publications: [
      { en: "Hyperplacentosis and its association with IUGR", mr: "हायपरप्लॅसेंटोसिस व त्याचा आययूजीआरशी संबंध", kn: "ಹೈಪರ್‌ಪ್ಲಾಸೆಂಟೋಸಿಸ್ ಮತ್ತು ಅದರ ಐಯುಜಿಆರ್‌ನೊಂದಿಗಿನ ಸಂಬಂಧ" },
      { en: "A scorecard for suspecting an underlying genetic disorder", mr: "अंतर्निहित जनुकीय विकाराची शंका घेण्यासाठी स्कोअरकार्ड", kn: "ಆಧಾರವಾಗಿರುವ ಆನುವಂಶಿಕ ಅಸ್ವಸ್ಥತೆಯ ಶಂಕೆಗೆ ಸ್ಕೋರ್‌ಕಾರ್ಡ್" },
    ],
  },
  {
    id: "pramod",
    initials: "TP",
    name: { en: "Dr. Pramod Uttamlal Toshniwal", mr: "डॉ. प्रमोद उत्तमलाल तोष्णीवाल", kn: "ಡಾ. ಪ್ರಮೋದ್ ಉತ್ತಮ್‌ಲಾಲ್ ತೋಷ್ಣಿವಾಲ್" },
    qualifications: "MBBS, MD (Paediatrics)",
    certificates: [],
    education: [
      { en: "Medical graduation: Odessa State National Medical College, Odessa", mr: "वैद्यकीय पदवी: ओडेसा स्टेट नॅशनल मेडिकल कॉलेज, ओडेसा", kn: "ವೈದ್ಯಕೀಯ ಪದವಿ: ಒಡೆಸ್ಸಾ ಸ್ಟೇಟ್ ನ್ಯಾಷನಲ್ ಮೆಡಿಕಲ್ ಕಾಲೇಜು, ಒಡೆಸ್ಸಾ" },
      { en: "MD (Paediatrics): Pondicherry Institute of Medical Sciences", mr: "एमडी (बालरोग): पाँडिचेरी इन्स्टिट्यूट ऑफ मेडिकल सायन्सेस", kn: "ಎಂಡಿ (ಮಕ್ಕಳ ವೈದ್ಯಕೀಯ): ಪಾಂಡಿಚೇರಿ ಇನ್ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಮೆಡಿಕಲ್ ಸೈನ್ಸಸ್" },
    ],
    role: { en: "Consultant Paediatrician and Neonatologist", mr: "बालरोग व नवजात शिशु तज्ज्ञ सल्लागार", kn: "ಮಕ್ಕಳ ತಜ್ಞರು ಮತ್ತು ನವಜಾತ ಶಿಶು ತಜ್ಞರು (ಸಲಹೆಗಾರರು)" },
    focus: [
      { en: "Paediatric care", mr: "बालकांची वैद्यकीय काळजी", kn: "ಮಕ್ಕಳ ಆರೈಕೆ" },
      { en: "Newborn (neonatal) care", mr: "नवजात शिशूंची काळजी", kn: "ನವಜಾತ ಶಿಶುಗಳ (ನಿಯೋನೇಟಲ್) ಆರೈಕೆ" },
    ],
    registrationNo: "",
    photo: "/images/doctors/dr-pramod.jpg",
    bio: {
      en: "Consultant paediatrician and neonatologist who looks after the health of newborns and children.",
      mr: "बालरोग व नवजात शिशु तज्ज्ञ; नवजात शिशू व बालकांच्या आरोग्याची काळजी घेतात.",
      kn: "ನವಜಾತ ಶಿಶುಗಳು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯವನ್ನು ನೋಡಿಕೊಳ್ಳುವ ಮಕ್ಕಳ ತಜ್ಞರು ಮತ್ತು ನವಜಾತ ಶಿಶು ತಜ್ಞರು.",
    },
    publications: [
      { en: "Anti-A and Anti-B antibody titres in A or B blood group babies born to O group mothers, and their role in neonatal hyperbilirubinaemia", mr: "ओ रक्तगटाच्या मातांच्या ए किंवा बी रक्तगटाच्या बाळांमधील अँटी-ए व अँटी-बी प्रतिपिंड पातळी आणि नवजात कावीळमधील त्यांची भूमिका", kn: "ಒ ರಕ್ತಗುಂಪಿನ ತಾಯಂದಿರಿಗೆ ಜನಿಸಿದ ಎ ಅಥವಾ ಬಿ ರಕ್ತಗುಂಪಿನ ಶಿಶುಗಳಲ್ಲಿ ಆಂಟಿ-ಎ ಮತ್ತು ಆಂಟಿ-ಬಿ ಪ್ರತಿಕಾಯ ಮಟ್ಟಗಳು ಮತ್ತು ನವಜಾತ ಕಾಮಾಲೆಯಲ್ಲಿ ಅವುಗಳ ಪಾತ್ರ" },
      { en: "A case series on small c antigen and its association with hyperbilirubinaemia", mr: "स्मॉल सी प्रतिजन व कावीळ यांच्या संबंधावर रुग्णमालिका अभ्यास", kn: "ಸಣ್ಣ ಸಿ ಆಂಟಿಜನ್ ಮತ್ತು ಕಾಮಾಲೆಯೊಂದಿಗಿನ ಅದರ ಸಂಬಂಧದ ಕುರಿತು ಪ್ರಕರಣ ಸರಣಿ" },
    ],
  },
];
