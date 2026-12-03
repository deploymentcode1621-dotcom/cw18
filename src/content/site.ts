import type { L } from "@/i18n/config";

/**
 * Centre details from the printed patient folder and laturfetalmedicinecentre.in.
 * Fields left as "" are hidden on the website. Fill them only with verified values.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://laturfetalmedicinecentre.in").replace(/\/$/, ""),
  name: { en: "Latur Fetal Medicine Centre", mr: "लातूर फिटल मेडिसिन सेन्टर", kn: "ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್" } as L,
  tagline: { en: "Care begins before birth", mr: "काळजी जन्माआधीपासून सुरू होते", kn: "ಹುಟ್ಟುವ ಮೊದಲೇ ಆರೈಕೆ ಆರಂಭ" } as L,
  address: {
    en: "Near Mitra Nagar Post Office, next to Shamrao Patil Vidyalay, Mitra Nagar, Khori Galli, Latur 413512",
    mr: "मित्र नगर पोस्ट ऑफिसजवळ, शामराव पाटील विद्यालयाशेजारी, मित्र नगर, खोरी गल्ली, लातूर ४१३५१२",
    kn: "ಮಿತ್ರ ನಗರ ಅಂಚೆ ಕಚೇರಿಯ ಹತ್ತಿರ, ಶ್ಯಾಮರಾವ್ ಪಾಟೀಲ್ ವಿದ್ಯಾಲಯದ ಪಕ್ಕದಲ್ಲಿ, ಮಿತ್ರ ನಗರ, ಖೋರಿ ಗಲ್ಲಿ, ಲಾತೂರ್ ೪೧೩೫೧೨",
  } as L,
  postalCode: "413512",
  phones: [
    { display: "74986 11324", tel: "+917498611324" },
    { display: "98600 02422", tel: "+919860002422" },
    { display: "02382 242245", tel: "+912382242245" },
  ],
  email: "laturfetalmedicinecentre@gmail.com",
  established: 2022,
  mapLink: "https://maps.app.goo.gl/of2imthxPXzSn7Zr8",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.852127242635!2d76.56363257400669!3d18.399579972861197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x61d71f39190be689%3A0x84b1ee9c97597716!2sLatur%20Fetal%20Medicine%20Centre!5e0!3m2!1sen!2sin!4v1720875023337!5m2!1sen!2sin",
  social: [
    { name: "Facebook", url: "https://www.facebook.com/lfmcin" },
    { name: "Instagram", url: "https://www.instagram.com/lfmcin/" },
    { name: "YouTube", url: "https://www.youtube.com/@LaturFetalMedicineCentre" },
  ],

  /* ---------- Please confirm with the centre ---------- */
  hours: {
    en: "Monday to Saturday, 10:00 AM – 6:00 PM. Sunday closed.",
    mr: "सोमवार ते शनिवार, सकाळी १०:०० ते सायं. ६:००. रविवारी बंद.",
    kn: "ಸೋಮವಾರದಿಂದ ಶನಿವಾರ, ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ – ಸಂಜೆ ೬:೦೦. ಭಾನುವಾರ ರಜೆ.",
  } as L,
  /** Used by search engines. Keep in step with the line above. */
  openingHours: { opens: "10:00", closes: "18:00" },
  /** 10-digit WhatsApp number with country code, digits only, e.g. "91XXXXXXXXXX" */
  whatsapp: "",
  /** PC-PNDT registration number of the centre */
  pcpndtRegNo: "",
  /** Fill after a doctor has checked the website text, e.g. { by: "Dr. ...", date: "2026-12-01" } */
  review: { by: "", date: "" },
};
