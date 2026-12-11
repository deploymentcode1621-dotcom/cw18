module.exports=[(()=>{"use strict";return["[project]/src/components/layout/FloatingActions.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FloatingActions",
    ()=>FloatingActions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Brand$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Brand.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
function FloatingActions({ locale }) {
    // Educational pages carry no contact prompts (NMC guidelines, clause 5.1).
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])()?.includes("/health-library")) return null;
    const base = "group relative grid size-12 place-items-center rounded-full text-white sm:size-14 shadow-[0_10px_28px_-6px_rgb(0_0_0/0.45)] transition hover:scale-110 focus-visible:scale-110";
    const tip = "pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 max-md:hidden";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].group, locale),
        className: "fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:right-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].mapLink,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].map, locale),
                className: `${base} bg-teal`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                        name: "pin",
                        className: "size-7"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: tip,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].map, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/FloatingActions.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: `tel:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phones[0].tel}`,
                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].call, locale),
                className: `${base} bg-rose`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "fab-ping absolute inset-0 rounded-full bg-rose"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                        name: "phone",
                        className: "relative size-7"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: tip,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].call, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/FloatingActions.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["whatsappUrl"])(locale),
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].whatsapp, locale),
                className: `${base} bg-[#25D366]`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "fab-ping absolute inset-0 rounded-full bg-[#25D366]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Brand$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WhatsAppIcon"], {
                        className: "relative size-8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: tip,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].whatsapp, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingActions.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/FloatingActions.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FloatingActions.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/Header.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnimatedLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/AnimatedLogo.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const items = [
    {
        path: "",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.home
    },
    {
        path: "/about",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.about
    },
    {
        path: "/services",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.services
    },
    {
        path: "/doctors",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.doctors
    },
    {
        path: "/gallery",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.gallery
    },
    {
        path: "/pregnancy-timeline",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.timeline
    },
    {
        path: "/health-library",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.library
    },
    {
        path: "/contact",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.contact
    }
];
const brand = {
    top: {
        en: "Latur",
        mr: "लातूर",
        kn: "ಲಾತೂರ್"
    },
    bottom: {
        en: "Fetal Medicine Centre",
        mr: "फिटल मेडिसिन सेन्टर",
        kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್"
    }
};
/** Plain links: a full load keeps <html lang> and metadata correct for the new language. */ function LanguageSwitch({ locale, pathname }) {
    const rest = pathname.replace(new RegExp(`^/(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locales"].join("|")})(?=/|$)`), "");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].switchLabel, locale),
        className: "flex rounded-full bg-lilac p-1 text-sm font-bold",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locales"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(l, rest),
                lang: l,
                hrefLang: l,
                "aria-current": l === locale ? "true" : undefined,
                className: `rounded-full px-2.5 py-1.5 sm:px-3 ${l === locale ? "bg-ink text-white" : "text-ink hover:bg-white"}`,
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localeInfo"][l].label
            }, l, false, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 34,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
