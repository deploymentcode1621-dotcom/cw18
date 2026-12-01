import type { L } from "@/i18n/config";

/**
 * Centre details, copied from the printed patient folder.
 * Fields left as "" are hidden on the website. Fill them only with verified values.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.laturfetalmedicinecentre.in").replace(/\/$/, ""),
  name: { en: "Latur Fetal Medicine Centre", mr: "लातूर फिटल मेडिसिन सेन्टर" } as L,
  tagline: { en: "Care begins before birth", mr: "काळजी जन्माआधीपासून सुरू होते" } as L,
  address: {
    en: "Near Mitra Nagar Post Office, next to Shamrao Patil Vidyalay, Mitra Nagar, Khori Galli, Latur 413512",
    mr: "मित्र नगर पोस्ट ऑफिसजवळ, शामराव पाटील विद्यालयाशेजारी, मित्र नगर, खोरी गल्ली, लातूर ४१३५१२",
  } as L,
  postalCode: "413512",
  phones: [
    { display: "74986 11324", tel: "+917498611324" },
    { display: "98600 02422", tel: "+919860002422" },
    { display: "02382 242245", tel: "+912382242245" },
  ],
  email: "laturfetalmedicinecentre@gmail.com",
  mapQuery: "Latur Fetal Medicine Centre, Mitra Nagar, Khori Galli, Latur 413512",

  /* ---------- Please confirm with the centre ---------- */
  /** Example: { en: "Mon–Sat, 10:00 AM – 6:00 PM", mr: "सोम–शनि, सकाळी १० ते सायं. ६" } */
  hours: { en: "", mr: "" } as L,
  /** 10-digit WhatsApp number with country code, digits only, e.g. "91XXXXXXXXXX" */
  whatsapp: "",
  /** PC-PNDT registration number of the centre */
  pcpndtRegNo: "",
};
