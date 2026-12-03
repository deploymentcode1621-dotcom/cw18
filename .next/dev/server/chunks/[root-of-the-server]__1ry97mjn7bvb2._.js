module.exports=[(()=>{"use strict";return["[project]/src/app/manifest--route-entry.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GET"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/app/manifest--route-entry.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/manifest.ts [app-route] (ecmascript)");
}),"[project]/src/app/manifest--route-entry.js [app-route] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/manifest.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/metadata/resolve-route-data.js [app-route] (ecmascript)");
;
;
;
const contentType = "application/manifest+json";
const cacheControl = "public, max-age=0, must-revalidate";
const fileType = "manifest";
if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"] !== 'function') {
    throw new Error('Default export is missing in "./manifest.ts"');
}
async function GET() {
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
    const content = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveRouteData"])(data, fileType);
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](content, {
        headers: {
            'Content-Type': contentType,
            'Cache-Control': cacheControl
        }
    });
}
;
}),"[project]/src/app/manifest.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>manifest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-route] (ecmascript)");
;
function manifest() {
    return {
        name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["site"].name.en,
        short_name: "LFMC Latur",
        description: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["site"].tagline.en,
        start_url: "/en",
        display: "standalone",
        background_color: "#faf8fc",
        theme_color: "#46307a",
        icons: [
            {
                src: "/images/icon-192.png",
                sizes: "192x192",
                type: "image/png"
            },
            {
                src: "/images/icon-512.png",
                sizes: "512x512",
                type: "image/png"
            }
        ]
    };
}
}),"[project]/src/content/site.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "site",
    ()=>site
]);
const site = {
    url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://laturfetalmedicinecentre.in").replace(/\/$/, ""),
    name: {
        en: "Latur Fetal Medicine Centre",
        mr: "लातूर फिटल मेडिसिन सेन्टर",
        kn: "ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್"
    },
    tagline: {
        en: "Care begins before birth",
        mr: "काळजी जन्माआधीपासून सुरू होते",
        kn: "ಹುಟ್ಟುವ ಮೊದಲೇ ಆರೈಕೆ ಆರಂಭ"
    },
    address: {
        en: "Near Mitra Nagar Post Office, next to Shamrao Patil Vidyalay, Mitra Nagar, Khori Galli, Latur 413512",
        mr: "मित्र नगर पोस्ट ऑफिसजवळ, शामराव पाटील विद्यालयाशेजारी, मित्र नगर, खोरी गल्ली, लातूर ४१३५१२",
        kn: "ಮಿತ್ರ ನಗರ ಅಂಚೆ ಕಚೇರಿಯ ಹತ್ತಿರ, ಶ್ಯಾಮರಾವ್ ಪಾಟೀಲ್ ವಿದ್ಯಾಲಯದ ಪಕ್ಕದಲ್ಲಿ, ಮಿತ್ರ ನಗರ, ಖೋರಿ ಗಲ್ಲಿ, ಲಾತೂರ್ ೪೧೩೫೧೨"
    },
    postalCode: "413512",
    phones: [
        {
            display: "74986 11324",
            tel: "+917498611324"
        },
        {
            display: "98600 02422",
            tel: "+919860002422"
        },
        {
            display: "02382 242245",
            tel: "+912382242245"
        }
    ],
    email: "laturfetalmedicinecentre@gmail.com",
    established: 2022,
    mapLink: "https://maps.app.goo.gl/of2imthxPXzSn7Zr8",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.852127242635!2d76.56363257400669!3d18.399579972861197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x61d71f39190be689%3A0x84b1ee9c97597716!2sLatur%20Fetal%20Medicine%20Centre!5e0!3m2!1sen!2sin!4v1720875023337!5m2!1sen!2sin",
    social: [
        {
            name: "Facebook",
            url: "https://www.facebook.com/lfmcin"
        },
        {
            name: "Instagram",
            url: "https://www.instagram.com/lfmcin/"
        },
        {
            name: "YouTube",
            url: "https://www.youtube.com/@LaturFetalMedicineCentre"
        }
    ],
    /* ---------- Please confirm with the centre ---------- */ hours: {
        en: "Monday to Saturday, 10:00 AM – 6:00 PM. Sunday closed.",
        mr: "सोमवार ते शनिवार, सकाळी १०:०० ते सायं. ६:००. रविवारी बंद.",
        kn: "ಸೋಮವಾರದಿಂದ ಶನಿವಾರ, ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ – ಸಂಜೆ ೬:೦೦. ಭಾನುವಾರ ರಜೆ."
    },
    /** Used by search engines. Keep in step with the line above. */ openingHours: {
        opens: "10:00",
        closes: "18:00"
    },
    /** 10-digit WhatsApp number with country code, digits only, e.g. "91XXXXXXXXXX" */ whatsapp: "",
    /** PC-PNDT registration number of the centre */ pcpndtRegNo: "",
    /** Fill after a doctor has checked the website text, e.g. { by: "Dr. ...", date: "2026-12-01" } */ review: {
        by: "",
        date: ""
    }
};
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1ry97mjn7bvb2._.js.map