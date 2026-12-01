import type { L } from "@/i18n/config";

export type Doctor = {
  id: string;
  initials: string;
  name: L;
  qualifications: string;
  role: L;
  focus: L[];
  fmfId?: string;
  /** Medical council registration number. Hidden while empty. */
  registrationNo: string;
  /** Optional photo path inside /public, e.g. "/images/dr-padmavati.jpg" */
  photo: string;
};

export const doctors: Doctor[] = [
  {
    id: "padmavati",
    initials: "PT",
    name: { en: "Dr. Padmavati Biyani Toshniwal", mr: "डॉ. पद्मावती बियाणी तोष्णीवाल" },
    qualifications: "MBBS, DNB (OBGY), FMF, ICOG, UKSH Certified",
    role: { en: "Consultant in Maternal and Fetal Medicine", mr: "माता व गर्भ वैद्यकशास्त्र सल्लागार" },
    focus: [
      { en: "Fetal medicine and advanced ultrasonography", mr: "गर्भ वैद्यकशास्त्र व प्रगत सोनोग्राफी" },
      { en: "Invasive fetal procedures", mr: "गर्भासंबंधी इन्व्हेसिव्ह प्रक्रिया" },
      { en: "High-risk pregnancy", mr: "अतिजोखमीची गर्भावस्था" },
    ],
    fmfId: "231603",
    registrationNo: "",
    photo: "",
  },
  {
    id: "pramod",
    initials: "TP",
    name: { en: "Dr. Pramod Toshniwal", mr: "डॉ. प्रमोद तोष्णीवाल" },
    qualifications: "MBBS, MD (Paediatrics)",
    role: { en: "Consultant Paediatrician and Neonatologist", mr: "बालरोग व नवजात शिशु तज्ज्ञ सल्लागार" },
    focus: [
      { en: "Paediatric care", mr: "बालकांची वैद्यकीय काळजी" },
      { en: "Newborn (neonatal) care", mr: "नवजात शिशूंची काळजी" },
    ],
    registrationNo: "",
    photo: "",
  },
];
