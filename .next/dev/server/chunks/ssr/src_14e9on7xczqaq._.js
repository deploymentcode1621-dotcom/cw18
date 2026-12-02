module.exports = [
"[project]/src/components/home/CarePathway.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CarePathway",
    ()=>CarePathway
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/services.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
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
const tone = [
    "bg-lilac text-plum",
    "bg-blush text-rose",
    "bg-mint text-teal",
    "bg-[#fdebd2] text-[#8a5a12]",
    "bg-ink text-white"
];
const cell = [
    "bg-[#8f78b5]",
    "bg-[#d81b60]",
    "bg-[#2f6f72]",
    "bg-[#d99a2b]",
    "bg-ink"
];
function CarePathway({ locale, tinted = false }) {
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const stage = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].stages[active];
    const [from, to] = stage.range;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `${tinted ? "bg-white" : "bg-paper"} py-20`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "shell",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "h2 max-w-3xl",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].title, locale)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/CarePathway.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-3 max-w-3xl text-lg text-ink/70",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].body, locale)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/CarePathway.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-10",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-[3px]",
                            children: [
                                Array.from({
                                    length: 40
                                }, (_, i)=>i + 1).map((w)=>{
                                    const owner = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].stages.findIndex((s)=>w >= s.range[0] && w <= s.range[1]);
                                    const on = w >= from && w <= to && active < 4;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `h-10 flex-1 rounded-sm transition-all duration-500 sm:h-14 ${on ? `${cell[owner]} -translate-y-1.5 scale-y-110` : "bg-ink/10"}`
                                    }, w, false, {
                                        fileName: "[project]/src/components/home/CarePathway.tsx",
                                        lineNumber: 33,
                                        columnNumber: 17
                                    }, this);
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `flex h-10 w-12 items-center justify-center rounded-sm text-[0.6rem] font-bold uppercase transition-all duration-500 sm:h-14 sm:w-16 ${active === 4 ? "-translate-y-1.5 bg-ink text-white" : "bg-ink/10 text-ink/50"}`,
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].after, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 36,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/CarePathway.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 flex justify-between text-xs font-bold text-ink/60",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.week, locale),
                                        " ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(1, locale)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(14, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 40,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(28, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 41,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].birth, locale),
                                        " · ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(40, locale)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/CarePathway.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/CarePathway.tsx",
                    lineNumber: 27,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            role: "tablist",
                            "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].railLabel, locale),
                            className: "grid gap-2",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].stages.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": i === active,
                                    "aria-controls": "stage-panel",
                                    id: `stage-${s.id}`,
                                    onClick: ()=>setActive(i),
                                    className: `flex items-center gap-4 rounded-2xl border-2 p-3 text-left transition ${i === active ? "border-ink bg-white shadow-lg" : "border-transparent bg-white/60 hover:bg-white"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `grid size-11 shrink-0 place-items-center rounded-xl font-display text-lg font-bold ${tone[i]}`,
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(i + 1, locale)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/CarePathway.tsx",
                                            lineNumber: 51,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "block font-bold leading-snug",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.name, locale)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                                    lineNumber: 53,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm text-ink/60",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.when, locale)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/CarePathway.tsx",
                                            lineNumber: 52,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, s.id, true, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 49,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/CarePathway.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            id: "stage-panel",
                            role: "tabpanel",
                            "aria-labelledby": `stage-${stage.id}`,
                            className: "card rise p-6 sm:p-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: `inline-flex rounded-full px-4 py-1.5 text-sm font-bold ${tone[active]}`,
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(stage.when, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "mt-4 text-3xl font-semibold",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(stage.name, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-lg text-ink/75",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(stage.body, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-6 text-sm font-bold text-ink/60",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pathway"].commonly, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "mt-3 grid gap-2 sm:grid-cols-2",
                                    children: stage.slugs.map((slug)=>{
                                        const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getService"])(slug);
                                        if (!s) return null;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, `/services/${slug}`),
                                                className: "group flex items-center justify-between gap-3 rounded-2xl border border-ink/10 px-4 py-3 font-bold transition hover:border-rose/40 hover:text-rose",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.title, locale),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                        name: "arrow",
                                                        className: "size-4 shrink-0 transition group-hover:translate-x-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/CarePathway.tsx",
                                                        lineNumber: 73,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/CarePathway.tsx",
                                                lineNumber: 71,
                                                columnNumber: 21
                                            }, this)
                                        }, slug, false, {
                                            fileName: "[project]/src/components/home/CarePathway.tsx",
                                            lineNumber: 70,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, stage.id, true, {
                            fileName: "[project]/src/components/home/CarePathway.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/CarePathway.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/CarePathway.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/CarePathway.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/home/Hero.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Hero",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/pages.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/services.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Helix$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Helix.tsx [app-ssr] (ecmascript)");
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
;
;
/* ------------------------------------------------------------------ */ /*  Text that belongs only to this hero (English + Marathi pairs)       */ /* ------------------------------------------------------------------ */ const copy = {
    hours: {
        en: "Mon–Sat · 10:00 AM – 6:00 PM",
        mr: "सोम–शनि · सकाळी १०:०० ते सायं. ६:००"
    },
    open: {
        en: "Open now · until {time}",
        mr: "आता सुरू · {time} पर्यंत"
    },
    closed: {
        en: "Closed now · opens {day} at {time}",
        mr: "आता बंद · {day} {time} ला सुरू"
    },
    today: {
        en: "today",
        mr: "आज"
    },
    days: [
        {
            en: "Sunday",
            mr: "रविवारी"
        },
        {
            en: "Monday",
            mr: "सोमवारी"
        },
        {
            en: "Tuesday",
            mr: "मंगळवारी"
        },
        {
            en: "Wednesday",
            mr: "बुधवारी"
        },
        {
            en: "Thursday",
            mr: "गुरुवारी"
        },
        {
            en: "Friday",
            mr: "शुक्रवारी"
        },
        {
            en: "Saturday",
            mr: "शनिवारी"
        }
    ],
    am: {
        en: "AM",
        mr: "सकाळी"
    },
    noon: {
        en: "PM",
        mr: "दुपारी"
    },
    pm: {
        en: "PM",
        mr: "सायं."
    },
    illustration: {
        en: "Animated illustration, not a real scan",
        mr: "अ‍ॅनिमेटेड चित्रण, प्रत्यक्ष स्कॅन नाही"
    },
    pause: {
        en: "Pause animation",
        mr: "अ‍ॅनिमेशन थांबवा"
    },
    play: {
        en: "Play animation",
        mr: "अ‍ॅनिमेशन सुरू करा"
    },
    more: {
        en: "+{n} more",
        mr: "+{n} आणखी"
    },
    size: {
        en: "Size shown is illustrative only",
        mr: "दाखवलेला आकार केवळ चित्रणासाठी आहे"
    }
};
/* ------------------------------------------------------------------ */ /*  Centre timings. Keep in step with `openingHours` in site.ts         */ /* ------------------------------------------------------------------ */ const OPEN_DAYS = [
    1,
    2,
    3,
    4,
    5,
    6
]; // Monday to Saturday
const OPEN_MIN = 10 * 60;
const CLOSE_MIN = 18 * 60;
const WEEKDAYS = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat"
];
/** Reads the clock in India, so visitors abroad also see the centre's local state. */ function readStatus() {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23"
    }).formatToParts(new Date());
    const get = (type)=>parts.find((p)=>p.type === type)?.value ?? "0";
    const weekday = WEEKDAYS.indexOf(get("weekday"));
    const minutes = Number(get("hour")) * 60 + Number(get("minute"));
    const workday = OPEN_DAYS.includes(weekday);
    if (workday && minutes >= OPEN_MIN && minutes < CLOSE_MIN) return {
        open: true,
        today: true,
        day: weekday
    };
    if (workday && minutes < OPEN_MIN) return {
        open: false,
        today: true,
        day: weekday
    };
    for(let i = 1; i <= 7; i++){
        const day = (weekday + i) % 7;
        if (OPEN_DAYS.includes(day)) return {
            open: false,
            today: false,
            day
        };
    }
    return {
        open: false,
        today: false,
        day: 1
    };
}
function useOpenStatus() {
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null); // null on the server: no mismatch
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const update = ()=>setStatus(readStatus());
        update();
        const id = window.setInterval(update, 30_000);
        return ()=>window.clearInterval(id);
    }, []);
    return status;
}
function clock(minutes, locale) {
    const h = Math.floor(minutes / 60);
    const m = String(minutes % 60).padStart(2, "0");
    const h12 = h % 12 === 0 ? 12 : h % 12;
    if (locale === "en") return `${h12}:${m} ${h < 12 ? "AM" : "PM"}`;
    const period = h < 12 ? copy.am.mr : h < 17 ? copy.noon.mr : copy.pm.mr;
    return `${period} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(h12, locale)}:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(m, locale)}`;
}
/* ------------------------------------------------------------------ */ /*  The scanner picture: drawn on a small canvas, 200 x 150 pixels      */ /* ------------------------------------------------------------------ */ const W = 200;
const H = 150;
const APEX_X = 100;
const APEX_Y = 8;
const RADIUS = 138;
const SPAN = 42 * Math.PI / 180; // half-angle of the fan
const BODY_Y = APEX_Y + RADIUS * 0.54;
/** Size of the soft rounded shape for a given week. Purely illustrative. */ const sizeForWeek = (week)=>7 + (week - 4) / 36 * 27;
function noise(x, y, seed) {
    let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
    n = Math.imul(n ^ n >>> 13, 1274126177);
    n ^= n >>> 16;
    return (n >>> 0) / 4294967295;
}
function paint(ctx, image, now, size, beam, pulse) {
    const data = image.data;
    const seed = Math.floor(now / 90);
    for(let y = 0; y < H; y++){
        for(let x = 0; x < W; x++){
            const i = (y * W + x) * 4;
            const dx = x - APEX_X;
            const dy = y - APEX_Y;
            const r = Math.hypot(dx, dy);
            const a = Math.atan2(dx, dy);
            if (r > RADIUS || r < 5 || Math.abs(a) > SPAN) {
                data[i + 3] = 0;
                continue;
            }
            let speckle = noise(x, y, seed);
            speckle = 0.25 + 0.75 * speckle * speckle;
            speckle *= 0.82 + 0.18 * Math.sin(x * 0.19 + now * 0.0004) * Math.cos(y * 0.23);
            // outer rounded shape: dark inside, bright rim
            const ex = dx / (size * 0.92);
            const ey = (y - BODY_Y) / (size * 1.12);
            const e = Math.hypot(ex, ey);
            let b = speckle * 0.55;
            if (e < 1) {
                b = speckle * 0.14;
                // smaller inner shape that gently pulses
                const k = 1 - 0.1 * pulse;
                const ix = (dx + size * 0.28) / (size * 0.3 * k);
                const iy = (y - BODY_Y + size * 0.1) / (size * 0.34 * k);
                const ie = Math.hypot(ix, iy);
                if (ie < 1) b = 0.22 + speckle * 0.4 * (1 - ie * 0.5);
            }
            b += Math.exp(-((e - 1) * (e - 1)) / 0.012) * (0.55 + 0.2 * speckle);
            // the sweeping beam
            const off = a - beam;
            b += Math.exp(-(off * off) / 0.006) * 0.28;
            // deeper = fainter, like real ultrasound
            const depth = r / RADIUS;
            b *= 1 - 0.55 * depth * depth;
            b = Math.min(1, b);
            const feather = Math.max(0, Math.min(1, (SPAN - Math.abs(a)) * r * 0.5, (RADIUS - r) * 0.5));
            data[i] = 34 + b * 205;
            data[i + 1] = 30 + b * 196;
            data[i + 2] = 66 + b * 189;
            data[i + 3] = 255 * feather;
        }
    }
    ctx.putImageData(image, 0, 0);
}
function ScanCanvas({ week, animate, beamLine }) {
    const canvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(sizeForWeek(week));
    const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(sizeForWeek(week));
    const redraw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // new week: move toward the new size (or jump, when animation is off)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        target.current = sizeForWeek(week);
        if (!animate) {
            current.current = target.current;
            redraw.current?.();
        }
    }, [
        week,
        animate
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = canvas.current;
        const ctx = el?.getContext("2d");
        if (!el || !ctx) return;
        const image = ctx.createImageData(W, H);
        const setBeam = (rad)=>beamLine.current?.setAttribute("transform", `rotate(${-rad * 180 / Math.PI} 200 16)`);
        if (!animate) {
            redraw.current = ()=>{
                paint(ctx, image, 0, current.current, 0, 0);
                setBeam(0);
            };
            redraw.current();
            return ()=>{
                redraw.current = null;
            };
        }
        let frame = 0;
        let last = 0;
        let visible = true;
        const observer = new IntersectionObserver(([entry])=>visible = entry.isIntersecting);
        observer.observe(el);
        const tick = (now)=>{
            frame = requestAnimationFrame(tick);
            if (!visible || document.hidden || now - last < 48) return; // about 20 pictures a second
            last = now;
            current.current += (target.current - current.current) * 0.12;
            const beam = Math.sin(now / 1700) * SPAN * 0.92;
            const pulse = Math.exp(-(now % 1200 / 1200) * 5);
            paint(ctx, image, now, current.current, beam, pulse);
            setBeam(beam);
        };
        frame = requestAnimationFrame(tick);
        return ()=>{
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [
        animate,
        beamLine
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvas,
        width: W,
        height: H,
        "aria-hidden": "true",
        className: "absolute inset-0 size-full object-cover [filter:contrast(1.12)_saturate(1.1)]"
    }, void 0, false, {
        fileName: "[project]/src/components/home/Hero.tsx",
        lineNumber: 227,
        columnNumber: 10
    }, this);
}
/* ------------------------------------------------------------------ */ /*  Small drawings                                                      */ /* ------------------------------------------------------------------ */ const FAN = {
    x: 200,
    y: 16,
    r: 276,
    a: SPAN
};
const fanPoint = (r, side)=>`${(FAN.x + side * r * Math.sin(FAN.a)).toFixed(1)} ${(FAN.y + r * Math.cos(FAN.a)).toFixed(1)}`;
const arc = (r)=>`M${fanPoint(r, -1)} A${r} ${r} 0 0 0 ${fanPoint(r, 1)}`;
/** One heartbeat-style period; repeated twice so the loop is seamless. */ const ECG = "h40 l6 -5 l6 5 h26 l5 7 l7 -36 l7 44 l5 -15 h22 q12 -14 24 0 h52";
const trimesterOf = (week)=>week <= 13 ? 0 : week <= 27 ? 1 : 2;
const trimesterColor = [
    "#ff8fb8",
    "#c4b0ff",
    "#7fd6cf"
];
const css = `
.hx-in { animation: hx-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: var(--d, 0s); }
@keyframes hx-in { from { opacity: 0; transform: translateY(26px); filter: blur(6px); } }
.hx-aurora { animation: hx-drift 18s ease-in-out infinite alternate; }
@keyframes hx-drift { to { transform: translate3d(7%, -9%, 0) scale(1.18); } }
.hx-shimmer { background-size: 220% 100%; animation: hx-shimmer 6s linear infinite; }
@keyframes hx-shimmer { to { background-position: -220% 0; } }
.hx-ping { animation: hx-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes hx-ping { 75%, 100% { transform: scale(2.6); opacity: 0; } }
.hx-ecg { animation: hx-slide 4.5s linear infinite; }
.hx-marquee { animation: hx-slide 80s linear infinite; }
@keyframes hx-slide { to { transform: translateX(-50%); } }
.hx-ring { animation: hx-ring 4s ease-out infinite; }
@keyframes hx-ring { from { transform: scale(0.9); opacity: 0.35; } to { transform: scale(1.12); opacity: 0; } }
.hx-paused, .hx-paused * { animation-play-state: paused !important; }
.hx-range { -webkit-appearance: none; appearance: none; height: 28px; background: transparent; }
.hx-range::-webkit-slider-runnable-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ff8fb8 0 33%, #c4b0ff 33% 69%, #7fd6cf 69%); opacity: 0.55; }
.hx-range::-moz-range-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ff8fb8 0 33%, #c4b0ff 33% 69%, #7fd6cf 69%); opacity: 0.55; }
.hx-range::-webkit-slider-thumb { -webkit-appearance: none; margin-top: -9px; width: 24px; height: 24px; border-radius: 9999px; background: #fff; border: 4px solid #ab1450; box-shadow: 0 0 0 6px rgb(255 143 184 / 0.25); }
.hx-range::-moz-range-thumb { width: 18px; height: 18px; border-radius: 9999px; background: #fff; border: 4px solid #ab1450; box-shadow: 0 0 0 6px rgb(255 143 184 / 0.25); }
`;
function Hero({ locale }) {
    const [week, setWeek] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(12);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [reduced, setReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const status = useOpenStatus();
    const tilt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const beamLine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = ()=>setReduced(query.matches);
        update();
        query.addEventListener("change", update);
        return ()=>query.removeEventListener("change", update);
    }, []);
    const animate = !paused && !reduced;
    const trimester = trimesterOf(week);
    const due = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["services"].filter((s)=>s.weeks && week >= s.weeks[0] && week <= s.weeks[1]);
    const liveText = status ? status.open ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.open, locale), {
        time: clock(CLOSE_MIN, locale)
    }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.closed, locale), {
        day: status.today ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.today, locale) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.days[status.day], locale),
        time: clock(OPEN_MIN, locale)
    }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.hours, locale);
    const onMove = (e)=>{
        const el = tilt.current;
        if (!el || !animate || e.pointerType !== "mouse") return;
        const box = el.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        el.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    };
    const onLeave = ()=>{
        if (tilt.current) tilt.current.style.transform = "";
    };
    const delay = (s)=>({
            "--d": `${s}s`
        });
    return(// On large screens the hero is exactly one screen tall (below the 5rem header).
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `hx relative isolate flex flex-col overflow-hidden bg-[#150f26] text-white lg:h-[calc(100svh-5rem)] lg:min-h-[32rem] ${animate ? "" : "hx-paused"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: css
            }, void 0, false, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 312,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_85%_10%,#46307a_0%,transparent_60%),radial-gradient(40rem_30rem_at_0%_100%,#2f6f72_0%,transparent_60%)] opacity-80"
            }, void 0, false, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 315,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "hx-aurora absolute -left-24 top-10 -z-10 size-[26rem] rounded-full bg-[#ab1450] opacity-30 blur-[110px]"
            }, void 0, false, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 316,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "hx-aurora absolute -right-20 bottom-0 -z-10 size-[24rem] rounded-full bg-[#8f78b5] opacity-30 blur-[110px] [animation-delay:-9s]"
            }, void 0, false, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 317,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:26px_26px]"
            }, void 0, false, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 318,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Helix$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Helix"], {
                className: "pointer-events-none absolute left-[38%] top-0 -z-10 hidden h-full max-h-[44rem] text-white opacity-[0.12] lg:block"
            }, void 0, false, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 319,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "shell grid flex-1 items-center gap-10 py-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10 lg:py-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hx-in inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold backdrop-blur",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].hero.eyebrow, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Hero.tsx",
                                lineNumber: 324,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "mt-4 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[clamp(2.4rem,min(4.4vw,8.5vh),4.4rem)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hx-in block",
                                        style: delay(0.1),
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].hero.titleStart, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Hero.tsx",
                                        lineNumber: 329,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hx-in hx-shimmer block bg-gradient-to-r from-[#ff8fb8] via-white to-[#ff8fb8] bg-clip-text pb-[0.12em] text-transparent",
                                        style: delay(0.28),
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].hero.titleAccent, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/Hero.tsx",
                                        lineNumber: 330,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/Hero.tsx",
                                lineNumber: 328,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hx-in mt-3 max-w-lg text-base text-white/80 lg:text-[clamp(0.95rem,2.2vh,1.125rem)]",
                                style: delay(0.45),
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].hero.body, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/Hero.tsx",
                                lineNumber: 335,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hx-in mt-5 flex flex-wrap gap-3",
                                style: delay(0.6),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        className: "btn bg-[#d81b60] text-white shadow-[0_0_44px_-6px_#d81b60] hover:bg-white hover:text-ink",
                                        href: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, "/contact")}#appointment`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                name: "calendar"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                lineNumber: 341,
                                                columnNumber: 15
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].actions.appointment, locale)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/Hero.tsx",
                                        lineNumber: 340,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "btn border border-white/30 text-white hover:bg-white/10",
                                        href: `tel:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phones[0].tel}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                name: "phone"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                lineNumber: 345,
                                                columnNumber: 15
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phones[0].display, locale)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/Hero.tsx",
                                        lineNumber: 344,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/Hero.tsx",
                                lineNumber: 339,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hx-in mt-5 grid max-w-md gap-3",
                                style: delay(0.75),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        role: "status",
                                        className: "inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-4 pr-5 text-sm font-bold backdrop-blur",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "relative flex size-3 shrink-0",
                                                children: [
                                                    status?.open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        className: "hx-ping absolute inset-0 rounded-full bg-[#3ddc97]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/Hero.tsx",
                                                        lineNumber: 353,
                                                        columnNumber: 34
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `relative size-3 rounded-full ${status ? status.open ? "bg-[#3ddc97]" : "bg-[#f5b84a]" : "bg-white/50"}`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/Hero.tsx",
                                                        lineNumber: 354,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                lineNumber: 352,
                                                columnNumber: 15
                                            }, this),
                                            liveText
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/Hero.tsx",
                                        lineNumber: 351,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "flex gap-3 text-sm text-white/70",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                name: "pin",
                                                className: "size-5 shrink-0 text-[#ff8fb8]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                lineNumber: 359,
                                                columnNumber: 15
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].address, locale)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/Hero.tsx",
                                        lineNumber: 358,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/Hero.tsx",
                                lineNumber: 350,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/Hero.tsx",
                        lineNumber: 323,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hx-in",
                        style: delay(0.3),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: tilt,
                            onPointerMove: onMove,
                            onPointerLeave: onLeave,
                            className: "relative transition-transform duration-300 ease-out will-change-transform",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "aria-hidden": "true",
                                    className: "hx-ring absolute -inset-3 rounded-[2.4rem] border border-[#ff8fb8]/40"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/Hero.tsx",
                                    lineNumber: 368,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative grid overflow-hidden rounded-[2rem] border border-white/15 bg-[#0d0a1a] shadow-[0_40px_90px_-20px_rgb(0_0_0/0.7)] md:grid-cols-[1.1fr_1fr]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative aspect-[4/3] md:aspect-auto md:min-h-[clamp(18rem,58vh,38rem)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ScanCanvas, {
                                                    week: week,
                                                    animate: animate,
                                                    beamLine: beamLine
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 373,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 400 300",
                                                    preserveAspectRatio: "xMidYMid slice",
                                                    "aria-hidden": "true",
                                                    className: "absolute inset-0 size-full",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        fill: "none",
                                                        stroke: "#c4b0ff",
                                                        strokeWidth: "1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: `M${FAN.x} ${FAN.y} L${fanPoint(FAN.r, -1)}`,
                                                                opacity: ".5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                lineNumber: 376,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: `M${FAN.x} ${FAN.y} L${fanPoint(FAN.r, 1)}`,
                                                                opacity: ".5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                lineNumber: 377,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: arc(FAN.r),
                                                                opacity: ".6"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                lineNumber: 378,
                                                                columnNumber: 21
                                                            }, this),
                                                            [
                                                                69,
                                                                138,
                                                                207
                                                            ].map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: arc(r),
                                                                    strokeDasharray: "2 6",
                                                                    opacity: ".4"
                                                                }, r, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 379,
                                                                    columnNumber: 48
                                                                }, this)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                ref: beamLine,
                                                                x1: FAN.x,
                                                                y1: FAN.y,
                                                                x2: FAN.x,
                                                                y2: FAN.y + FAN.r,
                                                                stroke: "#ff8fb8",
                                                                strokeWidth: "1.2",
                                                                opacity: ".75"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                lineNumber: 380,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/home/Hero.tsx",
                                                        lineNumber: 375,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 374,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[0.7rem] font-bold text-white/75",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    "aria-hidden": "true",
                                                                    className: "size-2 rounded-full bg-[#ff8fb8]"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 386,
                                                                    columnNumber: 21
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.illustration, locale)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 385,
                                                            columnNumber: 19
                                                        }, this),
                                                        !reduced && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>setPaused(!paused),
                                                            "aria-pressed": paused,
                                                            "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(paused ? copy.play : copy.pause, locale),
                                                            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(paused ? copy.play : copy.pause, locale),
                                                            className: "grid size-9 shrink-0 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur hover:bg-white/15",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 24 24",
                                                                className: "size-4",
                                                                fill: "currentColor",
                                                                "aria-hidden": "true",
                                                                children: paused ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M8 5v14l11-7z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 399,
                                                                    columnNumber: 35
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M7 5h4v14H7zM13 5h4v14h-4z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 399,
                                                                    columnNumber: 64
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                lineNumber: 398,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 390,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 384,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-x-3 bottom-2 grid grid-cols-[auto_1fr] items-end gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[0.65rem] font-bold uppercase tracking-widest text-white/60",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.week, locale)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 407,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "font-display text-5xl font-bold leading-none tabular-nums",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(week, locale)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 408,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 406,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 400 56",
                                                                preserveAspectRatio: "none",
                                                                "aria-hidden": "true",
                                                                className: "hx-ecg h-full w-[200%]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: `M0 30 ${ECG} ${ECG}`,
                                                                    fill: "none",
                                                                    stroke: "#ff8fb8",
                                                                    strokeWidth: "2",
                                                                    strokeLinejoin: "round",
                                                                    style: {
                                                                        filter: "drop-shadow(0 0 4px #ff8fb8)"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 412,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                lineNumber: 411,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 410,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 405,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/Hero.tsx",
                                            lineNumber: 372,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col justify-center gap-1 border-t border-white/10 bg-[#221938]/70 p-5 xl:p-6 md:border-l md:border-t-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start justify-between gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-lg font-semibold leading-snug xl:text-xl",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.title, locale)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 421,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "shrink-0 rounded-full px-3 py-1 text-xs font-bold text-ink",
                                                            style: {
                                                                background: trimesterColor[trimester]
                                                            },
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.trimester[trimester], locale)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 422,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 420,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "block",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "sr-only",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.slider, locale)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 428,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "range",
                                                            min: 4,
                                                            max: 40,
                                                            value: week,
                                                            onChange: (e)=>setWeek(Number(e.target.value)),
                                                            "aria-valuetext": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.week, locale)} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(week, locale)}`,
                                                            className: "hx-range w-full"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 429,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 427,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    "aria-live": "polite",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs font-bold text-white/60",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.due, locale)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 441,
                                                            columnNumber: 19
                                                        }, this),
                                                        due.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "mt-1 divide-y divide-white/10",
                                                            children: due.slice(0, 3).map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, `/services/${s.slug}`),
                                                                        className: "group flex items-center justify-between gap-3 py-1.5",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "block text-sm font-bold leading-snug group-hover:text-[#ff8fb8]",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.title, locale)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/home/Hero.tsx",
                                                                                        lineNumber: 448,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-xs text-white/60",
                                                                                        children: [
                                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.weeks, locale), {
                                                                                                from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(s.weeks[0], locale),
                                                                                                to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(s.weeks[1], locale)
                                                                                            }),
                                                                                            s.category === "procedures" && ` · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.procedureNote, locale)}`
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/home/Hero.tsx",
                                                                                        lineNumber: 449,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                                lineNumber: 447,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                                                name: "arrow",
                                                                                className: "size-4 shrink-0 text-[#ff8fb8]"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/home/Hero.tsx",
                                                                                lineNumber: 454,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/home/Hero.tsx",
                                                                        lineNumber: 446,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, s.slug, false, {
                                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                                    lineNumber: 445,
                                                                    columnNumber: 25
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 443,
                                                            columnNumber: 21
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-2 rounded-2xl bg-white/10 p-3 text-sm",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.none, locale)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 460,
                                                            columnNumber: 21
                                                        }, this),
                                                        due.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, "/pregnancy-timeline"),
                                                            className: "mt-1 inline-block text-xs font-bold text-[#ff8fb8] underline-offset-4 hover:underline",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.more, locale), {
                                                                n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(due.length - 3, locale)
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/Hero.tsx",
                                                            lineNumber: 463,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 440,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-2 text-[0.68rem] leading-snug text-white/55",
                                                    children: [
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.note, locale),
                                                        " ",
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(copy.size, locale)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/Hero.tsx",
                                                    lineNumber: 468,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/Hero.tsx",
                                            lineNumber: 419,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/Hero.tsx",
                                    lineNumber: 370,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/Hero.tsx",
                            lineNumber: 367,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/Hero.tsx",
                        lineNumber: 366,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 321,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "overflow-hidden border-t border-white/10 py-3 text-sm font-semibold text-white/60",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hx-marquee flex w-max",
                    children: [
                        0,
                        1
                    ].map((copyIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "flex shrink-0 items-center",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["services"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "flex items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "whitespace-nowrap px-5",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.title, locale)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/Hero.tsx",
                                            lineNumber: 484,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "size-1.5 rotate-45 bg-[#ff8fb8]/70"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/Hero.tsx",
                                            lineNumber: 485,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, s.slug, true, {
                                    fileName: "[project]/src/components/home/Hero.tsx",
                                    lineNumber: 483,
                                    columnNumber: 17
                                }, this))
                        }, copyIndex, false, {
                            fileName: "[project]/src/components/home/Hero.tsx",
                            lineNumber: 481,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/home/Hero.tsx",
                    lineNumber: 479,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/Hero.tsx",
                lineNumber: 478,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/Hero.tsx",
        lineNumber: 311,
        columnNumber: 5
    }, this));
}
}),
"[project]/src/components/home/HomeServices.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HomeServices",
    ()=>HomeServices
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/pages.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/services.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$services$2f$WeekBar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/services/WeekBar.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
const look = {
    scans: {
        badge: "bg-mint text-teal",
        icon: "scan",
        ring: "border-teal"
    },
    procedures: {
        badge: "bg-blush text-rose",
        icon: "needle",
        ring: "border-rose"
    },
    clinics: {
        badge: "bg-lilac text-plum",
        icon: "people",
        ring: "border-plum"
    }
};
function HomeServices({ locale }) {
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"][0].id);
    const current = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].find((c)=>c.id === active) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"][0];
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byCategory"])(current.id);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "tablist",
                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].directory.title, locale),
                className: "grid gap-3 sm:grid-cols-3",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].map((c)=>{
                    const on = c.id === active;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        id: `tab-${c.id}`,
                        "aria-selected": on,
                        "aria-controls": "home-services-panel",
                        onClick: ()=>setActive(c.id),
                        className: `flex items-center gap-4 rounded-3xl border-2 p-4 text-left transition ${on ? `${look[c.id].ring} bg-white shadow-xl shadow-plum/10` : "border-transparent bg-paper hover:border-ink/15"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `grid size-12 shrink-0 place-items-center rounded-2xl ${look[c.id].badge}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                    name: look[c.id].icon,
                                    className: "size-6"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeServices.tsx",
                                    lineNumber: 45,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeServices.tsx",
                                lineNumber: 44,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block font-display text-lg font-semibold leading-snug",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(c.title, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeServices.tsx",
                                        lineNumber: 48,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-ink/60",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["servicesPage"].count, locale), {
                                            n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byCategory"])(c.id).length, locale)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeServices.tsx",
                                        lineNumber: 49,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeServices.tsx",
                                lineNumber: 47,
                                columnNumber: 15
                            }, this)
                        ]
                    }, c.id, true, {
                        fileName: "[project]/src/components/home/HomeServices.tsx",
                        lineNumber: 34,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/home/HomeServices.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "home-services-panel",
                role: "tabpanel",
                "aria-labelledby": `tab-${current.id}`,
                className: "mt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "max-w-2xl text-ink/70",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(current.intro, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeServices.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
                        children: list.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, `/services/${s.slug}`),
                                    className: "group flex h-full items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-3 transition hover:border-rose/40 hover:shadow-lg hover:shadow-plum/10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "min-w-0 flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "block font-bold leading-snug group-hover:text-rose",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.title, locale)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeServices.tsx",
                                                    lineNumber: 66,
                                                    columnNumber: 19
                                                }, this),
                                                s.weeks ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mt-1.5 block",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$services$2f$WeekBar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WeekBar"], {
                                                        locale: locale,
                                                        weeks: s.weeks
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeServices.tsx",
                                                        lineNumber: 68,
                                                        columnNumber: 52
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeServices.tsx",
                                                    lineNumber: 68,
                                                    columnNumber: 21
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-ink/60",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].actions.details, locale)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeServices.tsx",
                                                    lineNumber: 70,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeServices.tsx",
                                            lineNumber: 65,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                            name: "arrow",
                                            className: "size-4 shrink-0 text-rose transition group-hover:translate-x-1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeServices.tsx",
                                            lineNumber: 73,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeServices.tsx",
                                    lineNumber: 61,
                                    columnNumber: 15
                                }, this)
                            }, s.slug, false, {
                                fileName: "[project]/src/components/home/HomeServices.tsx",
                                lineNumber: 60,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeServices.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/HomeServices.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-8 flex flex-wrap gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "btn btn-primary",
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, "/services"),
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].directory.viewAll, locale),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                name: "arrow"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeServices.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeServices.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "btn btn-ghost",
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, "/pregnancy-timeline"),
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].actions.timeline, locale),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                name: "arrow"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeServices.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeServices.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/HomeServices.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/HomeServices.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/home/TestsExplained.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TestsExplained",
    ()=>TestsExplained
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const faces = [
    "bg-lilac",
    "bg-blush",
    "bg-mint",
    "bg-[#fdebd2]"
];
function TestsExplained({ locale }) {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "bg-lilac/60 py-20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "shell",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "h2 max-w-3xl",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"].title, locale)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/TestsExplained.tsx",
                    lineNumber: 18,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-3 max-w-2xl text-lg text-ink/70",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"].body, locale)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/TestsExplained.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
                    style: {
                        perspective: "1200px"
                    },
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"].terms.map((g, i)=>{
                        const on = open === i;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "h-64",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `relative size-full transition-transform duration-700 [transform-style:preserve-3d] ${on ? "[transform:rotateY(180deg)]" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": on,
                                        onClick: ()=>setOpen(on ? null : i),
                                        tabIndex: on ? -1 : 0,
                                        "aria-hidden": on,
                                        className: `absolute inset-0 flex flex-col justify-between rounded-3xl p-6 text-left [backface-visibility:hidden] ${faces[i % 4]}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm font-bold text-ink/60",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(g.when, locale)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                lineNumber: 28,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-display text-3xl font-semibold leading-tight",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(g.term, locale)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                lineNumber: 29,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex items-center gap-2 text-sm font-bold text-rose",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"].flip, locale),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                        name: "arrow",
                                                        className: "size-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                        lineNumber: 30,
                                                        columnNumber: 117
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                lineNumber: 30,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/TestsExplained.tsx",
                                        lineNumber: 26,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 flex flex-col rounded-3xl bg-ink p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-display text-xl font-semibold text-[#ff8fb8]",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(g.term, locale)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                lineNumber: 33,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 grow overflow-auto text-sm leading-relaxed text-white/85",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(g.text, locale)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                lineNumber: 34,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 flex items-center justify-between gap-2 text-sm font-bold",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, `/services/${g.slug}`),
                                                        tabIndex: on ? 0 : -1,
                                                        className: "underline-offset-4 hover:underline",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].actions.details, locale)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                        lineNumber: 36,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setOpen(null),
                                                        tabIndex: on ? 0 : -1,
                                                        className: "rounded-full border border-white/30 px-3 py-1 text-xs",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"].back, locale)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                        lineNumber: 37,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/TestsExplained.tsx",
                                                lineNumber: 35,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/TestsExplained.tsx",
                                        lineNumber: 32,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/TestsExplained.tsx",
                                lineNumber: 25,
                                columnNumber: 17
                            }, this)
                        }, g.term.en, false, {
                            fileName: "[project]/src/components/home/TestsExplained.tsx",
                            lineNumber: 24,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/home/TestsExplained.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/TestsExplained.tsx",
            lineNumber: 17,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/TestsExplained.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/home/VisitPlanner.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VisitPlanner",
    ()=>VisitPlanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function VisitPlanner({ locale }) {
    const [done, setDone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const total = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].items.length;
    const pct = done.length / total;
    const toggle = (id)=>setDone((d)=>d.includes(id) ? d.filter((x)=>x !== id) : [
                ...d,
                id
            ]);
    const r = 44;
    const c = 2 * Math.PI * r;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "shell py-20 print:py-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "h2",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].title, locale)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                            lineNumber: 20,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 text-lg text-ink/70",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].body, locale)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-8 flex items-center gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 100 100",
                                    className: "size-32 shrink-0 -rotate-90",
                                    role: "img",
                                    "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].ready, locale), {
                                        done: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(done.length, locale),
                                        total: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(total, locale)
                                    }),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: "50",
                                            cy: "50",
                                            r: r,
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "9",
                                            className: "text-ink/10"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                            lineNumber: 24,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: "50",
                                            cy: "50",
                                            r: r,
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "9",
                                            strokeLinecap: "round",
                                            strokeDasharray: c,
                                            strokeDashoffset: c * (1 - pct),
                                            className: "text-rose transition-all duration-700"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                            lineNumber: 25,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                    lineNumber: 23,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "aria-live": "polite",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-display text-4xl font-semibold",
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(done.length, locale),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-ink/40",
                                                    children: [
                                                        "/",
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(total, locale)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                                    lineNumber: 28,
                                                    columnNumber: 92
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                            lineNumber: 28,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 font-bold text-ink/70",
                                            children: done.length === total ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].allDone, locale) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].ready, locale), {
                                                done: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(done.length, locale),
                                                total: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(total, locale)
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                            lineNumber: 29,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                    lineNumber: 27,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                            lineNumber: 22,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 flex flex-wrap gap-3 print:hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-ghost",
                                    onClick: ()=>setDone([]),
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].reset, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                    lineNumber: 33,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-ghost",
                                    onClick: ()=>window.print(),
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].print, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/VisitPlanner.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "grid gap-3 sm:grid-cols-2",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planner"].items.map((item)=>{
                        const on = done.includes(item.id);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: `flex h-full cursor-pointer gap-4 rounded-2xl border-2 p-4 transition ${on ? "border-teal bg-mint" : "border-ink/10 bg-white hover:border-ink/30"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        className: "peer sr-only",
                                        checked: on,
                                        onChange: ()=>toggle(item.id)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                        lineNumber: 43,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        className: `mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rose ${on ? "border-teal bg-teal text-white" : "border-ink/30"}`,
                                        children: on && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            viewBox: "0 0 24 24",
                                            className: "size-4",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "3",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "m5 12 5 5 9-10"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                                lineNumber: 45,
                                                columnNumber: 167
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                            lineNumber: 45,
                                            columnNumber: 28
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                        lineNumber: 44,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `block font-bold ${on ? "line-through decoration-teal/60" : ""}`,
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(item.title, locale)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                                lineNumber: 48,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-0.5 block text-sm text-ink/65",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(item.hint, locale)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                                lineNumber: 49,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                        lineNumber: 47,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/VisitPlanner.tsx",
                                lineNumber: 42,
                                columnNumber: 17
                            }, this)
                        }, item.id, false, {
                            fileName: "[project]/src/components/home/VisitPlanner.tsx",
                            lineNumber: 41,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/home/VisitPlanner.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/VisitPlanner.tsx",
            lineNumber: 18,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/VisitPlanner.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/services/WeekBar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WeekBar",
    ()=>WeekBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
;
;
;
function WeekBar({ locale, weeks: [from, to], large = false }) {
    const label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.weeks, locale), {
        from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(from, locale),
        to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(to, locale)
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `block font-bold ${large ? "font-display text-3xl" : "text-xs"}`,
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/services/WeekBar.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: `relative mt-2 block overflow-hidden rounded-full bg-ink/8 ${large ? "h-4" : "h-2"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "absolute inset-y-0 rounded-full bg-rose",
                    style: {
                        left: `${(from - 1) / 40 * 100}%`,
                        width: `${(to - from + 1) / 40 * 100}%`
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/services/WeekBar.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/services/WeekBar.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            large && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "mt-1 flex justify-between text-xs text-ink/60",
                children: [
                    1,
                    14,
                    28,
                    40
                ].map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(w, locale)
                    }, w, false, {
                        fileName: "[project]/src/components/services/WeekBar.tsx",
                        lineNumber: 15,
                        columnNumber: 39
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/services/WeekBar.tsx",
                lineNumber: 14,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/services/WeekBar.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui/DoctorPhoto.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DoctorPhoto",
    ()=>DoctorPhoto
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function DoctorPhoto({ src, alt, initials, className = "", mono = "text-3xl" }) {
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!src);
    const img = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // The image may fail before React has attached onError, so check once after mounting.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = img.current;
        if (el && el.complete && el.naturalWidth === 0) setFailed(true);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-gradient-to-br from-white to-lilac ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: `absolute inset-0 grid place-items-center font-display font-bold text-plum/70 ${mono}`,
                children: initials
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DoctorPhoto.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            !failed && // eslint-disable-next-line @next/next/no-img-element
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                ref: img,
                src: src,
                alt: alt,
                loading: "lazy",
                onError: ()=>setFailed(true),
                className: "absolute inset-0 size-full object-cover object-top"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DoctorPhoto.tsx",
                lineNumber: 24,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/DoctorPhoto.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui/Helix.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Decorative DNA strand, echoing the centre's printed folder. */ __turbopack_context__.s([
    "Helix",
    ()=>Helix
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function Helix({ className = "" }) {
    const steps = Array.from({
        length: 41
    }, (_, i)=>i);
    const x = (i, flip)=>Math.round((50 + flip * 34 * Math.sin(i / 20 * Math.PI * 2)) * 10) / 10;
    const strand = (flip)=>steps.map((i)=>`${i ? "L" : "M"}${x(i, flip)} ${i * 12}`).join(" ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 100 480",
        className: className,
        "aria-hidden": "true",
        children: [
            steps.filter((i)=>i % 2 === 0).map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: x(i, 1),
                    x2: x(i, -1),
                    y1: i * 12,
                    y2: i * 12,
                    stroke: "currentColor",
                    strokeWidth: "2",
                    opacity: ".45"
                }, i, false, {
                    fileName: "[project]/src/components/ui/Helix.tsx",
                    lineNumber: 9,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: strand(1),
                fill: "none",
                stroke: "var(--color-rose)",
                strokeWidth: "6",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Helix.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: strand(-1),
                fill: "none",
                stroke: "var(--color-plum)",
                strokeWidth: "6",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Helix.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Helix.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui/LiveStatus.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HoursTable",
    ()=>HoursTable,
    "LiveStatus",
    ()=>LiveStatus,
    "useOpenStatus",
    ()=>useOpenStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const OPEN_DAYS = [
    1,
    2,
    3,
    4,
    5,
    6
];
const OPEN_MIN = 600;
const CLOSE_MIN = 1080;
const text = {
    open: {
        en: "Open now · until {time}",
        mr: "आता सुरू · {time} पर्यंत"
    },
    closed: {
        en: "Closed now · opens {day}",
        mr: "आता बंद · {day} रोजी सुरू"
    },
    times: {
        en: "10:00 AM",
        mr: "सकाळी १०:००"
    },
    close: {
        en: "6:00 PM",
        mr: "सायं. ६:००"
    },
    today: {
        en: "today at 10:00 AM",
        mr: "आज सकाळी १०:०० ला"
    },
    next: {
        en: "{day} at 10:00 AM",
        mr: "{day} सकाळी १०:०० ला"
    }
};
function useOpenStatus() {
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const read = ()=>{
            const parts = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Kolkata",
                weekday: "short",
                hour: "numeric",
                minute: "numeric",
                hour12: false
            }).formatToParts(new Date());
            const get = (type)=>parts.find((p)=>p.type === type)?.value ?? "";
            const wd = [
                "Sun",
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat"
            ].indexOf(get("weekday"));
            const minutes = Number(get("hour")) % 24 * 60 + Number(get("minute"));
            const open = OPEN_DAYS.includes(wd) && minutes >= OPEN_MIN && minutes < CLOSE_MIN;
            setState({
                open,
                day: (wd + 6) % 7,
                todayOpensLater: OPEN_DAYS.includes(wd) && minutes < OPEN_MIN
            });
        };
        read();
        const id = window.setInterval(read, 60_000);
        return ()=>window.clearInterval(id);
    }, []);
    return state;
}
function LiveStatus({ locale, tone = "dark" }) {
    const status = useOpenStatus();
    let label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].hours, locale);
    if (status) {
        if (status.open) label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(text.open, locale), {
            time: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(text.close, locale)
        });
        else {
            let nextDay = (status.day + 1) % 7;
            if (nextDay === 6) nextDay = 0; // Sunday closed: next opening is Monday
            const when = status.todayOpensLater ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(text.today, locale) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(text.next, locale), {
                day: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findUs"].days[status.todayOpensLater ? status.day : nextDay], locale)
            });
            label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(text.closed, locale), {
                day: when
            });
        }
    }
    const colour = !status ? "bg-white/50" : status.open ? "bg-[#3ddc97]" : "bg-[#f5b84a]";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        role: "status",
        className: `inline-flex w-fit items-center gap-3 rounded-full border py-1.5 pl-4 pr-5 text-sm font-bold ${tone === "dark" ? "border-white/15 bg-white/10 text-white" : "border-ink/10 bg-white text-ink"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative flex size-3 shrink-0",
                children: [
                    status?.open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "absolute inset-0 animate-ping rounded-full bg-[#3ddc97]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/LiveStatus.tsx",
                        lineNumber: 56,
                        columnNumber: 26
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `relative size-3 rounded-full ${colour}`
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/LiveStatus.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/LiveStatus.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            label
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/LiveStatus.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
function HoursTable({ locale }) {
    const status = useOpenStatus();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
        className: "w-full text-left text-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
                className: "sr-only",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findUs"].hoursTitle, locale)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/LiveStatus.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findUs"].days.map((d, i)=>{
                    const closed = i === 6;
                    const today = status?.day === i;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        className: `border-b border-ink/8 last:border-0 ${today ? "bg-blush font-bold" : ""}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                scope: "row",
                                className: "px-3 py-2.5 font-semibold",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(d, locale),
                                    today && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ml-2 rounded-full bg-rose px-2 py-0.5 text-[0.65rem] text-white",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findUs"].today, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/LiveStatus.tsx",
                                        lineNumber: 78,
                                        columnNumber: 27
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/LiveStatus.tsx",
                                lineNumber: 76,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                className: `px-3 py-2.5 text-right ${closed ? "text-ink/50" : ""}`,
                                children: closed ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findUs"].closed, locale) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findUs"].hoursRange, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/LiveStatus.tsx",
                                lineNumber: 80,
                                columnNumber: 15
                            }, this)
                        ]
                    }, d.en, true, {
                        fileName: "[project]/src/components/ui/LiveStatus.tsx",
                        lineNumber: 75,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/ui/LiveStatus.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/LiveStatus.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/content/pages.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aboutPage",
    ()=>aboutPage,
    "contactPage",
    ()=>contactPage,
    "doctorsPage",
    ()=>doctorsPage,
    "faqPage",
    ()=>faqPage,
    "home",
    ()=>home,
    "notFoundPage",
    ()=>notFoundPage,
    "privacyPage",
    ()=>privacyPage,
    "serviceDetail",
    ()=>serviceDetail,
    "servicesPage",
    ()=>servicesPage,
    "termsPage",
    ()=>termsPage,
    "timelinePage",
    ()=>timelinePage
]);
const home = {
    facts: [
        {
            id: "since",
            value: {
                en: "2022",
                mr: "२०२२"
            },
            label: {
                en: "Established in Latur",
                mr: "लातूर येथे स्थापना"
            }
        },
        {
            id: "services",
            value: {
                en: "21",
                mr: "२१"
            },
            label: {
                en: "Scans, procedures and clinics",
                mr: "स्कॅन, प्रक्रिया व क्लिनिक"
            }
        },
        {
            id: "days",
            value: {
                en: "Mon–Sat",
                mr: "सोम–शनि"
            },
            label: {
                en: "10:00 AM to 6:00 PM",
                mr: "सकाळी १० ते सायं. ६"
            }
        },
        {
            id: "online",
            value: {
                en: "Online",
                mr: "ऑनलाइन"
            },
            label: {
                en: "Genetic counselling can be arranged",
                mr: "जनुकीय समुपदेशन ठरवता येते"
            }
        }
    ],
    genetics: {
        title: {
            en: "Genetic conditions we counsel on",
            mr: "ज्या जनुकीय विकारांवर समुपदेशन होते"
        },
        more: {
            en: "About genetic counselling",
            mr: "जनुकीय समुपदेशनाविषयी"
        }
    },
    library: {
        title: {
            en: "Understand your tests",
            mr: "तपासण्या समजून घ्या"
        },
        more: {
            en: "All articles",
            mr: "सर्व लेख"
        }
    },
    seo: {
        title: {
            en: "Latur Fetal Medicine Centre | Fetal Medicine & Sonography in Latur",
            mr: "लातूर फिटल मेडिसिन सेन्टर | लातूरमध्ये गर्भ वैद्यकशास्त्र व सोनोग्राफी"
        },
        description: {
            en: "Fetal medicine, advanced ultrasonography, invasive fetal procedures, genetic studies and high-risk pregnancy care at Mitra Nagar, Latur.",
            mr: "मित्र नगर, लातूर येथे गर्भ वैद्यकशास्त्र, प्रगत सोनोग्राफी, गर्भासंबंधी प्रक्रिया, जनुकीय तपासण्या व अतिजोखमीच्या गर्भावस्थेची काळजी."
        }
    },
    hero: {
        eyebrow: {
            en: "Fetal medicine · Latur",
            mr: "गर्भ वैद्यकशास्त्र · लातूर"
        },
        titleStart: {
            en: "Care begins",
            mr: "काळजी सुरू होते"
        },
        titleAccent: {
            en: "before birth.",
            mr: "जन्माआधीपासून."
        },
        body: {
            en: "Scans, screening, genetic studies and fetal procedures through pregnancy, explained clearly to you and your family.",
            mr: "संपूर्ण गर्भावस्थेतील सोनोग्राफी, स्क्रीनिंग, जनुकीय तपासण्या व गर्भासंबंधी प्रक्रिया — तुम्हाला व तुमच्या कुटुंबाला सोप्या भाषेत समजावून."
        }
    },
    explorer: {
        title: {
            en: "Where are you in pregnancy?",
            mr: "तुमची गर्भावस्था कोणत्या आठवड्यात आहे?"
        },
        slider: {
            en: "Choose pregnancy week",
            mr: "गर्भावस्थेचा आठवडा निवडा"
        },
        due: {
            en: "Commonly considered around this week",
            mr: "या आठवड्याच्या आसपास सहसा विचारात घेतल्या जाणाऱ्या तपासण्या"
        },
        none: {
            en: "No fixed scan window this week. Follow your doctor's schedule.",
            mr: "या आठवड्यासाठी ठरावीक तपासणी नाही. डॉक्टरांनी दिलेले वेळापत्रक पाळा."
        },
        procedureNote: {
            en: "Only if advised",
            mr: "सल्ला दिल्यासच"
        },
        note: {
            en: "General guide only. Your doctor decides which tests you need and when.",
            mr: "हे केवळ सर्वसाधारण मार्गदर्शन आहे. कोणत्या तपासण्या केव्हा करायच्या हे डॉक्टर ठरवतात."
        },
        trimester: [
            {
                en: "First trimester",
                mr: "पहिली तिमाही"
            },
            {
                en: "Second trimester",
                mr: "दुसरी तिमाही"
            },
            {
                en: "Third trimester",
                mr: "तिसरी तिमाही"
            }
        ]
    },
    focus: {
        title: {
            en: "What the centre does",
            mr: "केंद्रात काय केले जाते"
        },
        body: {
            en: "Five areas of work, connected around one pregnancy.",
            mr: "एका गर्भावस्थेभोवती जोडलेली पाच कार्यक्षेत्रे."
        },
        items: [
            {
                id: "medicine",
                href: "/services#clinics",
                title: {
                    en: "Fetal Medicine",
                    mr: "गर्भ वैद्यकशास्त्र"
                },
                body: {
                    en: "Assessment and follow-up of the baby's health before birth.",
                    mr: "जन्मापूर्वी बाळाच्या आरोग्याचे मूल्यांकन व पाठपुरावा."
                }
            },
            {
                id: "ultrasound",
                href: "/services#scans",
                title: {
                    en: "Advanced Ultrasonography",
                    mr: "प्रगत सोनोग्राफी"
                },
                body: {
                    en: "From early screening to growth and Doppler studies.",
                    mr: "सुरुवातीच्या स्क्रीनिंगपासून वाढ व डॉप्लर तपासणीपर्यंत."
                }
            },
            {
                id: "procedures",
                href: "/services#procedures",
                title: {
                    en: "Invasive Procedures",
                    mr: "इन्व्हेसिव्ह प्रक्रिया"
                },
                body: {
                    en: "Ultrasound-guided sampling and fetal treatment.",
                    mr: "सोनोग्राफी मार्गदर्शनाखाली नमुने घेणे व गर्भावरील उपचार."
                }
            },
            {
                id: "genetics",
                href: "/genetics",
                title: {
                    en: "Genetic Studies",
                    mr: "जनुकीय तपासण्या"
                },
                body: {
                    en: "Counselling and testing for inherited conditions.",
                    mr: "आनुवंशिक विकारांसाठी समुपदेशन व तपासणी."
                }
            },
            {
                id: "highrisk",
                href: "/services/fetal-clinic",
                title: {
                    en: "High-Risk Pregnancy",
                    mr: "अतिजोखमीची गर्भावस्था"
                },
                body: {
                    en: "Closer monitoring when mother or baby needs it.",
                    mr: "आई किंवा बाळाला गरज असल्यास अधिक बारकाईने देखरेख."
                }
            }
        ]
    },
    directory: {
        title: {
            en: "Services at a glance",
            mr: "सेवा एका दृष्टिक्षेपात"
        },
        body: {
            en: "Choose a group to see its tests. The full list, with search, is on the Services page.",
            mr: "गट निवडा आणि त्यातील तपासण्या पहा. शोधासह संपूर्ण यादी सेवा पानावर आहे."
        },
        viewAll: {
            en: "View all services",
            mr: "सर्व सेवा पहा"
        }
    },
    journey: {
        title: {
            en: "Your visit, step by step",
            mr: "तुमची भेट — टप्प्याटप्प्याने"
        },
        steps: [
            {
                title: {
                    en: "Book a time",
                    mr: "वेळ घ्या"
                },
                body: {
                    en: "Call the centre and tell us your pregnancy week and your doctor's advice.",
                    mr: "केंद्राला फोन करून गर्भावस्थेचा आठवडा व डॉक्टरांचा सल्ला सांगा."
                }
            },
            {
                title: {
                    en: "Bring your records",
                    mr: "अहवाल सोबत आणा"
                },
                body: {
                    en: "Carry the referral note, earlier scan and blood reports, and a photo ID.",
                    mr: "डॉक्टरांची चिठ्ठी, आधीचे सोनोग्राफी व रक्त अहवाल आणि फोटो ओळखपत्र आणा."
                }
            },
            {
                title: {
                    en: "Counselling and consent",
                    mr: "समुपदेशन व संमती"
                },
                body: {
                    en: "The test is explained and legally required forms are completed.",
                    mr: "तपासणी समजावली जाते व कायद्याने आवश्यक अर्ज भरले जातात."
                }
            },
            {
                title: {
                    en: "Examination",
                    mr: "तपासणी"
                },
                body: {
                    en: "The scan or procedure is carried out. Duration varies with the test.",
                    mr: "स्कॅन किंवा प्रक्रिया केली जाते. लागणारा वेळ तपासणीनुसार बदलतो."
                }
            },
            {
                title: {
                    en: "Report and next steps",
                    mr: "अहवाल व पुढील पाऊल"
                },
                body: {
                    en: "Findings are discussed and follow-up is planned with your obstetrician.",
                    mr: "निष्कर्षांवर चर्चा होते व प्रसूती तज्ज्ञांसोबत पाठपुरावा ठरतो."
                }
            }
        ]
    },
    doctors: {
        title: {
            en: "Your doctors",
            mr: "आपले डॉक्टर"
        },
        body: {
            en: "Care before birth and after birth, under one roof.",
            mr: "जन्मापूर्वीची व जन्मानंतरची काळजी एकाच ठिकाणी."
        }
    },
    faqTitle: {
        en: "Common questions",
        mr: "नेहमीचे प्रश्न"
    },
    cta: {
        title: {
            en: "Plan your visit",
            mr: "तुमची भेट ठरवा"
        },
        body: {
            en: "Call us with your pregnancy week and previous reports ready.",
            mr: "गर्भावस्थेचा आठवडा व आधीचे अहवाल जवळ ठेवून आम्हाला फोन करा."
        }
    }
};
const servicesPage = {
    seo: {
        title: {
            en: "Sonography, Fetal Procedures & Specialty Clinics in Latur",
            mr: "लातूरमधील सोनोग्राफी, गर्भासंबंधी प्रक्रिया व विशेष क्लिनिक"
        },
        description: {
            en: "NT scan, anomaly scan, fetal echo, Doppler, amniocentesis, CVS, twin, genetic and paediatric clinics in Latur.",
            mr: "लातूरमध्ये एनटी स्कॅन, अ‍ॅनोमली स्कॅन, फिटल इको, डॉप्लर, अ‍ॅम्निओसेन्टेसिस, सीव्हीएस, ट्विन, जेनेटिक व बालरोग क्लिनिक."
        }
    },
    title: {
        en: "Services",
        mr: "सेवा"
    },
    intro: {
        en: "Every scan, procedure and clinic offered at the centre.",
        mr: "केंद्रात उपलब्ध सर्व सोनोग्राफी, प्रक्रिया व क्लिनिक."
    },
    search: {
        en: "Search services",
        mr: "सेवा शोधा"
    },
    all: {
        en: "All",
        mr: "सर्व"
    },
    count: {
        en: "{n} services",
        mr: "{n} सेवा"
    },
    empty: {
        en: "No service matches your search. Try another word or call the centre.",
        mr: "तुमच्या शोधाशी जुळणारी सेवा नाही. दुसरा शब्द वापरा किंवा केंद्राला फोन करा."
    }
};
const serviceDetail = {
    when: {
        en: "When it may be advised",
        mr: "सल्ला केव्हा दिला जातो"
    },
    process: {
        en: "What usually happens",
        mr: "सहसा काय केले जाते"
    },
    titleSuffix: {
        en: "in Latur",
        mr: "— लातूर"
    },
    about: {
        en: "About this service",
        mr: "या सेवेविषयी"
    },
    know: {
        en: "Good to know",
        mr: "जाणून घ्या"
    },
    timing: {
        en: "Usual timing",
        mr: "सहसा करण्याची वेळ"
    },
    timingNote: {
        en: "Shown on a 40-week pregnancy. Your doctor decides the exact date.",
        mr: "४० आठवड्यांच्या गर्भावस्थेवर दर्शवले आहे. नेमकी तारीख डॉक्टर ठरवतात."
    },
    bring: {
        en: "What to bring",
        mr: "सोबत काय आणावे"
    },
    bringList: [
        {
            en: "Doctor's referral note",
            mr: "डॉक्टरांची संदर्भ चिठ्ठी"
        },
        {
            en: "Earlier scan and blood test reports",
            mr: "आधीचे सोनोग्राफी व रक्त तपासणी अहवाल"
        },
        {
            en: "Photo identity proof",
            mr: "फोटो ओळखपत्र"
        }
    ],
    related: {
        en: "Related services",
        mr: "संबंधित सेवा"
    }
};
const timelinePage = {
    seo: {
        title: {
            en: "Pregnancy Scan Timeline: Which Test in Which Week",
            mr: "गर्भावस्थेतील तपासणी वेळापत्रक: कोणत्या आठवड्यात कोणती तपासणी"
        },
        description: {
            en: "A week-by-week visual guide to NT scan, anomaly scan, fetal echo, growth scan, Doppler and other pregnancy tests.",
            mr: "एनटी स्कॅन, अ‍ॅनोमली स्कॅन, फिटल इको, ग्रोथ स्कॅन, डॉप्लर व इतर तपासण्यांचे आठवड्यानुसार चित्ररूप मार्गदर्शन."
        }
    },
    title: {
        en: "Pregnancy scan timeline",
        mr: "गर्भावस्था तपासणी वेळापत्रक"
    },
    intro: {
        en: "See when each scan or test is usually done across 40 weeks.",
        mr: "४० आठवड्यांत प्रत्येक सोनोग्राफी किंवा तपासणी सहसा केव्हा होते ते पहा."
    },
    chart: {
        en: "All timings on one chart",
        mr: "सर्व वेळा एकाच तक्त्यात"
    },
    scrollHint: {
        en: "Swipe sideways to see all weeks.",
        mr: "सर्व आठवडे पाहण्यासाठी बाजूला सरकवा."
    }
};
const doctorsPage = {
    seo: {
        title: {
            en: "Fetal Medicine & Paediatric Doctors in Latur",
            mr: "लातूरमधील गर्भ वैद्यकशास्त्र व बालरोग तज्ज्ञ"
        },
        description: {
            en: "Dr. Padmavati Biyani Toshniwal, Maternal and Fetal Medicine, and Dr. Pramod Toshniwal, Paediatrics and Neonatology.",
            mr: "डॉ. पद्मावती बियाणी तोष्णीवाल (माता व गर्भ वैद्यकशास्त्र) आणि डॉ. प्रमोद तोष्णीवाल (बालरोग व नवजात शिशु)."
        }
    },
    title: {
        en: "Doctors",
        mr: "डॉक्टर"
    },
    intro: {
        en: "Qualifications and areas of practice.",
        mr: "शैक्षणिक पात्रता व कार्यक्षेत्रे."
    },
    focus: {
        en: "Areas of practice",
        mr: "कार्यक्षेत्रे"
    },
    education: {
        en: "Education",
        mr: "शिक्षण"
    },
    certificates: {
        en: "Training certificates",
        mr: "प्रशिक्षण प्रमाणपत्रे"
    }
};
const aboutPage = {
    seo: {
        title: {
            en: "About the Centre",
            mr: "केंद्राविषयी"
        },
        description: {
            en: "About Latur Fetal Medicine Centre: care for the unborn baby, high-risk pregnancy and newborns in Latur.",
            mr: "लातूर फिटल मेडिसिन सेन्टरविषयी: लातूरमध्ये गर्भातील बाळ, अतिजोखमीची गर्भावस्था व नवजात शिशूंची काळजी."
        }
    },
    title: {
        en: "About the centre",
        mr: "केंद्राविषयी"
    },
    intro: {
        en: "A centre in Latur focused on the health of the baby before birth.",
        mr: "जन्मापूर्वी बाळाच्या आरोग्यावर लक्ष केंद्रित करणारे लातूरमधील केंद्र."
    },
    story: [
        {
            en: "Established in 2022, Latur Fetal Medicine Centre brings fetal medicine, advanced ultrasonography, invasive procedures, genetic studies and high-risk pregnancy care together at Mitra Nagar, Latur.",
            mr: "२०२२ मध्ये स्थापन झालेल्या लातूर फिटल मेडिसिन सेन्टर येथे गर्भ वैद्यकशास्त्र, प्रगत सोनोग्राफी, इन्व्हेसिव्ह प्रक्रिया, जनुकीय तपासण्या व अतिजोखमीच्या गर्भावस्थेची काळजी मित्र नगर, लातूर येथे एकत्र उपलब्ध आहे."
        },
        {
            en: "A consultant in maternal and fetal medicine and a consultant paediatrician practise at the centre, so questions about the baby can be discussed both before and after birth.",
            mr: "केंद्रात माता व गर्भ वैद्यकशास्त्र सल्लागार आणि बालरोग तज्ज्ञ सेवा देतात; त्यामुळे बाळाविषयीच्या प्रश्नांवर जन्मापूर्वी व जन्मानंतरही चर्चा करता येते."
        }
    ],
    valuesTitle: {
        en: "How we work",
        mr: "आमची कार्यपद्धती"
    },
    values: [
        {
            title: {
                en: "Clear explanation",
                mr: "स्पष्ट माहिती"
            },
            body: {
                en: "Findings are explained in simple words, with time for your questions.",
                mr: "निष्कर्ष सोप्या शब्दांत समजावले जातात व प्रश्न विचारण्यासाठी वेळ दिला जातो."
            }
        },
        {
            title: {
                en: "Informed choice",
                mr: "माहितीपूर्ण निर्णय"
            },
            body: {
                en: "Benefits, limits, risks and alternatives are discussed before you decide.",
                mr: "निर्णयापूर्वी फायदे, मर्यादा, जोखीम व पर्यायांवर चर्चा केली जाते."
            }
        },
        {
            title: {
                en: "Privacy",
                mr: "गोपनीयता"
            },
            body: {
                en: "Your medical information is treated as confidential.",
                mr: "तुमची वैद्यकीय माहिती गोपनीय ठेवली जाते."
            }
        },
        {
            title: {
                en: "Within the law",
                mr: "कायद्याचे पालन"
            },
            body: {
                en: "The PC-PNDT Act is followed. Sex determination is never done.",
                mr: "पीसीपीएनडीटी कायद्याचे पालन केले जाते. गर्भलिंग निदान कधीही केले जात नाही."
            }
        }
    ]
};
const contactPage = {
    seo: {
        title: {
            en: "Contact & Directions, Mitra Nagar, Latur",
            mr: "संपर्क व पत्ता, मित्र नगर, लातूर"
        },
        description: {
            en: "Phone 74986 11324, 98600 02422. Near Mitra Nagar Post Office, Khori Galli, Latur 413512.",
            mr: "दूरध्वनी ७४९८६ ११३२४, ९८६०० ०२४२२. मित्र नगर पोस्ट ऑफिसजवळ, खोरी गल्ली, लातूर ४१३५१२."
        }
    },
    title: {
        en: "Contact",
        mr: "संपर्क"
    },
    intro: {
        en: "Call, email or visit the centre.",
        mr: "फोन करा, ई-मेल पाठवा किंवा केंद्राला भेट द्या."
    },
    map: {
        en: "Map showing the centre's location",
        mr: "केंद्राचे ठिकाण दाखवणारा नकाशा"
    },
    form: {
        title: {
            en: "Appointment request",
            mr: "भेटीसाठी विनंती"
        },
        note: {
            en: "This prepares a message in your own email or messaging app. Nothing is stored on this website. Please do not include reports or identity numbers.",
            mr: "यामुळे तुमच्याच ई-मेल किंवा संदेश ॲपमध्ये संदेश तयार होतो. या संकेतस्थळावर काहीही साठवले जात नाही. कृपया अहवाल किंवा ओळख क्रमांक लिहू नका."
        },
        name: {
            en: "Your name",
            mr: "तुमचे नाव"
        },
        phone: {
            en: "Mobile number",
            mr: "मोबाईल क्रमांक"
        },
        phoneError: {
            en: "Enter a 10-digit mobile number.",
            mr: "१० अंकी मोबाईल क्रमांक लिहा."
        },
        service: {
            en: "Service",
            mr: "सेवा"
        },
        notSure: {
            en: "Not sure / consultation",
            mr: "निश्चित नाही / सल्ला"
        },
        date: {
            en: "Preferred date",
            mr: "पसंतीची तारीख"
        },
        time: {
            en: "Preferred time",
            mr: "पसंतीची वेळ"
        },
        anyTime: {
            en: "Any time",
            mr: "कोणतीही वेळ"
        },
        slots: [
            {
                id: "morning",
                label: {
                    en: "10 AM – 1 PM",
                    mr: "सकाळी १० ते दुपारी १"
                }
            },
            {
                id: "afternoon",
                label: {
                    en: "1 PM – 6 PM",
                    mr: "दुपारी १ ते सायं. ६"
                }
            }
        ],
        mode: {
            en: "Consultation type",
            mr: "सल्ल्याचा प्रकार"
        },
        modes: [
            {
                id: "visit",
                label: {
                    en: "Visit the centre",
                    mr: "केंद्रात भेट"
                }
            },
            {
                id: "online",
                label: {
                    en: "Online (genetic counselling)",
                    mr: "ऑनलाइन (जनुकीय समुपदेशन)"
                }
            }
        ],
        sunday: {
            en: "The centre is closed on Sunday. Please choose another day.",
            mr: "रविवारी केंद्र बंद असते. कृपया दुसरा दिवस निवडा."
        },
        send: {
            en: "Prepare email",
            mr: "ई-मेल तयार करा"
        },
        whatsapp: {
            en: "Send on WhatsApp",
            mr: "व्हॉट्सॲपवर पाठवा"
        },
        opened: {
            en: "Your app should open with the message. Press send there. If nothing opens, please call us.",
            mr: "संदेशासह तुमचे ॲप उघडेल. तेथे ‘पाठवा’ दाबा. काही उघडले नाही तर कृपया फोन करा."
        },
        subject: {
            en: "Appointment request",
            mr: "भेटीसाठी विनंती"
        }
    }
};
const faqPage = {
    seo: {
        title: {
            en: "Pregnancy Scan & Fetal Medicine FAQs",
            mr: "गर्भावस्थेतील तपासण्यांविषयी प्रश्नोत्तरे"
        },
        description: {
            en: "Answers about fetal medicine, NT scan, anomaly scan, amniocentesis, preparation and the PC-PNDT Act.",
            mr: "गर्भ वैद्यकशास्त्र, एनटी स्कॅन, अ‍ॅनोमली स्कॅन, अ‍ॅम्निओसेन्टेसिस, तयारी व पीसीपीएनडीटी कायद्याविषयी उत्तरे."
        }
    },
    title: {
        en: "Frequently asked questions",
        mr: "नेहमी विचारले जाणारे प्रश्न"
    },
    intro: {
        en: "General answers to help you prepare.",
        mr: "तयारीसाठी उपयुक्त सर्वसाधारण उत्तरे."
    }
};
const privacyPage = {
    seo: {
        title: {
            en: "Privacy Policy",
            mr: "गोपनीयता धोरण"
        },
        description: {
            en: "How this website handles your information.",
            mr: "हे संकेतस्थळ तुमची माहिती कशी हाताळते."
        }
    },
    title: {
        en: "Privacy policy",
        mr: "गोपनीयता धोरण"
    },
    intro: {
        en: "How this website handles your information.",
        mr: "हे संकेतस्थळ तुमची माहिती कशी हाताळते."
    },
    sections: [
        {
            title: {
                en: "What we collect",
                mr: "आम्ही काय गोळा करतो"
            },
            body: {
                en: "This website does not store the details you type in the appointment form and does not set advertising or tracking cookies.",
                mr: "भेट विनंती अर्जात लिहिलेली माहिती हे संकेतस्थळ साठवत नाही आणि जाहिरात किंवा ट्रॅकिंग कुकीज वापरत नाही."
            }
        },
        {
            title: {
                en: "Messages you send",
                mr: "तुम्ही पाठवलेले संदेश"
            },
            body: {
                en: "An email or WhatsApp message goes through that provider and is used by the centre to respond to you.",
                mr: "ई-मेल किंवा व्हॉट्सॲप संदेश संबंधित सेवेमार्फत जातो आणि तुम्हाला उत्तर देण्यासाठी केंद्र त्याचा वापर करते."
            }
        },
        {
            title: {
                en: "Third-party services",
                mr: "त्रयस्थ सेवा"
            },
            body: {
                en: "The contact page shows a Google map. Google may process technical data when the map loads.",
                mr: "संपर्क पृष्ठावर गुगल नकाशा दाखवला जातो. नकाशा उघडताना गुगल तांत्रिक माहितीवर प्रक्रिया करू शकते."
            }
        },
        {
            title: {
                en: "Children",
                mr: "बालकांची माहिती"
            },
            body: {
                en: "The appointment form is meant to be used by adults, including parents arranging care for a child.",
                mr: "भेट विनंती अर्ज प्रौढांसाठी आहे; त्यात बालकासाठी वेळ घेणाऱ्या पालकांचा समावेश आहे."
            }
        },
        {
            title: {
                en: "Questions",
                mr: "प्रश्न"
            },
            body: {
                en: "For any privacy question, email the centre or call 02382 242245.",
                mr: "गोपनीयतेविषयी प्रश्नांसाठी केंद्राला ई-मेल करा किंवा ०२३८२ २४२२४५ वर फोन करा."
            }
        }
    ]
};
const notFoundPage = {
    title: {
        en: "Page not found",
        mr: "पृष्ठ सापडले नाही"
    }
};
const termsPage = {
    seo: {
        title: {
            en: "Terms and Conditions",
            mr: "अटी व शर्ती"
        },
        description: {
            en: "Terms for using this website.",
            mr: "हे संकेतस्थळ वापरण्याच्या अटी."
        }
    },
    title: {
        en: "Terms and conditions",
        mr: "अटी व शर्ती"
    },
    intro: {
        en: "Terms for using this website.",
        mr: "हे संकेतस्थळ वापरण्याच्या अटी."
    },
    sections: [
        {
            title: {
                en: "Information only",
                mr: "केवळ माहितीसाठी"
            },
            body: {
                en: "This website gives general information. Diagnosis and treatment are decided by a doctor after consultation.",
                mr: "हे संकेतस्थळ सर्वसाधारण माहिती देते. निदान व उपचार डॉक्टर सल्लामसलतीनंतर ठरवतात."
            }
        },
        {
            title: {
                en: "Appointment requests",
                mr: "भेट विनंती"
            },
            body: {
                en: "A request is not a confirmed appointment until the centre confirms it. Please give accurate details. No payment is taken on this website.",
                mr: "केंद्राने निश्चित करेपर्यंत विनंती म्हणजे ठरलेली भेट नव्हे. कृपया अचूक माहिती द्या. या संकेतस्थळावर कोणतेही पैसे घेतले जात नाहीत."
            }
        },
        {
            title: {
                en: "Content ownership",
                mr: "मजकुराचे हक्क"
            },
            body: {
                en: "Text, images and the logo belong to the centre. Ask for permission before reusing them.",
                mr: "मजकूर, चित्रे व बोधचिन्ह केंद्राच्या मालकीचे आहेत. पुनर्वापरापूर्वी परवानगी घ्या."
            }
        },
        {
            title: {
                en: "External links",
                mr: "बाह्य दुवे"
            },
            body: {
                en: "The centre is not responsible for the content of other websites linked from here.",
                mr: "येथून जोडलेल्या इतर संकेतस्थळांवरील मजकुरासाठी केंद्र जबाबदार नाही."
            }
        },
        {
            title: {
                en: "Governing law",
                mr: "लागू कायदा"
            },
            body: {
                en: "These terms are governed by the laws of India, with jurisdiction in Maharashtra.",
                mr: "या अटींना भारतीय कायदे लागू आहेत व अधिकारक्षेत्र महाराष्ट्र आहे."
            }
        }
    ]
};
}),
"[project]/src/content/services.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "byCategory",
    ()=>byCategory,
    "categories",
    ()=>categories,
    "getService",
    ()=>getService,
    "services",
    ()=>services
]);
const categories = [
    {
        id: "scans",
        title: {
            en: "Fetal Medicine & Scans",
            mr: "गर्भ वैद्यकशास्त्र व सोनोग्राफी"
        },
        intro: {
            en: "Ultrasound examinations and screening at different stages of pregnancy, and gynaecological scans.",
            mr: "गर्भावस्थेच्या वेगवेगळ्या टप्प्यांवरील सोनोग्राफी व स्क्रीनिंग तपासण्या, तसेच स्त्रीरोग सोनोग्राफी."
        }
    },
    {
        id: "procedures",
        title: {
            en: "Fetal Procedures",
            mr: "गर्भासंबंधी प्रक्रिया"
        },
        intro: {
            en: "Ultrasound-guided diagnostic and treatment procedures, done after counselling and written consent.",
            mr: "सोनोग्राफीच्या मार्गदर्शनाखालील निदान व उपचार प्रक्रिया; समुपदेशन व लेखी संमतीनंतरच केल्या जातात."
        }
    },
    {
        id: "clinics",
        title: {
            en: "Specialty Clinics",
            mr: "विशेष क्लिनिक"
        },
        intro: {
            en: "Focused consultations for specific needs, before and after birth.",
            mr: "जन्मापूर्वीच्या व जन्मानंतरच्या विशिष्ट गरजांसाठी स्वतंत्र सल्ला सेवा."
        }
    }
];
const services = [
    {
        slug: "advanced-sonography",
        category: "scans",
        title: {
            en: "3D / 4D / Colour / Advanced Sonography",
            mr: "३डी / ४डी / कलर / प्रगत सोनोग्राफी"
        },
        summary: {
            en: "Detailed ultrasound imaging, including three-dimensional and colour flow views.",
            mr: "त्रिमितीय व कलर प्रवाह दृश्यांसह सविस्तर सोनोग्राफी."
        },
        about: {
            en: "Advanced ultrasound uses sound waves to study the pregnancy in detail. 3D and 4D modes add surface and moving views, while colour mode shows blood flow.",
            mr: "प्रगत सोनोग्राफीमध्ये ध्वनिलहरींच्या साहाय्याने गर्भावस्थेचा सविस्तर अभ्यास केला जातो. ३डी व ४डी पद्धतीने पृष्ठभाग व हालचालींची दृश्ये दिसतात, तर कलर पद्धतीने रक्तप्रवाह समजतो."
        },
        when: {
            en: "When your doctor needs more detail than a routine scan gives.",
            mr: "नियमित स्कॅनपेक्षा अधिक सविस्तर माहिती डॉक्टरांना आवश्यक असल्यास."
        },
        points: [
            {
                en: "Used when a closer look at a particular structure is needed",
                mr: "एखाद्या विशिष्ट अवयवाचे अधिक बारकाईने निरीक्षण आवश्यक असल्यास उपयोगी"
            },
            {
                en: "Colour imaging shows the direction of blood flow",
                mr: "कलर इमेजिंगमुळे रक्तप्रवाहाची दिशा समजते"
            },
            {
                en: "The view obtained depends on the baby's position and other factors",
                mr: "मिळणारे दृश्य बाळाची स्थिती व इतर घटकांवर अवलंबून असते"
            }
        ]
    },
    {
        slug: "nt-scan-dual-marker",
        category: "scans",
        title: {
            en: "NT Scan + Dual Marker",
            mr: "एनटी स्कॅन + ड्युअल मार्कर"
        },
        summary: {
            en: "First-trimester screening that combines an ultrasound scan with a blood test.",
            mr: "सोनोग्राफी व रक्त तपासणी एकत्र करून पहिल्या तिमाहीतील स्क्रीनिंग."
        },
        about: {
            en: "The nuchal translucency (NT) scan measures a fluid space behind the baby's neck. Together with the dual marker blood test and the mother's age, it estimates the chance of certain chromosomal conditions.",
            mr: "एनटी (न्युकल ट्रान्सल्युसन्सी) स्कॅनमध्ये बाळाच्या मानेमागील द्रवाच्या जागेचे मोजमाप केले जाते. ड्युअल मार्कर रक्त तपासणी व आईचे वय यांच्यासह काही गुणसूत्रीय विकारांची शक्यता वर्तवली जाते."
        },
        when: {
            en: "Offered in the first trimester to pregnant women who wish to have screening after counselling.",
            mr: "समुपदेशनानंतर स्क्रीनिंग करू इच्छिणाऱ्या गर्भवतींसाठी पहिल्या तिमाहीत उपलब्ध."
        },
        points: [
            {
                en: "This is a screening test; it estimates risk and does not confirm a diagnosis",
                mr: "ही स्क्रीनिंग तपासणी आहे; यातून जोखमीचा अंदाज येतो, निदान निश्चित होत नाही"
            },
            {
                en: "Usually done between 11 weeks and 13 weeks 6 days",
                mr: "साधारणपणे ११ आठवडे ते १३ आठवडे ६ दिवस या काळात केली जाते"
            },
            {
                en: "A higher-risk result is discussed along with options for further testing",
                mr: "जोखीम जास्त आल्यास पुढील तपासणीच्या पर्यायांवर चर्चा केली जाते"
            }
        ],
        weeks: [
            11,
            13
        ]
    },
    {
        slug: "genetic-sonogram",
        category: "scans",
        title: {
            en: "Genetic Sonogram",
            mr: "जेनेटिक सोनोग्राम"
        },
        summary: {
            en: "A second-trimester scan that looks for ultrasound markers linked to genetic conditions.",
            mr: "जनुकीय विकारांशी संबंधित सोनोग्राफी खुणा तपासणारा दुसऱ्या तिमाहीतील स्कॅन."
        },
        about: {
            en: "A genetic sonogram looks for specific signs on ultrasound that can change the estimated chance of chromosomal conditions. Findings are read together with earlier screening results.",
            mr: "जेनेटिक सोनोग्राममध्ये गुणसूत्रीय विकारांच्या अंदाजित शक्यतेत बदल करू शकणाऱ्या विशिष्ट खुणा पाहिल्या जातात. निष्कर्ष आधीच्या स्क्रीनिंग अहवालांसह विचारात घेतले जातात."
        },
        when: {
            en: "Advanced maternal age, a higher-risk blood test or NIPT result, or a family history of genetic conditions.",
            mr: "आईचे वय जास्त असणे, रक्त तपासणी किंवा एनआयपीटीमध्ये जास्त जोखीम, किंवा कुटुंबात जनुकीय विकारांचा इतिहास."
        },
        points: [
            {
                en: "Helps refine a risk estimate",
                mr: "जोखमीचा अंदाज अधिक नेमका करण्यास मदत"
            },
            {
                en: "Cannot by itself confirm or rule out a genetic condition",
                mr: "केवळ या तपासणीने जनुकीय विकार निश्चित करता किंवा नाकारता येत नाही"
            },
            {
                en: "Genetic counselling is advised where needed",
                mr: "गरज असल्यास जनुकीय समुपदेशनाचा सल्ला दिला जातो"
            }
        ],
        weeks: [
            18,
            22
        ]
    },
    {
        slug: "early-anomaly-scan",
        category: "scans",
        title: {
            en: "Early Anomaly Scan",
            mr: "अर्ली अ‍ॅनोमली स्कॅन"
        },
        summary: {
            en: "An earlier structural check of the developing baby.",
            mr: "विकसित होत असलेल्या बाळाच्या रचनेची लवकर केली जाणारी तपासणी."
        },
        about: {
            en: "This scan reviews the baby's developing organs earlier than the routine anomaly scan. It is often advised when there is a previous history or a screening finding.",
            mr: "या स्कॅनमध्ये नियमित अ‍ॅनोमली स्कॅनपेक्षा लवकर बाळाच्या विकसित होणाऱ्या अवयवांची पाहणी केली जाते. पूर्वइतिहास किंवा स्क्रीनिंगमधील निष्कर्ष असल्यास याचा सल्ला दिला जातो."
        },
        when: {
            en: "A previous baby with a structural condition, a raised NT measurement, or diabetes before pregnancy.",
            mr: "आधीच्या बाळाला रचनात्मक विकार, एनटी माप वाढलेले, किंवा गर्भावस्थेपूर्वीचा मधुमेह."
        },
        points: [
            {
                en: "Early review of major structures",
                mr: "मुख्य अवयवरचनेची प्राथमिक पाहणी"
            },
            {
                en: "Does not replace the later anomaly scan",
                mr: "नंतरच्या अ‍ॅनोमली स्कॅनला हा पर्याय नाही"
            },
            {
                en: "Some organs can only be assessed later in pregnancy",
                mr: "काही अवयवांचे मूल्यांकन गर्भावस्थेच्या पुढील टप्प्यातच शक्य होते"
            }
        ],
        weeks: [
            13,
            16
        ]
    },
    {
        slug: "anomaly-scan",
        category: "scans",
        title: {
            en: "Anomaly Scan",
            mr: "अ‍ॅनोमली स्कॅन"
        },
        summary: {
            en: "A detailed mid-pregnancy examination of the baby's body structures.",
            mr: "गर्भावस्थेच्या मध्यावर बाळाच्या शरीररचनेची सविस्तर तपासणी."
        },
        about: {
            en: "The anomaly scan systematically examines the baby's head, spine, heart, abdomen and limbs, and also checks the placenta and amniotic fluid.",
            mr: "अ‍ॅनोमली स्कॅनमध्ये बाळाचे डोके, पाठीचा कणा, हृदय, पोट व हातपाय यांची क्रमवार तपासणी होते; तसेच वार (प्लेसेंटा) व गर्भजल तपासले जाते."
        },
        when: {
            en: "Commonly advised for every pregnancy around the middle of the second trimester.",
            mr: "दुसऱ्या तिमाहीच्या मध्यावर साधारणपणे प्रत्येक गर्भावस्थेत सल्ला दिला जातो."
        },
        points: [
            {
                en: "Commonly advised between 18 and 20 weeks",
                mr: "साधारणपणे १८ ते २० आठवड्यांत सल्ला दिला जातो"
            },
            {
                en: "Not every condition can be seen on ultrasound",
                mr: "प्रत्येक विकार सोनोग्राफीत दिसतोच असे नाही"
            },
            {
                en: "A repeat visit may be needed if views are incomplete",
                mr: "सर्व दृश्ये न मिळाल्यास पुन्हा येण्याची गरज पडू शकते"
            }
        ],
        weeks: [
            18,
            20
        ]
    },
    {
        slug: "fetal-echocardiography",
        category: "scans",
        title: {
            en: "Fetal Echocardiography",
            mr: "फिटल इकोकार्डिओग्राफी"
        },
        summary: {
            en: "A focused ultrasound study of the baby's heart.",
            mr: "बाळाच्या हृदयाची विशेष सोनोग्राफी तपासणी."
        },
        about: {
            en: "Fetal echocardiography studies the structure, rhythm and blood flow of the baby's heart in greater detail than a routine scan.",
            mr: "फिटल इकोकार्डिओग्राफीमध्ये नियमित स्कॅनपेक्षा अधिक सविस्तरपणे बाळाच्या हृदयाची रचना, ठोक्यांची लय व रक्तप्रवाह तपासला जातो."
        },
        when: {
            en: "Diabetes in the mother, a family history of heart conditions, IVF pregnancy, or an unclear heart view.",
            mr: "आईला मधुमेह, कुटुंबात हृदयविकार, आयव्हीएफ गर्भधारणा, किंवा हृदयाचे अस्पष्ट दृश्य."
        },
        points: [
            {
                en: "Often advised with diabetes in the mother or a family history of heart conditions",
                mr: "आईला मधुमेह किंवा कुटुंबात हृदयविकाराचा इतिहास असल्यास अनेकदा सल्ला दिला जातो"
            },
            {
                en: "Advised when an earlier scan needs a closer cardiac review",
                mr: "आधीच्या स्कॅननंतर हृदयाची अधिक तपासणी आवश्यक असल्यास"
            },
            {
                en: "Some heart conditions may become apparent only later or after birth",
                mr: "काही हृदयविकार नंतर किंवा जन्मानंतरच लक्षात येऊ शकतात"
            }
        ],
        weeks: [
            20,
            24
        ]
    },
    {
        slug: "fetal-neurosonography",
        category: "scans",
        title: {
            en: "Fetal Neurosonography",
            mr: "फिटल न्यूरोसोनोग्राफी"
        },
        summary: {
            en: "A detailed ultrasound study of the baby's brain and spine.",
            mr: "बाळाचा मेंदू व पाठीचा कणा यांची सविस्तर सोनोग्राफी."
        },
        about: {
            en: "Neurosonography examines the developing brain and spine using additional views. It is usually advised when a routine scan or history suggests the need.",
            mr: "न्यूरोसोनोग्राफीमध्ये अतिरिक्त दृश्यांच्या साहाय्याने विकसित होणारा मेंदू व पाठीचा कणा तपासला जातो. नियमित स्कॅन किंवा पूर्वइतिहासावरून गरज वाटल्यास सल्ला दिला जातो."
        },
        when: {
            en: "A brain or spine finding on an earlier scan, certain infections, or a relevant family history.",
            mr: "आधीच्या स्कॅनमध्ये मेंदू किंवा पाठीच्या कण्याबाबत निष्कर्ष, काही संसर्ग, किंवा संबंधित कौटुंबिक इतिहास."
        },
        points: [
            {
                en: "Additional planes of the brain are studied",
                mr: "मेंदूच्या अतिरिक्त छेद-दृश्यांचा अभ्यास"
            },
            {
                en: "May be repeated as the brain continues to develop",
                mr: "मेंदूचा विकास सुरू असल्याने पुन्हा तपासणी लागू शकते"
            },
            {
                en: "Further imaging or tests may be suggested",
                mr: "पुढील इमेजिंग किंवा तपासण्या सुचवल्या जाऊ शकतात"
            }
        ],
        weeks: [
            20,
            32
        ]
    },
    {
        slug: "fetal-growth-scan",
        category: "scans",
        title: {
            en: "Fetal Growth Scan",
            mr: "फिटल ग्रोथ स्कॅन"
        },
        summary: {
            en: "Tracks the baby's growth, fluid level and placental position.",
            mr: "बाळाची वाढ, गर्भजलाचे प्रमाण व वारेची स्थिती यांचे निरीक्षण."
        },
        about: {
            en: "Growth scans measure the baby's head, abdomen and thigh bone to estimate size and follow the growth pattern over time.",
            mr: "ग्रोथ स्कॅनमध्ये बाळाचे डोके, पोट व मांडीचे हाड मोजून आकाराचा अंदाज घेतला जातो आणि काळानुसार वाढीचा आलेख पाहिला जातो."
        },
        when: {
            en: "When the baby measures small or large, or the mother has high blood pressure or diabetes.",
            mr: "बाळाचे माप कमी किंवा जास्त असल्यास, किंवा आईला उच्च रक्तदाब किंवा मधुमेह असल्यास."
        },
        points: [
            {
                en: "Weight shown is an estimate",
                mr: "दाखवलेले वजन हा अंदाज असतो"
            },
            {
                en: "Comparing scans over time is more useful than a single reading",
                mr: "एका मोजमापापेक्षा कालांतराने केलेली तुलना अधिक उपयुक्त"
            },
            {
                en: "Frequency depends on the pregnancy's risk factors",
                mr: "तपासणी किती वेळा करायची हे जोखीम घटकांवर अवलंबून"
            }
        ],
        weeks: [
            28,
            38
        ]
    },
    {
        slug: "fetal-doppler",
        category: "scans",
        title: {
            en: "Fetal Doppler",
            mr: "फिटल डॉप्लर"
        },
        summary: {
            en: "Measures blood flow between mother, placenta and baby.",
            mr: "आई, वार व बाळ यांच्यातील रक्तप्रवाहाचे मोजमाप."
        },
        about: {
            en: "A Doppler study checks blood flow in selected vessels such as the umbilical artery. It helps the doctor judge how well the baby is being supplied.",
            mr: "डॉप्लर तपासणीत नाळेतील धमनीसारख्या निवडक रक्तवाहिन्यांमधील प्रवाह तपासला जातो. बाळाला पुरवठा कसा होत आहे हे समजण्यास डॉक्टरांना मदत होते."
        },
        when: {
            en: "Suspected growth restriction, high blood pressure, reduced fluid, or some twin pregnancies.",
            mr: "वाढ खुंटल्याची शंका, उच्च रक्तदाब, गर्भजल कमी असणे, किंवा काही जुळ्या गर्भावस्था."
        },
        points: [
            {
                en: "Often combined with a growth scan",
                mr: "अनेकदा ग्रोथ स्कॅनसोबत केली जाते"
            },
            {
                en: "Useful in high blood pressure and restricted growth",
                mr: "उच्च रक्तदाब व वाढ खुंटल्यास उपयुक्त"
            },
            {
                en: "Results guide how closely to monitor the pregnancy",
                mr: "निष्कर्षांनुसार देखरेख किती बारकाईने करायची हे ठरते"
            }
        ],
        weeks: [
            26,
            38
        ]
    },
    {
        slug: "preeclampsia-preterm-screening",
        category: "scans",
        title: {
            en: "Preeclampsia & Preterm Labour Screening",
            mr: "प्री-एक्लॅम्पशिया व मुदतपूर्व प्रसूती स्क्रीनिंग"
        },
        summary: {
            en: "Assesses the chance of pregnancy-related high blood pressure and early labour.",
            mr: "गर्भावस्थेतील उच्च रक्तदाब व मुदतपूर्व प्रसूतीच्या शक्यतेचे मूल्यांकन."
        },
        about: {
            en: "Screening may combine history, blood pressure, Doppler readings, blood tests and cervical length measurement to identify pregnancies that need preventive care and closer follow-up.",
            mr: "प्रतिबंधात्मक काळजी व अधिक पाठपुरावा आवश्यक असलेल्या गर्भावस्था ओळखण्यासाठी पूर्वइतिहास, रक्तदाब, डॉप्लर, रक्त तपासण्या व गर्भाशयमुखाच्या लांबीचे मोजमाप एकत्रितपणे पाहिले जाऊ शकते."
        },
        when: {
            en: "A first pregnancy, earlier preeclampsia or preterm birth, high blood pressure, or twins.",
            mr: "पहिली गर्भावस्था, पूर्वी प्री-एक्लॅम्पशिया किंवा मुदतपूर्व प्रसूती, उच्च रक्तदाब, किंवा जुळे."
        },
        points: [
            {
                en: "Preeclampsia screening is usually done at 11–14 weeks",
                mr: "प्री-एक्लॅम्पशिया स्क्रीनिंग साधारणपणे ११–१४ आठवड्यांत होते"
            },
            {
                en: "Cervical length is commonly checked in mid-pregnancy",
                mr: "गर्भाशयमुखाची लांबी सहसा गर्भावस्थेच्या मध्यावर तपासली जाते"
            },
            {
                en: "A higher-risk result helps plan prevention early",
                mr: "जोखीम जास्त असल्यास प्रतिबंधाचे लवकर नियोजन करता येते"
            }
        ],
        weeks: [
            11,
            24
        ]
    },
    {
        slug: "gynaec-scan",
        category: "scans",
        title: {
            en: "Gynaecological Scan",
            mr: "स्त्रीरोग सोनोग्राफी"
        },
        summary: {
            en: "Ultrasound of the uterus, ovaries and pelvis.",
            mr: "गर्भाशय, अंडाशय व ओटीपोटाची सोनोग्राफी."
        },
        about: {
            en: "A gynaecological ultrasound examines the uterus and ovaries, for example when there are menstrual complaints or pelvic pain.",
            mr: "स्त्रीरोग सोनोग्राफीमध्ये गर्भाशय व अंडाशय तपासले जातात; उदाहरणार्थ मासिक पाळीच्या तक्रारी किंवा ओटीपोटात दुखत असल्यास."
        },
        when: {
            en: "Irregular or heavy periods, pelvic pain, difficulty conceiving, or a suspected fibroid or cyst.",
            mr: "अनियमित किंवा जास्त पाळी, ओटीपोटात दुखणे, गर्भधारणेत अडचण, किंवा गाठ अथवा सिस्टची शंका."
        },
        points: [
            {
                en: "May be done over the abdomen or internally, as advised",
                mr: "सल्ल्यानुसार पोटावरून किंवा अंतर्गत पद्धतीने केली जाते"
            },
            {
                en: "Preparation instructions are given at booking",
                mr: "तपासणीपूर्व सूचना वेळ घेताना दिल्या जातात"
            },
            {
                en: "The report is discussed with your treating doctor",
                mr: "अहवालावर उपचार करणाऱ्या डॉक्टरांशी चर्चा करावी"
            }
        ]
    },
    {
        slug: "amniocentesis",
        category: "procedures",
        title: {
            en: "Amniocentesis",
            mr: "अ‍ॅम्निओसेन्टेसिस (गर्भजल तपासणी)"
        },
        summary: {
            en: "A small sample of amniotic fluid is taken for genetic and other tests.",
            mr: "जनुकीय व इतर तपासण्यांसाठी गर्भजलाचा लहान नमुना घेतला जातो."
        },
        about: {
            en: "Under continuous ultrasound guidance, a fine needle is used to collect a small amount of amniotic fluid. The sample is sent for testing advised during counselling.",
            mr: "सतत सोनोग्राफीच्या मार्गदर्शनाखाली बारीक सुईने थोडे गर्भजल घेतले जाते. समुपदेशनात ठरलेल्या तपासण्यांसाठी नमुना पाठवला जातो."
        },
        when: {
            en: "A higher-risk screening result, a known genetic condition in the family, or certain scan findings.",
            mr: "स्क्रीनिंगमध्ये जास्त जोखीम, कुटुंबातील ज्ञात जनुकीय विकार, किंवा स्कॅनमधील विशिष्ट निष्कर्ष."
        },
        points: [
            {
                en: "Generally done from 15–16 weeks onwards",
                mr: "साधारणपणे १५–१६ आठवड्यांनंतर केली जाते"
            },
            {
                en: "Carries a small risk, including miscarriage; this is explained beforehand",
                mr: "गर्भपातासह थोडी जोखीम असते; ती आधी समजावून सांगितली जाते"
            },
            {
                en: "Report timelines depend on the test chosen",
                mr: "अहवालाचा कालावधी निवडलेल्या तपासणीवर अवलंबून"
            }
        ],
        weeks: [
            16,
            20
        ]
    },
    {
        slug: "chorionic-villus-biopsy",
        category: "procedures",
        title: {
            en: "Chorionic Villus Biopsy (CVS)",
            mr: "कोरिओनिक व्हिलस बायोप्सी (सीव्हीएस)"
        },
        summary: {
            en: "A tiny sample of placental tissue is taken for early genetic testing.",
            mr: "लवकर जनुकीय तपासणीसाठी वारेतील ऊतींचा अतिशय लहान नमुना घेतला जातो."
        },
        about: {
            en: "CVS collects cells from the placenta under ultrasound guidance. It allows genetic testing earlier in pregnancy than amniocentesis.",
            mr: "सीव्हीएसमध्ये सोनोग्राफीच्या मार्गदर्शनाखाली वारेतील पेशी घेतल्या जातात. यामुळे अ‍ॅम्निओसेन्टेसिसपेक्षा लवकर जनुकीय तपासणी करता येते."
        },
        when: {
            en: "When both parents carry a condition such as thalassaemia, or first-trimester screening shows higher risk.",
            mr: "दोन्ही पालक थॅलेसेमियासारख्या विकाराचे वाहक असल्यास, किंवा पहिल्या तिमाहीच्या स्क्रीनिंगमध्ये जास्त जोखीम आल्यास."
        },
        points: [
            {
                en: "Usually done between about 11 and 14 weeks",
                mr: "साधारणपणे सुमारे ११ ते १४ आठवड्यांत केली जाते"
            },
            {
                en: "Carries a small risk, including miscarriage; this is explained beforehand",
                mr: "गर्भपातासह थोडी जोखीम असते; ती आधी समजावून सांगितली जाते"
            },
            {
                en: "Occasionally a further test is needed to clarify the result",
                mr: "क्वचित निष्कर्ष स्पष्ट करण्यासाठी पुढील तपासणी लागते"
            }
        ],
        weeks: [
            11,
            14
        ]
    },
    {
        slug: "cordocentesis",
        category: "procedures",
        title: {
            en: "Cordocentesis",
            mr: "कॉर्डोसेन्टेसिस"
        },
        summary: {
            en: "A sample of the baby's blood is taken from the umbilical cord.",
            mr: "नाळेतून बाळाच्या रक्ताचा नमुना घेतला जातो."
        },
        about: {
            en: "Cordocentesis, also called fetal blood sampling, is used in selected situations where a direct blood test of the baby is needed.",
            mr: "कॉर्डोसेन्टेसिस म्हणजेच गर्भाच्या रक्ताचा नमुना घेणे. बाळाच्या रक्ताची थेट तपासणी आवश्यक असलेल्या निवडक परिस्थितींमध्ये ही केली जाते."
        },
        when: {
            en: "Suspected fetal anaemia, or when a rapid blood-based test of the baby is needed.",
            mr: "गर्भाला रक्तक्षय असल्याची शंका, किंवा बाळाची रक्तावर आधारित जलद तपासणी आवश्यक असल्यास."
        },
        points: [
            {
                en: "Generally considered after about 18 weeks",
                mr: "साधारणपणे सुमारे १८ आठवड्यांनंतर विचार केला जातो"
            },
            {
                en: "Used for specific blood-related or genetic questions",
                mr: "रक्तासंबंधी किंवा जनुकीय विशिष्ट प्रश्नांसाठी उपयोग"
            },
            {
                en: "Risks and alternatives are discussed before consent",
                mr: "संमतीपूर्वी जोखीम व पर्यायांवर चर्चा"
            }
        ],
        weeks: [
            18,
            34
        ]
    },
    {
        slug: "fetal-reduction",
        category: "procedures",
        title: {
            en: "Fetal Reduction",
            mr: "फिटल रिडक्शन"
        },
        summary: {
            en: "A specialised procedure considered in some multiple pregnancies, as permitted by law.",
            mr: "काही एकाधिक गर्भधारणांमध्ये, कायद्याच्या चौकटीत विचारात घेतली जाणारी विशेष प्रक्रिया."
        },
        about: {
            en: "Fetal reduction may be discussed in higher-order multiple pregnancies or specific medical situations, to reduce health risks. It is offered only for medical reasons and within applicable law. Sex selection is strictly prohibited.",
            mr: "तीन किंवा अधिक गर्भ असल्यास किंवा विशिष्ट वैद्यकीय परिस्थितीत आरोग्याचे धोके कमी करण्यासाठी फिटल रिडक्शनवर चर्चा होऊ शकते. ही प्रक्रिया केवळ वैद्यकीय कारणांसाठी व लागू कायद्यानुसारच केली जाते. लिंग निवड पूर्णपणे प्रतिबंधित आहे."
        },
        when: {
            en: "Only for medical indications permitted by law, after detailed counselling.",
            mr: "केवळ कायद्याने परवानगी असलेल्या वैद्यकीय कारणांसाठी, सविस्तर समुपदेशनानंतर."
        },
        points: [
            {
                en: "Detailed counselling comes first",
                mr: "सर्वप्रथम सविस्तर समुपदेशन"
            },
            {
                en: "Legal documentation and informed consent are mandatory",
                mr: "कायदेशीर कागदपत्रे व माहितीपूर्ण संमती अनिवार्य"
            },
            {
                en: "Benefits and risks are individual to each pregnancy",
                mr: "फायदे व जोखीम प्रत्येक गर्भावस्थेनुसार वेगळे"
            }
        ]
    },
    {
        slug: "intrauterine-blood-transfusion",
        category: "procedures",
        title: {
            en: "Intrauterine Blood Transfusion",
            mr: "गर्भाशयातील रक्त संक्रमण"
        },
        summary: {
            en: "Blood is given to the baby before birth to treat severe anaemia.",
            mr: "तीव्र रक्तक्षयावर उपचारासाठी जन्मापूर्वी बाळाला रक्त दिले जाते."
        },
        about: {
            en: "When the baby is significantly anaemic, for example due to Rh incompatibility, matched blood can be transfused under ultrasound guidance.",
            mr: "बाळाला तीव्र रक्तक्षय असल्यास, उदाहरणार्थ आरएच विसंगतीमुळे, सोनोग्राफीच्या मार्गदर्शनाखाली जुळणारे रक्त दिले जाऊ शकते."
        },
        when: {
            en: "Significant fetal anaemia, for example from Rh disease or certain infections.",
            mr: "गर्भाचा तीव्र रक्तक्षय, उदाहरणार्थ आरएच आजार किंवा काही संसर्गांमुळे."
        },
        points: [
            {
                en: "May need to be repeated during the pregnancy",
                mr: "गर्भावस्थेत पुन्हा करावे लागू शकते"
            },
            {
                en: "Close monitoring continues afterwards",
                mr: "त्यानंतरही बारकाईने देखरेख सुरू राहते"
            },
            {
                en: "Delivery planning is coordinated with newborn care",
                mr: "प्रसूतीचे नियोजन नवजात शिशु काळजीसोबत समन्वयाने"
            }
        ]
    },
    {
        slug: "amnioinfusion",
        category: "procedures",
        title: {
            en: "Amnioinfusion",
            mr: "अ‍ॅम्निओइन्फ्युजन"
        },
        summary: {
            en: "Sterile fluid is added around the baby in selected cases of low amniotic fluid.",
            mr: "गर्भजल कमी असलेल्या निवडक प्रकरणांत बाळाभोवती निर्जंतुक द्रव सोडला जातो."
        },
        about: {
            en: "Amnioinfusion introduces sterile fluid into the amniotic sac. It can help improve ultrasound views or may be used for specific medical reasons.",
            mr: "अ‍ॅम्निओइन्फ्युजनमध्ये गर्भजलाच्या पिशवीत निर्जंतुक द्रव सोडला जातो. यामुळे सोनोग्राफीत अधिक स्पष्ट दिसण्यास मदत होऊ शकते किंवा विशिष्ट वैद्यकीय कारणांसाठी उपयोग होतो."
        },
        when: {
            en: "Very low fluid that limits scanning, or other specific reasons decided by the specialist.",
            mr: "गर्भजल खूप कमी असल्याने स्कॅन करणे कठीण असल्यास, किंवा तज्ज्ञांनी ठरवलेली इतर विशिष्ट कारणे."
        },
        points: [
            {
                en: "Advised only in selected situations",
                mr: "केवळ निवडक परिस्थितीत सल्ला"
            },
            {
                en: "The cause of low fluid is evaluated",
                mr: "गर्भजल कमी होण्याचे कारण तपासले जाते"
            },
            {
                en: "Risks are explained before consent",
                mr: "संमतीपूर्वी जोखीम समजावली जाते"
            }
        ]
    },
    {
        slug: "fetal-clinic",
        category: "clinics",
        title: {
            en: "Fetal Clinic",
            mr: "फिटल क्लिनिक"
        },
        summary: {
            en: "Consultation and follow-up when a scan or test shows a concern about the baby.",
            mr: "स्कॅन किंवा तपासणीत बाळाबाबत काही चिंता आढळल्यास सल्ला व पाठपुरावा."
        },
        about: {
            en: "The fetal clinic brings together findings, explains what they may mean, and plans further tests, monitoring and care around delivery.",
            mr: "फिटल क्लिनिकमध्ये सर्व निष्कर्ष एकत्र पाहून त्यांचा अर्थ समजावला जातो आणि पुढील तपासण्या, देखरेख व प्रसूतीच्या काळातील काळजीचे नियोजन केले जाते."
        },
        when: {
            en: "An unexpected scan or test result, or a previous pregnancy with complications.",
            mr: "स्कॅन किंवा तपासणीत अनपेक्षित निष्कर्ष, किंवा पूर्वीच्या गर्भावस्थेतील गुंतागुंत."
        },
        points: [
            {
                en: "Time for questions from you and your family",
                mr: "तुमच्या व कुटुंबाच्या प्रश्नांसाठी वेळ"
            },
            {
                en: "Coordination with your obstetrician",
                mr: "तुमच्या प्रसूती तज्ज्ञांशी समन्वय"
            },
            {
                en: "Planning for newborn care where needed",
                mr: "गरज असल्यास नवजात शिशु काळजीचे नियोजन"
            }
        ]
    },
    {
        slug: "twin-clinic",
        category: "clinics",
        title: {
            en: "Twin Clinic",
            mr: "ट्विन क्लिनिक"
        },
        summary: {
            en: "Dedicated monitoring for twin and multiple pregnancies.",
            mr: "जुळ्या व एकाधिक गर्भधारणेसाठी स्वतंत्र देखरेख."
        },
        about: {
            en: "Twin pregnancies need a different follow-up schedule. The type of twinning is identified early and growth and wellbeing are tracked for each baby.",
            mr: "जुळ्या गर्भावस्थेसाठी वेगळे पाठपुरावा वेळापत्रक लागते. जुळ्यांचा प्रकार लवकर ओळखला जातो आणि प्रत्येक बाळाची वाढ व प्रकृती तपासली जाते."
        },
        when: {
            en: "As soon as a twin or triplet pregnancy is identified.",
            mr: "जुळी किंवा तिळी गर्भधारणा लक्षात येताच."
        },
        points: [
            {
                en: "Early check of placenta and sac arrangement",
                mr: "वार व पिशव्यांच्या रचनेची लवकर तपासणी"
            },
            {
                en: "More frequent scans when babies share a placenta",
                mr: "बाळांची वार एकच असल्यास अधिक वेळा स्कॅन"
            },
            {
                en: "Advance planning for the time and place of delivery",
                mr: "प्रसूतीची वेळ व ठिकाण यांचे आगाऊ नियोजन"
            }
        ]
    },
    {
        slug: "genetic-clinic",
        category: "clinics",
        title: {
            en: "Genetic Clinic",
            mr: "जेनेटिक क्लिनिक"
        },
        summary: {
            en: "Genetic counselling and studies for couples and families.",
            mr: "दाम्पत्य व कुटुंबांसाठी जनुकीय समुपदेशन व तपासण्या."
        },
        about: {
            en: "The genetic clinic reviews family and pregnancy history, explains inherited conditions, and discusses which genetic tests may be useful.",
            mr: "जेनेटिक क्लिनिकमध्ये कौटुंबिक व गर्भावस्थेचा इतिहास पाहिला जातो, आनुवंशिक विकार समजावले जातात आणि कोणत्या जनुकीय तपासण्या उपयुक्त ठरतील यावर चर्चा होते."
        },
        when: {
            en: "Before pregnancy or during it, when a genetic condition is known or suspected. Online consultation can be arranged.",
            mr: "जनुकीय विकार ज्ञात किंवा संशयित असल्यास गर्भधारणेपूर्वी किंवा गर्भावस्थेत. ऑनलाइन सल्लाही ठरवता येतो."
        },
        points: [
            {
                en: "Previous child or relative with a genetic condition",
                mr: "आधीच्या अपत्याला किंवा नातेवाईकाला जनुकीय विकार असल्यास"
            },
            {
                en: "Repeated pregnancy loss",
                mr: "वारंवार गर्भपात होत असल्यास"
            },
            {
                en: "Counselling before and after testing",
                mr: "तपासणीपूर्वी व नंतर समुपदेशन"
            }
        ]
    },
    {
        slug: "paediatric-clinic",
        category: "clinics",
        title: {
            en: "Paediatric Clinic",
            mr: "बालरोग क्लिनिक"
        },
        summary: {
            en: "Care for newborns and children with a consultant paediatrician.",
            mr: "बालरोग तज्ज्ञांकडून नवजात शिशू व मुलांची काळजी."
        },
        about: {
            en: "The paediatric clinic provides consultations for newborns and children, including follow-up of babies who were monitored before birth.",
            mr: "बालरोग क्लिनिकमध्ये नवजात शिशू व मुलांसाठी सल्ला सेवा दिली जाते; जन्मापूर्वी देखरेखीत असलेल्या बाळांचा पाठपुरावाही केला जातो."
        },
        when: {
            en: "Routine newborn review, growth concerns, or follow-up of findings seen before birth.",
            mr: "नवजात शिशूची नियमित तपासणी, वाढीबाबत चिंता, किंवा जन्मापूर्वी आढळलेल्या निष्कर्षांचा पाठपुरावा."
        },
        points: [
            {
                en: "Newborn assessment and follow-up",
                mr: "नवजात शिशूचे मूल्यांकन व पाठपुरावा"
            },
            {
                en: "Growth and development review",
                mr: "वाढ व विकासाचा आढावा"
            },
            {
                en: "Guidance for parents",
                mr: "पालकांसाठी मार्गदर्शन"
            }
        ]
    }
];
const getService = (slug)=>services.find((s)=>s.slug === slug);
const byCategory = (id)=>services.filter((s)=>s.category === id);
}),
];

//# sourceMappingURL=src_14e9on7xczqaq._.js.map