function Header({ locale }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])() ?? `/${locale}`;
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onScroll = ()=>setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener("scroll", onScroll);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>setOpen(false), [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        const onKey = (e)=>e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return ()=>window.removeEventListener("keydown", onKey);
    }, [
        open
    ]);
    const isActive = (path)=>{
        const full = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, path);
        return path ? pathname.startsWith(full) : pathname === full;
    };
    const links = items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, item.path),
                onClick: ()=>setOpen(false),
                "aria-current": isActive(item.path) ? "page" : undefined,
                className: `nav-link relative block whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition ${isActive(item.path) ? "bg-gradient-to-r from-rose to-[#d81b60] text-white shadow-lg shadow-rose/30" : "text-ink hover:text-rose"}`,
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(item.label, locale)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this)
        }, item.path || "home", false, {
            fileName: "[project]/src/components/layout/Header.tsx",
            lineNumber: 68,
            columnNumber: 5
        }, this));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `sticky top-0 z-40 border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${scrolled ? "border-ink/10 bg-white/85 shadow-[0_10px_30px_-18px_rgb(34_25_56/0.5)]" : "border-white/30 bg-white/65"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "shell flex min-h-20 items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale),
                        className: "group flex min-w-0 items-center gap-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnimatedLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatedLogo"], {
                                className: "size-14 shrink-0 sm:size-16",
                                priority: true,
                                sparkle: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "min-w-0 leading-tight",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block font-display text-base font-bold sm:text-lg",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(brand.top, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 82,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block text-[0.7rem] font-semibold uppercase tracking-wide text-plum sm:text-xs",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(brand.bottom, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 83,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].menu, locale),
                        className: "hidden xl:block",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "flex items-center gap-1 rounded-full border border-ink/5 bg-white/50 p-1 shadow-inner",
                            children: links
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 89,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageSwitch, {
                                locale: locale,
                                pathname: pathname
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "grid size-11 place-items-center rounded-full border border-ink/15 xl:hidden",
                                "aria-expanded": open,
                                "aria-controls": "mobile-menu",
                                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(open ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].close : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].menu, locale),
                                onClick: ()=>setOpen(!open),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                    name: open ? "close" : "menu"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 95,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                id: "mobile-menu",
                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].menu, locale),
                className: "max-h-[70vh] overflow-y-auto border-t border-ink/8 bg-white/95 backdrop-blur-xl xl:hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "shell grid gap-1 py-4 sm:grid-cols-2",
                    children: links
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 101,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 100,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/Preloader.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Preloader",
    ()=>Preloader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnimatedLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/AnimatedLogo.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const copy = {
    loading: {
        en: "Loading the website",
        mr: "संकेतस्थळ उघडत आहे",
        kn: "ಜಾಲತಾಣ ತೆರೆಯುತ್ತಿದೆ"
    }
};
const KEY = "lfmc-intro-seen";
const MIN_MS = 4600; // shortest time the intro stays, so the animation can play
const MAX_MS = 7000; // never hold the visitor longer than this
const EXIT_MS = 900;
/* Runs before React loads: a visitor who has already seen the intro in this tab skips it. */ const skipScript = `try{if(sessionStorage.getItem("${KEY}"))document.head.insertAdjacentHTML("beforeend","<style>#lfmc-preloader{display:none!important}</style>")}catch(e){}`;
function Preloader({ locale }) {
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("show");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let seen = false;
        try {
            seen = !!sessionStorage.getItem(KEY);
        } catch  {}
        if (seen) {
            setPhase("gone");
            return;
        }
        const root = document.documentElement;
        root.style.overflow = "hidden";
        let done = false;
        const leave = ()=>{
            if (done) return;
            done = true;
            setPhase("leave");
        };
        const onLoad = ()=>window.setTimeout(leave, Math.max(0, MIN_MS - performance.now()));
        if (document.readyState === "complete") onLoad();
        else window.addEventListener("load", onLoad, {
            once: true
        });
        const cap = window.setTimeout(leave, MAX_MS);
        return ()=>{
            window.removeEventListener("load", onLoad);
            window.clearTimeout(cap);
            root.style.overflow = "";
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (phase !== "leave") return;
        try {
            sessionStorage.setItem(KEY, "1");
        } catch  {}
        document.documentElement.style.overflow = "";
        const id = window.setTimeout(()=>setPhase("gone"), EXIT_MS);
        return ()=>window.clearTimeout(id);
    }, [
        phase
    ]);
    if (phase === "gone") return null;
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].name, locale);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "lfmc-preloader",
        role: "status",
        "aria-live": "polite",
        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.loading, locale),
        className: `pl ${phase === "leave" ? "pl-leave" : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                dangerouslySetInnerHTML: {
                    __html: skipScript
                }
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Preloader.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("noscript", {
                dangerouslySetInnerHTML: {
                    __html: "<style>#lfmc-preloader{display:none!important}</style>"
                }
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Preloader.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "pl-blob pl-blob-a"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Preloader.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "pl-blob pl-blob-b"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Preloader.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pl-stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative grid place-items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "pl-ring"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Preloader.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "pl-ring pl-ring-2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Preloader.tsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "pl-ring pl-ring-3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Preloader.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnimatedLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatedLogo"], {
                                className: "pl-logo size-56 sm:size-72",
                                priority: true,
                                intro: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Preloader.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Preloader.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "aria-hidden": "true",
                        className: "pl-name mt-8 font-display text-2xl font-semibold text-ink sm:text-3xl",
                        children: Array.from(name).map((ch, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    animationDelay: `${1.1 + i * 0.025}s`
                                },
                                children: ch === " " ? " " : ch
                            }, i, false, {
                                fileName: "[project]/src/components/layout/Preloader.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Preloader.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "aria-hidden": "true",
                        className: "pl-tag mt-2 text-sm font-bold uppercase tracking-[0.2em] text-rose",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].tagline, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Preloader.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        "aria-hidden": "true",
                        viewBox: "0 0 240 40",
                        className: "pl-ecg mt-6 h-10 w-60",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "pl-ecg-base",
                                d: "M2 22h70l8-12 10 26 10-34 9 30 7-10h122"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Preloader.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "pl-ecg-trace",
                                pathLength: 100,
                                d: "M2 22h70l8-12 10 26 10-34 9 30 7-10h122"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Preloader.tsx",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Preloader.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sr-only",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.loading, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Preloader.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Preloader.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Preloader.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/AnimatedLogo.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AnimatedLogo",
    ()=>AnimatedLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
;
;
function AnimatedLogo({ className = "", halo = false, priority = false, sparkle = false, intro = false, label }) {
    const sizes = intro ? "(min-width: 640px) 288px, 224px" : "256px";
    const img = (src, cls = "")=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: src,
            alt: "",
            width: 768,
            height: 768,
            priority: priority,
            sizes: sizes,
            className: `absolute inset-0 size-full ${cls}`
        }, void 0, false, {
            fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
            lineNumber: 13,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `logo relative block ${intro ? "logo-intro" : ""} ${className}`,
        role: label ? "img" : undefined,
        "aria-label": label,
        "aria-hidden": label ? undefined : true,
        children: [
            halo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "logo-disc absolute inset-[4%] rounded-full bg-white"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 100 100",
                        className: "logo-orbit absolute inset-0 size-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "50",
                                cy: "50",
                                r: "48",
                                fill: "none",
                                stroke: "var(--color-orchid)",
                                strokeWidth: ".8",
                                strokeDasharray: "2 4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                                lineNumber: 21,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "50",
                                cy: "2",
                                r: "2.200",
                                fill: "var(--color-rose)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                                lineNumber: 22,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "50",
                                cy: "98",
                                r: "1.600",
                                fill: "var(--color-teal)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                                lineNumber: 23,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                lineNumber: 18,
                columnNumber: 9
            }, this),
            sparkle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "logo-glow absolute inset-[6%] rounded-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 100 100",
                        className: "pointer-events-none absolute -inset-[8%] size-[116%]",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "spark s1",
                                d: "M14 20l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.600 4-1.600z",
                                fill: "#d81b60"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "spark s2",
                                d: "M86 30l1.300 3.200 3.200 1.300-3.200 1.300-1.300 3.200-1.300-3.200-3.200-1.300 3.200-1.300z",
                                fill: "#8f78b5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "spark s3",
                                d: "M80 84l1.100 2.800 2.800 1.100-2.800 1.100-1.100 2.800-1.100-2.800-2.800-1.100 2.800-1.100z",
                                fill: "#2f6f72"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                lineNumber: 28,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `logo-float absolute ${halo ? "inset-[7%]" : "inset-0"}`,
                children: [
                    img("/images/logo-wing-left.png", "wing-left"),
                    img("/images/logo-wing-right.png", "wing-right"),
                    img("/images/logo-body.png", "logo-body"),
                    (halo || intro) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "logo-rays absolute left-[49.8%] top-[50.7%] size-[46%] rounded-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                        lineNumber: 42,
                        columnNumber: 29
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: `logo-aura absolute left-[49.8%] top-[50.7%] rounded-full ${halo || intro ? "size-[22%]" : "size-[14%] opacity-70"}`
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    img("/images/logo-fetus.png", "logo-fetus"),
                    sparkle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "logo-shine absolute inset-0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                        lineNumber: 45,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/AnimatedLogo.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/Brand.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


/** Filled brand glyphs (the line-style Icon set cannot draw these). */ __turbopack_context__.s([
    "SocialIcon",
    ()=>SocialIcon,
    "WhatsAppIcon",
    ()=>WhatsAppIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function WhatsAppIcon({ className = "size-6" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": "true",
        className: className,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Brand.tsx",
            lineNumber: 5,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Brand.tsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
function SocialIcon({ name, className = "size-5" }) {
    const common = {
        viewBox: "0 0 24 24",
        className,
        "aria-hidden": true,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    if (name === "Facebook") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...common,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.500 8v2H8v3.500h2.500V20H14v-6.500h2.500L17 10h-3V8Z"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Brand.tsx",
            lineNumber: 12,
            columnNumber: 52
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Brand.tsx",
        lineNumber: 12,
        columnNumber: 35
    }, this);
    if (name === "Instagram") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...common,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "4",
                y: "4",
                width: "16",
                height: "16",
                rx: "4.500"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Brand.tsx",
                lineNumber: 13,
                columnNumber: 53
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "3.500"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Brand.tsx",
                lineNumber: 13,
                columnNumber: 107
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "16.800",
                cy: "7.200",
                r: ".6",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Brand.tsx",
                lineNumber: 13,
                columnNumber: 143
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Brand.tsx",
        lineNumber: 13,
        columnNumber: 36
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...common,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "6",
                width: "18",
                height: "12",
                rx: "4"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Brand.tsx",
                lineNumber: 14,
                columnNumber: 27
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m10.500 9.500 4 2.500-4 2.500v-5Z",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Brand.tsx",
                lineNumber: 14,
                columnNumber: 77
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Brand.tsx",
        lineNumber: 14,
        columnNumber: 10
    }, this);
}
}),"[project]/src/components/ui/Icon.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Icon",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const paths = {
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    pin: "M12 21s-7-6.2-7-11.500A7 7 0 0 1 19 9.500C19 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
    mail: "M4 6h16v12H4zM4 7l8 6 8-6",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3.500 2",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    menu: "M4 7h16M4 12h16M4 17h16",
    close: "M6 6l12 12M18 6 6 18",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4.500 4.500",
    shield: "M12 3 4.500 6v6c0 4.500 3.200 7.800 7.500 9 4.300-1.200 7.500-4.500 7.500-9V6L12 3Zm-3 9 2.200 2.200L15.500 10",
    calendar: "M5 6h14v14H5zM5 10h14M9 3v5m6-5v5",
    scan: "M12 4 3.500 17.500a14 14 0 0 0 17 0L12 4ZM8 14a7 7 0 0 0 8 0M9.800 10.500a4 4 0 0 0 4.400 0",
    needle: "m4 20 7-7m-1-3 4 4m-3-5 5 5 3-3-5-5-3 3Zm6-3 3-3",
    people: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6 9c0-3.500 2.700-6 6-6s6 2.500 6 6M16 11a3 3 0 1 0-1-5.800M17 14c2.400.5 4 2.800 4 6",
    dna: "M7 3c0 7 10 11 10 18M17 3c0 7-10 11-10 18M8.500 7h7M9 17h6M10.500 12h3",
    heart: "M12 20S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11-8.500 11Z"
};
function Icon({ name, className = "size-5" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: paths[name]
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Icon.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Icon.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),"[project]/src/content/sections.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "aboutExtra",
    ()=>aboutExtra,
    "contactExtra",
    ()=>contactExtra,
    "cta",
    ()=>cta,
    "doctorsExtra",
    ()=>doctorsExtra,
    "findUs",
    ()=>findUs,
    "floating",
    ()=>floating,
    "footer",
    ()=>footer,
    "glossary",
    ()=>glossary,
    "pathway",
    ()=>pathway,
    "planner",
    ()=>planner,
    "serviceExtra",
    ()=>serviceExtra,
    "spotlight",
    ()=>spotlight
]);
const pathway = {
    title: {
        en: "Care from planning to the newborn period",
        mr: "नियोजनापासून नवजात शिशूच्या काळजीपर्यंत",
        kn: "ಯೋಜನೆಯಿಂದ ನವಜಾತ ಅವಧಿಯವರೆಗಿನ ಆರೈಕೆ"
    },
    body: {
        en: "Pregnancy has stages, and different tests suit different weeks. Choose a stage to see what is commonly done then. Your own doctor decides what you need.",
        mr: "गर्भावस्थेचे टप्पे असतात आणि वेगवेगळ्या आठवड्यांना वेगवेगळ्या तपासण्या योग्य ठरतात. टप्पा निवडा आणि त्या काळात साधारणपणे काय केले जाते ते पहा. तुम्हाला काय गरजेचे आहे ते तुमचे डॉक्टर ठरवतात.",
        kn: "ಗರ್ಭಾವಸ್ಥೆಗೆ ಹಂತಗಳಿವೆ, ಮತ್ತು ವಿವಿಧ ವಾರಗಳಿಗೆ ವಿವಿಧ ಪರೀಕ್ಷೆಗಳು ಸೂಕ್ತ. ಆ ಸಮಯದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಏನು ಮಾಡಲಾಗುತ್ತದೆ ಎಂದು ನೋಡಲು ಒಂದು ಹಂತವನ್ನು ಆರಿಸಿ. ನಿಮಗೆ ಏನು ಬೇಕು ಎಂಬುದನ್ನು ನಿಮ್ಮ ವೈದ್ಯರೇ ನಿರ್ಧರಿಸುತ್ತಾರೆ."
    },
    railLabel: {
        en: "Pregnancy weeks",
        mr: "गर्भावस्थेचे आठवडे",
        kn: "ಗರ್ಭಾವಸ್ಥೆಯ ವಾರಗಳು"
    },
    birth: {
        en: "Birth",
        mr: "जन्म",
        kn: "ಜನನ"
    },
    after: {
        en: "After birth",
        mr: "जन्मानंतर",
        kn: "ಜನನದ ನಂತರ"
    },
    commonly: {
        en: "Commonly offered in this stage",
        mr: "या टप्प्यात साधारणपणे उपलब्ध",
        kn: "ಈ ಹಂತದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ನೀಡಲಾಗುವವು"
    },
    stages: [
        {
            id: "plan",
            range: [
                1,
                10
            ],
            name: {
                en: "Planning and early weeks",
                mr: "नियोजन व सुरुवातीचे आठवडे",
                kn: "ಯೋಜನೆ ಮತ್ತು ಆರಂಭಿಕ ವಾರಗಳು"
            },
            when: {
                en: "Before pregnancy to week 10",
                mr: "गर्भधारणेपूर्वी ते १०वा आठवडा",
                kn: "ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲಿನಿಂದ ೧೦ನೇ ವಾರದವರೆಗೆ"
            },
            body: {
                en: "A good time to talk about family history, earlier pregnancy losses or inherited conditions, and to plan the tests that may be advised later.",
                mr: "कौटुंबिक इतिहास, आधीचे गर्भपात किंवा आनुवंशिक विकारांविषयी बोलण्याची आणि पुढे सुचवल्या जाणाऱ्या तपासण्यांचे नियोजन करण्याची ही चांगली वेळ आहे.",
                kn: "ಕುಟುಂಬದ ಇತಿಹಾಸ, ಹಿಂದಿನ ಗರ್ಭಸ್ರಾವಗಳು ಅಥವಾ ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳ ಬಗ್ಗೆ ಮಾತನಾಡಲು ಮತ್ತು ನಂತರ ಸೂಚಿಸಬಹುದಾದ ಪರೀಕ್ಷೆಗಳನ್ನು ಯೋಜಿಸಲು ಇದು ಒಳ್ಳೆಯ ಸಮಯ."
            },
            slugs: [
                "genetic-clinic",
                "fetal-clinic"
            ]
        },
        {
            id: "early",
            range: [
                11,
                17
            ],
            name: {
                en: "First screening window",
                mr: "पहिली स्क्रीनिंग वेळ",
                kn: "ಮೊದಲ ಸ್ಕ್ರೀನಿಂಗ್ ಅವಧಿ"
            },
            when: {
                en: "Weeks 11 to 17",
                mr: "११ ते १७ आठवडे",
                kn: "೧೧ ರಿಂದ ೧೭ನೇ ವಾರ"
            },
            body: {
                en: "Screening scans and blood markers estimate the chance of some conditions. If a diagnostic test is advised, counselling comes first.",
                mr: "स्क्रीनिंग स्कॅन व रक्त चाचण्यांमधून काही विकारांची शक्यता अंदाजे समजते. निदान चाचणी सुचवली गेल्यास आधी समुपदेशन केले जाते.",
                kn: "ಸ್ಕ್ರೀನಿಂಗ್ ಸ್ಕ್ಯಾನ್‌ಗಳು ಮತ್ತು ರಕ್ತದ ಮಾರ್ಕರ್‌ಗಳು ಕೆಲವು ಸ್ಥಿತಿಗಳ ಸಾಧ್ಯತೆಯನ್ನು ಅಂದಾಜು ಮಾಡುತ್ತವೆ. ರೋಗನಿರ್ಣಯ ಪರೀಕ್ಷೆಯನ್ನು ಸೂಚಿಸಿದರೆ, ಮೊದಲು ಸಮಾಲೋಚನೆ ನಡೆಯುತ್ತದೆ."
            },
            slugs: [
                "nt-scan-dual-marker",
                "early-anomaly-scan",
                "chorionic-villus-biopsy",
                "preeclampsia-preterm-screening"
            ]
        },
        {
            id: "mid",
            range: [
                18,
                25
            ],
            name: {
                en: "Detailed structure checks",
                mr: "सविस्तर रचना तपासणी",
                kn: "ವಿವರವಾದ ರಚನಾ ಪರಿಶೀಲನೆ"
            },
            when: {
                en: "Weeks 18 to 25",
                mr: "१८ ते २५ आठवडे",
                kn: "೧೮ ರಿಂದ ೨೫ನೇ ವಾರ"
            },
            body: {
                en: "The baby's organs are large enough to be examined closely. Heart, brain and other systems can be studied when advised.",
                mr: "बाळाचे अवयव जवळून तपासता येण्याइतके मोठे झालेले असतात. सल्ला दिल्यास हृदय, मेंदू व इतर संस्थांची सविस्तर तपासणी केली जाते.",
                kn: "ಮಗುವಿನ ಅಂಗಗಳು ನಿಕಟವಾಗಿ ಪರೀಕ್ಷಿಸುವಷ್ಟು ದೊಡ್ಡದಾಗಿರುತ್ತವೆ. ಸೂಚಿಸಿದರೆ ಹೃದಯ, ಮೆದುಳು ಮತ್ತು ಇತರ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಬಹುದು."
            },
            slugs: [
                "anomaly-scan",
                "genetic-sonogram",
                "fetal-echocardiography",
                "fetal-neurosonography",
                "amniocentesis"
            ]
        },
        {
            id: "late",
            range: [
                26,
                40
            ],
            name: {
                en: "Growth and well-being",
                mr: "वाढ व कल्याण तपासणी",
                kn: "ಬೆಳವಣಿಗೆ ಮತ್ತು ಯೋಗಕ್ಷೇಮ"
            },
            when: {
                en: "Weeks 26 to birth",
                mr: "२६ व्या आठवड्यापासून प्रसूतीपर्यंत",
                kn: "೨೬ನೇ ವಾರದಿಂದ ಜನನದವರೆಗೆ"
            },
            body: {
                en: "Growth and blood flow are followed, especially in high-risk pregnancies, so that the delivery can be planned with your obstetrician.",
                mr: "विशेषतः अतिजोखमीच्या गर्भावस्थेत बाळाची वाढ व रक्तप्रवाहाचा पाठपुरावा केला जातो, जेणेकरून प्रसूती तुमच्या प्रसूती तज्ज्ञांसोबत ठरवता येते.",
                kn: "ಬೆಳವಣಿಗೆ ಮತ್ತು ರಕ್ತಪರಿಚಲನೆಯನ್ನು ಗಮನಿಸಲಾಗುತ್ತದೆ, ವಿಶೇಷವಾಗಿ ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆಗಳಲ್ಲಿ, ಇದರಿಂದ ನಿಮ್ಮ ಪ್ರಸೂತಿ ತಜ್ಞರೊಂದಿಗೆ ಹೆರಿಗೆಯನ್ನು ಯೋಜಿಸಬಹುದು."
            },
            slugs: [
                "fetal-growth-scan",
                "fetal-doppler",
                "twin-clinic"
            ]
        },
        {
            id: "baby",
            range: [
                41,
                41
            ],
            name: {
                en: "Newborn and child care",
                mr: "नवजात शिशू व बालकांची काळजी",
                kn: "ನವಜಾತ ಶಿಶು ಮತ್ತು ಮಕ್ಕಳ ಆರೈಕೆ"
            },
            when: {
                en: "After birth",
                mr: "जन्मानंतर",
                kn: "ಜನನದ ನಂತರ"
            },
            body: {
                en: "A consultant paediatrician and neonatologist practises at the centre, so questions about the baby can continue after delivery.",
                mr: "केंद्रात बालरोग व नवजात शिशु तज्ज्ञ सेवा देतात, त्यामुळे प्रसूतीनंतरही बाळाविषयीचे प्रश्न विचारता येतात.",
                kn: "ಮಕ್ಕಳ ತಜ್ಞ ಮತ್ತು ನವಜಾತ ಶಿಶು ತಜ್ಞ ಸಲಹೆಗಾರರು ಕೇಂದ್ರದಲ್ಲಿ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಾರೆ; ಆದ್ದರಿಂದ ಹೆರಿಗೆಯ ನಂತರವೂ ಮಗುವಿನ ಬಗೆಗಿನ ಪ್ರಶ್ನೆಗಳು ಮುಂದುವರಿಯಬಹುದು."
            },
            slugs: [
                "paediatric-clinic"
            ]
        }
    ]
};
const glossary = {
    title: {
        en: "Tests explained in plain words",
        mr: "तपासण्या सोप्या शब्दांत",
        kn: "ಪರೀಕ್ಷೆಗಳ ಸರಳ ವಿವರಣೆ"
    },
    body: {
        en: "Tap a card to turn it over. This is general information. Your doctor will explain what applies to you.",
        mr: "कार्ड उलटण्यासाठी त्यावर दाबा. ही सर्वसाधारण माहिती आहे. तुम्हाला काय लागू होते ते तुमचे डॉक्टर समजावतील.",
        kn: "ಕಾರ್ಡ್ ಅನ್ನು ತಿರುಗಿಸಲು ಅದರ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ. ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ. ನಿಮಗೆ ಯಾವುದು ಅನ್ವಯಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ವಿವರಿಸುತ್ತಾರೆ."
    },
    flip: {
        en: "Tap to read",
        mr: "वाचण्यासाठी दाबा",
        kn: "ಓದಲು ಟ್ಯಾಪ್ ಮಾಡಿ"
    },
    back: {
        en: "Tap to go back",
        mr: "परत जाण्यासाठी दाबा",
        kn: "ಹಿಂದಕ್ಕೆ ಹೋಗಲು ಟ್ಯಾಪ್ ಮಾಡಿ"
    },
    terms: [
        {
            slug: "nt-scan-dual-marker",
            term: {
                en: "NT scan",
                mr: "एनटी स्कॅन",
                kn: "ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್"
            },
            when: {
                en: "Weeks 11 to 13+6",
                mr: "११ ते १३+६ आठवडे",
                kn: "೧೧ ರಿಂದ ೧೩+೬ ವಾರಗಳು"
            },
            text: {
                en: "Measures the fluid at the back of the baby's neck. It is a screening test: it gives a chance, not a diagnosis.",
                mr: "बाळाच्या मानेमागील द्रवाची जाडी मोजली जाते. ही स्क्रीनिंग चाचणी आहे: ती शक्यता सांगते, निदान नाही.",
                kn: "ಮಗುವಿನ ಕುತ್ತಿಗೆಯ ಹಿಂಭಾಗದ ದ್ರವವನ್ನು ಅಳೆಯುತ್ತದೆ. ಇದು ಸ್ಕ್ರೀನಿಂಗ್ ಪರೀಕ್ಷೆ: ಸಾಧ್ಯತೆಯನ್ನು ನೀಡುತ್ತದೆ, ರೋಗನಿರ್ಣಯವನ್ನಲ್ಲ."
            }
        },
        {
            slug: "nt-scan-dual-marker",
            term: {
                en: "Dual marker",
                mr: "ड्युअल मार्कर",
                kn: "ಡ್ಯುಯಲ್ ಮಾರ್ಕರ್"
            },
            when: {
                en: "With the NT scan",
                mr: "एनटी स्कॅनसोबत",
                kn: "ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್‌ನೊಂದಿಗೆ"
            },
            text: {
                en: "A blood test that, with the scan and your age, helps estimate the chance of some chromosomal conditions.",
                mr: "रक्त चाचणी; स्कॅन व तुमचे वय यांसोबत काही गुणसूत्र विकारांची शक्यता अंदाजे सांगण्यास मदत होते.",
                kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ನಿಮ್ಮ ವಯಸ್ಸಿನೊಂದಿಗೆ ಸೇರಿ ಕೆಲವು ವರ್ಣತಂತು ಸಂಬಂಧಿತ ಸ್ಥಿತಿಗಳ ಸಾಧ್ಯತೆಯನ್ನು ಅಂದಾಜು ಮಾಡಲು ನೆರವಾಗುವ ರಕ್ತ ಪರೀಕ್ಷೆ."
            }
        },
        {
            slug: "anomaly-scan",
            term: {
                en: "Anomaly scan",
                mr: "अ‍ॅनोमली स्कॅन",
                kn: "ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್"
            },
            when: {
                en: "Weeks 18 to 20",
                mr: "१८ ते २० आठवडे",
                kn: "೧೮ ರಿಂದ ೨೦ನೇ ವಾರ"
            },
            text: {
                en: "A detailed scan of the baby's organs and structure. It cannot find every condition.",
                mr: "बाळाचे अवयव व रचनेची सविस्तर सोनोग्राफी. यात सर्वच विकार आढळतात असे नाही.",
                kn: "ಮಗುವಿನ ಅಂಗಗಳು ಮತ್ತು ರಚನೆಯ ವಿವರವಾದ ಸ್ಕ್ಯಾನ್. ಇದು ಪ್ರತಿಯೊಂದು ಸ್ಥಿತಿಯನ್ನೂ ಪತ್ತೆ ಮಾಡಲಾರದು."
            }
        },
        {
            slug: "fetal-echocardiography",
            term: {
                en: "Fetal echo",
                mr: "फिटल इको",
                kn: "ಫೀಟಲ್ ಎಕೋ"
            },
            when: {
                en: "Weeks 20 to 24",
                mr: "२० ते २४ आठवडे",
                kn: "೨೦ ರಿಂದ ೨೪ನೇ ವಾರ"
            },
            text: {
                en: "A close look at the baby's heart, its chambers, valves and rhythm, usually when your doctor advises it.",
                mr: "बाळाचे हृदय, त्याचे कप्पे, झडपा व ठोके यांची जवळून तपासणी; सहसा डॉक्टरांनी सुचवल्यास केली जाते.",
                kn: "ಮಗುವಿನ ಹೃದಯ, ಅದರ ಕೋಣೆಗಳು, ಕವಾಟಗಳು ಮತ್ತು ಲಯದ ಸೂಕ್ಷ್ಮ ಪರೀಕ್ಷೆ; ಸಾಮಾನ್ಯವಾಗಿ ನಿಮ್ಮ ವೈದ್ಯರು ಸೂಚಿಸಿದಾಗ."
            }
        },
        {
            slug: "fetal-doppler",
            term: {
                en: "Doppler",
                mr: "डॉप्लर",
                kn: "ಡಾಪ್ಲರ್"
            },
            when: {
                en: "Mostly weeks 26 to 38",
                mr: "बहुतेक वेळा २६ ते ३८ आठवडे",
                kn: "ಹೆಚ್ಚಾಗಿ ೨೬ ರಿಂದ ೩೮ನೇ ವಾರ"
            },
            text: {
                en: "Uses sound waves to study blood flow in the baby's and mother's vessels, often to follow growth.",
                mr: "ध्वनिलहरींच्या साहाय्याने बाळ व आईच्या रक्तवाहिन्यांतील रक्तप्रवाह तपासला जातो; बहुतेक वेळा वाढीच्या पाठपुराव्यासाठी.",
                kn: "ಮಗು ಮತ್ತು ತಾಯಿಯ ರಕ್ತನಾಳಗಳಲ್ಲಿನ ರಕ್ತಪರಿಚಲನೆಯನ್ನು ಧ್ವನಿ ತರಂಗಗಳಿಂದ ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ, ಹೆಚ್ಚಾಗಿ ಬೆಳವಣಿಗೆಯನ್ನು ಗಮನಿಸಲು."
            }
        },
        {
            slug: "amniocentesis",
            term: {
                en: "Amniocentesis",
                mr: "अ‍ॅम्निओसेन्टेसिस",
                kn: "ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್"
            },
            when: {
                en: "From week 16",
                mr: "१६ व्या आठवड्यापासून",
                kn: "೧೬ನೇ ವಾರದಿಂದ"
            },
            text: {
                en: "A diagnostic test. A small sample of the fluid around the baby is taken with a fine needle under ultrasound. It carries a small risk and is done only after counselling.",
                mr: "निदान चाचणी. सोनोग्राफीच्या मार्गदर्शनाखाली बारीक सुईने बाळाभोवतालच्या द्रवाचा थोडासा नमुना घेतला जातो. यात थोडी जोखीम असते व समुपदेशनानंतरच केली जाते.",
                kn: "ರೋಗನಿರ್ಣಯ ಪರೀಕ್ಷೆ. ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಸೂಜಿಯಿಂದ ಮಗುವಿನ ಸುತ್ತಲಿನ ದ್ರವದ ಸಣ್ಣ ಮಾದರಿಯನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ. ಇದರಲ್ಲಿ ಸಣ್ಣ ಅಪಾಯವಿದೆ ಮತ್ತು ಸಮಾಲೋಚನೆಯ ನಂತರವೇ ಮಾಡಲಾಗುತ್ತದೆ."
            }
        },
        {
            slug: "chorionic-villus-biopsy",
            term: {
                en: "CVS",
                mr: "सीव्हीएस",
                kn: "ಸಿವಿಎಸ್"
            },
            when: {
                en: "Weeks 11 to 14",
                mr: "११ ते १४ आठवडे",
                kn: "೧೧ ರಿಂದ ೧೪ನೇ ವಾರ"
            },
            text: {
                en: "A diagnostic test in which a tiny piece of the placenta is sampled. It is offered only when there is a medical reason.",
                mr: "निदान चाचणी; यात वारेचा लहानसा तुकडा नमुन्यासाठी घेतला जातो. वैद्यकीय कारण असेल तरच सुचवली जाते.",
                kn: "ರೋಗನಿರ್ಣಯ ಪರೀಕ್ಷೆ; ಜರಾಯುವಿನ ಸಣ್ಣ ತುಂಡನ್ನು ಮಾದರಿಯಾಗಿ ತೆಗೆಯಲಾಗುತ್ತದೆ. ವೈದ್ಯಕೀಯ ಕಾರಣವಿದ್ದಾಗ ಮಾತ್ರ ಇದನ್ನು ಸೂಚಿಸಲಾಗುತ್ತದೆ."
            }
        },
        {
            slug: "genetic-clinic",
            term: {
                en: "Genetic counselling",
                mr: "जनुकीय समुपदेशन",
                kn: "ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆ"
            },
            when: {
                en: "Before or during pregnancy",
                mr: "गर्भधारणेपूर्वी किंवा दरम्यान",
                kn: "ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲು ಅಥವಾ ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ"
            },
            text: {
                en: "A conversation about family history, test options and what results can and cannot tell you.",
                mr: "कौटुंबिक इतिहास, चाचण्यांचे पर्याय आणि निकाल काय सांगू शकतात व काय नाही यावरील चर्चा.",
                kn: "ಕುಟುಂಬದ ಇತಿಹಾಸ, ಪರೀಕ್ಷೆಯ ಆಯ್ಕೆಗಳು ಮತ್ತು ಫಲಿತಾಂಶಗಳು ಏನನ್ನು ಹೇಳಬಲ್ಲವು, ಏನನ್ನು ಹೇಳಲಾರವು ಎಂಬ ಬಗ್ಗೆ ಮಾತುಕತೆ."
            }
        }
    ]
};
const planner = {
    title: {
        en: "Visit planner",
        mr: "भेटीची तयारी",
        kn: "ಭೇಟಿ ಯೋಜಕ"
    },
    body: {
        en: "Tick what you have ready before you come. The list is only on your screen and is not stored anywhere.",
        mr: "येण्यापूर्वी तुमच्याकडे काय तयार आहे ते निवडा. ही यादी फक्त तुमच्या स्क्रीनवर असते व कुठेही साठवली जात नाही.",
        kn: "ಬರುವ ಮೊದಲು ನಿಮ್ಮ ಬಳಿ ಸಿದ್ಧವಿರುವುದನ್ನು ಟಿಕ್ ಮಾಡಿ. ಈ ಪಟ್ಟಿ ನಿಮ್ಮ ಪರದೆಯಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಿಯೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ."
    },
    ready: {
        en: "{done} of {total} ready",
        mr: "{total} पैकी {done} तयार",
        kn: "{total} ರಲ್ಲಿ {done} ಸಿದ್ಧ"
    },
    reset: {
        en: "Clear ticks",
        mr: "निवड पुसा",
        kn: "ಟಿಕ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ"
    },
    print: {
        en: "Print list",
        mr: "यादी छापा",
        kn: "ಪಟ್ಟಿಯನ್ನು ಮುದ್ರಿಸಿ"
    },
    allDone: {
        en: "Everything is ready.",
        mr: "सर्व तयार आहे.",
        kn: "ಎಲ್ಲವೂ ಸಿದ್ಧವಾಗಿದೆ."
    },
    items: [
        {
            id: "referral",
            title: {
                en: "Referral note",
                mr: "डॉक्टरांची चिठ्ठी",
                kn: "ರೆಫರಲ್ ಚೀಟಿ"
            },
            hint: {
                en: "From your treating doctor, if you have one.",
                mr: "उपचार करणाऱ्या डॉक्टरांकडून, असल्यास.",
                kn: "ನಿಮ್ಮ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರಿಂದ, ಇದ್ದರೆ."
            }
        },
        {
            id: "scans",
            title: {
                en: "Earlier scan reports",
                mr: "आधीचे सोनोग्राफी अहवाल",
                kn: "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ವರದಿಗಳು"
            },
            hint: {
                en: "All reports from this pregnancy.",
                mr: "या गर्भावस्थेतील सर्व अहवाल.",
                kn: "ಈ ಗರ್ಭಾವಸ್ಥೆಯ ಎಲ್ಲ ವರದಿಗಳು."
            }
        },
        {
            id: "blood",
            title: {
                en: "Blood reports",
                mr: "रक्त तपासणी अहवाल",
                kn: "ರಕ್ತ ಪರೀಕ್ಷೆ ವರದಿಗಳು"
            },
            hint: {
                en: "Including blood group, if tested.",
                mr: "रक्तगट केला असल्यास त्यासह.",
                kn: "ರಕ್ತದ ಗುಂಪು ಪರೀಕ್ಷಿಸಿದ್ದರೆ ಅದು ಸೇರಿದಂತೆ."
            }
        },
        {
            id: "id",
            title: {
                en: "Photo ID",
                mr: "फोटो ओळखपत्र",
                kn: "ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿ"
            },
            hint: {
                en: "Needed for the legally required forms.",
                mr: "कायद्याने आवश्यक अर्जांसाठी लागते.",
                kn: "ಕಾನೂನಿನಿಂದ ಅಗತ್ಯವಿರುವ ಫಾರ್ಮ್‌ಗಳಿಗೆ ಬೇಕು."
            }
        },
        {
            id: "dates",
            title: {
                en: "Pregnancy dates",
                mr: "गर्भावस्थेच्या तारखा",
                kn: "ಗರ್ಭಾವಸ್ಥೆಯ ದಿನಾಂಕಗಳು"
            },
            hint: {
                en: "First day of your last period and any earlier dating scan.",
                mr: "शेवटच्या पाळीचा पहिला दिवस व आधीचा तारीख निश्चिती स्कॅन.",
                kn: "ನಿಮ್ಮ ಕೊನೆಯ ಮುಟ್ಟಿನ ಮೊದಲ ದಿನ ಮತ್ತು ಹಿಂದಿನ ಯಾವುದೇ ದಿನಾಂಕ ನಿರ್ಧರಿಸುವ ಸ್ಕ್ಯಾನ್."
            }
        },
        {
            id: "medicines",
            title: {
                en: "Medicines list",
                mr: "औषधांची यादी",
                kn: "ಔಷಧಿಗಳ ಪಟ್ಟಿ"
            },
            hint: {
                en: "Tablets, injections and supplements you take.",
                mr: "तुम्ही घेत असलेल्या गोळ्या, इंजेक्शन व पूरके.",
                kn: "ನೀವು ತೆಗೆದುಕೊಳ್ಳುವ ಮಾತ್ರೆಗಳು, ಇಂಜೆಕ್ಷನ್‌ಗಳು ಮತ್ತು ಪೂರಕಗಳು."
            }
        },
        {
            id: "questions",
            title: {
                en: "Your questions",
                mr: "तुमचे प्रश्न",
                kn: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು"
            },
            hint: {
                en: "Write them down so none are missed.",
                mr: "एकही राहू नये म्हणून लिहून आणा.",
                kn: "ಯಾವುದೂ ಬಿಟ್ಟುಹೋಗದಂತೆ ಅವುಗಳನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ."
            }
        },
        {
            id: "companion",
            title: {
                en: "A family member",
                mr: "कुटुंबातील एक व्यक्ती",
                kn: "ಕುಟುಂಬದ ಒಬ್ಬ ಸದಸ್ಯರು"
            },
            hint: {
                en: "Helpful for counselling and decisions.",
                mr: "समुपदेशन व निर्णयासाठी उपयुक्त.",
                kn: "ಸಮಾಲೋಚನೆ ಮತ್ತು ನಿರ್ಧಾರಗಳಿಗೆ ಸಹಾಯಕ."
            }
        }
    ]
};
const spotlight = {
    title: {
        en: "Meet your doctors",
        mr: "तुमच्या डॉक्टरांना भेटा",
        kn: "ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ"
    },
    body: {
        en: "Two consultants under one roof: one for the baby before birth, one for the baby after birth.",
        mr: "एकाच ठिकाणी दोन तज्ज्ञ: एक जन्मापूर्वीच्या बाळासाठी, दुसरे जन्मानंतरच्या बाळासाठी.",
        kn: "ಒಂದೇ ಸೂರಿನಡಿ ಇಬ್ಬರು ಸಲಹೆಗಾರರು: ಒಬ್ಬರು ಹುಟ್ಟುವ ಮೊದಲು ಮಗುವಿಗೆ, ಇನ್ನೊಬ್ಬರು ಹುಟ್ಟಿದ ನಂತರ ಮಗುವಿಗೆ."
    },
    before: {
        en: "Before birth",
        mr: "जन्मापूर्वी",
        kn: "ಹುಟ್ಟುವ ಮೊದಲು"
    },
    after: {
        en: "After birth",
        mr: "जन्मानंतर",
        kn: "ಹುಟ್ಟಿದ ನಂತರ"
    },
    areas: {
        en: "Areas of practice",
        mr: "कार्यक्षेत्रे",
        kn: "ಅಭ್ಯಾಸದ ಕ್ಷೇತ್ರಗಳು"
    },
    training: {
        en: "Training",
        mr: "प्रशिक्षण",
        kn: "ತರಬೇತಿ"
    },
    publications: {
        en: "Publications",
        mr: "शोधनिबंध",
        kn: "ಪ್ರಕಟಣೆಗಳು"
    },
    full: {
        en: "Full profile",
        mr: "संपूर्ण माहिती",
        kn: "ಸಂಪೂರ್ಣ ಪ್ರೊಫೈಲ್"
    },
    photoNote: {
        en: "Photo",
        mr: "छायाचित्र",
        kn: "ಫೋಟೋ"
    }
};
const findUs = {
    title: {
        en: "Find the centre",
        mr: "केंद्र कसे शोधाल",
        kn: "ಕೇಂದ್ರವನ್ನು ಹುಡುಕಿ"
    },
    body: {
        en: "The centre is in Mitra Nagar, Latur, near the post office and next to Shamrao Patil Vidyalay.",
        mr: "केंद्र लातूरमधील मित्र नगर येथे, पोस्ट ऑफिसजवळ व शामराव पाटील विद्यालयाशेजारी आहे.",
        kn: "ಕೇಂದ್ರವು ಲಾತೂರ್‌ನ ಮಿತ್ರ ನಗರದಲ್ಲಿ, ಅಂಚೆ ಕಚೇರಿಯ ಹತ್ತಿರ ಮತ್ತು ಶ್ಯಾಮರಾವ್ ಪಾಟೀಲ್ ವಿದ್ಯಾಲಯದ ಪಕ್ಕದಲ್ಲಿದೆ."
    },
    hoursTitle: {
        en: "Weekly timings",
        mr: "आठवड्याच्या वेळा",
        kn: "ವಾರದ ಸಮಯಗಳು"
    },
    closed: {
        en: "Closed",
        mr: "बंद",
        kn: "ಮುಚ್ಚಿದೆ"
    },
    today: {
        en: "Today",
        mr: "आज",
        kn: "ಇಂದು"
    },
    landmarksTitle: {
        en: "Landmarks",
        mr: "खुणा",
        kn: "ಹತ್ತಿರದ ಗುರುತುಗಳು"
    },
    landmarks: [
        {
            en: "Mitra Nagar Post Office",
            mr: "मित्र नगर पोस्ट ऑफिस",
            kn: "ಮಿತ್ರ ನಗರ ಅಂಚೆ ಕಚೇರಿ"
        },
        {
            en: "Shamrao Patil Vidyalay (next door)",
            mr: "शामराव पाटील विद्यालय (शेजारी)",
            kn: "ಶ್ಯಾಮರಾವ್ ಪಾಟೀಲ್ ವಿದ್ಯಾಲಯ (ಪಕ್ಕದಲ್ಲೇ)"
        },
        {
            en: "Khori Galli, Mitra Nagar",
            mr: "खोरी गल्ली, मित्र नगर",
            kn: "ಖೋರಿ ಗಲ್ಲಿ, ಮಿತ್ರ ನಗರ"
        }
    ],
    mapTitle: {
        en: "Map showing the centre's location",
        mr: "केंद्राचे ठिकाण दाखवणारा नकाशा",
        kn: "ಕೇಂದ್ರದ ಸ್ಥಳವನ್ನು ತೋರಿಸುವ ನಕ್ಷೆ"
    },
    days: [
        {
            en: "Monday",
            mr: "सोमवार",
            kn: "ಸೋಮವಾರ"
        },
        {
            en: "Tuesday",
            mr: "मंगळवार",
            kn: "ಮಂಗಳವಾರ"
        },
        {
            en: "Wednesday",
            mr: "बुधवार",
            kn: "ಬುಧವಾರ"
        },
        {
            en: "Thursday",
            mr: "गुरुवार",
            kn: "ಗುರುವಾರ"
        },
        {
            en: "Friday",
            mr: "शुक्रवार",
            kn: "ಶುಕ್ರವಾರ"
        },
        {
            en: "Saturday",
            mr: "शनिवार",
            kn: "ಶನಿವಾರ"
        },
        {
            en: "Sunday",
            mr: "रविवार",
            kn: "ಭಾನುವಾರ"
        }
    ],
    hoursRange: {
        en: "10:00 AM – 6:00 PM",
        mr: "सकाळी १०:०० – सायं. ६:००",
        kn: "ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ – ಸಂಜೆ ೬:೦೦"
    }
};
const cta = {
    eyebrow: {
        en: "Plan your visit",
        mr: "तुमची भेट ठरवा",
        kn: "ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ"
    },
    title: {
        en: "Talk to the centre before you come",
        mr: "येण्यापूर्वी केंद्राशी बोला",
        kn: "ಬರುವ ಮೊದಲು ಕೇಂದ್ರದೊಂದಿಗೆ ಮಾತನಾಡಿ"
    },
    body: {
        en: "Tell us your pregnancy week and your doctor's advice. We will tell you which test suits that stage and what to bring.",
        mr: "तुमचा गर्भावस्थेचा आठवडा व डॉक्टरांचा सल्ला सांगा. त्या टप्प्याला कोणती तपासणी योग्य आहे व काय आणायचे ते आम्ही सांगू.",
        kn: "ನಿಮ್ಮ ಗರ್ಭಾವಸ್ಥೆಯ ವಾರ ಮತ್ತು ನಿಮ್ಮ ವೈದ್ಯರ ಸಲಹೆಯನ್ನು ತಿಳಿಸಿ. ಆ ಹಂತಕ್ಕೆ ಯಾವ ಪರೀಕ್ಷೆ ಸೂಕ್ತ ಮತ್ತು ಏನನ್ನು ತರಬೇಕು ಎಂದು ನಾವು ತಿಳಿಸುತ್ತೇವೆ."
    },
    steps: [
        {
            title: {
                en: "Call or message",
                mr: "फोन किंवा संदेश",
                kn: "ಕರೆ ಮಾಡಿ ಅಥವಾ ಸಂದೇಶ ಕಳುಹಿಸಿ"
            },
            body: {
                en: "Share your week of pregnancy.",
                mr: "तुमचा गर्भावस्थेचा आठवडा सांगा.",
                kn: "ನಿಮ್ಮ ಗರ್ಭಾವಸ್ಥೆಯ ವಾರವನ್ನು ತಿಳಿಸಿ."
            }
        },
        {
            title: {
                en: "Get a time",
                mr: "वेळ ठरवा",
                kn: "ಸಮಯ ಪಡೆಯಿರಿ"
            },
            body: {
                en: "We confirm a slot and the test.",
                mr: "आम्ही वेळ व तपासणी निश्चित करतो.",
                kn: "ನಾವು ಸಮಯ ಮತ್ತು ಪರೀಕ್ಷೆಯನ್ನು ದೃಢೀಕರಿಸುತ್ತೇವೆ."
            }
        },
        {
            title: {
                en: "Come prepared",
                mr: "तयारीने या",
                kn: "ಸಿದ್ಧರಾಗಿ ಬನ್ನಿ"
            },
            body: {
                en: "Bring reports and photo ID.",
                mr: "अहवाल व फोटो ओळखपत्र आणा.",
                kn: "ವರದಿಗಳು ಮತ್ತು ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿಯನ್ನು ತನ್ನಿ."
            }
        }
    ],
    call: {
        en: "Call",
        mr: "फोन करा",
        kn: "ಕರೆ ಮಾಡಿ"
    },
    whatsapp: {
        en: "WhatsApp",
        mr: "व्हॉट्सॲप",
        kn: "ವಾಟ್ಸ್‌ಆ್ಯಪ್"
    },
    visit: {
        en: "Visit",
        mr: "भेट द्या",
        kn: "ಭೇಟಿ"
    },
    mail: {
        en: "Email",
        mr: "ई-मेल",
        kn: "ಇಮೇಲ್"
    },
    tapToCall: {
        en: "Tap a number to call",
        mr: "फोन करण्यासाठी क्रमांकावर दाबा",
        kn: "ಕರೆ ಮಾಡಲು ಸಂಖ್ಯೆಯ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ"
    },
    waNote: {
        en: "Messages are read during centre hours. For urgent problems do not wait for a reply.",
        mr: "संदेश केंद्राच्या वेळेत वाचले जातात. तातडीच्या त्रासासाठी उत्तराची वाट पाहू नका.",
        kn: "ಕೇಂದ್ರದ ಸಮಯದಲ್ಲಿ ಸಂದೇಶಗಳನ್ನು ಓದಲಾಗುತ್ತದೆ. ತುರ್ತು ಸಮಸ್ಯೆಗಳಿಗೆ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ."
    },
    checklistTitle: {
        en: "Keep ready",
        mr: "तयार ठेवा",
        kn: "ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ"
    },
    checklist: [
        {
            en: "Weeks of pregnancy",
            mr: "गर्भावस्थेचे आठवडे",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ವಾರಗಳು"
        },
        {
            en: "Doctor's advice or referral",
            mr: "डॉक्टरांचा सल्ला किंवा चिठ्ठी",
            kn: "ವೈದ್ಯರ ಸಲಹೆ ಅಥವಾ ರೆಫರಲ್"
        },
        {
            en: "Earlier scan and blood reports",
            mr: "आधीचे सोनोग्राफी व रक्त अहवाल",
            kn: "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ರಕ್ತ ಪರೀಕ್ಷೆ ವರದಿಗಳು"
        }
    ]
};
const floating = {
    whatsapp: {
        en: "Chat on WhatsApp",
        mr: "व्हॉट्सॲपवर संपर्क करा",
        kn: "ವಾಟ್ಸ್‌ಆ್ಯಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ"
    },
    call: {
        en: "Call the centre",
        mr: "केंद्राला फोन करा",
        kn: "ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ"
    },
    map: {
        en: "Open the map",
        mr: "नकाशा उघडा",
        kn: "ನಕ್ಷೆ ತೆರೆಯಿರಿ"
    },
    message: {
        en: "Hello, I would like to know about an appointment at Latur Fetal Medicine Centre.",
        mr: "नमस्कार, मला लातूर फिटल मेडिसिन सेन्टर येथील भेटीच्या वेळेविषयी माहिती हवी आहे.",
        kn: "ನಮಸ್ಕಾರ, ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್‌ನಲ್ಲಿ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ."
    },
    group: {
        en: "Quick contact",
        mr: "जलद संपर्क",
        kn: "ತ್ವರಿತ ಸಂಪರ್ಕ"
    }
};
const footer = {
    about: {
        en: "Fetal medicine, advanced ultrasonography, genetic studies, fetal procedures and newborn care in Latur.",
        mr: "लातूरमध्ये गर्भ वैद्यकशास्त्र, प्रगत सोनोग्राफी, जनुकीय तपासण्या, गर्भासंबंधी प्रक्रिया व नवजात शिशूंची काळजी.",
        kn: "ಲಾತೂರ್‌ನಲ್ಲಿ ಫೀಟಲ್ ಮೆಡಿಸಿನ್, ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿ, ಆನುವಂಶಿಕ ಅಧ್ಯಯನಗಳು, ಭ್ರೂಣದ ಪ್ರಕ್ರಿಯೆಗಳು ಮತ್ತು ನವಜಾತ ಶಿಶುವಿನ ಆರೈಕೆ."
    },
    visit: {
        en: "Visit us",
        mr: "आम्हाला भेटा",
        kn: "ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ"
    },
    top: {
        en: "Back to top",
        mr: "वर जा",
        kn: "ಮೇಲಕ್ಕೆ ಹೋಗಿ"
    },
    designedBy: {
        en: "Designed and developed by",
        mr: "रचना व निर्मिती",
        kn: "ವಿನ್ಯಾಸ ಮತ್ತು ಅಭಿವೃದ್ಧಿ:"
    },
    devTagline: {
        en: "Websites, software and digital solutions",
        mr: "वेबसाइट, सॉफ्टवेअर व डिजिटल सेवा",
        kn: "ವೆಬ್‌ಸೈಟ್‌ಗಳು, ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು"
    },
    devVisit: {
        en: "Visit codewinxitsolution.com",
        mr: "codewinxitsolution.com ला भेट द्या",
        kn: "codewinxitsolution.com ಗೆ ಭೇಟಿ ನೀಡಿ"
    },
    legal: {
        en: "Legal",
        mr: "कायदेशीर",
        kn: "ಕಾನೂನು"
    }
};
const doctorsExtra = {
    togetherTitle: {
        en: "Before birth and after birth, in one place",
        mr: "जन्मापूर्वी व जन्मानंतर, एकाच ठिकाणी",
        kn: "ಹುಟ್ಟುವ ಮೊದಲು ಮತ್ತು ಹುಟ್ಟಿದ ನಂತರ, ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ"
    },
    togetherBody: {
        en: "The two doctors work in different fields. Families can ask questions about the baby in the womb and, later, about the newborn without changing centre.",
        mr: "दोन्ही डॉक्टर वेगवेगळ्या क्षेत्रांत काम करतात. गर्भातील बाळाविषयी आणि नंतर नवजात शिशूविषयी कुटुंबांना केंद्र न बदलता प्रश्न विचारता येतात.",
        kn: "ಇಬ್ಬರು ವೈದ್ಯರು ಬೇರೆ ಬೇರೆ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಕುಟುಂಬಗಳು ಗರ್ಭದಲ್ಲಿರುವ ಮಗುವಿನ ಬಗ್ಗೆ ಮತ್ತು ನಂತರ ನವಜಾತ ಶಿಶುವಿನ ಬಗ್ಗೆ ಕೇಂದ್ರ ಬದಲಾಯಿಸದೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಬಹುದು."
    },
    steps: [
        {
            title: {
                en: "Scans and screening",
                mr: "स्कॅन व स्क्रीनिंग",
                kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಸ್ಕ್ರೀನಿಂಗ್"
            },
            body: {
                en: "Dr. Padmavati examines the baby with ultrasound and explains the findings.",
                mr: "डॉ. पद्मावती सोनोग्राफीने बाळाची तपासणी करून निष्कर्ष समजावतात.",
                kn: "ಡಾ. ಪದ್ಮಾವತಿ ಅವರು ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮೂಲಕ ಮಗುವನ್ನು ಪರೀಕ್ಷಿಸಿ ಸಂಶೋಧನೆಗಳನ್ನು ವಿವರಿಸುತ್ತಾರೆ."
            }
        },
        {
            title: {
                en: "Planning with your obstetrician",
                mr: "प्रसूती तज्ज्ञांसोबत नियोजन",
                kn: "ನಿಮ್ಮ ಪ್ರಸೂತಿ ತಜ್ಞರೊಂದಿಗೆ ಯೋಜನೆ"
            },
            body: {
                en: "Findings are shared so delivery can be planned with the doctor treating you.",
                mr: "प्रसूतीचे नियोजन करता यावे म्हणून निष्कर्ष तुमच्यावर उपचार करणाऱ्या डॉक्टरांना कळवले जातात.",
                kn: "ನಿಮಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವೈದ್ಯರೊಂದಿಗೆ ಹೆರಿಗೆಯನ್ನು ಯೋಜಿಸಲು ಸಂಶೋಧನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ."
            }
        },
        {
            title: {
                en: "The newborn",
                mr: "नवजात शिशू",
                kn: "ನವಜಾತ ಶಿಶು"
            },
            body: {
                en: "Dr. Pramod looks after newborn and child health after delivery.",
                mr: "प्रसूतीनंतर डॉ. प्रमोद नवजात शिशू व बालकांच्या आरोग्याची काळजी घेतात.",
                kn: "ಹೆರಿಗೆಯ ನಂತರ ನವಜಾತ ಶಿಶು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯವನ್ನು ಡಾ. ಪ್ರಮೋದ್ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ."
            }
        }
    ],
    photoTitle: {
        en: "Doctor photographs",
        mr: "डॉक्टरांची छायाचित्रे",
        kn: "ವೈದ್ಯರ ಛಾಯಾಚಿತ್ರಗಳು"
    },
    pathTitle: {
        en: "Training and qualifications",
        mr: "प्रशिक्षण व पात्रता",
        kn: "ತರಬೇತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆಗಳು"
    },
    questionsTitle: {
        en: "Before you consult",
        mr: "सल्ला घेण्यापूर्वी",
        kn: "ಸಮಾಲೋಚನೆಗೆ ಮೊದಲು"
    },
    questions: [
        {
            q: {
                en: "Do I need a referral?",
                mr: "चिठ्ठी आवश्यक आहे का?",
                kn: "ನನಗೆ ರೆಫರಲ್ ಬೇಕೇ?"
            },
            a: {
                en: "A referral from your treating doctor helps, because it tells us why the test is advised. Please call if you do not have one.",
                mr: "उपचार करणाऱ्या डॉक्टरांची चिठ्ठी उपयुक्त असते कारण तपासणी का सुचवली ते त्यातून कळते. नसल्यास कृपया फोन करा.",
                kn: "ನಿಮ್ಮ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರ ರೆಫರಲ್ ಸಹಾಯಕ, ಏಕೆಂದರೆ ಪರೀಕ್ಷೆಯನ್ನು ಏಕೆ ಸೂಚಿಸಲಾಗಿದೆ ಎಂದು ಅದು ನಮಗೆ ತಿಳಿಸುತ್ತದೆ. ಇಲ್ಲದಿದ್ದರೆ ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ."
            }
        },
        {
            q: {
                en: "Can my family come in with me?",
                mr: "कुटुंबातील व्यक्ती सोबत येऊ शकते का?",
                kn: "ನನ್ನ ಕುಟುಂಬದವರು ನನ್ನೊಂದಿಗೆ ಒಳಗೆ ಬರಬಹುದೇ?"
            },
            a: {
                en: "A family member is welcome for counselling. Please ask when you book about the examination room.",
                mr: "समुपदेशनासाठी कुटुंबातील व्यक्तीचे स्वागत आहे. तपासणी कक्षाविषयी वेळ ठरवताना विचारा.",
                kn: "ಸಮಾಲೋಚನೆಗೆ ಕುಟುಂಬದ ಸದಸ್ಯರಿಗೆ ಸ್ವಾಗತ. ಪರೀಕ್ಷಾ ಕೊಠಡಿಯ ಬಗ್ಗೆ ಬುಕ್ ಮಾಡುವಾಗ ಕೇಳಿ."
            }
        },
        {
            q: {
                en: "Will you tell me the sex of the baby?",
                mr: "बाळाचे लिंग सांगितले जाईल का?",
                kn: "ನೀವು ಮಗುವಿನ ಲಿಂಗವನ್ನು ತಿಳಿಸುತ್ತೀರಾ?"
            },
            a: {
                en: "No. Sex determination is prohibited by law and is never done at the centre.",
                mr: "नाही. गर्भलिंग निदान कायद्याने प्रतिबंधित आहे व केंद्रात कधीही केले जात नाही.",
                kn: "ಇಲ್ಲ. ಲಿಂಗ ಪತ್ತೆ ಕಾನೂನಿನಿಂದ ನಿಷೇಧಿಸಲಾಗಿದೆ ಮತ್ತು ಕೇಂದ್ರದಲ್ಲಿ ಎಂದಿಗೂ ಮಾಡುವುದಿಲ್ಲ."
            }
        }
    ]
};
const aboutExtra = {
    offerTitle: {
        en: "What the centre offers",
        mr: "केंद्रात काय उपलब्ध आहे",
        kn: "ಕೇಂದ್ರವು ಏನು ನೀಡುತ್ತದೆ"
    },
    offerBody: {
        en: "Services fall into three groups. Each one is explained on its own page.",
        mr: "सेवांचे तीन गट आहेत. प्रत्येक सेवेची माहिती तिच्या स्वतंत्र पानावर आहे.",
        kn: "ಸೇವೆಗಳು ಮೂರು ಗುಂಪುಗಳಾಗಿವೆ. ಪ್ರತಿಯೊಂದನ್ನೂ ಅದರದೇ ಆದ ಪುಟದಲ್ಲಿ ವಿವರಿಸಲಾಗಿದೆ."
    },
    servicesCount: {
        en: "{n} services",
        mr: "{n} सेवा",
        kn: "{n} ಸೇವೆಗಳು"
    },
    milestonesTitle: {
        en: "The centre at a glance",
        mr: "केंद्र एका दृष्टिक्षेपात",
        kn: "ಕೇಂದ್ರದ ಒಂದು ನೋಟ"
    },
    milestones: [
        {
            k: {
                en: "2022",
                mr: "२०२२",
                kn: "೨೦೨೨"
            },
            title: {
                en: "Centre established",
                mr: "केंद्राची स्थापना",
                kn: "ಕೇಂದ್ರ ಸ್ಥಾಪನೆ"
            },
            body: {
                en: "Opened at Mitra Nagar, Latur, to bring fetal medicine and advanced ultrasonography together.",
                mr: "गर्भ वैद्यकशास्त्र व प्रगत सोनोग्राफी एकत्र आणण्यासाठी मित्र नगर, लातूर येथे सुरू झाले.",
                kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಮತ್ತು ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿಯನ್ನು ಒಂದೆಡೆ ತರಲು ಲಾತೂರ್‌ನ ಮಿತ್ರ ನಗರದಲ್ಲಿ ಆರಂಭವಾಯಿತು."
            }
        },
        {
            k: {
                en: "2",
                mr: "२",
                kn: "೨"
            },
            title: {
                en: "Consultants",
                mr: "तज्ज्ञ डॉक्टर",
                kn: "ಸಲಹೆಗಾರರು"
            },
            body: {
                en: "One in maternal and fetal medicine, one in paediatrics and neonatology.",
                mr: "एक माता व गर्भ वैद्यकशास्त्रातील, एक बालरोग व नवजात शिशु क्षेत्रातील.",
                kn: "ಒಬ್ಬರು ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯದಲ್ಲಿ, ಇನ್ನೊಬ್ಬರು ಮಕ್ಕಳ ಮತ್ತು ನವಜಾತ ಶಿಶು ವೈದ್ಯಕೀಯದಲ್ಲಿ."
            }
        },
        {
            k: {
                en: "21",
                mr: "२१",
                kn: "೨೧"
            },
            title: {
                en: "Scans, procedures and clinics",
                mr: "स्कॅन, प्रक्रिया व क्लिनिक",
                kn: "ಸ್ಕ್ಯಾನ್‌ಗಳು, ಪ್ರಕ್ರಿಯೆಗಳು ಮತ್ತು ಕ್ಲಿನಿಕ್‌ಗಳು"
            },
            body: {
                en: "From the first screening scan to newborn care.",
                mr: "पहिल्या स्क्रीनिंग स्कॅनपासून नवजात शिशूच्या काळजीपर्यंत.",
                kn: "ಮೊದಲ ಸ್ಕ್ರೀನಿಂಗ್ ಸ್ಕ್ಯಾನ್‌ನಿಂದ ನವಜಾತ ಶಿಶುವಿನ ಆರೈಕೆಯವರೆಗೆ."
            }
        },
        {
            k: {
                en: "3",
                mr: "३",
                kn: "೩"
            },
            title: {
                en: "Languages",
                mr: "भाषा",
                kn: "ಭಾಷೆಗಳು"
            },
            body: {
                en: "This website is available in English, Marathi and Kannada.",
                mr: "हे संकेतस्थळ इंग्रजी, मराठी व कन्नडमध्ये उपलब्ध आहे.",
                kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಇಂಗ್ಲಿಷ್, ಮರಾಠಿ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯವಿದೆ."
            }
        }
    ],
    lawTitle: {
        en: "Law, consent and privacy",
        mr: "कायदा, संमती व गोपनीयता",
        kn: "ಕಾನೂನು, ಒಪ್ಪಿಗೆ ಮತ್ತು ಗೌಪ್ಯತೆ"
    },
    law: [
        {
            title: {
                en: "PC-PNDT Act",
                mr: "पीसीपीएनडीटी कायदा",
                kn: "ಪಿಸಿ-ಪಿಎನ್‌ಡಿಟಿ ಕಾಯ್ದೆ"
            },
            body: {
                en: "The Act is followed in every examination. Sex determination is prohibited and is never done.",
                mr: "प्रत्येक तपासणीत कायद्याचे पालन केले जाते. गर्भलिंग निदान प्रतिबंधित आहे व कधीही केले जात नाही.",
                kn: "ಪ್ರತಿ ಪರೀಕ್ಷೆಯಲ್ಲೂ ಕಾಯ್ದೆಯನ್ನು ಪಾಲಿಸಲಾಗುತ್ತದೆ. ಲಿಂಗ ಪತ್ತೆ ನಿಷೇಧಿಸಲಾಗಿದೆ ಮತ್ತು ಎಂದಿಗೂ ಮಾಡುವುದಿಲ್ಲ."
            }
        },
        {
            title: {
                en: "Written consent",
                mr: "लेखी संमती",
                kn: "ಲಿಖಿತ ಒಪ್ಪಿಗೆ"
            },
            body: {
                en: "Procedures are done only after counselling and written consent.",
                mr: "समुपदेशन व लेखी संमतीनंतरच प्रक्रिया केल्या जातात.",
                kn: "ಸಮಾಲೋಚನೆ ಮತ್ತು ಲಿಖಿತ ಒಪ್ಪಿಗೆಯ ನಂತರವೇ ಪ್ರಕ್ರಿಯೆಗಳನ್ನು ಮಾಡಲಾಗುತ್ತದೆ."
            }
        },
        {
            title: {
                en: "Confidential records",
                mr: "गोपनीय नोंदी",
                kn: "ಗೋಪ್ಯ ದಾಖಲೆಗಳು"
            },
            body: {
                en: "Your reports and personal details are kept confidential.",
                mr: "तुमचे अहवाल व वैयक्तिक माहिती गोपनीय ठेवली जाते.",
                kn: "ನಿಮ್ಮ ವರದಿಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ಗೋಪ್ಯವಾಗಿ ಇಡಲಾಗುತ್ತದೆ."
            }
        },
        {
            title: {
                en: "Honest information",
                mr: "प्रामाणिक माहिती",
                kn: "ಪ್ರಾಮಾಣಿಕ ಮಾಹಿತಿ"
            },
            body: {
                en: "This website follows the National Medical Commission's rules on advertising by doctors: factual information only.",
                mr: "हे संकेतस्थळ डॉक्टरांच्या जाहिरातीबाबत राष्ट्रीय वैद्यकीय आयोगाचे नियम पाळते: फक्त तथ्यात्मक माहिती.",
                kn: "ಈ ವೆಬ್‌ಸೈಟ್ ವೈದ್ಯರ ಜಾಹೀರಾತಿನ ಬಗ್ಗೆ ರಾಷ್ಟ್ರೀಯ ವೈದ್ಯಕೀಯ ಆಯೋಗದ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುತ್ತದೆ: ವಾಸ್ತವಿಕ ಮಾಹಿತಿ ಮಾತ್ರ."
            }
        }
    ]
};
const contactExtra = {
    waysTitle: {
        en: "Ways to reach us",
        mr: "संपर्काचे मार्ग",
        kn: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುವ ಮಾರ್ಗಗಳು"
    },
    faqTitle: {
        en: "Before you visit",
        mr: "भेटीपूर्वी",
        kn: "ಭೇಟಿಗೆ ಮೊದಲು"
    }
};
const serviceExtra = {
    askTitle: {
        en: "Questions you may want to ask",
        mr: "विचारण्यासारखे प्रश्न",
        kn: "ನೀವು ಕೇಳಬಹುದಾದ ಪ್ರಶ್ನೆಗಳು"
    },
    ask: {
        scans: [
            {
                en: "Why is this scan advised at this stage?",
                mr: "या टप्प्यावर हा स्कॅन का सुचवला आहे?",
                kn: "ಈ ಹಂತದಲ್ಲಿ ಈ ಸ್ಕ್ಯಾನ್ ಅನ್ನು ಏಕೆ ಸೂಚಿಸಲಾಗಿದೆ?"
            },
            {
                en: "What can this scan find, and what can it miss?",
                mr: "या स्कॅनमध्ये काय आढळू शकते व काय चुकू शकते?",
                kn: "ಈ ಸ್ಕ್ಯಾನ್ ಏನನ್ನು ಪತ್ತೆ ಮಾಡಬಲ್ಲದು, ಏನನ್ನು ತಪ್ಪಿಸಬಹುದು?"
            },
            {
                en: "If something unusual is seen, what happens next?",
                mr: "काही वेगळे दिसल्यास पुढे काय होते?",
                kn: "ಅಸಾಮಾನ್ಯವಾದುದು ಕಂಡುಬಂದರೆ ಮುಂದೇನಾಗುತ್ತದೆ?"
            },
            {
                en: "When will I get the report?",
                mr: "अहवाल केव्हा मिळेल?",
                kn: "ವರದಿ ಯಾವಾಗ ಸಿಗುತ್ತದೆ?"
            }
        ],
        procedures: [
            {
                en: "Why is this procedure advised for me?",
                mr: "ही प्रक्रिया माझ्यासाठी का सुचवली आहे?",
                kn: "ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನನಗೆ ಏಕೆ ಸೂಚಿಸಲಾಗಿದೆ?"
            },
            {
                en: "What are the risks, and what are the alternatives?",
                mr: "जोखीम काय आहे व पर्याय कोणते?",
                kn: "ಅಪಾಯಗಳೇನು, ಪರ್ಯಾಯಗಳೇನು?"
            },
            {
                en: "How should I rest and what warning signs should I watch for?",
                mr: "विश्रांती कशी घ्यावी व कोणती लक्षणे पाहावीत?",
                kn: "ನಾನು ಹೇಗೆ ವಿಶ್ರಾಂತಿ ಪಡೆಯಬೇಕು ಮತ್ತು ಯಾವ ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಬೇಕು?"
            },
            {
                en: "When will the result come and who will explain it?",
                mr: "निकाल केव्हा येईल व तो कोण समजावेल?",
                kn: "ಫಲಿತಾಂಶ ಯಾವಾಗ ಬರುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ಯಾರು ವಿವರಿಸುತ್ತಾರೆ?"
            }
        ],
        clinics: [
            {
                en: "What should I bring for the first visit?",
                mr: "पहिल्या भेटीला काय आणावे?",
                kn: "ಮೊದಲ ಭೇಟಿಗೆ ನಾನು ಏನನ್ನು ತರಬೇಕು?"
            },
            {
                en: "Which tests may be advised and why?",
                mr: "कोणत्या तपासण्या सुचवल्या जाऊ शकतात व का?",
                kn: "ಯಾವ ಪರೀಕ್ಷೆಗಳನ್ನು ಸೂಚಿಸಬಹುದು ಮತ್ತು ಏಕೆ?"
            },
            {
                en: "How will my treating doctor be kept informed?",
                mr: "माझ्या उपचार करणाऱ्या डॉक्टरांना कसे कळवले जाईल?",
                kn: "ನನ್ನ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರಿಗೆ ಹೇಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ?"
            },
            {
                en: "When should I come back for follow-up?",
                mr: "पाठपुराव्यासाठी केव्हा यावे?",
                kn: "ಅನುಸರಣೆಗೆ ನಾನು ಯಾವಾಗ ಮತ್ತೆ ಬರಬೇಕು?"
            }
        ]
    },
    sameWeeksTitle: {
        en: "Also around these weeks",
        mr: "याच आठवड्यांदरम्यान",
        kn: "ಈ ವಾರಗಳ ಆಸುಪಾಸಿನಲ್ಲಿರುವ ಇತರ ಸೇವೆಗಳು"
    }
};
}),"[project]/src/content/site.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/content/ui.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ui",
    ()=>ui
]);
const ui = {
    skip: {
        en: "Skip to content",
        mr: "मुख्य मजकुराकडे जा",
        kn: "ವಿಷಯಕ್ಕೆ ಹೋಗಿ"
    },
    menu: {
        en: "Menu",
        mr: "मेनू",
        kn: "ಮೆನು"
    },
    close: {
        en: "Close",
        mr: "बंद करा",
        kn: "ಮುಚ್ಚಿ"
    },
    switchLabel: {
        en: "Language",
        mr: "भाषा",
        kn: "ಭಾಷೆ"
    },
    nav: {
        home: {
            en: "Home",
            mr: "मुख्यपृष्ठ",
            kn: "ಮುಖಪುಟ"
        },
        services: {
            en: "Services",
            mr: "सेवा",
            kn: "ಸೇವೆಗಳು"
        },
        genetics: {
            en: "Genetics",
            mr: "जनुकशास्त्र",
            kn: "ಜೆನೆಟಿಕ್ಸ್"
        },
        library: {
            en: "Health Library",
            mr: "आरोग्य माहिती",
            kn: "ಆರೋಗ್ಯ ಗ್ರಂಥಾಲಯ"
        },
        terms: {
            en: "Terms",
            mr: "अटी व शर्ती",
            kn: "ನಿಯಮಗಳು"
        },
        timeline: {
            en: "Pregnancy Timeline",
            mr: "गर्भावस्था वेळापत्रक",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ವೇಳಾಪಟ್ಟಿ"
        },
        doctors: {
            en: "Doctors",
            mr: "डॉक्टर",
            kn: "ವೈದ್ಯರು"
        },
        about: {
            en: "About",
            mr: "आमच्याविषयी",
            kn: "ನಮ್ಮ ಬಗ್ಗೆ"
        },
        faq: {
            en: "FAQ",
            mr: "प्रश्नोत्तरे",
            kn: "ಪ್ರಶ್ನೋತ್ತರ"
        },
        contact: {
            en: "Contact",
            mr: "संपर्क",
            kn: "ಸಂಪರ್ಕ"
        },
        gallery: {
            en: "Gallery",
            mr: "छायाचित्रे",
            kn: "ಚಿತ್ರಸಂಪುಟ"
        },
        privacy: {
            en: "Privacy",
            mr: "गोपनीयता",
            kn: "ಗೌಪ್ಯತೆ"
        }
    },
    actions: {
        call: {
            en: "Call the centre",
            mr: "केंद्राला फोन करा",
            kn: "ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ"
        },
        callShort: {
            en: "Call",
            mr: "फोन",
            kn: "ಕರೆ"
        },
        appointment: {
            en: "Request appointment",
            mr: "भेटीची वेळ घ्या",
            kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿಸಿ"
        },
        directions: {
            en: "Get directions",
            mr: "रस्ता पहा",
            kn: "ದಾರಿ ತಿಳಿಯಿರಿ"
        },
        allServices: {
            en: "View all services",
            mr: "सर्व सेवा पहा",
            kn: "ಎಲ್ಲ ಸೇವೆಗಳನ್ನು ನೋಡಿ"
        },
        details: {
            en: "Details",
            mr: "सविस्तर",
            kn: "ವಿವರಗಳು"
        },
        timeline: {
            en: "Open full timeline",
            mr: "संपूर्ण वेळापत्रक पहा",
            kn: "ಪೂರ್ಣ ವೇಳಾಪಟ್ಟಿ ತೆರೆಯಿರಿ"
        },
        doctors: {
            en: "Doctor profiles",
            mr: "डॉक्टरांची माहिती",
            kn: "ವೈದ್ಯರ ಪ್ರೊಫೈಲ್‌ಗಳು"
        },
        email: {
            en: "Email",
            mr: "ई-मेल",
            kn: "ಇಮೇಲ್"
        },
        whatsapp: {
            en: "WhatsApp",
            mr: "व्हॉट्सॲप",
            kn: "ವಾಟ್ಸ್‌ಆ್ಯಪ್"
        },
        home: {
            en: "Go to home page",
            mr: "मुख्यपृष्ठावर जा",
            kn: "ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ"
        }
    },
    labels: {
        address: {
            en: "Address",
            mr: "पत्ता",
            kn: "ವಿಳಾಸ"
        },
        phone: {
            en: "Phone",
            mr: "दूरध्वनी",
            kn: "ದೂರವಾಣಿ"
        },
        email: {
            en: "Email",
            mr: "ई-मेल",
            kn: "ಇಮೇಲ್"
        },
        hours: {
            en: "Timings",
            mr: "वेळ",
            kn: "ಸಮಯ"
        },
        hoursUnknown: {
            en: "Please call to confirm timings",
            mr: "वेळ निश्चित करण्यासाठी कृपया फोन करा",
            kn: "ಸಮಯ ದೃಢಪಡಿಸಲು ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ"
        },
        week: {
            en: "Week",
            mr: "आठवडा",
            kn: "ವಾರ"
        },
        weeks: {
            en: "Weeks {from}–{to}",
            mr: "आठवडे {from}–{to}",
            kn: "{from}–{to} ವಾರಗಳು"
        },
        anyTime: {
            en: "As advised by your doctor",
            mr: "डॉक्टरांच्या सल्ल्यानुसार",
            kn: "ನಿಮ್ಮ ವೈದ್ಯರ ಸಲಹೆಯಂತೆ"
        },
        fmfId: {
            en: "FMF ID",
            mr: "एफएमएफ आयडी",
            kn: "ಎಫ್‌ಎಂಎಫ್ ಐಡಿ"
        },
        regNo: {
            en: "Registration No.",
            mr: "नोंदणी क्र.",
            kn: "ನೋಂದಣಿ ಸಂಖ್ಯೆ"
        },
        pcpndtReg: {
            en: "PC-PNDT Registration No.",
            mr: "पीसीपीएनडीटी नोंदणी क्र.",
            kn: "ಪಿಸಿ-ಪಿಎನ್‌ಡಿಟಿ ನೋಂದಣಿ ಸಂಖ್ಯೆ"
        },
        quickLinks: {
            en: "Quick links",
            mr: "महत्त्वाचे दुवे",
            kn: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು"
        },
        breadcrumb: {
            en: "Breadcrumb",
            mr: "पृष्ठ मार्ग",
            kn: "ಬ್ರೆಡ್‌ಕ್ರಂಬ್"
        }
    },
    notice: {
        title: {
            en: "Sex determination is not done here",
            mr: "येथे गर्भलिंग निदान केले जात नाही",
            kn: "ಇಲ್ಲಿ ಲಿಂಗ ಪತ್ತೆ ಮಾಡುವುದಿಲ್ಲ"
        },
        body: {
            en: "Disclosing the sex of the foetus is prohibited and punishable under the Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act, 1994.",
            mr: "गर्भलिंग निदान व प्रसूतिपूर्व निदान तंत्र (लिंग निवडीस प्रतिबंध) अधिनियम, १९९४ अंतर्गत गर्भाचे लिंग सांगणे प्रतिबंधित असून तो दंडनीय गुन्हा आहे.",
            kn: "ಭ್ರೂಣದ ಲಿಂಗವನ್ನು ಬಹಿರಂಗಪಡಿಸುವುದು ಗರ್ಭಧಾರಣೆ ಪೂರ್ವ ಮತ್ತು ಪ್ರಸವಪೂರ್ವ ರೋಗನಿರ್ಣಯ ತಂತ್ರಗಳ (ಲಿಂಗ ಆಯ್ಕೆ ನಿಷೇಧ) ಕಾಯ್ದೆ, ೧೯೯೪ರ ಅಡಿಯಲ್ಲಿ ನಿಷೇಧಿತ ಮತ್ತು ದಂಡನೀಯ."
        }
    },
    follow: {
        en: "Social media",
        mr: "सोशल मीडिया",
        kn: "ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ"
    },
    aiNotice: {
        en: "Website text and translation were prepared with AI assistance.",
        mr: "संकेतस्थळावरील मजकूर व भाषांतर एआयच्या साहाय्याने तयार केले आहे.",
        kn: "ವೆಬ್‌ಸೈಟ್‌ನ ಪಠ್ಯ ಮತ್ತು ಅನುವಾದವನ್ನು ಎಐ ಸಹಾಯದಿಂದ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ."
    },
    reviewed: {
        en: "Medically reviewed by {by} on {date}.",
        mr: "वैद्यकीय पडताळणी: {by}, दिनांक {date}.",
        kn: "{date} ರಂದು {by} ಅವರಿಂದ ವೈದ್ಯಕೀಯವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ."
    },
    reviewPending: {
        en: "Medical review by the centre's doctors is pending.",
        mr: "केंद्राच्या डॉक्टरांकडून वैद्यकीय पडताळणी बाकी आहे.",
        kn: "ಕೇಂದ್ರದ ವೈದ್ಯರಿಂದ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ."
    },
    disclaimer: {
        en: "Information on this website is for general education only. It is not medical advice and does not replace consultation with a qualified doctor. Results differ from person to person.",
        mr: "या संकेतस्थळावरील माहिती केवळ सर्वसाधारण जनजागृतीसाठी आहे. हा वैद्यकीय सल्ला नाही व पात्र डॉक्टरांच्या सल्ल्याला पर्याय नाही. प्रत्येक व्यक्तीत निष्कर्ष वेगळे असू शकतात.",
        kn: "ಈ ವೆಬ್‌ಸೈಟ್‌ನ ಮಾಹಿತಿ ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಮಾತ್ರ. ಇದು ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ ಮತ್ತು ಅರ್ಹ ವೈದ್ಯರ ಸಮಾಲೋಚನೆಗೆ ಪರ್ಯಾಯವಲ್ಲ. ಫಲಿತಾಂಶಗಳು ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಭಿನ್ನವಾಗಿರುತ್ತವೆ."
    },
    emergency: {
        en: "Bleeding, severe pain, leaking water or reduced baby movements need urgent medical care. Go to the nearest maternity hospital immediately.",
        mr: "रक्तस्राव, तीव्र वेदना, पाणी जाणे किंवा बाळाची हालचाल कमी होणे यासाठी तातडीच्या उपचारांची गरज असते. त्वरित जवळच्या प्रसूती रुग्णालयात जा.",
        kn: "ರಕ್ತಸ್ರಾವ, ತೀವ್ರ ನೋವು, ನೀರು ಸೋರುವುದು ಅಥವಾ ಮಗುವಿನ ಚಲನೆ ಕಡಿಮೆಯಾಗುವುದಕ್ಕೆ ತುರ್ತು ವೈದ್ಯಕೀಯ ಆರೈಕೆ ಬೇಕು. ತಕ್ಷಣ ಹತ್ತಿರದ ಹೆರಿಗೆ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ."
    },
    rights: {
        en: "All rights reserved.",
        mr: "सर्व हक्क राखीव.",
        kn: "ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."
    }
};
}),"[project]/src/i18n/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "defaultLocale",
    ()=>defaultLocale,
    "fill",
    ()=>fill,
    "isLocale",
    ()=>isLocale,
    "localeInfo",
    ()=>localeInfo,
    "localePath",
    ()=>localePath,
    "locales",
    ()=>locales,
    "num",
    ()=>num,
    "t",
    ()=>t
]);
const locales = [
    "en",
    "mr",
    "kn"
];
const defaultLocale = "en";
const localeInfo = Object.fromEntries([
    [
        "en",
        {
            label: "EN",
            name: "English",
            htmlLang: "en",
            ogLocale: "en_IN",
            digits: "0123456789"
        }
    ],
    [
        "mr",
        {
            label: "मराठी",
            name: "मराठी",
            htmlLang: "mr",
            ogLocale: "mr_IN",
            digits: "०१२३४५६७८९"
        }
    ],
    [
        "kn",
        {
            label: "ಕನ್ನಡ",
            name: "ಕನ್ನಡ",
            htmlLang: "kn",
            ogLocale: "kn_IN",
            digits: "೦೧೨೩೪೫೬೭೮೯"
        }
    ]
]);
const isLocale = (value)=>locales.includes(value);
const t = (text, locale)=>text[locale];
const num = (value, locale)=>{
    const digits = localeInfo[locale].digits;
    return locale === "en" ? String(value) : String(value).replace(/\d/g, (d)=>digits[Number(d)]);
};
const fill = (text, values)=>text.replace(/\{(\w+)\}/g, (_, key)=>values[key] ?? "");
const localePath = (locale, path = "")=>`/${locale}${path === "/" ? "" : path}`;
}),"[project]/src/lib/contact.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "whatsappNumber",
    ()=>whatsappNumber,
    "whatsappUrl",
    ()=>whatsappUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
;
;
;
const whatsappNumber = ()=>(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].whatsapp || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phones[0].tel).replace(/\D/g, "");
const whatsappUrl = (locale)=>`https://wa.me/${whatsappNumber()}?text=${encodeURIComponent((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["floating"].message, locale))}`;
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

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
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0dfnpyyt6a4jj._.js.map