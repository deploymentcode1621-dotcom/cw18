(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/home/CarePathway.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CarePathway",
    ()=>CarePathway
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/services.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const stage = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].stages[active];
    const [from, to] = stage.range;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `${tinted ? "bg-white" : "bg-paper"} py-20`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "shell",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "h2 max-w-3xl",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].title, locale)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/CarePathway.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-3 max-w-3xl text-lg text-ink/70",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].body, locale)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/CarePathway.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-10",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-[3px]",
                            children: [
                                Array.from({
                                    length: 40
                                }, (_, i)=>i + 1).map((w)=>{
                                    const owner = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].stages.findIndex((s)=>w >= s.range[0] && w <= s.range[1]);
                                    const on = w >= from && w <= to && active < 4;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `h-10 flex-1 rounded-sm transition-all duration-500 sm:h-14 ${on ? `${cell[owner]} -translate-y-1.5 scale-y-110` : "bg-ink/10"}`
                                    }, w, false, {
                                        fileName: "[project]/src/components/home/CarePathway.tsx",
                                        lineNumber: 33,
                                        columnNumber: 17
                                    }, this);
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `flex h-10 w-12 items-center justify-center rounded-sm text-[0.6rem] font-bold uppercase transition-all duration-500 sm:h-14 sm:w-16 ${active === 4 ? "-translate-y-1.5 bg-ink text-white" : "bg-ink/10 text-ink/50"}`,
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].after, locale)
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 flex justify-between text-xs font-bold text-ink/60",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ui"].labels.week, locale),
                                        " ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["num"])(1, locale)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["num"])(14, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 40,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["num"])(28, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 41,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].birth, locale),
                                        " · ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["num"])(40, locale)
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            role: "tablist",
                            "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].railLabel, locale),
                            className: "grid gap-2",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].stages.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": i === active,
                                    "aria-controls": "stage-panel",
                                    id: `stage-${s.id}`,
                                    onClick: ()=>setActive(i),
                                    className: `flex items-center gap-4 rounded-2xl border-2 p-3 text-left transition ${i === active ? "border-ink bg-white shadow-lg" : "border-transparent bg-white/60 hover:bg-white"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `grid size-11 shrink-0 place-items-center rounded-xl font-display text-lg font-bold ${tone[i]}`,
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["num"])(i + 1, locale)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/CarePathway.tsx",
                                            lineNumber: 51,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "block font-bold leading-snug",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(s.name, locale)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                                    lineNumber: 53,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm text-ink/60",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(s.when, locale)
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            id: "stage-panel",
                            role: "tabpanel",
                            "aria-labelledby": `stage-${stage.id}`,
                            className: "card rise p-6 sm:p-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: `inline-flex rounded-full px-4 py-1.5 text-sm font-bold ${tone[active]}`,
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(stage.when, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "mt-4 text-3xl font-semibold",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(stage.name, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-lg text-ink/75",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(stage.body, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-6 text-sm font-bold text-ink/60",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pathway"].commonly, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/CarePathway.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "mt-3 grid gap-2 sm:grid-cols-2",
                                    children: stage.slugs.map((slug)=>{
                                        const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getService"])(slug);
                                        if (!s) return null;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localePath"])(locale, `/services/${slug}`),
                                                className: "group flex items-center justify-between gap-3 rounded-2xl border border-ink/10 px-4 py-3 font-bold transition hover:border-rose/40 hover:text-rose",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(s.title, locale),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"], {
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
_s(CarePathway, "rHKvLjmZtKihLSIZmFR3qtAo2y8=");
_c = CarePathway;
var _c;
__turbopack_context__.k.register(_c, "CarePathway");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/DoctorPhoto.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DoctorPhoto",
    ()=>DoctorPhoto
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function DoctorPhoto({ src, alt, initials, className = "", mono = "text-3xl" }) {
    _s();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!src);
    const img = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // The image may fail before React has attached onError, so check once after mounting.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DoctorPhoto.useEffect": ()=>{
            const el = img.current;
            if (el && el.complete && el.naturalWidth === 0) setFailed(true);
        }
    }["DoctorPhoto.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-gradient-to-br from-white to-lilac ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: `absolute inset-0 grid place-items-center font-display font-bold text-plum/70 ${mono}`,
                children: initials
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DoctorPhoto.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            !failed && // eslint-disable-next-line @next/next/no-img-element
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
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
_s(DoctorPhoto, "vKGhR32g6QG+VjdJrkD/l45megE=");
_c = DoctorPhoto;
var _c;
__turbopack_context__.k.register(_c, "DoctorPhoto");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/LiveStatus.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HoursTable",
    ()=>HoursTable,
    "LiveStatus",
    ()=>LiveStatus,
    "useOpenStatus",
    ()=>useOpenStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/sections.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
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
        mr: "आता सुरू · {time} पर्यंत",
        kn: "ಈಗ ತೆರೆದಿದೆ · {time} ವರೆಗೆ"
    },
    closed: {
        en: "Closed now · opens {day}",
        mr: "आता बंद · {day} रोजी सुरू",
        kn: "ಈಗ ಮುಚ್ಚಿದೆ · {day} ತೆರೆಯುತ್ತದೆ"
    },
    times: {
        en: "10:00 AM",
        mr: "सकाळी १०:००",
        kn: "ಬೆಳಿಗ್ಗೆ ೧೦:೦೦"
    },
    close: {
        en: "6:00 PM",
        mr: "सायं. ६:००",
        kn: "ಸಂಜೆ ೬:೦೦"
    },
    today: {
        en: "today at 10:00 AM",
        mr: "आज सकाळी १०:०० ला",
        kn: "ಇಂದು ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ಕ್ಕೆ"
    },
    next: {
        en: "{day} at 10:00 AM",
        mr: "{day} सकाळी १०:०० ला",
        kn: "{day} ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ಕ್ಕೆ"
    }
};
function useOpenStatus() {
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useOpenStatus.useEffect": ()=>{
            const read = {
                "useOpenStatus.useEffect.read": ()=>{
                    const parts = new Intl.DateTimeFormat("en-GB", {
                        timeZone: "Asia/Kolkata",
                        weekday: "short",
                        hour: "numeric",
                        minute: "numeric",
                        hour12: false
                    }).formatToParts(new Date());
                    const get = {
                        "useOpenStatus.useEffect.read.get": (type)=>parts.find({
                                "useOpenStatus.useEffect.read.get": (p)=>p.type === type
                            }["useOpenStatus.useEffect.read.get"])?.value ?? ""
                    }["useOpenStatus.useEffect.read.get"];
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
                }
            }["useOpenStatus.useEffect.read"];
            read();
            const id = window.setInterval(read, 60_000);
            return ({
                "useOpenStatus.useEffect": ()=>window.clearInterval(id)
            })["useOpenStatus.useEffect"];
        }
    }["useOpenStatus.useEffect"], []);
    return state;
}
_s(useOpenStatus, "fkdfczwZ0ursGZj/fOecNSC7G+w=");
function LiveStatus({ locale, tone = "dark" }) {
    _s1();
    const status = useOpenStatus();
    let label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].hours, locale);
    if (status) {
        if (status.open) label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(text.open, locale), {
            time: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(text.close, locale)
        });
        else {
            let nextDay = (status.day + 1) % 7;
            if (nextDay === 6) nextDay = 0; // Sunday closed: next opening is Monday
            const when = status.todayOpensLater ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(text.today, locale) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(text.next, locale), {
                day: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findUs"].days[status.todayOpensLater ? status.day : nextDay], locale)
            });
            label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(text.closed, locale), {
                day: when
            });
        }
    }
    const colour = !status ? "bg-white/50" : status.open ? "bg-[#3ddc97]" : "bg-[#f5b84a]";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        role: "status",
        className: `inline-flex w-fit items-center gap-3 rounded-full border py-1.5 pl-4 pr-5 text-sm font-bold ${tone === "dark" ? "border-white/15 bg-white/10 text-white" : "border-ink/10 bg-white text-ink"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative flex size-3 shrink-0",
                children: [
                    status?.open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "absolute inset-0 animate-ping rounded-full bg-[#3ddc97]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/LiveStatus.tsx",
                        lineNumber: 56,
                        columnNumber: 26
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
_s1(LiveStatus, "hdhYWhYDPcMjcwTh9HQjjwONqHk=", false, function() {
    return [
        useOpenStatus
    ];
});
_c = LiveStatus;
function HoursTable({ locale }) {
    _s2();
    const status = useOpenStatus();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
        className: "w-full text-left text-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
                className: "sr-only",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findUs"].hoursTitle, locale)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/LiveStatus.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findUs"].days.map((d, i)=>{
                    const closed = i === 6;
                    const today = status?.day === i;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        className: `border-b border-ink/8 last:border-0 ${today ? "bg-blush font-bold" : ""}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                scope: "row",
                                className: "px-3 py-2.5 font-semibold",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(d, locale),
                                    today && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ml-2 rounded-full bg-rose px-2 py-0.5 text-[0.65rem] text-white",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findUs"].today, locale)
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                className: `px-3 py-2.5 text-right ${closed ? "text-ink/50" : ""}`,
                                children: closed ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findUs"].closed, locale) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$sections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findUs"].hoursRange, locale)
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
_s2(HoursTable, "hdhYWhYDPcMjcwTh9HQjjwONqHk=", false, function() {
    return [
        useOpenStatus
    ];
});
_c1 = HoursTable;
var _c, _c1;
__turbopack_context__.k.register(_c, "LiveStatus");
__turbopack_context__.k.register(_c1, "HoursTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/content/services.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
            mr: "गर्भ वैद्यकशास्त्र व सोनोग्राफी",
            kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಮತ್ತು ಸ್ಕ್ಯಾನ್‌ಗಳು"
        },
        intro: {
            en: "Ultrasound examinations and screening at different stages of pregnancy, and gynaecological scans.",
            mr: "गर्भावस्थेच्या वेगवेगळ्या टप्प्यांवरील सोनोग्राफी व स्क्रीनिंग तपासण्या, तसेच स्त्रीरोग सोनोग्राफी.",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ವಿವಿಧ ಹಂತಗಳಲ್ಲಿ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಸ್ಕ್ರೀನಿಂಗ್, ಹಾಗೂ ಸ್ತ್ರೀರೋಗ ಸ್ಕ್ಯಾನ್‌ಗಳು."
        }
    },
    {
        id: "procedures",
        title: {
            en: "Fetal Procedures",
            mr: "गर्भासंबंधी प्रक्रिया",
            kn: "ಭ್ರೂಣದ ಪ್ರಕ್ರಿಯೆಗಳು"
        },
        intro: {
            en: "Ultrasound-guided diagnostic and treatment procedures, done after counselling and written consent.",
            mr: "सोनोग्राफीच्या मार्गदर्शनाखालील निदान व उपचार प्रक्रिया; समुपदेशन व लेखी संमतीनंतरच केल्या जातात.",
            kn: "ಸಮಾಲೋಚನೆ ಮತ್ತು ಲಿಖಿತ ಒಪ್ಪಿಗೆಯ ನಂತರ ಮಾಡುವ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶಿತ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಚಿಕಿತ್ಸಾ ಪ್ರಕ್ರಿಯೆಗಳು."
        }
    },
    {
        id: "clinics",
        title: {
            en: "Specialty Clinics",
            mr: "विशेष क्लिनिक",
            kn: "ವಿಶೇಷ ಕ್ಲಿನಿಕ್‌ಗಳು"
        },
        intro: {
            en: "Focused consultations for specific needs, before and after birth.",
            mr: "जन्मापूर्वीच्या व जन्मानंतरच्या विशिष्ट गरजांसाठी स्वतंत्र सल्ला सेवा.",
            kn: "ಹುಟ್ಟುವ ಮೊದಲು ಮತ್ತು ನಂತರದ ನಿರ್ದಿಷ್ಟ ಅಗತ್ಯಗಳಿಗಾಗಿ ಕೇಂದ್ರೀಕೃತ ಸಮಾಲೋಚನೆಗಳು."
        }
    }
];
const services = [
    {
        slug: "advanced-sonography",
        category: "scans",
        title: {
            en: "3D / 4D / Colour / Advanced Sonography",
            mr: "३डी / ४डी / कलर / प्रगत सोनोग्राफी",
            kn: "೩ಡಿ / ೪ಡಿ / ಕಲರ್ / ಅಡ್ವಾನ್ಸ್ಡ್ ಸೋನೋಗ್ರಫಿ"
        },
        summary: {
            en: "Detailed ultrasound imaging, including three-dimensional and colour flow views.",
            mr: "त्रिमितीय व कलर प्रवाह दृश्यांसह सविस्तर सोनोग्राफी.",
            kn: "ತ್ರಿಮಿತೀಯ ಮತ್ತು ಕಲರ್ ಫ್ಲೋ ನೋಟಗಳು ಸೇರಿದಂತೆ ವಿವರವಾದ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಚಿತ್ರಣ."
        },
        about: {
            en: "Advanced ultrasound uses sound waves to study the pregnancy in detail. 3D and 4D modes add surface and moving views, while colour mode shows blood flow.",
            mr: "प्रगत सोनोग्राफीमध्ये ध्वनिलहरींच्या साहाय्याने गर्भावस्थेचा सविस्तर अभ्यास केला जातो. ३डी व ४डी पद्धतीने पृष्ठभाग व हालचालींची दृश्ये दिसतात, तर कलर पद्धतीने रक्तप्रवाह समजतो.",
            kn: "ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಧ್ವನಿ ತರಂಗಗಳನ್ನು ಬಳಸಿ ಗರ್ಭಾವಸ್ಥೆಯನ್ನು ವಿವರವಾಗಿ ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ. ೩ಡಿ ಮತ್ತು ೪ಡಿ ವಿಧಾನಗಳು ಮೇಲ್ಮೈ ಮತ್ತು ಚಲಿಸುವ ನೋಟಗಳನ್ನು ನೀಡುತ್ತವೆ, ಕಲರ್ ವಿಧಾನವು ರಕ್ತಪರಿಚಲನೆಯನ್ನು ತೋರಿಸುತ್ತದೆ."
        },
        when: {
            en: "When your doctor needs more detail than a routine scan gives.",
            mr: "नियमित स्कॅनपेक्षा अधिक सविस्तर माहिती डॉक्टरांना आवश्यक असल्यास.",
            kn: "ಸಾಮಾನ್ಯ ಸ್ಕ್ಯಾನ್ ನೀಡುವುದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಿವರ ನಿಮ್ಮ ವೈದ್ಯರಿಗೆ ಬೇಕಾದಾಗ."
        },
        points: [
            {
                en: "Used when a closer look at a particular structure is needed",
                mr: "एखाद्या विशिष्ट अवयवाचे अधिक बारकाईने निरीक्षण आवश्यक असल्यास उपयोगी",
                kn: "ನಿರ್ದಿಷ್ಟ ರಚನೆಯನ್ನು ಹತ್ತಿರದಿಂದ ನೋಡಬೇಕಾದಾಗ ಬಳಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Colour imaging shows the direction of blood flow",
                mr: "कलर इमेजिंगमुळे रक्तप्रवाहाची दिशा समजते",
                kn: "ಕಲರ್ ಇಮೇಜಿಂಗ್ ರಕ್ತಪರಿಚಲನೆಯ ದಿಕ್ಕನ್ನು ತೋರಿಸುತ್ತದೆ"
            },
            {
                en: "The view obtained depends on the baby's position and other factors",
                mr: "मिळणारे दृश्य बाळाची स्थिती व इतर घटकांवर अवलंबून असते",
                kn: "ಸಿಗುವ ನೋಟವು ಮಗುವಿನ ಸ್ಥಾನ ಮತ್ತು ಇತರ ಅಂಶಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ"
            }
        ]
    },
    {
        slug: "nt-scan-dual-marker",
        category: "scans",
        title: {
            en: "NT Scan + Dual Marker",
            mr: "एनटी स्कॅन + ड्युअल मार्कर",
            kn: "ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್ + ಡ್ಯುಯಲ್ ಮಾರ್ಕರ್"
        },
        summary: {
            en: "First-trimester screening that combines an ultrasound scan with a blood test.",
            mr: "सोनोग्राफी व रक्त तपासणी एकत्र करून पहिल्या तिमाहीतील स्क्रीनिंग.",
            kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ರಕ್ತ ಪರೀಕ್ಷೆಯನ್ನು ಸೇರಿಸುವ ಮೊದಲ ತ್ರೈಮಾಸಿಕದ ಸ್ಕ್ರೀನಿಂಗ್."
        },
        about: {
            en: "The nuchal translucency (NT) scan measures a fluid space behind the baby's neck. Together with the dual marker blood test and the mother's age, it estimates the chance of certain chromosomal conditions.",
            mr: "एनटी (न्युकल ट्रान्सल्युसन्सी) स्कॅनमध्ये बाळाच्या मानेमागील द्रवाच्या जागेचे मोजमाप केले जाते. ड्युअल मार्कर रक्त तपासणी व आईचे वय यांच्यासह काही गुणसूत्रीय विकारांची शक्यता वर्तवली जाते.",
            kn: "ನ್ಯೂಕಲ್ ಟ್ರಾನ್ಸ್‌ಲೂಸೆನ್ಸಿ (ಎನ್‌ಟಿ) ಸ್ಕ್ಯಾನ್ ಮಗುವಿನ ಕುತ್ತಿಗೆಯ ಹಿಂದಿನ ದ್ರವದ ಜಾಗವನ್ನು ಅಳೆಯುತ್ತದೆ. ಡ್ಯುಯಲ್ ಮಾರ್ಕರ್ ರಕ್ತ ಪರೀಕ್ಷೆ ಮತ್ತು ತಾಯಿಯ ವಯಸ್ಸಿನೊಂದಿಗೆ ಸೇರಿ, ಕೆಲವು ವರ್ಣತಂತು ಸಂಬಂಧಿತ ಸ್ಥಿತಿಗಳ ಸಾಧ್ಯತೆಯನ್ನು ಅಂದಾಜು ಮಾಡುತ್ತದೆ."
        },
        when: {
            en: "Offered in the first trimester to pregnant women who wish to have screening after counselling.",
            mr: "समुपदेशनानंतर स्क्रीनिंग करू इच्छिणाऱ्या गर्भवतींसाठी पहिल्या तिमाहीत उपलब्ध.",
            kn: "ಸಮಾಲೋಚನೆಯ ನಂತರ ಸ್ಕ್ರೀನಿಂಗ್ ಬಯಸುವ ಗರ್ಭಿಣಿಯರಿಗೆ ಮೊದಲ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ನೀಡಲಾಗುತ್ತದೆ."
        },
        points: [
            {
                en: "This is a screening test; it estimates risk and does not confirm a diagnosis",
                mr: "ही स्क्रीनिंग तपासणी आहे; यातून जोखमीचा अंदाज येतो, निदान निश्चित होत नाही",
                kn: "ಇದು ಸ್ಕ್ರೀನಿಂಗ್ ಪರೀಕ್ಷೆ; ಅಪಾಯವನ್ನು ಅಂದಾಜು ಮಾಡುತ್ತದೆ, ರೋಗನಿರ್ಣಯವನ್ನು ದೃಢಪಡಿಸುವುದಿಲ್ಲ"
            },
            {
                en: "Usually done between 11 weeks and 13 weeks 6 days",
                mr: "साधारणपणे ११ आठवडे ते १३ आठवडे ६ दिवस या काळात केली जाते",
                kn: "ಸಾಮಾನ್ಯವಾಗಿ ೧೧ ವಾರದಿಂದ ೧೩ ವಾರ ೬ ದಿನಗಳ ನಡುವೆ ಮಾಡಲಾಗುತ್ತದೆ"
            },
            {
                en: "A higher-risk result is discussed along with options for further testing",
                mr: "जोखीम जास्त आल्यास पुढील तपासणीच्या पर्यायांवर चर्चा केली जाते",
                kn: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಫಲಿತಾಂಶವನ್ನು ಮುಂದಿನ ಪರೀಕ್ಷೆಯ ಆಯ್ಕೆಗಳೊಂದಿಗೆ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ"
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
            mr: "जेनेटिक सोनोग्राम",
            kn: "ಜೆನೆಟಿಕ್ ಸೋನೋಗ್ರಾಂ"
        },
        summary: {
            en: "A second-trimester scan that looks for ultrasound markers linked to genetic conditions.",
            mr: "जनुकीय विकारांशी संबंधित सोनोग्राफी खुणा तपासणारा दुसऱ्या तिमाहीतील स्कॅन.",
            kn: "ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಗುರುತುಗಳನ್ನು ಹುಡುಕುವ ಎರಡನೇ ತ್ರೈಮಾಸಿಕದ ಸ್ಕ್ಯಾನ್."
        },
        about: {
            en: "A genetic sonogram looks for specific signs on ultrasound that can change the estimated chance of chromosomal conditions. Findings are read together with earlier screening results.",
            mr: "जेनेटिक सोनोग्राममध्ये गुणसूत्रीय विकारांच्या अंदाजित शक्यतेत बदल करू शकणाऱ्या विशिष्ट खुणा पाहिल्या जातात. निष्कर्ष आधीच्या स्क्रीनिंग अहवालांसह विचारात घेतले जातात.",
            kn: "ಜೆನೆಟಿಕ್ ಸೋನೋಗ್ರಾಂ ಅಲ್ಟ್ರಾಸೌಂಡ್‌ನಲ್ಲಿ ವರ್ಣತಂತು ಸಂಬಂಧಿತ ಸ್ಥಿತಿಗಳ ಅಂದಾಜು ಸಾಧ್ಯತೆಯನ್ನು ಬದಲಾಯಿಸಬಲ್ಲ ನಿರ್ದಿಷ್ಟ ಲಕ್ಷಣಗಳನ್ನು ಹುಡುಕುತ್ತದೆ. ಸಂಶೋಧನೆಗಳನ್ನು ಹಿಂದಿನ ಸ್ಕ್ರೀನಿಂಗ್ ಫಲಿತಾಂಶಗಳೊಂದಿಗೆ ಸೇರಿಸಿ ಓದಲಾಗುತ್ತದೆ."
        },
        when: {
            en: "Advanced maternal age, a higher-risk blood test or NIPT result, or a family history of genetic conditions.",
            mr: "आईचे वय जास्त असणे, रक्त तपासणी किंवा एनआयपीटीमध्ये जास्त जोखीम, किंवा कुटुंबात जनुकीय विकारांचा इतिहास.",
            kn: "ತಾಯಿಯ ವಯಸ್ಸು ಹೆಚ್ಚಿರುವುದು, ಹೆಚ್ಚಿನ ಅಪಾಯದ ರಕ್ತ ಪರೀಕ್ಷೆ ಅಥವಾ ಎನ್‌ಐಪಿಟಿ ಫಲಿತಾಂಶ, ಅಥವಾ ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳ ಕುಟುಂಬ ಇತಿಹಾಸ."
        },
        points: [
            {
                en: "Helps refine a risk estimate",
                mr: "जोखमीचा अंदाज अधिक नेमका करण्यास मदत",
                kn: "ಅಪಾಯದ ಅಂದಾಜನ್ನು ಇನ್ನಷ್ಟು ನಿಖರಗೊಳಿಸಲು ನೆರವಾಗುತ್ತದೆ"
            },
            {
                en: "Cannot by itself confirm or rule out a genetic condition",
                mr: "केवळ या तपासणीने जनुकीय विकार निश्चित करता किंवा नाकारता येत नाही",
                kn: "ತಾನಾಗಿಯೇ ಆನುವಂಶಿಕ ಸ್ಥಿತಿಯನ್ನು ದೃಢಪಡಿಸಲು ಅಥವಾ ತಳ್ಳಿಹಾಕಲು ಸಾಧ್ಯವಿಲ್ಲ"
            },
            {
                en: "Genetic counselling is advised where needed",
                mr: "गरज असल्यास जनुकीय समुपदेशनाचा सल्ला दिला जातो",
                kn: "ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆಯನ್ನು ಸೂಚಿಸಲಾಗುತ್ತದೆ"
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
            mr: "अर्ली अ‍ॅनोमली स्कॅन",
            kn: "ಆರಂಭಿಕ ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್"
        },
        summary: {
            en: "An earlier structural check of the developing baby.",
            mr: "विकसित होत असलेल्या बाळाच्या रचनेची लवकर केली जाणारी तपासणी.",
            kn: "ಬೆಳೆಯುತ್ತಿರುವ ಮಗುವಿನ ಮೊದಲೇ ಮಾಡುವ ರಚನಾತ್ಮಕ ಪರಿಶೀಲನೆ."
        },
        about: {
            en: "This scan reviews the baby's developing organs earlier than the routine anomaly scan. It is often advised when there is a previous history or a screening finding.",
            mr: "या स्कॅनमध्ये नियमित अ‍ॅनोमली स्कॅनपेक्षा लवकर बाळाच्या विकसित होणाऱ्या अवयवांची पाहणी केली जाते. पूर्वइतिहास किंवा स्क्रीनिंगमधील निष्कर्ष असल्यास याचा सल्ला दिला जातो.",
            kn: "ಈ ಸ್ಕ್ಯಾನ್ ಸಾಮಾನ್ಯ ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್‌ಗಿಂತ ಮೊದಲೇ ಮಗುವಿನ ಬೆಳೆಯುತ್ತಿರುವ ಅಂಗಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಹಿಂದಿನ ಇತಿಹಾಸ ಅಥವಾ ಸ್ಕ್ರೀನಿಂಗ್ ಸಂಶೋಧನೆ ಇದ್ದಾಗ ಇದನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಸೂಚಿಸಲಾಗುತ್ತದೆ."
        },
        when: {
            en: "A previous baby with a structural condition, a raised NT measurement, or diabetes before pregnancy.",
            mr: "आधीच्या बाळाला रचनात्मक विकार, एनटी माप वाढलेले, किंवा गर्भावस्थेपूर्वीचा मधुमेह.",
            kn: "ರಚನಾತ್ಮಕ ಸಮಸ್ಯೆ ಇದ್ದ ಹಿಂದಿನ ಮಗು, ಎನ್‌ಟಿ ಅಳತೆ ಹೆಚ್ಚಾಗಿರುವುದು, ಅಥವಾ ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲೇ ಮಧುಮೇಹ."
        },
        points: [
            {
                en: "Early review of major structures",
                mr: "मुख्य अवयवरचनेची प्राथमिक पाहणी",
                kn: "ಪ್ರಮುಖ ರಚನೆಗಳ ಆರಂಭಿಕ ಪರಿಶೀಲನೆ"
            },
            {
                en: "Does not replace the later anomaly scan",
                mr: "नंतरच्या अ‍ॅनोमली स्कॅनला हा पर्याय नाही",
                kn: "ನಂತರದ ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್‌ಗೆ ಪರ್ಯಾಯವಲ್ಲ"
            },
            {
                en: "Some organs can only be assessed later in pregnancy",
                mr: "काही अवयवांचे मूल्यांकन गर्भावस्थेच्या पुढील टप्प्यातच शक्य होते",
                kn: "ಕೆಲವು ಅಂಗಗಳನ್ನು ಗರ್ಭಾವಸ್ಥೆಯ ನಂತರದ ಹಂತದಲ್ಲಿ ಮಾತ್ರ ಮೌಲ್ಯಮಾಪನ ಮಾಡಬಹುದು"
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
            mr: "अ‍ॅनोमली स्कॅन",
            kn: "ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್"
        },
        summary: {
            en: "A detailed mid-pregnancy examination of the baby's body structures.",
            mr: "गर्भावस्थेच्या मध्यावर बाळाच्या शरीररचनेची सविस्तर तपासणी.",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ಮಧ್ಯದಲ್ಲಿ ಮಗುವಿನ ದೇಹ ರಚನೆಗಳ ವಿವರವಾದ ಪರೀಕ್ಷೆ."
        },
        about: {
            en: "The anomaly scan systematically examines the baby's head, spine, heart, abdomen and limbs, and also checks the placenta and amniotic fluid.",
            mr: "अ‍ॅनोमली स्कॅनमध्ये बाळाचे डोके, पाठीचा कणा, हृदय, पोट व हातपाय यांची क्रमवार तपासणी होते; तसेच वार (प्लेसेंटा) व गर्भजल तपासले जाते.",
            kn: "ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್ ಮಗುವಿನ ತಲೆ, ಬೆನ್ನುಹುರಿ, ಹೃದಯ, ಹೊಟ್ಟೆ ಮತ್ತು ಕೈಕಾಲುಗಳನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿ ಪರೀಕ್ಷಿಸುತ್ತದೆ, ಜೊತೆಗೆ ಜರಾಯು ಮತ್ತು ಆಮ್ನಿಯೋಟಿಕ್ ದ್ರವವನ್ನೂ ಪರಿಶೀಲಿಸುತ್ತದೆ."
        },
        when: {
            en: "Commonly advised for every pregnancy around the middle of the second trimester.",
            mr: "दुसऱ्या तिमाहीच्या मध्यावर साधारणपणे प्रत्येक गर्भावस्थेत सल्ला दिला जातो.",
            kn: "ಎರಡನೇ ತ್ರೈಮಾಸಿಕದ ಮಧ್ಯಭಾಗದಲ್ಲಿ ಪ್ರತಿ ಗರ್ಭಾವಸ್ಥೆಗೂ ಸಾಮಾನ್ಯವಾಗಿ ಸೂಚಿಸಲಾಗುತ್ತದೆ."
        },
        points: [
            {
                en: "Commonly advised between 18 and 20 weeks",
                mr: "साधारणपणे १८ ते २० आठवड्यांत सल्ला दिला जातो",
                kn: "ಸಾಮಾನ್ಯವಾಗಿ ೧೮ ರಿಂದ ೨೦ ವಾರಗಳ ನಡುವೆ ಸೂಚಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Not every condition can be seen on ultrasound",
                mr: "प्रत्येक विकार सोनोग्राफीत दिसतोच असे नाही",
                kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಂದು ಸ್ಥಿತಿಯೂ ಕಾಣಿಸುವುದಿಲ್ಲ"
            },
            {
                en: "A repeat visit may be needed if views are incomplete",
                mr: "सर्व दृश्ये न मिळाल्यास पुन्हा येण्याची गरज पडू शकते",
                kn: "ನೋಟಗಳು ಅಪೂರ್ಣವಾಗಿದ್ದರೆ ಮತ್ತೊಮ್ಮೆ ಬರಬೇಕಾಗಬಹುದು"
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
            mr: "फिटल इकोकार्डिओग्राफी",
            kn: "ಫೀಟಲ್ ಎಕೋಕಾರ್ಡಿಯೋಗ್ರಫಿ"
        },
        summary: {
            en: "A focused ultrasound study of the baby's heart.",
            mr: "बाळाच्या हृदयाची विशेष सोनोग्राफी तपासणी.",
            kn: "ಮಗುವಿನ ಹೃದಯದ ಕೇಂದ್ರೀಕೃತ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಅಧ್ಯಯನ."
        },
        about: {
            en: "Fetal echocardiography studies the structure, rhythm and blood flow of the baby's heart in greater detail than a routine scan.",
            mr: "फिटल इकोकार्डिओग्राफीमध्ये नियमित स्कॅनपेक्षा अधिक सविस्तरपणे बाळाच्या हृदयाची रचना, ठोक्यांची लय व रक्तप्रवाह तपासला जातो.",
            kn: "ಫೀಟಲ್ ಎಕೋಕಾರ್ಡಿಯೋಗ್ರಫಿ ಸಾಮಾನ್ಯ ಸ್ಕ್ಯಾನ್‌ಗಿಂತ ಹೆಚ್ಚು ವಿವರವಾಗಿ ಮಗುವಿನ ಹೃದಯದ ರಚನೆ, ಲಯ ಮತ್ತು ರಕ್ತಪರಿಚಲನೆಯನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ."
        },
        when: {
            en: "Diabetes in the mother, a family history of heart conditions, IVF pregnancy, or an unclear heart view.",
            mr: "आईला मधुमेह, कुटुंबात हृदयविकार, आयव्हीएफ गर्भधारणा, किंवा हृदयाचे अस्पष्ट दृश्य.",
            kn: "ತಾಯಿಗೆ ಮಧುಮೇಹ, ಹೃದಯ ಸಂಬಂಧಿ ಸ್ಥಿತಿಗಳ ಕುಟುಂಬ ಇತಿಹಾಸ, ಐವಿಎಫ್ ಗರ್ಭಾವಸ್ಥೆ, ಅಥವಾ ಹೃದಯದ ನೋಟ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲದಿದ್ದಾಗ."
        },
        points: [
            {
                en: "Often advised with diabetes in the mother or a family history of heart conditions",
                mr: "आईला मधुमेह किंवा कुटुंबात हृदयविकाराचा इतिहास असल्यास अनेकदा सल्ला दिला जातो",
                kn: "ತಾಯಿಗೆ ಮಧುಮೇಹ ಅಥವಾ ಹೃದಯ ಸಂಬಂಧಿ ಸ್ಥಿತಿಗಳ ಕುಟುಂಬ ಇತಿಹಾಸ ಇದ್ದಾಗ ಹೆಚ್ಚಾಗಿ ಸೂಚಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Advised when an earlier scan needs a closer cardiac review",
                mr: "आधीच्या स्कॅननंतर हृदयाची अधिक तपासणी आवश्यक असल्यास",
                kn: "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್‌ಗೆ ಹೃದಯದ ಹತ್ತಿರದ ಪರಿಶೀಲನೆ ಬೇಕಾದಾಗ ಸೂಚಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Some heart conditions may become apparent only later or after birth",
                mr: "काही हृदयविकार नंतर किंवा जन्मानंतरच लक्षात येऊ शकतात",
                kn: "ಕೆಲವು ಹೃದಯ ಸಂಬಂಧಿ ಸ್ಥಿತಿಗಳು ನಂತರ ಅಥವಾ ಜನನದ ನಂತರ ಮಾತ್ರ ಗೋಚರಿಸಬಹುದು"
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
            mr: "फिटल न्यूरोसोनोग्राफी",
            kn: "ಫೀಟಲ್ ನ್ಯೂರೋಸೋನೋಗ್ರಫಿ"
        },
        summary: {
            en: "A detailed ultrasound study of the baby's brain and spine.",
            mr: "बाळाचा मेंदू व पाठीचा कणा यांची सविस्तर सोनोग्राफी.",
            kn: "ಮಗುವಿನ ಮೆದುಳು ಮತ್ತು ಬೆನ್ನುಹುರಿಯ ವಿವರವಾದ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಅಧ್ಯಯನ."
        },
        about: {
            en: "Neurosonography examines the developing brain and spine using additional views. It is usually advised when a routine scan or history suggests the need.",
            mr: "न्यूरोसोनोग्राफीमध्ये अतिरिक्त दृश्यांच्या साहाय्याने विकसित होणारा मेंदू व पाठीचा कणा तपासला जातो. नियमित स्कॅन किंवा पूर्वइतिहासावरून गरज वाटल्यास सल्ला दिला जातो.",
            kn: "ನ್ಯೂರೋಸೋನೋಗ್ರಫಿ ಹೆಚ್ಚುವರಿ ನೋಟಗಳ ಮೂಲಕ ಬೆಳೆಯುತ್ತಿರುವ ಮೆದುಳು ಮತ್ತು ಬೆನ್ನುಹುರಿಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ. ಸಾಮಾನ್ಯ ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಇತಿಹಾಸ ಅಗತ್ಯವನ್ನು ಸೂಚಿಸಿದಾಗ ಇದನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಸೂಚಿಸಲಾಗುತ್ತದೆ."
        },
        when: {
            en: "A brain or spine finding on an earlier scan, certain infections, or a relevant family history.",
            mr: "आधीच्या स्कॅनमध्ये मेंदू किंवा पाठीच्या कण्याबाबत निष्कर्ष, काही संसर्ग, किंवा संबंधित कौटुंबिक इतिहास.",
            kn: "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್‌ನಲ್ಲಿ ಮೆದುಳು ಅಥವಾ ಬೆನ್ನುಹುರಿಯ ಸಂಶೋಧನೆ, ಕೆಲವು ಸೋಂಕುಗಳು, ಅಥವಾ ಸಂಬಂಧಿತ ಕುಟುಂಬ ಇತಿಹಾಸ."
        },
        points: [
            {
                en: "Additional planes of the brain are studied",
                mr: "मेंदूच्या अतिरिक्त छेद-दृश्यांचा अभ्यास",
                kn: "ಮೆದುಳಿನ ಹೆಚ್ಚುವರಿ ಸಮತಲಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಲಾಗುತ್ತದೆ"
            },
            {
                en: "May be repeated as the brain continues to develop",
                mr: "मेंदूचा विकास सुरू असल्याने पुन्हा तपासणी लागू शकते",
                kn: "ಮೆದುಳು ಬೆಳೆಯುತ್ತಿರುವಂತೆ ಪುನರಾವರ್ತಿಸಬಹುದು"
            },
            {
                en: "Further imaging or tests may be suggested",
                mr: "पुढील इमेजिंग किंवा तपासण्या सुचवल्या जाऊ शकतात",
                kn: "ಹೆಚ್ಚಿನ ಇಮೇಜಿಂಗ್ ಅಥವಾ ಪರೀಕ್ಷೆಗಳನ್ನು ಸೂಚಿಸಬಹುದು"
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
            mr: "फिटल ग्रोथ स्कॅन",
            kn: "ಫೀಟಲ್ ಗ್ರೋತ್ ಸ್ಕ್ಯಾನ್"
        },
        summary: {
            en: "Tracks the baby's growth, fluid level and placental position.",
            mr: "बाळाची वाढ, गर्भजलाचे प्रमाण व वारेची स्थिती यांचे निरीक्षण.",
            kn: "ಮಗುವಿನ ಬೆಳವಣಿಗೆ, ದ್ರವದ ಮಟ್ಟ ಮತ್ತು ಜರಾಯುವಿನ ಸ್ಥಾನವನ್ನು ಗಮನಿಸುತ್ತದೆ."
        },
        about: {
            en: "Growth scans measure the baby's head, abdomen and thigh bone to estimate size and follow the growth pattern over time.",
            mr: "ग्रोथ स्कॅनमध्ये बाळाचे डोके, पोट व मांडीचे हाड मोजून आकाराचा अंदाज घेतला जातो आणि काळानुसार वाढीचा आलेख पाहिला जातो.",
            kn: "ಬೆಳವಣಿಗೆಯ ಸ್ಕ್ಯಾನ್‌ಗಳು ಮಗುವಿನ ತಲೆ, ಹೊಟ್ಟೆ ಮತ್ತು ತೊಡೆಯ ಮೂಳೆಯನ್ನು ಅಳೆದು ಗಾತ್ರವನ್ನು ಅಂದಾಜು ಮಾಡುತ್ತವೆ ಮತ್ತು ಕಾಲಕ್ರಮೇಣ ಬೆಳವಣಿಗೆಯ ಮಾದರಿಯನ್ನು ಗಮನಿಸುತ್ತವೆ."
        },
        when: {
            en: "When the baby measures small or large, or the mother has high blood pressure or diabetes.",
            mr: "बाळाचे माप कमी किंवा जास्त असल्यास, किंवा आईला उच्च रक्तदाब किंवा मधुमेह असल्यास.",
            kn: "ಮಗು ಸಣ್ಣದಾಗಿ ಅಥವಾ ದೊಡ್ಡದಾಗಿ ಅಳತೆಯಾದಾಗ, ಅಥವಾ ತಾಯಿಗೆ ಅಧಿಕ ರಕ್ತದೊತ್ತಡ ಅಥವಾ ಮಧುಮೇಹ ಇದ್ದಾಗ."
        },
        points: [
            {
                en: "Weight shown is an estimate",
                mr: "दाखवलेले वजन हा अंदाज असतो",
                kn: "ತೋರಿಸಿದ ತೂಕ ಒಂದು ಅಂದಾಜು ಮಾತ್ರ"
            },
            {
                en: "Comparing scans over time is more useful than a single reading",
                mr: "एका मोजमापापेक्षा कालांतराने केलेली तुलना अधिक उपयुक्त",
                kn: "ಒಂದೇ ಅಳತೆಗಿಂತ ಕಾಲಕ್ರಮೇಣ ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ಹೋಲಿಸುವುದು ಹೆಚ್ಚು ಉಪಯುಕ್ತ"
            },
            {
                en: "Frequency depends on the pregnancy's risk factors",
                mr: "तपासणी किती वेळा करायची हे जोखीम घटकांवर अवलंबून",
                kn: "ಎಷ್ಟು ಬಾರಿ ಮಾಡಬೇಕು ಎಂಬುದು ಗರ್ಭಾವಸ್ಥೆಯ ಅಪಾಯದ ಅಂಶಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ"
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
            mr: "फिटल डॉप्लर",
            kn: "ಫೀಟಲ್ ಡಾಪ್ಲರ್"
        },
        summary: {
            en: "Measures blood flow between mother, placenta and baby.",
            mr: "आई, वार व बाळ यांच्यातील रक्तप्रवाहाचे मोजमाप.",
            kn: "ತಾಯಿ, ಜರಾಯು ಮತ್ತು ಮಗುವಿನ ನಡುವಿನ ರಕ್ತಪರಿಚಲನೆಯನ್ನು ಅಳೆಯುತ್ತದೆ."
        },
        about: {
            en: "A Doppler study checks blood flow in selected vessels such as the umbilical artery. It helps the doctor judge how well the baby is being supplied.",
            mr: "डॉप्लर तपासणीत नाळेतील धमनीसारख्या निवडक रक्तवाहिन्यांमधील प्रवाह तपासला जातो. बाळाला पुरवठा कसा होत आहे हे समजण्यास डॉक्टरांना मदत होते.",
            kn: "ಡಾಪ್ಲರ್ ಅಧ್ಯಯನವು ಹೊಕ್ಕುಳಬಳ್ಳಿಯ ಅಪಧಮನಿಯಂತಹ ಆಯ್ದ ರಕ್ತನಾಳಗಳಲ್ಲಿನ ರಕ್ತಪರಿಚಲನೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಮಗುವಿಗೆ ಎಷ್ಟು ಚೆನ್ನಾಗಿ ಪೂರೈಕೆಯಾಗುತ್ತಿದೆ ಎಂದು ನಿರ್ಣಯಿಸಲು ವೈದ್ಯರಿಗೆ ಇದು ನೆರವಾಗುತ್ತದೆ."
        },
        when: {
            en: "Suspected growth restriction, high blood pressure, reduced fluid, or some twin pregnancies.",
            mr: "वाढ खुंटल्याची शंका, उच्च रक्तदाब, गर्भजल कमी असणे, किंवा काही जुळ्या गर्भावस्था.",
            kn: "ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗಿರುವ ಶಂಕೆ, ಅಧಿಕ ರಕ್ತದೊತ್ತಡ, ದ್ರವ ಕಡಿಮೆಯಾಗಿರುವುದು, ಅಥವಾ ಕೆಲವು ಅವಳಿ ಗರ್ಭಾವಸ್ಥೆಗಳು."
        },
        points: [
            {
                en: "Often combined with a growth scan",
                mr: "अनेकदा ग्रोथ स्कॅनसोबत केली जाते",
                kn: "ಹೆಚ್ಚಾಗಿ ಬೆಳವಣಿಗೆಯ ಸ್ಕ್ಯಾನ್‌ನೊಂದಿಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Useful in high blood pressure and restricted growth",
                mr: "उच्च रक्तदाब व वाढ खुंटल्यास उपयुक्त",
                kn: "ಅಧಿಕ ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಕುಂಠಿತ ಬೆಳವಣಿಗೆಯಲ್ಲಿ ಉಪಯುಕ್ತ"
            },
            {
                en: "Results guide how closely to monitor the pregnancy",
                mr: "निष्कर्षांनुसार देखरेख किती बारकाईने करायची हे ठरते",
                kn: "ಗರ್ಭಾವಸ್ಥೆಯನ್ನು ಎಷ್ಟು ನಿಕಟವಾಗಿ ಗಮನಿಸಬೇಕು ಎಂಬುದಕ್ಕೆ ಫಲಿತಾಂಶಗಳು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತವೆ"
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
            mr: "प्री-एक्लॅम्पशिया व मुदतपूर्व प्रसूती स्क्रीनिंग",
            kn: "ಪ್ರಿಎಕ್ಲಾಂಪ್ಸಿಯಾ ಮತ್ತು ಅಕಾಲಿಕ ಹೆರಿಗೆ ಸ್ಕ್ರೀನಿಂಗ್"
        },
        summary: {
            en: "Assesses the chance of pregnancy-related high blood pressure and early labour.",
            mr: "गर्भावस्थेतील उच्च रक्तदाब व मुदतपूर्व प्रसूतीच्या शक्यतेचे मूल्यांकन.",
            kn: "ಗರ್ಭಾವಸ್ಥೆ ಸಂಬಂಧಿತ ಅಧಿಕ ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಅಕಾಲಿಕ ಹೆರಿಗೆಯ ಸಾಧ್ಯತೆಯನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡುತ್ತದೆ."
        },
        about: {
            en: "Screening may combine history, blood pressure, Doppler readings, blood tests and cervical length measurement to identify pregnancies that need preventive care and closer follow-up.",
            mr: "प्रतिबंधात्मक काळजी व अधिक पाठपुरावा आवश्यक असलेल्या गर्भावस्था ओळखण्यासाठी पूर्वइतिहास, रक्तदाब, डॉप्लर, रक्त तपासण्या व गर्भाशयमुखाच्या लांबीचे मोजमाप एकत्रितपणे पाहिले जाऊ शकते.",
            kn: "ತಡೆಗಟ್ಟುವ ಆರೈಕೆ ಮತ್ತು ಹೆಚ್ಚು ನಿಕಟ ಅನುಸರಣೆ ಬೇಕಾದ ಗರ್ಭಾವಸ್ಥೆಗಳನ್ನು ಗುರುತಿಸಲು ಸ್ಕ್ರೀನಿಂಗ್‌ನಲ್ಲಿ ಇತಿಹಾಸ, ರಕ್ತದೊತ್ತಡ, ಡಾಪ್ಲರ್ ಅಳತೆಗಳು, ರಕ್ತ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಗರ್ಭಕಂಠದ ಉದ್ದದ ಅಳತೆ ಸೇರಿರಬಹುದು."
        },
        when: {
            en: "A first pregnancy, earlier preeclampsia or preterm birth, high blood pressure, or twins.",
            mr: "पहिली गर्भावस्था, पूर्वी प्री-एक्लॅम्पशिया किंवा मुदतपूर्व प्रसूती, उच्च रक्तदाब, किंवा जुळे.",
            kn: "ಮೊದಲ ಗರ್ಭಾವಸ್ಥೆ, ಹಿಂದಿನ ಪ್ರಿಎಕ್ಲಾಂಪ್ಸಿಯಾ ಅಥವಾ ಅಕಾಲಿಕ ಜನನ, ಅಧಿಕ ರಕ್ತದೊತ್ತಡ, ಅಥವಾ ಅವಳಿ ಮಕ್ಕಳು."
        },
        points: [
            {
                en: "Preeclampsia screening is usually done at 11–14 weeks",
                mr: "प्री-एक्लॅम्पशिया स्क्रीनिंग साधारणपणे ११–१४ आठवड्यांत होते",
                kn: "ಪ್ರಿಎಕ್ಲಾಂಪ್ಸಿಯಾ ಸ್ಕ್ರೀನಿಂಗ್ ಅನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ೧೧–೧೪ ವಾರಗಳಲ್ಲಿ ಮಾಡಲಾಗುತ್ತದೆ"
            },
            {
                en: "Cervical length is commonly checked in mid-pregnancy",
                mr: "गर्भाशयमुखाची लांबी सहसा गर्भावस्थेच्या मध्यावर तपासली जाते",
                kn: "ಗರ್ಭಕಂಠದ ಉದ್ದವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಗರ್ಭಾವಸ್ಥೆಯ ಮಧ್ಯದಲ್ಲಿ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "A higher-risk result helps plan prevention early",
                mr: "जोखीम जास्त असल्यास प्रतिबंधाचे लवकर नियोजन करता येते",
                kn: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಫಲಿತಾಂಶವು ಬೇಗನೆ ತಡೆಗಟ್ಟುವಿಕೆಯನ್ನು ಯೋಜಿಸಲು ನೆರವಾಗುತ್ತದೆ"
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
            mr: "स्त्रीरोग सोनोग्राफी",
            kn: "ಸ್ತ್ರೀರೋಗ ಸ್ಕ್ಯಾನ್"
        },
        summary: {
            en: "Ultrasound of the uterus, ovaries and pelvis.",
            mr: "गर्भाशय, अंडाशय व ओटीपोटाची सोनोग्राफी.",
            kn: "ಗರ್ಭಾಶಯ, ಅಂಡಾಶಯ ಮತ್ತು ಪೆಲ್ವಿಸ್‌ನ ಅಲ್ಟ್ರಾಸೌಂಡ್."
        },
        about: {
            en: "A gynaecological ultrasound examines the uterus and ovaries, for example when there are menstrual complaints or pelvic pain.",
            mr: "स्त्रीरोग सोनोग्राफीमध्ये गर्भाशय व अंडाशय तपासले जातात; उदाहरणार्थ मासिक पाळीच्या तक्रारी किंवा ओटीपोटात दुखत असल्यास.",
            kn: "ಸ್ತ್ರೀರೋಗ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಗರ್ಭಾಶಯ ಮತ್ತು ಅಂಡಾಶಯಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ, ಉದಾಹರಣೆಗೆ ಮುಟ್ಟಿನ ತೊಂದರೆಗಳು ಅಥವಾ ಕೆಳಹೊಟ್ಟೆಯ ನೋವು ಇದ್ದಾಗ."
        },
        when: {
            en: "Irregular or heavy periods, pelvic pain, difficulty conceiving, or a suspected fibroid or cyst.",
            mr: "अनियमित किंवा जास्त पाळी, ओटीपोटात दुखणे, गर्भधारणेत अडचण, किंवा गाठ अथवा सिस्टची शंका.",
            kn: "ಅನಿಯಮಿತ ಅಥವಾ ಅತಿಯಾದ ಮುಟ್ಟು, ಕೆಳಹೊಟ್ಟೆಯ ನೋವು, ಗರ್ಭಧರಿಸಲು ಕಷ್ಟ, ಅಥವಾ ಫೈಬ್ರಾಯ್ಡ್ ಅಥವಾ ಸಿಸ್ಟ್‌ನ ಶಂಕೆ."
        },
        points: [
            {
                en: "May be done over the abdomen or internally, as advised",
                mr: "सल्ल्यानुसार पोटावरून किंवा अंतर्गत पद्धतीने केली जाते",
                kn: "ಸೂಚಿಸಿದಂತೆ ಹೊಟ್ಟೆಯ ಮೇಲಿನಿಂದ ಅಥವಾ ಆಂತರಿಕವಾಗಿ ಮಾಡಬಹುದು"
            },
            {
                en: "Preparation instructions are given at booking",
                mr: "तपासणीपूर्व सूचना वेळ घेताना दिल्या जातात",
                kn: "ಬುಕ್ ಮಾಡುವಾಗ ಸಿದ್ಧತೆಯ ಸೂಚನೆಗಳನ್ನು ನೀಡಲಾಗುತ್ತದೆ"
            },
            {
                en: "The report is discussed with your treating doctor",
                mr: "अहवालावर उपचार करणाऱ्या डॉक्टरांशी चर्चा करावी",
                kn: "ವರದಿಯನ್ನು ನಿಮ್ಮ ಚಿಕಿತ್ಸಕ ವೈದ್ಯರೊಂದಿಗೆ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ"
            }
        ]
    },
    {
        slug: "amniocentesis",
        category: "procedures",
        title: {
            en: "Amniocentesis",
            mr: "अ‍ॅम्निओसेन्टेसिस (गर्भजल तपासणी)",
            kn: "ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್"
        },
        summary: {
            en: "A small sample of amniotic fluid is taken for genetic and other tests.",
            mr: "जनुकीय व इतर तपासण्यांसाठी गर्भजलाचा लहान नमुना घेतला जातो.",
            kn: "ಆನುವಂಶಿಕ ಮತ್ತು ಇತರ ಪರೀಕ್ಷೆಗಳಿಗಾಗಿ ಆಮ್ನಿಯೋಟಿಕ್ ದ್ರವದ ಸಣ್ಣ ಮಾದರಿಯನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ."
        },
        about: {
            en: "Under continuous ultrasound guidance, a fine needle is used to collect a small amount of amniotic fluid. The sample is sent for testing advised during counselling.",
            mr: "सतत सोनोग्राफीच्या मार्गदर्शनाखाली बारीक सुईने थोडे गर्भजल घेतले जाते. समुपदेशनात ठरलेल्या तपासण्यांसाठी नमुना पाठवला जातो.",
            kn: "ನಿರಂತರ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ, ಸೂಕ್ಷ್ಮ ಸೂಜಿಯಿಂದ ಸ್ವಲ್ಪ ಪ್ರಮಾಣದ ಆಮ್ನಿಯೋಟಿಕ್ ದ್ರವವನ್ನು ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ. ಸಮಾಲೋಚನೆಯಲ್ಲಿ ಸೂಚಿಸಿದ ಪರೀಕ್ಷೆಗಾಗಿ ಮಾದರಿಯನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತದೆ."
        },
        when: {
            en: "A higher-risk screening result, a known genetic condition in the family, or certain scan findings.",
            mr: "स्क्रीनिंगमध्ये जास्त जोखीम, कुटुंबातील ज्ञात जनुकीय विकार, किंवा स्कॅनमधील विशिष्ट निष्कर्ष.",
            kn: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಸ್ಕ್ರೀನಿಂಗ್ ಫಲಿತಾಂಶ, ಕುಟುಂಬದಲ್ಲಿ ತಿಳಿದಿರುವ ಆನುವಂಶಿಕ ಸ್ಥಿತಿ, ಅಥವಾ ಕೆಲವು ಸ್ಕ್ಯಾನ್ ಸಂಶೋಧನೆಗಳು."
        },
        points: [
            {
                en: "Generally done from 15–16 weeks onwards",
                mr: "साधारणपणे १५–१६ आठवड्यांनंतर केली जाते",
                kn: "ಸಾಮಾನ್ಯವಾಗಿ ೧೫–೧೬ ವಾರಗಳಿಂದ ಮಾಡಲಾಗುತ್ತದೆ"
            },
            {
                en: "Carries a small risk, including miscarriage; this is explained beforehand",
                mr: "गर्भपातासह थोडी जोखीम असते; ती आधी समजावून सांगितली जाते",
                kn: "ಗರ್ಭಸ್ರಾವ ಸೇರಿದಂತೆ ಸಣ್ಣ ಅಪಾಯವಿದೆ; ಇದನ್ನು ಮೊದಲೇ ವಿವರಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Report timelines depend on the test chosen",
                mr: "अहवालाचा कालावधी निवडलेल्या तपासणीवर अवलंबून",
                kn: "ವರದಿಯ ಸಮಯ ಆರಿಸಿದ ಪರೀಕ್ಷೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ"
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
            mr: "कोरिओनिक व्हिलस बायोप्सी (सीव्हीएस)",
            kn: "ಕೋರಿಯಾನಿಕ್ ವಿಲ್ಲಸ್ ಬಯಾಪ್ಸಿ (ಸಿವಿಎಸ್)"
        },
        summary: {
            en: "A tiny sample of placental tissue is taken for early genetic testing.",
            mr: "लवकर जनुकीय तपासणीसाठी वारेतील ऊतींचा अतिशय लहान नमुना घेतला जातो.",
            kn: "ಆರಂಭಿಕ ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆಗಾಗಿ ಜರಾಯುವಿನ ಅಂಗಾಂಶದ ಸೂಕ್ಷ್ಮ ಮಾದರಿಯನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ."
        },
        about: {
            en: "CVS collects cells from the placenta under ultrasound guidance. It allows genetic testing earlier in pregnancy than amniocentesis.",
            mr: "सीव्हीएसमध्ये सोनोग्राफीच्या मार्गदर्शनाखाली वारेतील पेशी घेतल्या जातात. यामुळे अ‍ॅम्निओसेन्टेसिसपेक्षा लवकर जनुकीय तपासणी करता येते.",
            kn: "ಸಿವಿಎಸ್ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಜರಾಯುವಿನ ಕೋಶಗಳನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್‌ಗಿಂತ ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಮೊದಲೇ ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆಗೆ ಇದು ಅವಕಾಶ ನೀಡುತ್ತದೆ."
        },
        when: {
            en: "When both parents carry a condition such as thalassaemia, or first-trimester screening shows higher risk.",
            mr: "दोन्ही पालक थॅलेसेमियासारख्या विकाराचे वाहक असल्यास, किंवा पहिल्या तिमाहीच्या स्क्रीनिंगमध्ये जास्त जोखीम आल्यास.",
            kn: "ಇಬ್ಬರೂ ಪೋಷಕರು ಥಲಸ್ಸೀಮಿಯಾದಂತಹ ಸ್ಥಿತಿಯ ವಾಹಕರಾಗಿದ್ದಾಗ, ಅಥವಾ ಮೊದಲ ತ್ರೈಮಾಸಿಕದ ಸ್ಕ್ರೀನಿಂಗ್‌ನಲ್ಲಿ ಹೆಚ್ಚಿನ ಅಪಾಯ ಕಂಡುಬಂದಾಗ."
        },
        points: [
            {
                en: "Usually done between about 11 and 14 weeks",
                mr: "साधारणपणे सुमारे ११ ते १४ आठवड्यांत केली जाते",
                kn: "ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು ೧೧ ರಿಂದ ೧೪ ವಾರಗಳ ನಡುವೆ ಮಾಡಲಾಗುತ್ತದೆ"
            },
            {
                en: "Carries a small risk, including miscarriage; this is explained beforehand",
                mr: "गर्भपातासह थोडी जोखीम असते; ती आधी समजावून सांगितली जाते",
                kn: "ಗರ್ಭಸ್ರಾವ ಸೇರಿದಂತೆ ಸಣ್ಣ ಅಪಾಯವಿದೆ; ಇದನ್ನು ಮೊದಲೇ ವಿವರಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Occasionally a further test is needed to clarify the result",
                mr: "क्वचित निष्कर्ष स्पष्ट करण्यासाठी पुढील तपासणी लागते",
                kn: "ಕೆಲವೊಮ್ಮೆ ಫಲಿತಾಂಶವನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಲು ಮತ್ತೊಂದು ಪರೀಕ್ಷೆ ಬೇಕಾಗುತ್ತದೆ"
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
            mr: "कॉर्डोसेन्टेसिस",
            kn: "ಕಾರ್ಡೋಸೆಂಟೆಸಿಸ್"
        },
        summary: {
            en: "A sample of the baby's blood is taken from the umbilical cord.",
            mr: "नाळेतून बाळाच्या रक्ताचा नमुना घेतला जातो.",
            kn: "ಹೊಕ್ಕುಳಬಳ್ಳಿಯಿಂದ ಮಗುವಿನ ರಕ್ತದ ಮಾದರಿಯನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ."
        },
        about: {
            en: "Cordocentesis, also called fetal blood sampling, is used in selected situations where a direct blood test of the baby is needed.",
            mr: "कॉर्डोसेन्टेसिस म्हणजेच गर्भाच्या रक्ताचा नमुना घेणे. बाळाच्या रक्ताची थेट तपासणी आवश्यक असलेल्या निवडक परिस्थितींमध्ये ही केली जाते.",
            kn: "ಕಾರ್ಡೋಸೆಂಟೆಸಿಸ್, ಫೀಟಲ್ ಬ್ಲಡ್ ಸ್ಯಾಂಪ್ಲಿಂಗ್ ಎಂದೂ ಕರೆಯಲ್ಪಡುತ್ತದೆ, ಮಗುವಿನ ರಕ್ತದ ನೇರ ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿರುವ ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಬಳಸಲಾಗುತ್ತದೆ."
        },
        when: {
            en: "Suspected fetal anaemia, or when a rapid blood-based test of the baby is needed.",
            mr: "गर्भाला रक्तक्षय असल्याची शंका, किंवा बाळाची रक्तावर आधारित जलद तपासणी आवश्यक असल्यास.",
            kn: "ಭ್ರೂಣದ ರಕ್ತಹೀನತೆಯ ಶಂಕೆ, ಅಥವಾ ಮಗುವಿನ ತ್ವರಿತ ರಕ್ತ ಆಧಾರಿತ ಪರೀಕ್ಷೆ ಬೇಕಾದಾಗ."
        },
        points: [
            {
                en: "Generally considered after about 18 weeks",
                mr: "साधारणपणे सुमारे १८ आठवड्यांनंतर विचार केला जातो",
                kn: "ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು ೧೮ ವಾರಗಳ ನಂತರ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Used for specific blood-related or genetic questions",
                mr: "रक्तासंबंधी किंवा जनुकीय विशिष्ट प्रश्नांसाठी उपयोग",
                kn: "ನಿರ್ದಿಷ್ಟ ರಕ್ತ ಸಂಬಂಧಿತ ಅಥವಾ ಆನುವಂಶಿಕ ಪ್ರಶ್ನೆಗಳಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "Risks and alternatives are discussed before consent",
                mr: "संमतीपूर्वी जोखीम व पर्यायांवर चर्चा",
                kn: "ಒಪ್ಪಿಗೆಗೆ ಮೊದಲು ಅಪಾಯಗಳು ಮತ್ತು ಪರ್ಯಾಯಗಳನ್ನು ಚರ್ಚಿಸಲಾಗುತ್ತದೆ"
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
            mr: "फिटल रिडक्शन",
            kn: "ಫೀಟಲ್ ರಿಡಕ್ಷನ್"
        },
        summary: {
            en: "A specialised procedure considered in some multiple pregnancies, as permitted by law.",
            mr: "काही एकाधिक गर्भधारणांमध्ये, कायद्याच्या चौकटीत विचारात घेतली जाणारी विशेष प्रक्रिया.",
            kn: "ಕಾನೂನು ಅನುಮತಿಸಿದಂತೆ, ಕೆಲವು ಬಹುಗರ್ಭಾವಸ್ಥೆಗಳಲ್ಲಿ ಪರಿಗಣಿಸಲಾಗುವ ವಿಶೇಷ ಪ್ರಕ್ರಿಯೆ."
        },
        about: {
            en: "Fetal reduction may be discussed in higher-order multiple pregnancies or specific medical situations, to reduce health risks. It is offered only for medical reasons and within applicable law. Sex selection is strictly prohibited.",
            mr: "तीन किंवा अधिक गर्भ असल्यास किंवा विशिष्ट वैद्यकीय परिस्थितीत आरोग्याचे धोके कमी करण्यासाठी फिटल रिडक्शनवर चर्चा होऊ शकते. ही प्रक्रिया केवळ वैद्यकीय कारणांसाठी व लागू कायद्यानुसारच केली जाते. लिंग निवड पूर्णपणे प्रतिबंधित आहे.",
            kn: "ಆರೋಗ್ಯದ ಅಪಾಯಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಹೆಚ್ಚಿನ ಸಂಖ್ಯೆಯ ಬಹುಗರ್ಭಾವಸ್ಥೆಗಳಲ್ಲಿ ಅಥವಾ ನಿರ್ದಿಷ್ಟ ವೈದ್ಯಕೀಯ ಸಂದರ್ಭಗಳಲ್ಲಿ ಫೀಟಲ್ ರಿಡಕ್ಷನ್ ಬಗ್ಗೆ ಚರ್ಚಿಸಬಹುದು. ಇದನ್ನು ವೈದ್ಯಕೀಯ ಕಾರಣಗಳಿಗಾಗಿ ಮತ್ತು ಅನ್ವಯವಾಗುವ ಕಾನೂನಿನ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಮಾತ್ರ ನೀಡಲಾಗುತ್ತದೆ. ಲಿಂಗ ಆಯ್ಕೆ ಕಟ್ಟುನಿಟ್ಟಾಗಿ ನಿಷೇಧಿಸಲಾಗಿದೆ."
        },
        when: {
            en: "Only for medical indications permitted by law, after detailed counselling.",
            mr: "केवळ कायद्याने परवानगी असलेल्या वैद्यकीय कारणांसाठी, सविस्तर समुपदेशनानंतर.",
            kn: "ವಿವರವಾದ ಸಮಾಲೋಚನೆಯ ನಂತರ, ಕಾನೂನು ಅನುಮತಿಸಿದ ವೈದ್ಯಕೀಯ ಕಾರಣಗಳಿಗೆ ಮಾತ್ರ."
        },
        points: [
            {
                en: "Detailed counselling comes first",
                mr: "सर्वप्रथम सविस्तर समुपदेशन",
                kn: "ಮೊದಲು ವಿವರವಾದ ಸಮಾಲೋಚನೆ ನಡೆಯುತ್ತದೆ"
            },
            {
                en: "Legal documentation and informed consent are mandatory",
                mr: "कायदेशीर कागदपत्रे व माहितीपूर्ण संमती अनिवार्य",
                kn: "ಕಾನೂನು ದಾಖಲೆಗಳು ಮತ್ತು ತಿಳಿದುಕೊಂಡು ನೀಡುವ ಒಪ್ಪಿಗೆ ಕಡ್ಡಾಯ"
            },
            {
                en: "Benefits and risks are individual to each pregnancy",
                mr: "फायदे व जोखीम प्रत्येक गर्भावस्थेनुसार वेगळे",
                kn: "ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಅಪಾಯಗಳು ಪ್ರತಿ ಗರ್ಭಾವಸ್ಥೆಗೂ ವೈಯಕ್ತಿಕವಾಗಿರುತ್ತವೆ"
            }
        ]
    },
    {
        slug: "intrauterine-blood-transfusion",
        category: "procedures",
        title: {
            en: "Intrauterine Blood Transfusion",
            mr: "गर्भाशयातील रक्त संक्रमण",
            kn: "ಇಂಟ್ರಾಯುಟರೈನ್ ರಕ್ತ ವರ್ಗಾವಣೆ"
        },
        summary: {
            en: "Blood is given to the baby before birth to treat severe anaemia.",
            mr: "तीव्र रक्तक्षयावर उपचारासाठी जन्मापूर्वी बाळाला रक्त दिले जाते.",
            kn: "ತೀವ್ರ ರಕ್ತಹೀನತೆಗೆ ಚಿಕಿತ್ಸೆಯಾಗಿ ಹುಟ್ಟುವ ಮೊದಲು ಮಗುವಿಗೆ ರಕ್ತ ನೀಡಲಾಗುತ್ತದೆ."
        },
        about: {
            en: "When the baby is significantly anaemic, for example due to Rh incompatibility, matched blood can be transfused under ultrasound guidance.",
            mr: "बाळाला तीव्र रक्तक्षय असल्यास, उदाहरणार्थ आरएच विसंगतीमुळे, सोनोग्राफीच्या मार्गदर्शनाखाली जुळणारे रक्त दिले जाऊ शकते.",
            kn: "ಆರ್‌ಎಚ್ ಹೊಂದಾಣಿಕೆಯಿಲ್ಲದಿರುವಿಕೆಯಂತಹ ಕಾರಣಗಳಿಂದ ಮಗುವಿಗೆ ಗಮನಾರ್ಹ ರಕ್ತಹೀನತೆ ಇದ್ದಾಗ, ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಹೊಂದಾಣಿಕೆಯಾಗುವ ರಕ್ತವನ್ನು ವರ್ಗಾಯಿಸಬಹುದು."
        },
        when: {
            en: "Significant fetal anaemia, for example from Rh disease or certain infections.",
            mr: "गर्भाचा तीव्र रक्तक्षय, उदाहरणार्थ आरएच आजार किंवा काही संसर्गांमुळे.",
            kn: "ಆರ್‌ಎಚ್ ರೋಗ ಅಥವಾ ಕೆಲವು ಸೋಂಕುಗಳಂತಹ ಕಾರಣಗಳಿಂದ ಭ್ರೂಣಕ್ಕೆ ಗಮನಾರ್ಹ ರಕ್ತಹೀನತೆ ಇದ್ದಾಗ."
        },
        points: [
            {
                en: "May need to be repeated during the pregnancy",
                mr: "गर्भावस्थेत पुन्हा करावे लागू शकते",
                kn: "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಪುನರಾವರ್ತಿಸಬೇಕಾಗಬಹುದು"
            },
            {
                en: "Close monitoring continues afterwards",
                mr: "त्यानंतरही बारकाईने देखरेख सुरू राहते",
                kn: "ನಂತರವೂ ನಿಕಟ ಮೇಲ್ವಿಚಾರಣೆ ಮುಂದುವರಿಯುತ್ತದೆ"
            },
            {
                en: "Delivery planning is coordinated with newborn care",
                mr: "प्रसूतीचे नियोजन नवजात शिशु काळजीसोबत समन्वयाने",
                kn: "ಹೆರಿಗೆಯ ಯೋಜನೆಯನ್ನು ನವಜಾತ ಶಿಶು ಆರೈಕೆಯೊಂದಿಗೆ ಸಮನ್ವಯಗೊಳಿಸಲಾಗುತ್ತದೆ"
            }
        ]
    },
    {
        slug: "amnioinfusion",
        category: "procedures",
        title: {
            en: "Amnioinfusion",
            mr: "अ‍ॅम्निओइन्फ्युजन",
            kn: "ಆಮ್ನಿಯೋಇನ್‌ಫ್ಯೂಷನ್"
        },
        summary: {
            en: "Sterile fluid is added around the baby in selected cases of low amniotic fluid.",
            mr: "गर्भजल कमी असलेल्या निवडक प्रकरणांत बाळाभोवती निर्जंतुक द्रव सोडला जातो.",
            kn: "ಆಮ್ನಿಯೋಟಿಕ್ ದ್ರವ ಕಡಿಮೆ ಇರುವ ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಗುವಿನ ಸುತ್ತ ಸ್ವಚ್ಛ ದ್ರವವನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ."
        },
        about: {
            en: "Amnioinfusion introduces sterile fluid into the amniotic sac. It can help improve ultrasound views or may be used for specific medical reasons.",
            mr: "अ‍ॅम्निओइन्फ्युजनमध्ये गर्भजलाच्या पिशवीत निर्जंतुक द्रव सोडला जातो. यामुळे सोनोग्राफीत अधिक स्पष्ट दिसण्यास मदत होऊ शकते किंवा विशिष्ट वैद्यकीय कारणांसाठी उपयोग होतो.",
            kn: "ಆಮ್ನಿಯೋಇನ್‌ಫ್ಯೂಷನ್ ಆಮ್ನಿಯೋಟಿಕ್ ಚೀಲದೊಳಗೆ ಸ್ವಚ್ಛ ದ್ರವವನ್ನು ಸೇರಿಸುತ್ತದೆ. ಇದು ಅಲ್ಟ್ರಾಸೌಂಡ್ ನೋಟಗಳನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಬಹುದು ಅಥವಾ ನಿರ್ದಿಷ್ಟ ವೈದ್ಯಕೀಯ ಕಾರಣಗಳಿಗೆ ಬಳಸಬಹುದು."
        },
        when: {
            en: "Very low fluid that limits scanning, or other specific reasons decided by the specialist.",
            mr: "गर्भजल खूप कमी असल्याने स्कॅन करणे कठीण असल्यास, किंवा तज्ज्ञांनी ठरवलेली इतर विशिष्ट कारणे.",
            kn: "ಸ್ಕ್ಯಾನಿಂಗ್‌ಗೆ ಅಡ್ಡಿಯಾಗುವಷ್ಟು ಅತ್ಯಂತ ಕಡಿಮೆ ದ್ರವ, ಅಥವಾ ತಜ್ಞರು ನಿರ್ಧರಿಸುವ ಇತರ ನಿರ್ದಿಷ್ಟ ಕಾರಣಗಳು."
        },
        points: [
            {
                en: "Advised only in selected situations",
                mr: "केवळ निवडक परिस्थितीत सल्ला",
                kn: "ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಾತ್ರ ಸೂಚಿಸಲಾಗುತ್ತದೆ"
            },
            {
                en: "The cause of low fluid is evaluated",
                mr: "गर्भजल कमी होण्याचे कारण तपासले जाते",
                kn: "ದ್ರವ ಕಡಿಮೆಯಾಗಿರುವುದರ ಕಾರಣವನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗುತ್ತದೆ"
            },
            {
                en: "Risks are explained before consent",
                mr: "संमतीपूर्वी जोखीम समजावली जाते",
                kn: "ಒಪ್ಪಿಗೆಗೆ ಮೊದಲು ಅಪಾಯಗಳನ್ನು ವಿವರಿಸಲಾಗುತ್ತದೆ"
            }
        ]
    },
    {
        slug: "fetal-clinic",
        category: "clinics",
        title: {
            en: "Fetal Clinic",
            mr: "फिटल क्लिनिक",
            kn: "ಫೀಟಲ್ ಕ್ಲಿನಿಕ್"
        },
        summary: {
            en: "Consultation and follow-up when a scan or test shows a concern about the baby.",
            mr: "स्कॅन किंवा तपासणीत बाळाबाबत काही चिंता आढळल्यास सल्ला व पाठपुरावा.",
            kn: "ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಮಗುವಿನ ಬಗ್ಗೆ ಕಳವಳ ಕಂಡುಬಂದಾಗ ಸಮಾಲೋಚನೆ ಮತ್ತು ಅನುಸರಣೆ."
        },
        about: {
            en: "The fetal clinic brings together findings, explains what they may mean, and plans further tests, monitoring and care around delivery.",
            mr: "फिटल क्लिनिकमध्ये सर्व निष्कर्ष एकत्र पाहून त्यांचा अर्थ समजावला जातो आणि पुढील तपासण्या, देखरेख व प्रसूतीच्या काळातील काळजीचे नियोजन केले जाते.",
            kn: "ಫೀಟಲ್ ಕ್ಲಿನಿಕ್ ಸಂಶೋಧನೆಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ ಅವುಗಳ ಸಂಭಾವ್ಯ ಅರ್ಥವನ್ನು ವಿವರಿಸುತ್ತದೆ ಮತ್ತು ಮುಂದಿನ ಪರೀಕ್ಷೆಗಳು, ಮೇಲ್ವಿಚಾರಣೆ ಹಾಗೂ ಹೆರಿಗೆಯ ಸುತ್ತಲಿನ ಆರೈಕೆಯನ್ನು ಯೋಜಿಸುತ್ತದೆ."
        },
        when: {
            en: "An unexpected scan or test result, or a previous pregnancy with complications.",
            mr: "स्कॅन किंवा तपासणीत अनपेक्षित निष्कर्ष, किंवा पूर्वीच्या गर्भावस्थेतील गुंतागुंत.",
            kn: "ಅನಿರೀಕ್ಷಿತ ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಪರೀಕ್ಷೆಯ ಫಲಿತಾಂಶ, ಅಥವಾ ತೊಡಕುಗಳಿದ್ದ ಹಿಂದಿನ ಗರ್ಭಾವಸ್ಥೆ."
        },
        points: [
            {
                en: "Time for questions from you and your family",
                mr: "तुमच्या व कुटुंबाच्या प्रश्नांसाठी वेळ",
                kn: "ನಿಮ್ಮ ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬದ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸಮಯ"
            },
            {
                en: "Coordination with your obstetrician",
                mr: "तुमच्या प्रसूती तज्ज्ञांशी समन्वय",
                kn: "ನಿಮ್ಮ ಪ್ರಸೂತಿ ತಜ್ಞರೊಂದಿಗೆ ಸಮನ್ವಯ"
            },
            {
                en: "Planning for newborn care where needed",
                mr: "गरज असल्यास नवजात शिशु काळजीचे नियोजन",
                kn: "ಅಗತ್ಯವಿರುವಲ್ಲಿ ನವಜಾತ ಶಿಶು ಆರೈಕೆಗೆ ಯೋಜನೆ"
            }
        ]
    },
    {
        slug: "twin-clinic",
        category: "clinics",
        title: {
            en: "Twin Clinic",
            mr: "ट्विन क्लिनिक",
            kn: "ಟ್ವಿನ್ ಕ್ಲಿನಿಕ್"
        },
        summary: {
            en: "Dedicated monitoring for twin and multiple pregnancies.",
            mr: "जुळ्या व एकाधिक गर्भधारणेसाठी स्वतंत्र देखरेख.",
            kn: "ಅವಳಿ ಮತ್ತು ಬಹು ಗರ್ಭಾವಸ್ಥೆಗಳಿಗೆ ವಿಶೇಷ ಮೇಲ್ವಿಚಾರಣೆ."
        },
        about: {
            en: "Twin pregnancies need a different follow-up schedule. The type of twinning is identified early and growth and wellbeing are tracked for each baby.",
            mr: "जुळ्या गर्भावस्थेसाठी वेगळे पाठपुरावा वेळापत्रक लागते. जुळ्यांचा प्रकार लवकर ओळखला जातो आणि प्रत्येक बाळाची वाढ व प्रकृती तपासली जाते.",
            kn: "ಅವಳಿ ಗರ್ಭಾವಸ್ಥೆಗಳಿಗೆ ಬೇರೆ ಅನುಸರಣಾ ವೇಳಾಪಟ್ಟಿ ಬೇಕು. ಅವಳಿಯ ವಿಧವನ್ನು ಮೊದಲೇ ಗುರುತಿಸಿ, ಪ್ರತಿ ಮಗುವಿನ ಬೆಳವಣಿಗೆ ಮತ್ತು ಯೋಗಕ್ಷೇಮವನ್ನು ಗಮನಿಸಲಾಗುತ್ತದೆ."
        },
        when: {
            en: "As soon as a twin or triplet pregnancy is identified.",
            mr: "जुळी किंवा तिळी गर्भधारणा लक्षात येताच.",
            kn: "ಅವಳಿ ಅಥವಾ ತ್ರಿವಳಿ ಗರ್ಭಾವಸ್ಥೆ ಪತ್ತೆಯಾದ ತಕ್ಷಣ."
        },
        points: [
            {
                en: "Early check of placenta and sac arrangement",
                mr: "वार व पिशव्यांच्या रचनेची लवकर तपासणी",
                kn: "ಜರಾಯು ಮತ್ತು ಪೊರೆಗಳ ಜೋಡಣೆಯ ಆರಂಭಿಕ ಪರಿಶೀಲನೆ"
            },
            {
                en: "More frequent scans when babies share a placenta",
                mr: "बाळांची वार एकच असल्यास अधिक वेळा स्कॅन",
                kn: "ಮಕ್ಕಳು ಒಂದೇ ಜರಾಯುವನ್ನು ಹಂಚಿಕೊಂಡಾಗ ಹೆಚ್ಚು ಬಾರಿ ಸ್ಕ್ಯಾನ್"
            },
            {
                en: "Advance planning for the time and place of delivery",
                mr: "प्रसूतीची वेळ व ठिकाण यांचे आगाऊ नियोजन",
                kn: "ಹೆರಿಗೆಯ ಸಮಯ ಮತ್ತು ಸ್ಥಳದ ಬಗ್ಗೆ ಮುಂಚಿತ ಯೋಜನೆ"
            }
        ]
    },
    {
        slug: "genetic-clinic",
        category: "clinics",
        title: {
            en: "Genetic Clinic",
            mr: "जेनेटिक क्लिनिक",
            kn: "ಜೆನೆಟಿಕ್ ಕ್ಲಿನಿಕ್"
        },
        summary: {
            en: "Genetic counselling and studies for couples and families.",
            mr: "दाम्पत्य व कुटुंबांसाठी जनुकीय समुपदेशन व तपासण्या.",
            kn: "ದಂಪತಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳಿಗೆ ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆ ಮತ್ತು ಅಧ್ಯಯನಗಳು."
        },
        about: {
            en: "The genetic clinic reviews family and pregnancy history, explains inherited conditions, and discusses which genetic tests may be useful.",
            mr: "जेनेटिक क्लिनिकमध्ये कौटुंबिक व गर्भावस्थेचा इतिहास पाहिला जातो, आनुवंशिक विकार समजावले जातात आणि कोणत्या जनुकीय तपासण्या उपयुक्त ठरतील यावर चर्चा होते.",
            kn: "ಜೆನೆಟಿಕ್ ಕ್ಲಿನಿಕ್ ಕುಟುಂಬ ಮತ್ತು ಗರ್ಭಾವಸ್ಥೆಯ ಇತಿಹಾಸವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ, ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ ಮತ್ತು ಯಾವ ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆಗಳು ಉಪಯುಕ್ತವಾಗಬಹುದು ಎಂದು ಚರ್ಚಿಸುತ್ತದೆ."
        },
        when: {
            en: "Before pregnancy or during it, when a genetic condition is known or suspected. Online consultation can be arranged.",
            mr: "जनुकीय विकार ज्ञात किंवा संशयित असल्यास गर्भधारणेपूर्वी किंवा गर्भावस्थेत. ऑनलाइन सल्लाही ठरवता येतो.",
            kn: "ಆನುವಂಶಿಕ ಸ್ಥಿತಿ ತಿಳಿದಿರುವಾಗ ಅಥವಾ ಶಂಕೆ ಇರುವಾಗ, ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲು ಅಥವಾ ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ. ಆನ್‌ಲೈನ್ ಸಮಾಲೋಚನೆಯನ್ನು ಏರ್ಪಡಿಸಬಹುದು."
        },
        points: [
            {
                en: "Previous child or relative with a genetic condition",
                mr: "आधीच्या अपत्याला किंवा नातेवाईकाला जनुकीय विकार असल्यास",
                kn: "ಆನುವಂಶಿಕ ಸ್ಥಿತಿ ಇರುವ ಹಿಂದಿನ ಮಗು ಅಥವಾ ಸಂಬಂಧಿ"
            },
            {
                en: "Repeated pregnancy loss",
                mr: "वारंवार गर्भपात होत असल्यास",
                kn: "ಪುನರಾವರ್ತಿತ ಗರ್ಭಸ್ರಾವ"
            },
            {
                en: "Counselling before and after testing",
                mr: "तपासणीपूर्वी व नंतर समुपदेशन",
                kn: "ಪರೀಕ್ಷೆಯ ಮೊದಲು ಮತ್ತು ನಂತರ ಸಮಾಲೋಚನೆ"
            }
        ]
    },
    {
        slug: "paediatric-clinic",
        category: "clinics",
        title: {
            en: "Paediatric Clinic",
            mr: "बालरोग क्लिनिक",
            kn: "ಪೀಡಿಯಾಟ್ರಿಕ್ ಕ್ಲಿನಿಕ್ (ಮಕ್ಕಳ ಕ್ಲಿನಿಕ್)"
        },
        summary: {
            en: "Care for newborns and children with a consultant paediatrician.",
            mr: "बालरोग तज्ज्ञांकडून नवजात शिशू व मुलांची काळजी.",
            kn: "ಮಕ್ಕಳ ತಜ್ಞ ಸಲಹೆಗಾರರೊಂದಿಗೆ ನವಜಾತ ಶಿಶುಗಳು ಮತ್ತು ಮಕ್ಕಳ ಆರೈಕೆ."
        },
        about: {
            en: "The paediatric clinic provides consultations for newborns and children, including follow-up of babies who were monitored before birth.",
            mr: "बालरोग क्लिनिकमध्ये नवजात शिशू व मुलांसाठी सल्ला सेवा दिली जाते; जन्मापूर्वी देखरेखीत असलेल्या बाळांचा पाठपुरावाही केला जातो.",
            kn: "ಮಕ್ಕಳ ಕ್ಲಿನಿಕ್ ನವಜಾತ ಶಿಶುಗಳು ಮತ್ತು ಮಕ್ಕಳಿಗೆ ಸಮಾಲೋಚನೆಗಳನ್ನು ನೀಡುತ್ತದೆ, ಹುಟ್ಟುವ ಮೊದಲು ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿದ್ದ ಶಿಶುಗಳ ಅನುಸರಣೆ ಸೇರಿದಂತೆ."
        },
        when: {
            en: "Routine newborn review, growth concerns, or follow-up of findings seen before birth.",
            mr: "नवजात शिशूची नियमित तपासणी, वाढीबाबत चिंता, किंवा जन्मापूर्वी आढळलेल्या निष्कर्षांचा पाठपुरावा.",
            kn: "ನವಜಾತ ಶಿಶುವಿನ ಸಾಮಾನ್ಯ ಪರಿಶೀಲನೆ, ಬೆಳವಣಿಗೆಯ ಕಳವಳಗಳು, ಅಥವಾ ಹುಟ್ಟುವ ಮೊದಲು ಕಂಡ ಸಂಶೋಧನೆಗಳ ಅನುಸರಣೆ."
        },
        points: [
            {
                en: "Newborn assessment and follow-up",
                mr: "नवजात शिशूचे मूल्यांकन व पाठपुरावा",
                kn: "ನವಜಾತ ಶಿಶುವಿನ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಅನುಸರಣೆ"
            },
            {
                en: "Growth and development review",
                mr: "वाढ व विकासाचा आढावा",
                kn: "ಬೆಳವಣಿಗೆ ಮತ್ತು ಬೆಳೆಯುವಿಕೆಯ ಪರಿಶೀಲನೆ"
            },
            {
                en: "Guidance for parents",
                mr: "पालकांसाठी मार्गदर्शन",
                kn: "ಪೋಷಕರಿಗೆ ಮಾರ್ಗದರ್ಶನ"
            }
        ]
    }
];
const getService = (slug)=>services.find((s)=>s.slug === slug);
const byCategory = (id)=>services.filter((s)=>s.category === id);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0eb3r4np3ij6b._.js.map