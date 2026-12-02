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
    name: { en: "Dr. Padmavati Biyani Toshniwal", mr: "डॉ. पद्मावती बियाणी तोष्णीवाल" },
    qualifications: "MBBS, DNB (OBGY)",
    certificates: [
      { en: "Diploma in Fetal and Maternal Medicine", mr: "फिटल व मॅटर्नल मेडिसिन पदविका" },
      { en: "FMF, ICOG and UKSH certified", mr: "एफएमएफ, आयसीओजी व यूकेएसएच प्रमाणित" },
    ],
    education: [
      { en: "MBBS: MIT Medical College, Latur", mr: "एमबीबीएस: एमआयटी वैद्यकीय महाविद्यालय, लातूर" },
      { en: "DNB (Obstetrics and Gynaecology): Jehangir Hospital, Pune", mr: "डीएनबी (प्रसूती व स्त्रीरोग): जहांगीर रुग्णालय, पुणे" },
    ],
    role: { en: "Consultant in Maternal and Fetal Medicine", mr: "माता व गर्भ वैद्यकशास्त्र सल्लागार" },
    focus: [
      { en: "Fetal medicine and advanced ultrasonography", mr: "गर्भ वैद्यकशास्त्र व प्रगत सोनोग्राफी" },
      { en: "Invasive fetal procedures", mr: "गर्भासंबंधी इन्व्हेसिव्ह प्रक्रिया" },
      { en: "High-risk pregnancy", mr: "अतिजोखमीची गर्भावस्था" },
    ],
    fmfId: "231603",
    registrationNo: "",
    photo: "/images/doctors/dr-padmavati.jpg",
    bio: {
      en: "Founder of the centre. Works in maternal and fetal medicine, with training in fetal and maternal medicine certified by FMF, ICOG and UKSH.",
      mr: "केंद्राच्या संस्थापिका. माता व गर्भ वैद्यकशास्त्रात कार्यरत; एफएमएफ, आयसीओजी व यूकेएसएच प्रमाणित फिटल व मॅटर्नल मेडिसिन प्रशिक्षण.",
    },
    publications: [
      { en: "Hyperplacentosis and its association with IUGR", mr: "हायपरप्लॅसेंटोसिस व त्याचा आययूजीआरशी संबंध" },
      { en: "A scorecard for suspecting an underlying genetic disorder", mr: "अंतर्निहित जनुकीय विकाराची शंका घेण्यासाठी स्कोअरकार्ड" },
    ],
  },
  {
    id: "pramod",
    initials: "TP",
    name: { en: "Dr. Pramod Uttamlal Toshniwal", mr: "डॉ. प्रमोद उत्तमलाल तोष्णीवाल" },
    qualifications: "MBBS, MD (Paediatrics)",
    certificates: [],
    education: [
      { en: "Medical graduation: Odessa State National Medical College, Odessa", mr: "वैद्यकीय पदवी: ओडेसा स्टेट नॅशनल मेडिकल कॉलेज, ओडेसा" },
      { en: "MD (Paediatrics): Pondicherry Institute of Medical Sciences", mr: "एमडी (बालरोग): पाँडिचेरी इन्स्टिट्यूट ऑफ मेडिकल सायन्सेस" },
    ],
    role: { en: "Consultant Paediatrician and Neonatologist", mr: "बालरोग व नवजात शिशु तज्ज्ञ सल्लागार" },
    focus: [
      { en: "Paediatric care", mr: "बालकांची वैद्यकीय काळजी" },
      { en: "Newborn (neonatal) care", mr: "नवजात शिशूंची काळजी" },
    ],
    registrationNo: "",
    photo: "/images/doctors/dr-pramod.jpg",
    bio: {
      en: "Consultant paediatrician and neonatologist who looks after the health of newborns and children.",
      mr: "बालरोग व नवजात शिशु तज्ज्ञ; नवजात शिशू व बालकांच्या आरोग्याची काळजी घेतात.",
    },
    publications: [
      { en: "Anti-A and Anti-B antibody titres in A or B blood group babies born to O group mothers, and their role in neonatal hyperbilirubinaemia", mr: "ओ रक्तगटाच्या मातांच्या ए किंवा बी रक्तगटाच्या बाळांमधील अँटी-ए व अँटी-बी प्रतिपिंड पातळी आणि नवजात कावीळमधील त्यांची भूमिका" },
      { en: "A case series on small c antigen and its association with hyperbilirubinaemia", mr: "स्मॉल सी प्रतिजन व कावीळ यांच्या संबंधावर रुग्णमालिका अभ्यास" },
    ],
  },
];
