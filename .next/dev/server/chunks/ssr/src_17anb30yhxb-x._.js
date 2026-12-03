(()=>{"use strict";module.exports=["[project]/src/components/home/WeekExplorer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "WeekExplorer",
    ()=>WeekExplorer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/pages.ts [app-ssr] (ecmascript)");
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
    "var(--color-rose)",
    "var(--color-plum)",
    "var(--color-teal)"
];
const trimesterOf = (week)=>week <= 13 ? 0 : week <= 27 ? 1 : 2;
function arc(week) {
    const point = (deg, r)=>{
        const a = (deg - 90) * Math.PI / 180;
        return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
    };
    const from = (week - 1) * 9 + 1;
    const to = week * 9 - 1;
    return `M${point(from, 94)} A94 94 0 0 1 ${point(to, 94)} L${point(to, 76)} A76 76 0 0 0 ${point(from, 76)} Z`;
}
function WeekExplorer({ locale }) {
    const [week, setWeek] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(12);
    const due = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["services"].filter((s)=>s.weeks && week >= s.weeks[0] && week <= s.weeks[1]);
    const trimester = trimesterOf(week);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card p-5 shadow-2xl shadow-plum/15 sm:p-7",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-xl font-semibold sm:text-2xl",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.title, locale)
            }, void 0, false, {
                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 grid gap-5 sm:grid-cols-[13rem_1fr] sm:items-start",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mx-auto w-52",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 200 200",
                                "aria-hidden": "true",
                                children: Array.from({
                                    length: 40
                                }, (_, i)=>i + 1).map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: arc(w),
                                        fill: tone[trimesterOf(w)],
                                        opacity: w === week ? 1 : w < week ? 0.5 : 0.14,
                                        className: "cursor-pointer transition-opacity",
                                        onClick: ()=>setWeek(w)
                                    }, w, false, {
                                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                        lineNumber: 37,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pointer-events-none absolute inset-0 grid place-content-center text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-bold uppercase tracking-widest text-ink/60",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.week, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                        lineNumber: 42,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-display text-6xl font-bold leading-none tabular-nums",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(week, locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                        lineNumber: 43,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mt-1 text-xs font-bold",
                                        style: {
                                            color: tone[trimester]
                                        },
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.trimester[trimester], locale)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                        lineNumber: 44,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-live": "polite",
                        className: "min-h-52",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-bold text-ink/70",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.due, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            due.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-2 divide-y divide-ink/8",
                                children: due.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, `/services/${s.slug}`),
                                            className: "group flex items-center justify-between gap-3 py-2.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "block text-sm font-bold leading-snug group-hover:text-rose",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.title, locale)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                                            lineNumber: 55,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-ink/60",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.weeks, locale), {
                                                                    from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(s.weeks[0], locale),
                                                                    to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(s.weeks[1], locale)
                                                                }),
                                                                s.category === "procedures" && ` · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.procedureNote, locale)}`
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                                            lineNumber: 56,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                    name: "arrow",
                                                    className: "size-4 shrink-0 text-rose"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                                    lineNumber: 61,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                            lineNumber: 53,
                                            columnNumber: 19
                                        }, this)
                                    }, s.slug, false, {
                                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                        lineNumber: 52,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                lineNumber: 50,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 rounded-2xl bg-lilac p-4 text-sm",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.none, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "mt-4 block",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sr-only",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.slider, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "range",
                        min: 4,
                        max: 40,
                        value: week,
                        onChange: (e)=>setWeek(Number(e.target.value)),
                        "aria-valuetext": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.week, locale)} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(week, locale)}`,
                        className: "w-full accent-rose"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/WeekExplorer.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 text-xs text-ink/60",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.note, locale)
            }, void 0, false, {
                fileName: "[project]/src/components/home/WeekExplorer.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/WeekExplorer.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/seo/JsonLd.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "JsonLd",
    ()=>JsonLd
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function JsonLd({ data }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
            __html: JSON.stringify(data).replace(/</g, "\\u003c")
        }
    }, void 0, false, {
        fileName: "[project]/src/components/seo/JsonLd.tsx",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/timeline/TimelineHero.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TimelineHero",
    ()=>TimelineHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/pages.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/services.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schema.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2f$JsonLd$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo/JsonLd.tsx [app-ssr] (ecmascript)");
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
;
/* ------------------------------------------------------------------ */ /*  The scanner picture: drawn on a small canvas. Illustration only.    */ /* ------------------------------------------------------------------ */ const W = 200;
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
        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
        lineNumber: 146,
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
/* ------------------------------------------------------------------ */ /*  The hero                                                            */ /* ------------------------------------------------------------------ */ const tone = [
    "#ab1450",
    "#4a2f7f",
    "#2f6f72"
]; // same colours as the chart's trimester bar
const css = `
.tl-in { animation: tl-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: var(--d, 0s); }
@keyframes tl-in { from { opacity: 0; transform: translateY(18px); } }
.tl-ecg { animation: tl-slide 4.5s linear infinite; }
@keyframes tl-slide { to { transform: translateX(-50%); } }
.tl-ring { animation: tl-ring 4s ease-out infinite; }
@keyframes tl-ring { from { transform: scale(0.96); opacity: 0.35; } to { transform: scale(1.08); opacity: 0; } }
.tl-drift { animation: tl-drift 20s ease-in-out infinite alternate; }
@keyframes tl-drift { to { transform: translate3d(6%, -8%, 0) scale(1.15); } }
.tl-paused, .tl-paused * { animation-play-state: paused !important; }
.tl-range { -webkit-appearance: none; appearance: none; height: 28px; background: transparent; }
.tl-range::-webkit-slider-runnable-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ab1450 0 33%, #4a2f7f 33% 69%, #2f6f72 69%); opacity: 0.7; }
.tl-range::-moz-range-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ab1450 0 33%, #4a2f7f 33% 69%, #2f6f72 69%); opacity: 0.7; }
.tl-range::-webkit-slider-thumb { -webkit-appearance: none; margin-top: -9px; width: 24px; height: 24px; border-radius: 9999px; background: #fff; border: 4px solid #4a2f7f; box-shadow: 0 0 0 6px rgb(74 47 127 / 0.15); }
.tl-range::-moz-range-thumb { width: 18px; height: 18px; border-radius: 9999px; background: #fff; border: 4px solid #4a2f7f; box-shadow: 0 0 0 6px rgb(74 47 127 / 0.15); }
`;
function TimelineHero({ locale }) {
    const [week, setWeek] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(12);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [reduced, setReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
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
    const timed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["services"].filter((s)=>s.weeks);
    const due = timed.filter((s)=>week >= s.weeks[0] && week <= s.weeks[1]);
    const trail = [
        {
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.home, locale),
            path: ""
        },
        {
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].nav.timeline, locale),
            path: "/pregnancy-timeline"
        }
    ];
    const delay = (s)=>({
            "--d": `${s}s`
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `relative isolate overflow-hidden bg-gradient-to-br from-lilac via-[#f6f1fb] to-mint/60 ${animate ? "" : "tl-paused"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: css
            }, void 0, false, {
                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                lineNumber: 209,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2f$JsonLd$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["breadcrumbSchema"])(locale, trail)
            }, void 0, false, {
                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "tl-drift absolute -left-24 top-0 -z-10 size-[24rem] rounded-full bg-rose/15 blur-[100px]"
            }, void 0, false, {
                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "tl-drift absolute -right-24 bottom-0 -z-10 size-[24rem] rounded-full bg-teal/20 blur-[100px] [animation-delay:-8s]"
            }, void 0, false, {
                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#4a2f7f33_1px,transparent_1px)] [background-size:26px_26px]"
            }, void 0, false, {
                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                lineNumber: 213,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Helix$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Helix"], {
                className: "pointer-events-none absolute left-[40%] top-0 -z-10 hidden h-full max-h-[34rem] text-plum opacity-[0.12] lg:block"
            }, void 0, false, {
                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "shell grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.breadcrumb, locale),
                                className: "tl-in",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                    className: "flex flex-wrap gap-2 text-sm text-ink/70",
                                    children: trail.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "flex gap-2",
                                            children: [
                                                i > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": "true",
                                                    children: "/"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                    lineNumber: 222,
                                                    columnNumber: 29
                                                }, this),
                                                i === trail.length - 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-current": "page",
                                                    children: c.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 45
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    className: "underline-offset-4 hover:underline",
                                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, c.path),
                                                    children: c.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 89
                                                }, this)
                                            ]
                                        }, c.path || "home", true, {
                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                            lineNumber: 221,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                    lineNumber: 219,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 218,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "tl-in mt-5 inline-flex rounded-full border border-plum/20 bg-white/70 px-4 py-1.5 text-sm font-bold text-plum",
                                style: delay(0.05),
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].eyebrow, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 228,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "tl-in mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl",
                                style: delay(0.12),
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].title, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "tl-in mt-4 max-w-lg text-lg text-ink/70",
                                style: delay(0.25),
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].intro, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 230,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "tl-in mt-6 flex flex-wrap gap-2 text-sm font-bold",
                                style: delay(0.35),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "rounded-full bg-white px-4 py-2 shadow-sm",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].factWeeks, locale), {
                                            n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(40, locale)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                        lineNumber: 232,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "rounded-full bg-white px-4 py-2 shadow-sm",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].factTrimesters, locale), {
                                            n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(3, locale)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                        lineNumber: 233,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "rounded-full bg-white px-4 py-2 shadow-sm",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].factTests, locale), {
                                            n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(timed.length, locale)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                        lineNumber: 234,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 231,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#chart",
                                className: "btn btn-primary tl-in mt-7",
                                style: delay(0.45),
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].jump, locale),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                        name: "arrow",
                                        className: "size-4 rotate-90"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                        lineNumber: 236,
                                        columnNumber: 109
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 236,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tl-in relative",
                        style: delay(0.2),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": "true",
                                className: "tl-ring absolute -inset-3 rounded-[2.4rem] border border-plum/30"
                            }, void 0, false, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 240,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative grid overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_30px_70px_-30px_rgb(74_47_127/0.45)] md:grid-cols-[1.1fr_1fr]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative aspect-[4/3] bg-[#0d0a1a] md:aspect-auto md:min-h-[22rem]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ScanCanvas, {
                                                week: week,
                                                animate: animate,
                                                beamLine: beamLine
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 243,
                                                columnNumber: 15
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
                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                            lineNumber: 246,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: `M${FAN.x} ${FAN.y} L${fanPoint(FAN.r, 1)}`,
                                                            opacity: ".5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                            lineNumber: 247,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: arc(FAN.r),
                                                            opacity: ".6"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                            lineNumber: 248,
                                                            columnNumber: 19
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
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 249,
                                                                columnNumber: 46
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
                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                            lineNumber: 250,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                    lineNumber: 245,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 244,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[0.7rem] font-bold text-white/80",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "aria-hidden": "true",
                                                                className: "size-2 rounded-full bg-[#ff8fb8]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 255,
                                                                columnNumber: 19
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].illustration, locale)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 254,
                                                        columnNumber: 17
                                                    }, this),
                                                    !reduced && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setPaused(!paused),
                                                        "aria-pressed": paused,
                                                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(paused ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].play : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].pause, locale),
                                                        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(paused ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].play : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].pause, locale),
                                                        className: "grid size-9 shrink-0 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur hover:bg-white/20",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            viewBox: "0 0 24 24",
                                                            className: "size-4",
                                                            fill: "currentColor",
                                                            "aria-hidden": "true",
                                                            children: paused ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M8 5v14l11-7z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 260,
                                                                columnNumber: 114
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M7 5h4v14H7zM13 5h4v14h-4z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 260,
                                                                columnNumber: 143
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                            lineNumber: 260,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 258,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 253,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-3 bottom-2 grid grid-cols-[auto_1fr] items-end gap-3 text-white",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-[0.65rem] font-bold uppercase tracking-widest text-white/60",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.week, locale)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 266,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-display text-5xl font-bold leading-none tabular-nums",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(week, locale)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 267,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 265,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            viewBox: "0 0 400 56",
                                                            preserveAspectRatio: "none",
                                                            "aria-hidden": "true",
                                                            className: "tl-ecg h-full w-[200%]",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: `M0 30 ${ECG} ${ECG}`,
                                                                fill: "none",
                                                                stroke: "#ff8fb8",
                                                                strokeWidth: "2",
                                                                strokeLinejoin: "round"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 271,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                            lineNumber: 270,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 269,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 264,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                        lineNumber: 242,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col justify-center gap-1 p-5 xl:p-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start justify-between gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-lg font-semibold leading-snug xl:text-xl",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.title, locale)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white",
                                                        style: {
                                                            background: tone[trimester]
                                                        },
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.trimester[trimester], locale)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 280,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 278,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sr-only",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.slider, locale)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "range",
                                                        min: 4,
                                                        max: 40,
                                                        value: week,
                                                        onChange: (e)=>setWeek(Number(e.target.value)),
                                                        "aria-valuetext": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.week, locale)} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(week, locale)}`,
                                                        className: "tl-range w-full"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 284,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 282,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "aria-live": "polite",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-bold text-ink/60",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.due, locale)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 288,
                                                        columnNumber: 17
                                                    }, this),
                                                    due.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "mt-1 divide-y divide-ink/10",
                                                        children: due.slice(0, 3).map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, `/services/${s.slug}`),
                                                                    className: "group flex items-center justify-between gap-3 py-1.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "block text-sm font-bold leading-snug group-hover:text-rose",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.title, locale)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                                    lineNumber: 295,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-xs text-ink/60",
                                                                                    children: [
                                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ui"].labels.weeks, locale), {
                                                                                            from: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(s.weeks[0], locale),
                                                                                            to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(s.weeks[1], locale)
                                                                                        }),
                                                                                        s.category === "procedures" && ` · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.procedureNote, locale)}`
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                                    lineNumber: 296,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                            lineNumber: 294,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                                            name: "arrow",
                                                                            className: "size-4 shrink-0 text-rose"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                            lineNumber: 301,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                    lineNumber: 293,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, s.slug, false, {
                                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                                lineNumber: 292,
                                                                columnNumber: 23
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 290,
                                                        columnNumber: 19
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 rounded-2xl bg-lilac p-3 text-sm",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.none, locale)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 19
                                                    }, this),
                                                    due.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: "#chart",
                                                        className: "mt-1 inline-block text-xs font-bold text-rose underline-offset-4 hover:underline",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].more, locale), {
                                                            n: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(due.length - 3, locale)
                                                        })
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                        lineNumber: 309,
                                                        columnNumber: 36
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 287,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-[0.7rem] leading-snug text-ink/55",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["home"].explorer.note, locale),
                                                    " ",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$pages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timelinePage"].size, locale)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                                lineNumber: 311,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                        lineNumber: 277,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                                lineNumber: 241,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/timeline/TimelineHero.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/timeline/TimelineHero.tsx",
        lineNumber: 208,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/Helix.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/components/ui/LiveStatus.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/content/doctors.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "doctors",
    ()=>doctors
]);
const doctors = [
    {
        id: "padmavati",
        initials: "PT",
        name: {
            en: "Dr. Padmavati Biyani Toshniwal",
            mr: "डॉ. पद्मावती बियाणी तोष्णीवाल",
            kn: "ಡಾ. ಪದ್ಮಾವತಿ ಬಿಯಾನಿ ತೋಷ್ಣಿವಾಲ್"
        },
        qualifications: "MBBS, DNB (OBGY)",
        certificates: [
            {
                en: "Diploma in Fetal and Maternal Medicine",
                mr: "फिटल व मॅटर्नल मेडिसिन पदविका",
                kn: "ಫೀಟಲ್ ಮತ್ತು ಮೆಟರ್ನಲ್ ಮೆಡಿಸಿನ್ ಡಿಪ್ಲೊಮಾ"
            },
            {
                en: "FMF, ICOG and UKSH certified",
                mr: "एफएमएफ, आयसीओजी व यूकेएसएच प्रमाणित",
                kn: "ಎಫ್‌ಎಂಎಫ್, ಐಸಿಒಜಿ ಮತ್ತು ಯುಕೆಎಸ್‌ಹೆಚ್ ಪ್ರಮಾಣೀಕೃತ"
            }
        ],
        education: [
            {
                en: "MBBS: MIT Medical College, Latur",
                mr: "एमबीबीएस: एमआयटी वैद्यकीय महाविद्यालय, लातूर",
                kn: "ಎಂಬಿಬಿಎಸ್: ಎಂಐಟಿ ವೈದ್ಯಕೀಯ ಕಾಲೇಜು, ಲಾತೂರ್"
            },
            {
                en: "DNB (Obstetrics and Gynaecology): Jehangir Hospital, Pune",
                mr: "डीएनबी (प्रसूती व स्त्रीरोग): जहांगीर रुग्णालय, पुणे",
                kn: "ಡಿಎನ್‌ಬಿ (ಪ್ರಸೂತಿ ಮತ್ತು ಸ್ತ್ರೀರೋಗ): ಜಹಾಂಗೀರ್ ಆಸ್ಪತ್ರೆ, ಪುಣೆ"
            }
        ],
        role: {
            en: "Consultant in Maternal and Fetal Medicine",
            mr: "माता व गर्भ वैद्यकशास्त्र सल्लागार",
            kn: "ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯ ಸಲಹೆಗಾರರು"
        },
        focus: [
            {
                en: "Fetal medicine and advanced ultrasonography",
                mr: "गर्भ वैद्यकशास्त्र व प्रगत सोनोग्राफी",
                kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಮತ್ತು ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿ"
            },
            {
                en: "Invasive fetal procedures",
                mr: "गर्भासंबंधी इन्व्हेसिव्ह प्रक्रिया",
                kn: "ಭ್ರೂಣದ ಇನ್‌ವೇಸಿವ್ ಪ್ರಕ್ರಿಯೆಗಳು"
            },
            {
                en: "High-risk pregnancy",
                mr: "अतिजोखमीची गर्भावस्था",
                kn: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆ"
            }
        ],
        fmfId: "231603",
        registrationNo: "",
        photo: "/images/doctors/dr-padmavati.jpg",
        bio: {
            en: "Founder of the centre. Works in maternal and fetal medicine, with training in fetal and maternal medicine certified by FMF, ICOG and UKSH.",
            mr: "केंद्राच्या संस्थापिका. माता व गर्भ वैद्यकशास्त्रात कार्यरत; एफएमएफ, आयसीओजी व यूकेएसएच प्रमाणित फिटल व मॅटर्नल मेडिसिन प्रशिक्षण.",
            kn: "ಕೇಂದ್ರದ ಸ್ಥಾಪಕರು. ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯ ಕ್ಷೇತ್ರದಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಾರೆ; ಎಫ್‌ಎಂಎಫ್, ಐಸಿಒಜಿ ಮತ್ತು ಯುಕೆಎಸ್‌ಹೆಚ್ ಪ್ರಮಾಣೀಕೃತ ಫೀಟಲ್ ಮತ್ತು ಮೆಟರ್ನಲ್ ಮೆಡಿಸಿನ್ ತರಬೇತಿ ಪಡೆದಿದ್ದಾರೆ."
        },
        publications: [
            {
                en: "Hyperplacentosis and its association with IUGR",
                mr: "हायपरप्लॅसेंटोसिस व त्याचा आययूजीआरशी संबंध",
                kn: "ಹೈಪರ್‌ಪ್ಲಾಸೆಂಟೋಸಿಸ್ ಮತ್ತು ಅದರ ಐಯುಜಿಆರ್‌ನೊಂದಿಗಿನ ಸಂಬಂಧ"
            },
            {
                en: "A scorecard for suspecting an underlying genetic disorder",
                mr: "अंतर्निहित जनुकीय विकाराची शंका घेण्यासाठी स्कोअरकार्ड",
                kn: "ಆಧಾರವಾಗಿರುವ ಆನುವಂಶಿಕ ಅಸ್ವಸ್ಥತೆಯ ಶಂಕೆಗೆ ಸ್ಕೋರ್‌ಕಾರ್ಡ್"
            }
        ]
    },
    {
        id: "pramod",
        initials: "TP",
        name: {
            en: "Dr. Pramod Uttamlal Toshniwal",
            mr: "डॉ. प्रमोद उत्तमलाल तोष्णीवाल",
            kn: "ಡಾ. ಪ್ರಮೋದ್ ಉತ್ತಮ್‌ಲಾಲ್ ತೋಷ್ಣಿವಾಲ್"
        },
        qualifications: "MBBS, MD (Paediatrics)",
        certificates: [],
        education: [
            {
                en: "Medical graduation: Odessa State National Medical College, Odessa",
                mr: "वैद्यकीय पदवी: ओडेसा स्टेट नॅशनल मेडिकल कॉलेज, ओडेसा",
                kn: "ವೈದ್ಯಕೀಯ ಪದವಿ: ಒಡೆಸ್ಸಾ ಸ್ಟೇಟ್ ನ್ಯಾಷನಲ್ ಮೆಡಿಕಲ್ ಕಾಲೇಜು, ಒಡೆಸ್ಸಾ"
            },
            {
                en: "MD (Paediatrics): Pondicherry Institute of Medical Sciences",
                mr: "एमडी (बालरोग): पाँडिचेरी इन्स्टिट्यूट ऑफ मेडिकल सायन्सेस",
                kn: "ಎಂಡಿ (ಮಕ್ಕಳ ವೈದ್ಯಕೀಯ): ಪಾಂಡಿಚೇರಿ ಇನ್ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಮೆಡಿಕಲ್ ಸೈನ್ಸಸ್"
            }
        ],
        role: {
            en: "Consultant Paediatrician and Neonatologist",
            mr: "बालरोग व नवजात शिशु तज्ज्ञ सल्लागार",
            kn: "ಮಕ್ಕಳ ತಜ್ಞರು ಮತ್ತು ನವಜಾತ ಶಿಶು ತಜ್ಞರು (ಸಲಹೆಗಾರರು)"
        },
        focus: [
            {
                en: "Paediatric care",
                mr: "बालकांची वैद्यकीय काळजी",
                kn: "ಮಕ್ಕಳ ಆರೈಕೆ"
            },
            {
                en: "Newborn (neonatal) care",
                mr: "नवजात शिशूंची काळजी",
                kn: "ನವಜಾತ ಶಿಶುಗಳ (ನಿಯೋನೇಟಲ್) ಆರೈಕೆ"
            }
        ],
        registrationNo: "",
        photo: "/images/doctors/dr-pramod.jpg",
        bio: {
            en: "Consultant paediatrician and neonatologist who looks after the health of newborns and children.",
            mr: "बालरोग व नवजात शिशु तज्ज्ञ; नवजात शिशू व बालकांच्या आरोग्याची काळजी घेतात.",
            kn: "ನವಜಾತ ಶಿಶುಗಳು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯವನ್ನು ನೋಡಿಕೊಳ್ಳುವ ಮಕ್ಕಳ ತಜ್ಞರು ಮತ್ತು ನವಜಾತ ಶಿಶು ತಜ್ಞರು."
        },
        publications: [
            {
                en: "Anti-A and Anti-B antibody titres in A or B blood group babies born to O group mothers, and their role in neonatal hyperbilirubinaemia",
                mr: "ओ रक्तगटाच्या मातांच्या ए किंवा बी रक्तगटाच्या बाळांमधील अँटी-ए व अँटी-बी प्रतिपिंड पातळी आणि नवजात कावीळमधील त्यांची भूमिका",
                kn: "ಒ ರಕ್ತಗುಂಪಿನ ತಾಯಂದಿರಿಗೆ ಜನಿಸಿದ ಎ ಅಥವಾ ಬಿ ರಕ್ತಗುಂಪಿನ ಶಿಶುಗಳಲ್ಲಿ ಆಂಟಿ-ಎ ಮತ್ತು ಆಂಟಿ-ಬಿ ಪ್ರತಿಕಾಯ ಮಟ್ಟಗಳು ಮತ್ತು ನವಜಾತ ಕಾಮಾಲೆಯಲ್ಲಿ ಅವುಗಳ ಪಾತ್ರ"
            },
            {
                en: "A case series on small c antigen and its association with hyperbilirubinaemia",
                mr: "स्मॉल सी प्रतिजन व कावीळ यांच्या संबंधावर रुग्णमालिका अभ्यास",
                kn: "ಸಣ್ಣ ಸಿ ಆಂಟಿಜನ್ ಮತ್ತು ಕಾಮಾಲೆಯೊಂದಿಗಿನ ಅದರ ಸಂಬಂಧದ ಕುರಿತು ಪ್ರಕರಣ ಸರಣಿ"
            }
        ]
    }
];
}),"[project]/src/content/pages.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
                mr: "२०२२",
                kn: "೨೦೨೨"
            },
            label: {
                en: "Established in Latur",
                mr: "लातूर येथे स्थापना",
                kn: "ಲಾತೂರ್‌ನಲ್ಲಿ ಸ್ಥಾಪನೆ"
            }
        },
        {
            id: "services",
            value: {
                en: "21",
                mr: "२१",
                kn: "೨೧"
            },
            label: {
                en: "Scans, procedures and clinics",
                mr: "स्कॅन, प्रक्रिया व क्लिनिक",
                kn: "ಸ್ಕ್ಯಾನ್‌ಗಳು, ಪ್ರಕ್ರಿಯೆಗಳು ಮತ್ತು ಕ್ಲಿನಿಕ್‌ಗಳು"
            }
        },
        {
            id: "days",
            value: {
                en: "Mon–Sat",
                mr: "सोम–शनि",
                kn: "ಸೋಮ–ಶನಿ"
            },
            label: {
                en: "10:00 AM to 6:00 PM",
                mr: "सकाळी १० ते सायं. ६",
                kn: "ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ ರಿಂದ ಸಂಜೆ ೬:೦೦"
            }
        },
        {
            id: "online",
            value: {
                en: "Online",
                mr: "ऑनलाइन",
                kn: "ಆನ್‌ಲೈನ್"
            },
            label: {
                en: "Genetic counselling can be arranged",
                mr: "जनुकीय समुपदेशन ठरवता येते",
                kn: "ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆಯನ್ನು ಏರ್ಪಡಿಸಬಹುದು"
            }
        }
    ],
    genetics: {
        title: {
            en: "Genetic conditions we counsel on",
            mr: "ज्या जनुकीय विकारांवर समुपदेशन होते",
            kn: "ನಾವು ಸಮಾಲೋಚನೆ ನೀಡುವ ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳು"
        },
        more: {
            en: "About genetic counselling",
            mr: "जनुकीय समुपदेशनाविषयी",
            kn: "ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆಯ ಬಗ್ಗೆ"
        }
    },
    library: {
        title: {
            en: "Understand your tests",
            mr: "तपासण्या समजून घ्या",
            kn: "ನಿಮ್ಮ ಪರೀಕ್ಷೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ"
        },
        more: {
            en: "All articles",
            mr: "सर्व लेख",
            kn: "ಎಲ್ಲ ಲೇಖನಗಳು"
        }
    },
    seo: {
        title: {
            en: "Latur Fetal Medicine Centre | Fetal Medicine & Sonography in Latur",
            mr: "लातूर फिटल मेडिसिन सेन्टर | लातूरमध्ये गर्भ वैद्यकशास्त्र व सोनोग्राफी",
            kn: "ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್ | ಲಾತೂರ್‌ನಲ್ಲಿ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಮತ್ತು ಸೋನೋಗ್ರಫಿ"
        },
        description: {
            en: "Fetal medicine, advanced ultrasonography, invasive fetal procedures, genetic studies and high-risk pregnancy care at Mitra Nagar, Latur.",
            mr: "मित्र नगर, लातूर येथे गर्भ वैद्यकशास्त्र, प्रगत सोनोग्राफी, गर्भासंबंधी प्रक्रिया, जनुकीय तपासण्या व अतिजोखमीच्या गर्भावस्थेची काळजी.",
            kn: "ಲಾತೂರ್‌ನ ಮಿತ್ರ ನಗರದಲ್ಲಿ ಫೀಟಲ್ ಮೆಡಿಸಿನ್, ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿ, ಭ್ರೂಣದ ಇನ್‌ವೇಸಿವ್ ಪ್ರಕ್ರಿಯೆಗಳು, ಆನುವಂಶಿಕ ಅಧ್ಯಯನಗಳು ಮತ್ತು ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆಯ ಆರೈಕೆ."
        }
    },
    hero: {
        eyebrow: {
            en: "Fetal medicine · Latur",
            mr: "गर्भ वैद्यकशास्त्र · लातूर",
            kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ · ಲಾತೂರ್"
        },
        titleStart: {
            en: "Care begins",
            mr: "काळजी सुरू होते",
            kn: "ಆರೈಕೆ ಆರಂಭವಾಗುತ್ತದೆ"
        },
        titleAccent: {
            en: "before birth.",
            mr: "जन्माआधीपासून.",
            kn: "ಹುಟ್ಟುವ ಮೊದಲೇ."
        },
        body: {
            en: "Scans, screening, genetic studies and fetal procedures through pregnancy, explained clearly to you and your family.",
            mr: "संपूर्ण गर्भावस्थेतील सोनोग्राफी, स्क्रीनिंग, जनुकीय तपासण्या व गर्भासंबंधी प्रक्रिया — तुम्हाला व तुमच्या कुटुंबाला सोप्या भाषेत समजावून.",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ಉದ್ದಕ್ಕೂ ಸ್ಕ್ಯಾನ್‌ಗಳು, ಸ್ಕ್ರೀನಿಂಗ್, ಆನುವಂಶಿಕ ಅಧ್ಯಯನಗಳು ಮತ್ತು ಭ್ರೂಣದ ಪ್ರಕ್ರಿಯೆಗಳು, ನಿಮಗೆ ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸಲಾಗುತ್ತದೆ."
        }
    },
    explorer: {
        title: {
            en: "Where are you in pregnancy?",
            mr: "तुमची गर्भावस्था कोणत्या आठवड्यात आहे?",
            kn: "ನೀವು ಗರ್ಭಾವಸ್ಥೆಯ ಯಾವ ಹಂತದಲ್ಲಿದ್ದೀರಿ?"
        },
        slider: {
            en: "Choose pregnancy week",
            mr: "गर्भावस्थेचा आठवडा निवडा",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ವಾರವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ"
        },
        due: {
            en: "Commonly considered around this week",
            mr: "या आठवड्याच्या आसपास सहसा विचारात घेतल्या जाणाऱ्या तपासण्या",
            kn: "ಈ ವಾರದ ಆಸುಪಾಸಿನಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಪರಿಗಣಿಸಲಾಗುವವು"
        },
        none: {
            en: "No fixed scan window this week. Follow your doctor's schedule.",
            mr: "या आठवड्यासाठी ठरावीक तपासणी नाही. डॉक्टरांनी दिलेले वेळापत्रक पाळा.",
            kn: "ಈ ವಾರ ನಿಗದಿತ ಸ್ಕ್ಯಾನ್ ಅವಧಿ ಇಲ್ಲ. ನಿಮ್ಮ ವೈದ್ಯರ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಅನುಸರಿಸಿ."
        },
        procedureNote: {
            en: "Only if advised",
            mr: "सल्ला दिल्यासच",
            kn: "ಸೂಚಿಸಿದರೆ ಮಾತ್ರ"
        },
        note: {
            en: "General guide only. Your doctor decides which tests you need and when.",
            mr: "हे केवळ सर्वसाधारण मार्गदर्शन आहे. कोणत्या तपासण्या केव्हा करायच्या हे डॉक्टर ठरवतात.",
            kn: "ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶಿ ಮಾತ್ರ. ನಿಮಗೆ ಯಾವ ಪರೀಕ್ಷೆಗಳು ಯಾವಾಗ ಬೇಕು ಎಂಬುದನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ."
        },
        trimester: [
            {
                en: "First trimester",
                mr: "पहिली तिमाही",
                kn: "ಮೊದಲ ತ್ರೈಮಾಸಿಕ"
            },
            {
                en: "Second trimester",
                mr: "दुसरी तिमाही",
                kn: "ಎರಡನೇ ತ್ರೈಮಾಸಿಕ"
            },
            {
                en: "Third trimester",
                mr: "तिसरी तिमाही",
                kn: "ಮೂರನೇ ತ್ರೈಮಾಸಿಕ"
            }
        ]
    },
    focus: {
        title: {
            en: "What the centre does",
            mr: "केंद्रात काय केले जाते",
            kn: "ಕೇಂದ್ರವು ಏನು ಮಾಡುತ್ತದೆ"
        },
        body: {
            en: "Five areas of work, connected around one pregnancy.",
            mr: "एका गर्भावस्थेभोवती जोडलेली पाच कार्यक्षेत्रे.",
            kn: "ಒಂದು ಗರ್ಭಾವಸ್ಥೆಯ ಸುತ್ತ ಜೋಡಿಸಲಾದ ಐದು ಕಾರ್ಯಕ್ಷೇತ್ರಗಳು."
        },
        items: [
            {
                id: "medicine",
                href: "/services#clinics",
                title: {
                    en: "Fetal Medicine",
                    mr: "गर्भ वैद्यकशास्त्र",
                    kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್"
                },
                body: {
                    en: "Assessment and follow-up of the baby's health before birth.",
                    mr: "जन्मापूर्वी बाळाच्या आरोग्याचे मूल्यांकन व पाठपुरावा.",
                    kn: "ಹುಟ್ಟುವ ಮೊದಲು ಮಗುವಿನ ಆರೋಗ್ಯದ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಅನುಸರಣೆ."
                }
            },
            {
                id: "ultrasound",
                href: "/services#scans",
                title: {
                    en: "Advanced Ultrasonography",
                    mr: "प्रगत सोनोग्राफी",
                    kn: "ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿ"
                },
                body: {
                    en: "From early screening to growth and Doppler studies.",
                    mr: "सुरुवातीच्या स्क्रीनिंगपासून वाढ व डॉप्लर तपासणीपर्यंत.",
                    kn: "ಆರಂಭಿಕ ಸ್ಕ್ರೀನಿಂಗ್‌ನಿಂದ ಬೆಳವಣಿಗೆ ಮತ್ತು ಡಾಪ್ಲರ್ ಅಧ್ಯಯನಗಳವರೆಗೆ."
                }
            },
            {
                id: "procedures",
                href: "/services#procedures",
                title: {
                    en: "Invasive Procedures",
                    mr: "इन्व्हेसिव्ह प्रक्रिया",
                    kn: "ಇನ್‌ವೇಸಿವ್ ಪ್ರಕ್ರಿಯೆಗಳು"
                },
                body: {
                    en: "Ultrasound-guided sampling and fetal treatment.",
                    mr: "सोनोग्राफी मार्गदर्शनाखाली नमुने घेणे व गर्भावरील उपचार.",
                    kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಮಾದರಿ ಸಂಗ್ರಹ ಮತ್ತು ಭ್ರೂಣ ಚಿಕಿತ್ಸೆ."
                }
            },
            {
                id: "genetics",
                href: "/genetics",
                title: {
                    en: "Genetic Studies",
                    mr: "जनुकीय तपासण्या",
                    kn: "ಆನುವಂಶಿಕ ಅಧ್ಯಯನಗಳು"
                },
                body: {
                    en: "Counselling and testing for inherited conditions.",
                    mr: "आनुवंशिक विकारांसाठी समुपदेशन व तपासणी.",
                    kn: "ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳಿಗೆ ಸಮಾಲೋಚನೆ ಮತ್ತು ಪರೀಕ್ಷೆ."
                }
            },
            {
                id: "highrisk",
                href: "/services/fetal-clinic",
                title: {
                    en: "High-Risk Pregnancy",
                    mr: "अतिजोखमीची गर्भावस्था",
                    kn: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆ"
                },
                body: {
                    en: "Closer monitoring when mother or baby needs it.",
                    mr: "आई किंवा बाळाला गरज असल्यास अधिक बारकाईने देखरेख.",
                    kn: "ತಾಯಿ ಅಥವಾ ಮಗುವಿಗೆ ಅಗತ್ಯವಿದ್ದಾಗ ಹೆಚ್ಚು ನಿಕಟ ಮೇಲ್ವಿಚಾರಣೆ."
                }
            }
        ]
    },
    directory: {
        title: {
            en: "Services at a glance",
            mr: "सेवा एका दृष्टिक्षेपात",
            kn: "ಸೇವೆಗಳ ಒಂದು ನೋಟ"
        },
        body: {
            en: "Choose a group to see its tests. The full list, with search, is on the Services page.",
            mr: "गट निवडा आणि त्यातील तपासण्या पहा. शोधासह संपूर्ण यादी सेवा पानावर आहे.",
            kn: "ಒಂದು ಗುಂಪನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಅದರ ಪರೀಕ್ಷೆಗಳನ್ನು ನೋಡಿ. ಹುಡುಕಾಟದೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಪಟ್ಟಿ ಸೇವೆಗಳ ಪುಟದಲ್ಲಿದೆ."
        },
        viewAll: {
            en: "View all services",
            mr: "सर्व सेवा पहा",
            kn: "ಎಲ್ಲ ಸೇವೆಗಳನ್ನು ನೋಡಿ"
        }
    },
    journey: {
        title: {
            en: "Your visit, step by step",
            mr: "तुमची भेट — टप्प्याटप्प्याने",
            kn: "ನಿಮ್ಮ ಭೇಟಿ, ಹಂತ ಹಂತವಾಗಿ"
        },
        steps: [
            {
                title: {
                    en: "Book a time",
                    mr: "वेळ घ्या",
                    kn: "ಸಮಯ ಕಾಯ್ದಿರಿಸಿ"
                },
                body: {
                    en: "Call the centre and tell us your pregnancy week and your doctor's advice.",
                    mr: "केंद्राला फोन करून गर्भावस्थेचा आठवडा व डॉक्टरांचा सल्ला सांगा.",
                    kn: "ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ ನಿಮ್ಮ ಗರ್ಭಾವಸ್ಥೆಯ ವಾರ ಮತ್ತು ನಿಮ್ಮ ವೈದ್ಯರ ಸಲಹೆಯನ್ನು ತಿಳಿಸಿ."
                }
            },
            {
                title: {
                    en: "Bring your records",
                    mr: "अहवाल सोबत आणा",
                    kn: "ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ತನ್ನಿ"
                },
                body: {
                    en: "Carry the referral note, earlier scan and blood reports, and a photo ID.",
                    mr: "डॉक्टरांची चिठ्ठी, आधीचे सोनोग्राफी व रक्त अहवाल आणि फोटो ओळखपत्र आणा.",
                    kn: "ರೆಫರಲ್ ಚೀಟಿ, ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ರಕ್ತ ಪರೀಕ್ಷೆ ವರದಿಗಳು ಹಾಗೂ ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿಯನ್ನು ತನ್ನಿ."
                }
            },
            {
                title: {
                    en: "Counselling and consent",
                    mr: "समुपदेशन व संमती",
                    kn: "ಸಮಾಲೋಚನೆ ಮತ್ತು ಒಪ್ಪಿಗೆ"
                },
                body: {
                    en: "The test is explained and legally required forms are completed.",
                    mr: "तपासणी समजावली जाते व कायद्याने आवश्यक अर्ज भरले जातात.",
                    kn: "ಪರೀಕ್ಷೆಯನ್ನು ವಿವರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಕಾನೂನಿನಿಂದ ಅಗತ್ಯವಿರುವ ಫಾರ್ಮ್‌ಗಳನ್ನು ಭರ್ತಿ ಮಾಡಲಾಗುತ್ತದೆ."
                }
            },
            {
                title: {
                    en: "Examination",
                    mr: "तपासणी",
                    kn: "ಪರೀಕ್ಷೆ"
                },
                body: {
                    en: "The scan or procedure is carried out. Duration varies with the test.",
                    mr: "स्कॅन किंवा प्रक्रिया केली जाते. लागणारा वेळ तपासणीनुसार बदलतो.",
                    kn: "ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಡೆಸಲಾಗುತ್ತದೆ. ಅವಧಿ ಪರೀಕ್ಷೆಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತದೆ."
                }
            },
            {
                title: {
                    en: "Report and next steps",
                    mr: "अहवाल व पुढील पाऊल",
                    kn: "ವರದಿ ಮತ್ತು ಮುಂದಿನ ಹಂತಗಳು"
                },
                body: {
                    en: "Findings are discussed and follow-up is planned with your obstetrician.",
                    mr: "निष्कर्षांवर चर्चा होते व प्रसूती तज्ज्ञांसोबत पाठपुरावा ठरतो.",
                    kn: "ಸಂಶೋಧನೆಗಳನ್ನು ಚರ್ಚಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಸೂತಿ ತಜ್ಞರೊಂದಿಗೆ ಅನುಸರಣೆಯನ್ನು ಯೋಜಿಸಲಾಗುತ್ತದೆ."
                }
            }
        ]
    },
    doctors: {
        title: {
            en: "Your doctors",
            mr: "आपले डॉक्टर",
            kn: "ನಿಮ್ಮ ವೈದ್ಯರು"
        },
        body: {
            en: "Care before birth and after birth, under one roof.",
            mr: "जन्मापूर्वीची व जन्मानंतरची काळजी एकाच ठिकाणी.",
            kn: "ಹುಟ್ಟುವ ಮೊದಲು ಮತ್ತು ಹುಟ್ಟಿದ ನಂತರದ ಆರೈಕೆ, ಒಂದೇ ಸೂರಿನಡಿ."
        }
    },
    faqTitle: {
        en: "Common questions",
        mr: "नेहमीचे प्रश्न",
        kn: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು"
    },
    cta: {
        title: {
            en: "Plan your visit",
            mr: "तुमची भेट ठरवा",
            kn: "ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ"
        },
        body: {
            en: "Call us with your pregnancy week and previous reports ready.",
            mr: "गर्भावस्थेचा आठवडा व आधीचे अहवाल जवळ ठेवून आम्हाला फोन करा.",
            kn: "ನಿಮ್ಮ ಗರ್ಭಾವಸ್ಥೆಯ ವಾರ ಮತ್ತು ಹಿಂದಿನ ವರದಿಗಳನ್ನು ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಂಡು ನಮಗೆ ಕರೆ ಮಾಡಿ."
        }
    }
};
const servicesPage = {
    seo: {
        title: {
            en: "Sonography, Fetal Procedures & Specialty Clinics in Latur",
            mr: "लातूरमधील सोनोग्राफी, गर्भासंबंधी प्रक्रिया व विशेष क्लिनिक",
            kn: "ಲಾತೂರ್‌ನಲ್ಲಿ ಸೋನೋಗ್ರಫಿ, ಭ್ರೂಣದ ಪ್ರಕ್ರಿಯೆಗಳು ಮತ್ತು ವಿಶೇಷ ಕ್ಲಿನಿಕ್‌ಗಳು"
        },
        description: {
            en: "NT scan, anomaly scan, fetal echo, Doppler, amniocentesis, CVS, twin, genetic and paediatric clinics in Latur.",
            mr: "लातूरमध्ये एनटी स्कॅन, अ‍ॅनोमली स्कॅन, फिटल इको, डॉप्लर, अ‍ॅम्निओसेन्टेसिस, सीव्हीएस, ट्विन, जेनेटिक व बालरोग क्लिनिक.",
            kn: "ಲಾತೂರ್‌ನಲ್ಲಿ ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್, ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್, ಫೀಟಲ್ ಎಕೋ, ಡಾಪ್ಲರ್, ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್, ಸಿವಿಎಸ್, ಅವಳಿ, ಆನುವಂಶಿಕ ಮತ್ತು ಮಕ್ಕಳ ಕ್ಲಿನಿಕ್‌ಗಳು."
        }
    },
    title: {
        en: "Services",
        mr: "सेवा",
        kn: "ಸೇವೆಗಳು"
    },
    intro: {
        en: "Every scan, procedure and clinic offered at the centre.",
        mr: "केंद्रात उपलब्ध सर्व सोनोग्राफी, प्रक्रिया व क्लिनिक.",
        kn: "ಕೇಂದ್ರದಲ್ಲಿ ಲಭ್ಯವಿರುವ ಪ್ರತಿಯೊಂದು ಸ್ಕ್ಯಾನ್, ಪ್ರಕ್ರಿಯೆ ಮತ್ತು ಕ್ಲಿನಿಕ್."
    },
    search: {
        en: "Search services",
        mr: "सेवा शोधा",
        kn: "ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ"
    },
    all: {
        en: "All",
        mr: "सर्व",
        kn: "ಎಲ್ಲ"
    },
    count: {
        en: "{n} services",
        mr: "{n} सेवा",
        kn: "{n} ಸೇವೆಗಳು"
    },
    empty: {
        en: "No service matches your search. Try another word or call the centre.",
        mr: "तुमच्या शोधाशी जुळणारी सेवा नाही. दुसरा शब्द वापरा किंवा केंद्राला फोन करा.",
        kn: "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಸೇವೆ ಇಲ್ಲ. ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ."
    }
};
const serviceDetail = {
    when: {
        en: "When it may be advised",
        mr: "सल्ला केव्हा दिला जातो",
        kn: "ಯಾವಾಗ ಸಲಹೆ ನೀಡಬಹುದು"
    },
    process: {
        en: "What usually happens",
        mr: "सहसा काय केले जाते",
        kn: "ಸಾಮಾನ್ಯವಾಗಿ ಏನಾಗುತ್ತದೆ"
    },
    titleSuffix: {
        en: "in Latur",
        mr: "— लातूर",
        kn: "ಲಾತೂರ್‌ನಲ್ಲಿ"
    },
    about: {
        en: "About this service",
        mr: "या सेवेविषयी",
        kn: "ಈ ಸೇವೆಯ ಬಗ್ಗೆ"
    },
    know: {
        en: "Good to know",
        mr: "जाणून घ्या",
        kn: "ತಿಳಿದಿರಬೇಕಾದ ವಿಷಯಗಳು"
    },
    timing: {
        en: "Usual timing",
        mr: "सहसा करण्याची वेळ",
        kn: "ಸಾಮಾನ್ಯ ಸಮಯ"
    },
    timingNote: {
        en: "Shown on a 40-week pregnancy. Your doctor decides the exact date.",
        mr: "४० आठवड्यांच्या गर्भावस्थेवर दर्शवले आहे. नेमकी तारीख डॉक्टर ठरवतात.",
        kn: "೪೦ ವಾರಗಳ ಗರ್ಭಾವಸ್ಥೆಯ ಮೇಲೆ ತೋರಿಸಲಾಗಿದೆ. ನಿಖರವಾದ ದಿನಾಂಕವನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ."
    },
    bring: {
        en: "What to bring",
        mr: "सोबत काय आणावे",
        kn: "ಏನನ್ನು ತರಬೇಕು"
    },
    bringList: [
        {
            en: "Doctor's referral note",
            mr: "डॉक्टरांची संदर्भ चिठ्ठी",
            kn: "ವೈದ್ಯರ ರೆಫರಲ್ ಚೀಟಿ"
        },
        {
            en: "Earlier scan and blood test reports",
            mr: "आधीचे सोनोग्राफी व रक्त तपासणी अहवाल",
            kn: "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ರಕ್ತ ಪರೀಕ್ಷೆ ವರದಿಗಳು"
        },
        {
            en: "Photo identity proof",
            mr: "फोटो ओळखपत्र",
            kn: "ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿ"
        }
    ],
    related: {
        en: "Related services",
        mr: "संबंधित सेवा",
        kn: "ಸಂಬಂಧಿತ ಸೇವೆಗಳು"
    }
};
const timelinePage = {
    seo: {
        title: {
            en: "Pregnancy Scan Timeline: Which Test in Which Week",
            mr: "गर्भावस्थेतील तपासणी वेळापत्रक: कोणत्या आठवड्यात कोणती तपासणी",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ಸ್ಕ್ಯಾನ್ ವೇಳಾಪಟ್ಟಿ: ಯಾವ ವಾರ ಯಾವ ಪರೀಕ್ಷೆ"
        },
        description: {
            en: "A week-by-week visual guide to NT scan, anomaly scan, fetal echo, growth scan, Doppler and other pregnancy tests.",
            mr: "एनटी स्कॅन, अ‍ॅनोमली स्कॅन, फिटल इको, ग्रोथ स्कॅन, डॉप्लर व इतर तपासण्यांचे आठवड्यानुसार चित्ररूप मार्गदर्शन.",
            kn: "ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್, ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್, ಫೀಟಲ್ ಎಕೋ, ಬೆಳವಣಿಗೆ ಸ್ಕ್ಯಾನ್, ಡಾಪ್ಲರ್ ಮತ್ತು ಇತರ ಗರ್ಭಾವಸ್ಥೆಯ ಪರೀಕ್ಷೆಗಳ ವಾರ ವಾರದ ದೃಶ್ಯ ಮಾರ್ಗದರ್ಶಿ."
        }
    },
    title: {
        en: "Pregnancy scan timeline",
        mr: "गर्भावस्था तपासणी वेळापत्रक",
        kn: "ಗರ್ಭಾವಸ್ಥೆಯ ಸ್ಕ್ಯಾನ್ ವೇಳಾಪಟ್ಟಿ"
    },
    intro: {
        en: "See when each scan or test is usually done across 40 weeks.",
        mr: "४० आठवड्यांत प्रत्येक सोनोग्राफी किंवा तपासणी सहसा केव्हा होते ते पहा.",
        kn: "೪೦ ವಾರಗಳಲ್ಲಿ ಪ್ರತಿ ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಪರೀಕ್ಷೆಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವಾಗ ಮಾಡಲಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ."
    },
    chart: {
        en: "All timings on one chart",
        mr: "सर्व वेळा एकाच तक्त्यात",
        kn: "ಎಲ್ಲ ಸಮಯಗಳು ಒಂದೇ ಚಾರ್ಟ್‌ನಲ್ಲಿ"
    },
    scrollHint: {
        en: "Swipe sideways to see all weeks.",
        mr: "सर्व आठवडे पाहण्यासाठी बाजूला सरकवा.",
        kn: "ಎಲ್ಲ ವಾರಗಳನ್ನು ನೋಡಲು ಪಕ್ಕಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ."
    },
    eyebrow: {
        en: "Week by week",
        mr: "आठवडा-दर-आठवडा",
        kn: "ವಾರದಿಂದ ವಾರಕ್ಕೆ"
    },
    jump: {
        en: "See all timings",
        mr: "सर्व वेळा पहा",
        kn: "ಎಲ್ಲಾ ಸಮಯಗಳನ್ನು ನೋಡಿ"
    },
    factTests: {
        en: "{n} timed tests",
        mr: "{n} वेळेनुसार तपासण्या",
        kn: "{n} ಸಮಯಬದ್ಧ ಪರೀಕ್ಷೆಗಳು"
    },
    factWeeks: {
        en: "{n} weeks",
        mr: "{n} आठवडे",
        kn: "{n} ವಾರಗಳು"
    },
    factTrimesters: {
        en: "{n} trimesters",
        mr: "{n} तिमाही",
        kn: "{n} ತ್ರೈಮಾಸಿಕಗಳು"
    },
    illustration: {
        en: "Animated illustration, not a real scan",
        mr: "अ‍ॅनिमेटेड चित्रण, प्रत्यक्ष स्कॅन नाही",
        kn: "ಅನಿಮೇಟೆಡ್ ಚಿತ್ರಣ, ನಿಜವಾದ ಸ್ಕ್ಯಾನ್ ಅಲ್ಲ"
    },
    pause: {
        en: "Pause animation",
        mr: "अ‍ॅनिमेशन थांबवा",
        kn: "ಅನಿಮೇಷನ್ ನಿಲ್ಲಿಸಿ"
    },
    play: {
        en: "Play animation",
        mr: "अ‍ॅनिमेशन सुरू करा",
        kn: "ಅನಿಮೇಷನ್ ಪ್ರಾರಂಭಿಸಿ"
    },
    more: {
        en: "+{n} more",
        mr: "+{n} आणखी",
        kn: "+{n} ಇನ್ನಷ್ಟು"
    },
    size: {
        en: "Size shown is illustrative only",
        mr: "दाखवलेला आकार केवळ चित्रणासाठी आहे",
        kn: "ತೋರಿಸಿದ ಗಾತ್ರ ಕೇವಲ ಚಿತ್ರಣಕ್ಕಾಗಿ"
    }
};
const doctorsPage = {
    seo: {
        title: {
            en: "Fetal Medicine & Paediatric Doctors in Latur",
            mr: "लातूरमधील गर्भ वैद्यकशास्त्र व बालरोग तज्ज्ञ",
            kn: "ಲಾತೂರ್‌ನಲ್ಲಿ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಮತ್ತು ಮಕ್ಕಳ ವೈದ್ಯರು"
        },
        description: {
            en: "Dr. Padmavati Biyani Toshniwal, Maternal and Fetal Medicine, and Dr. Pramod Toshniwal, Paediatrics and Neonatology.",
            mr: "डॉ. पद्मावती बियाणी तोष्णीवाल (माता व गर्भ वैद्यकशास्त्र) आणि डॉ. प्रमोद तोष्णीवाल (बालरोग व नवजात शिशु).",
            kn: "ಡಾ. ಪದ್ಮಾವತಿ ಬಿಯಾನಿ ತೋಷ್ಣಿವಾಲ್, ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯ; ಡಾ. ಪ್ರಮೋದ್ ತೋಷ್ಣಿವಾಲ್, ಮಕ್ಕಳ ಮತ್ತು ನವಜಾತ ಶಿಶು ವೈದ್ಯಕೀಯ."
        }
    },
    title: {
        en: "Doctors",
        mr: "डॉक्टर",
        kn: "ವೈದ್ಯರು"
    },
    intro: {
        en: "Qualifications and areas of practice.",
        mr: "शैक्षणिक पात्रता व कार्यक्षेत्रे.",
        kn: "ವಿದ್ಯಾರ್ಹತೆಗಳು ಮತ್ತು ಅಭ್ಯಾಸದ ಕ್ಷೇತ್ರಗಳು."
    },
    focus: {
        en: "Areas of practice",
        mr: "कार्यक्षेत्रे",
        kn: "ಅಭ್ಯಾಸದ ಕ್ಷೇತ್ರಗಳು"
    },
    education: {
        en: "Education",
        mr: "शिक्षण",
        kn: "ಶಿಕ್ಷಣ"
    },
    certificates: {
        en: "Training certificates",
        mr: "प्रशिक्षण प्रमाणपत्रे",
        kn: "ತರಬೇತಿ ಪ್ರಮಾಣಪತ್ರಗಳು"
    }
};
const aboutPage = {
    seo: {
        title: {
            en: "About the Centre",
            mr: "केंद्राविषयी",
            kn: "ಕೇಂದ್ರದ ಬಗ್ಗೆ"
        },
        description: {
            en: "About Latur Fetal Medicine Centre: care for the unborn baby, high-risk pregnancy and newborns in Latur.",
            mr: "लातूर फिटल मेडिसिन सेन्टरविषयी: लातूरमध्ये गर्भातील बाळ, अतिजोखमीची गर्भावस्था व नवजात शिशूंची काळजी.",
            kn: "ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್ ಬಗ್ಗೆ: ಲಾತೂರ್‌ನಲ್ಲಿ ಹುಟ್ಟದ ಮಗು, ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆ ಮತ್ತು ನವಜಾತ ಶಿಶುಗಳ ಆರೈಕೆ."
        }
    },
    title: {
        en: "About the centre",
        mr: "केंद्राविषयी",
        kn: "ಕೇಂದ್ರದ ಬಗ್ಗೆ"
    },
    intro: {
        en: "A centre in Latur focused on the health of the baby before birth.",
        mr: "जन्मापूर्वी बाळाच्या आरोग्यावर लक्ष केंद्रित करणारे लातूरमधील केंद्र.",
        kn: "ಹುಟ್ಟುವ ಮೊದಲು ಮಗುವಿನ ಆರೋಗ್ಯದ ಮೇಲೆ ಗಮನ ಹರಿಸುವ ಲಾತೂರ್‌ನ ಕೇಂದ್ರ."
    },
    story: [
        {
            en: "Established in 2022, Latur Fetal Medicine Centre brings fetal medicine, advanced ultrasonography, invasive procedures, genetic studies and high-risk pregnancy care together at Mitra Nagar, Latur.",
            mr: "२०२२ मध्ये स्थापन झालेल्या लातूर फिटल मेडिसिन सेन्टर येथे गर्भ वैद्यकशास्त्र, प्रगत सोनोग्राफी, इन्व्हेसिव्ह प्रक्रिया, जनुकीय तपासण्या व अतिजोखमीच्या गर्भावस्थेची काळजी मित्र नगर, लातूर येथे एकत्र उपलब्ध आहे.",
            kn: "೨೦೨೨ರಲ್ಲಿ ಸ್ಥಾಪನೆಯಾದ ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್, ಲಾತೂರ್‌ನ ಮಿತ್ರ ನಗರದಲ್ಲಿ ಫೀಟಲ್ ಮೆಡಿಸಿನ್, ಅಡ್ವಾನ್ಸ್ಡ್ ಅಲ್ಟ್ರಾಸೊನೋಗ್ರಫಿ, ಇನ್‌ವೇಸಿವ್ ಪ್ರಕ್ರಿಯೆಗಳು, ಆನುವಂಶಿಕ ಅಧ್ಯಯನಗಳು ಮತ್ತು ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆಯ ಆರೈಕೆಯನ್ನು ಒಂದೇ ಕಡೆ ಒದಗಿಸುತ್ತದೆ."
        },
        {
            en: "A consultant in maternal and fetal medicine and a consultant paediatrician practise at the centre, so questions about the baby can be discussed both before and after birth.",
            mr: "केंद्रात माता व गर्भ वैद्यकशास्त्र सल्लागार आणि बालरोग तज्ज्ञ सेवा देतात; त्यामुळे बाळाविषयीच्या प्रश्नांवर जन्मापूर्वी व जन्मानंतरही चर्चा करता येते.",
            kn: "ಮಾತೃ ಮತ್ತು ಭ್ರೂಣ ವೈದ್ಯಕೀಯ ಸಲಹೆಗಾರರು ಹಾಗೂ ಮಕ್ಕಳ ತಜ್ಞ ಸಲಹೆಗಾರರು ಕೇಂದ್ರದಲ್ಲಿ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಾರೆ; ಆದ್ದರಿಂದ ಮಗುವಿನ ಬಗೆಗಿನ ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಟ್ಟುವ ಮೊದಲು ಮತ್ತು ನಂತರ ಎರಡೂ ಸಮಯದಲ್ಲಿ ಚರ್ಚಿಸಬಹುದು."
        }
    ],
    valuesTitle: {
        en: "How we work",
        mr: "आमची कार्यपद्धती",
        kn: "ನಾವು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ"
    },
    values: [
        {
            title: {
                en: "Clear explanation",
                mr: "स्पष्ट माहिती",
                kn: "ಸ್ಪಷ್ಟ ವಿವರಣೆ"
            },
            body: {
                en: "Findings are explained in simple words, with time for your questions.",
                mr: "निष्कर्ष सोप्या शब्दांत समजावले जातात व प्रश्न विचारण्यासाठी वेळ दिला जातो.",
                kn: "ಸಂಶೋಧನೆಗಳನ್ನು ಸರಳ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸಲಾಗುತ್ತದೆ, ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸಮಯವನ್ನು ನೀಡಲಾಗುತ್ತದೆ."
            }
        },
        {
            title: {
                en: "Informed choice",
                mr: "माहितीपूर्ण निर्णय",
                kn: "ತಿಳಿದುಕೊಂಡು ಮಾಡುವ ಆಯ್ಕೆ"
            },
            body: {
                en: "Benefits, limits, risks and alternatives are discussed before you decide.",
                mr: "निर्णयापूर्वी फायदे, मर्यादा, जोखीम व पर्यायांवर चर्चा केली जाते.",
                kn: "ನೀವು ನಿರ್ಧರಿಸುವ ಮೊದಲು ಪ್ರಯೋಜನಗಳು, ಮಿತಿಗಳು, ಅಪಾಯಗಳು ಮತ್ತು ಪರ್ಯಾಯಗಳನ್ನು ಚರ್ಚಿಸಲಾಗುತ್ತದೆ."
            }
        },
        {
            title: {
                en: "Privacy",
                mr: "गोपनीयता",
                kn: "ಗೌಪ್ಯತೆ"
            },
            body: {
                en: "Your medical information is treated as confidential.",
                mr: "तुमची वैद्यकीय माहिती गोपनीय ठेवली जाते.",
                kn: "ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯನ್ನು ಗೋಪ್ಯವಾಗಿ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ."
            }
        },
        {
            title: {
                en: "Within the law",
                mr: "कायद्याचे पालन",
                kn: "ಕಾನೂನಿನ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ"
            },
            body: {
                en: "The PC-PNDT Act is followed. Sex determination is never done.",
                mr: "पीसीपीएनडीटी कायद्याचे पालन केले जाते. गर्भलिंग निदान कधीही केले जात नाही.",
                kn: "ಪಿಸಿ-ಪಿಎನ್‌ಡಿಟಿ ಕಾಯ್ದೆಯನ್ನು ಪಾಲಿಸಲಾಗುತ್ತದೆ. ಲಿಂಗ ಪತ್ತೆಯನ್ನು ಎಂದಿಗೂ ಮಾಡುವುದಿಲ್ಲ."
            }
        }
    ]
};
const contactPage = {
    seo: {
        title: {
            en: "Contact & Directions, Mitra Nagar, Latur",
            mr: "संपर्क व पत्ता, मित्र नगर, लातूर",
            kn: "ಸಂಪರ್ಕ ಮತ್ತು ದಾರಿ, ಮಿತ್ರ ನಗರ, ಲಾತೂರ್"
        },
        description: {
            en: "Phone 74986 11324, 98600 02422. Near Mitra Nagar Post Office, Khori Galli, Latur 413512.",
            mr: "दूरध्वनी ७४९८६ ११३२४, ९८६०० ०२४२२. मित्र नगर पोस्ट ऑफिसजवळ, खोरी गल्ली, लातूर ४१३५१२.",
            kn: "ದೂರವಾಣಿ ೭೪೯೮೬ ೧೧೩೨೪, ೯೮೬೦೦ ೦೨೪೨೨. ಮಿತ್ರ ನಗರ ಅಂಚೆ ಕಚೇರಿಯ ಹತ್ತಿರ, ಖೋರಿ ಗಲ್ಲಿ, ಲಾತೂರ್ ೪೧೩೫೧೨."
        }
    },
    title: {
        en: "Contact",
        mr: "संपर्क",
        kn: "ಸಂಪರ್ಕ"
    },
    intro: {
        en: "Call, email or visit the centre.",
        mr: "फोन करा, ई-मेल पाठवा किंवा केंद्राला भेट द्या.",
        kn: "ಕರೆ ಮಾಡಿ, ಇಮೇಲ್ ಮಾಡಿ ಅಥವಾ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ."
    },
    map: {
        en: "Map showing the centre's location",
        mr: "केंद्राचे ठिकाण दाखवणारा नकाशा",
        kn: "ಕೇಂದ್ರದ ಸ್ಥಳವನ್ನು ತೋರಿಸುವ ನಕ್ಷೆ"
    },
    form: {
        title: {
            en: "Appointment request",
            mr: "भेटीसाठी विनंती",
            kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿ"
        },
        note: {
            en: "This prepares a message in your own email or messaging app. Nothing is stored on this website. Please do not include reports or identity numbers.",
            mr: "यामुळे तुमच्याच ई-मेल किंवा संदेश ॲपमध्ये संदेश तयार होतो. या संकेतस्थळावर काहीही साठवले जात नाही. कृपया अहवाल किंवा ओळख क्रमांक लिहू नका.",
            kn: "ಇದು ನಿಮ್ಮ ಸ್ವಂತ ಇಮೇಲ್ ಅಥವಾ ಮೆಸೇಜಿಂಗ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಒಂದು ಸಂದೇಶವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ. ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಏನನ್ನೂ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ವರದಿಗಳು ಅಥವಾ ಗುರುತಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಸೇರಿಸಬೇಡಿ."
        },
        name: {
            en: "Your name",
            mr: "तुमचे नाव",
            kn: "ನಿಮ್ಮ ಹೆಸರು"
        },
        phone: {
            en: "Mobile number",
            mr: "मोबाईल क्रमांक",
            kn: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"
        },
        phoneError: {
            en: "Enter a 10-digit mobile number.",
            mr: "१० अंकी मोबाईल क्रमांक लिहा.",
            kn: "೧೦ ಅಂಕೆಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ."
        },
        service: {
            en: "Service",
            mr: "सेवा",
            kn: "ಸೇವೆ"
        },
        notSure: {
            en: "Not sure / consultation",
            mr: "निश्चित नाही / सल्ला",
            kn: "ಖಚಿತವಿಲ್ಲ / ಸಮಾಲೋಚನೆ"
        },
        date: {
            en: "Preferred date",
            mr: "पसंतीची तारीख",
            kn: "ಆದ್ಯತೆಯ ದಿನಾಂಕ"
        },
        time: {
            en: "Preferred time",
            mr: "पसंतीची वेळ",
            kn: "ಆದ್ಯತೆಯ ಸಮಯ"
        },
        anyTime: {
            en: "Any time",
            mr: "कोणतीही वेळ",
            kn: "ಯಾವುದೇ ಸಮಯ"
        },
        slots: [
            {
                id: "morning",
                label: {
                    en: "10 AM – 1 PM",
                    mr: "सकाळी १० ते दुपारी १",
                    kn: "ಬೆಳಿಗ್ಗೆ ೧೦ – ಮಧ್ಯಾಹ್ನ ೧"
                }
            },
            {
                id: "afternoon",
                label: {
                    en: "1 PM – 6 PM",
                    mr: "दुपारी १ ते सायं. ६",
                    kn: "ಮಧ್ಯಾಹ್ನ ೧ – ಸಂಜೆ ೬"
                }
            }
        ],
        mode: {
            en: "Consultation type",
            mr: "सल्ल्याचा प्रकार",
            kn: "ಸಮಾಲೋಚನೆಯ ವಿಧ"
        },
        modes: [
            {
                id: "visit",
                label: {
                    en: "Visit the centre",
                    mr: "केंद्रात भेट",
                    kn: "ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ"
                }
            },
            {
                id: "online",
                label: {
                    en: "Online (genetic counselling)",
                    mr: "ऑनलाइन (जनुकीय समुपदेशन)",
                    kn: "ಆನ್‌ಲೈನ್ (ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆ)"
                }
            }
        ],
        sunday: {
            en: "The centre is closed on Sunday. Please choose another day.",
            mr: "रविवारी केंद्र बंद असते. कृपया दुसरा दिवस निवडा.",
            kn: "ಭಾನುವಾರ ಕೇಂದ್ರಕ್ಕೆ ರಜೆ. ದಯವಿಟ್ಟು ಬೇರೆ ದಿನವನ್ನು ಆರಿಸಿ."
        },
        send: {
            en: "Prepare email",
            mr: "ई-मेल तयार करा",
            kn: "ಇಮೇಲ್ ಸಿದ್ಧಪಡಿಸಿ"
        },
        whatsapp: {
            en: "Send on WhatsApp",
            mr: "व्हॉट्सॲपवर पाठवा",
            kn: "ವಾಟ್ಸ್‌ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ"
        },
        opened: {
            en: "Your app should open with the message. Press send there. If nothing opens, please call us.",
            mr: "संदेशासह तुमचे ॲप उघडेल. तेथे ‘पाठवा’ दाबा. काही उघडले नाही तर कृपया फोन करा.",
            kn: "ನಿಮ್ಮ ಆ್ಯಪ್ ಸಂದೇಶದೊಂದಿಗೆ ತೆರೆಯಬೇಕು. ಅಲ್ಲಿ ಕಳುಹಿಸು ಒತ್ತಿ. ಏನೂ ತೆರೆಯದಿದ್ದರೆ ದಯವಿಟ್ಟು ನಮಗೆ ಕರೆ ಮಾಡಿ."
        },
        subject: {
            en: "Appointment request",
            mr: "भेटीसाठी विनंती",
            kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿ"
        }
    }
};
const faqPage = {
    seo: {
        title: {
            en: "Pregnancy Scan & Fetal Medicine FAQs",
            mr: "गर्भावस्थेतील तपासण्यांविषयी प्रश्नोत्तरे",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಬಗ್ಗೆ ಪದೇಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು"
        },
        description: {
            en: "Answers about fetal medicine, NT scan, anomaly scan, amniocentesis, preparation and the PC-PNDT Act.",
            mr: "गर्भ वैद्यकशास्त्र, एनटी स्कॅन, अ‍ॅनोमली स्कॅन, अ‍ॅम्निओसेन्टेसिस, तयारी व पीसीपीएनडीटी कायद्याविषयी उत्तरे.",
            kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್, ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್, ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್, ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್, ಸಿದ್ಧತೆ ಮತ್ತು ಪಿಸಿ-ಪಿಎನ್‌ಡಿಟಿ ಕಾಯ್ದೆಯ ಬಗ್ಗೆ ಉತ್ತರಗಳು."
        }
    },
    title: {
        en: "Frequently asked questions",
        mr: "नेहमी विचारले जाणारे प्रश्न",
        kn: "ಪದೇಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು"
    },
    intro: {
        en: "General answers to help you prepare.",
        mr: "तयारीसाठी उपयुक्त सर्वसाधारण उत्तरे.",
        kn: "ನೀವು ಸಿದ್ಧರಾಗಲು ಸಹಾಯ ಮಾಡುವ ಸಾಮಾನ್ಯ ಉತ್ತರಗಳು."
    }
};
const privacyPage = {
    seo: {
        title: {
            en: "Privacy Policy",
            mr: "गोपनीयता धोरण",
            kn: "ಗೌಪ್ಯತಾ ನೀತಿ"
        },
        description: {
            en: "How this website handles your information.",
            mr: "हे संकेतस्थळ तुमची माहिती कशी हाताळते.",
            kn: "ಈ ವೆಬ್‌ಸೈಟ್ ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸುತ್ತದೆ."
        }
    },
    title: {
        en: "Privacy policy",
        mr: "गोपनीयता धोरण",
        kn: "ಗೌಪ್ಯತಾ ನೀತಿ"
    },
    intro: {
        en: "How this website handles your information.",
        mr: "हे संकेतस्थळ तुमची माहिती कशी हाताळते.",
        kn: "ಈ ವೆಬ್‌ಸೈಟ್ ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸುತ್ತದೆ."
    },
    sections: [
        {
            title: {
                en: "What we collect",
                mr: "आम्ही काय गोळा करतो",
                kn: "ನಾವು ಏನನ್ನು ಸಂಗ್ರಹಿಸುತ್ತೇವೆ"
            },
            body: {
                en: "This website does not store the details you type in the appointment form and does not set advertising or tracking cookies.",
                mr: "भेट विनंती अर्जात लिहिलेली माहिती हे संकेतस्थळ साठवत नाही आणि जाहिरात किंवा ट्रॅकिंग कुकीज वापरत नाही.",
                kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಫಾರ್ಮ್‌ನಲ್ಲಿ ನೀವು ಟೈಪ್ ಮಾಡುವ ವಿವರಗಳನ್ನು ಈ ವೆಬ್‌ಸೈಟ್ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಮತ್ತು ಜಾಹೀರಾತು ಅಥವಾ ಟ್ರ್ಯಾಕಿಂಗ್ ಕುಕೀಗಳನ್ನು ಹೊಂದಿಸುವುದಿಲ್ಲ."
            }
        },
        {
            title: {
                en: "Messages you send",
                mr: "तुम्ही पाठवलेले संदेश",
                kn: "ನೀವು ಕಳುಹಿಸುವ ಸಂದೇಶಗಳು"
            },
            body: {
                en: "An email or WhatsApp message goes through that provider and is used by the centre to respond to you.",
                mr: "ई-मेल किंवा व्हॉट्सॲप संदेश संबंधित सेवेमार्फत जातो आणि तुम्हाला उत्तर देण्यासाठी केंद्र त्याचा वापर करते.",
                kn: "ಇಮೇಲ್ ಅಥವಾ ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಸಂದೇಶವು ಆ ಸೇವಾದಾರರ ಮೂಲಕ ಹೋಗುತ್ತದೆ ಮತ್ತು ನಿಮಗೆ ಉತ್ತರಿಸಲು ಕೇಂದ್ರವು ಅದನ್ನು ಬಳಸುತ್ತದೆ."
            }
        },
        {
            title: {
                en: "Third-party services",
                mr: "त्रयस्थ सेवा",
                kn: "ಮೂರನೇ ಪಕ್ಷದ ಸೇವೆಗಳು"
            },
            body: {
                en: "The contact page shows a Google map. Google may process technical data when the map loads.",
                mr: "संपर्क पृष्ठावर गुगल नकाशा दाखवला जातो. नकाशा उघडताना गुगल तांत्रिक माहितीवर प्रक्रिया करू शकते.",
                kn: "ಸಂಪರ್ಕ ಪುಟದಲ್ಲಿ ಗೂಗಲ್ ನಕ್ಷೆ ತೋರಿಸಲಾಗುತ್ತದೆ. ನಕ್ಷೆ ಲೋಡ್ ಆದಾಗ ಗೂಗಲ್ ತಾಂತ್ರಿಕ ಡೇಟಾವನ್ನು ಸಂಸ್ಕರಿಸಬಹುದು."
            }
        },
        {
            title: {
                en: "Children",
                mr: "बालकांची माहिती",
                kn: "ಮಕ್ಕಳು"
            },
            body: {
                en: "The appointment form is meant to be used by adults, including parents arranging care for a child.",
                mr: "भेट विनंती अर्ज प्रौढांसाठी आहे; त्यात बालकासाठी वेळ घेणाऱ्या पालकांचा समावेश आहे.",
                kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಫಾರ್ಮ್ ಅನ್ನು ವಯಸ್ಕರು ಬಳಸಲು ಉದ್ದೇಶಿಸಲಾಗಿದೆ, ಮಗುವಿನ ಆರೈಕೆಯನ್ನು ಏರ್ಪಡಿಸುವ ಪೋಷಕರು ಸೇರಿದಂತೆ."
            }
        },
        {
            title: {
                en: "Questions",
                mr: "प्रश्न",
                kn: "ಪ್ರಶ್ನೆಗಳು"
            },
            body: {
                en: "For any privacy question, email the centre or call 02382 242245.",
                mr: "गोपनीयतेविषयी प्रश्नांसाठी केंद्राला ई-मेल करा किंवा ०२३८२ २४२२४५ वर फोन करा.",
                kn: "ಯಾವುದೇ ಗೌಪ್ಯತೆಯ ಪ್ರಶ್ನೆಗೆ ಕೇಂದ್ರಕ್ಕೆ ಇಮೇಲ್ ಮಾಡಿ ಅಥವಾ ೦೨೩೮೨ ೨೪೨೨೪೫ ಗೆ ಕರೆ ಮಾಡಿ."
            }
        }
    ]
};
const notFoundPage = {
    title: {
        en: "Page not found",
        mr: "पृष्ठ सापडले नाही",
        kn: "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ"
    }
};
const termsPage = {
    seo: {
        title: {
            en: "Terms and Conditions",
            mr: "अटी व शर्ती",
            kn: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು"
        },
        description: {
            en: "Terms for using this website.",
            mr: "हे संकेतस्थळ वापरण्याच्या अटी.",
            kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಸಲು ನಿಯಮಗಳು."
        }
    },
    title: {
        en: "Terms and conditions",
        mr: "अटी व शर्ती",
        kn: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು"
    },
    intro: {
        en: "Terms for using this website.",
        mr: "हे संकेतस्थळ वापरण्याच्या अटी.",
        kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಸಲು ನಿಯಮಗಳು."
    },
    sections: [
        {
            title: {
                en: "Information only",
                mr: "केवळ माहितीसाठी",
                kn: "ಮಾಹಿತಿ ಮಾತ್ರ"
            },
            body: {
                en: "This website gives general information. Diagnosis and treatment are decided by a doctor after consultation.",
                mr: "हे संकेतस्थळ सर्वसाधारण माहिती देते. निदान व उपचार डॉक्टर सल्लामसलतीनंतर ठरवतात.",
                kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಸಾಮಾನ್ಯ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ. ರೋಗನಿರ್ಣಯ ಮತ್ತು ಚಿಕಿತ್ಸೆಯನ್ನು ವೈದ್ಯರು ಸಮಾಲೋಚನೆಯ ನಂತರ ನಿರ್ಧರಿಸುತ್ತಾರೆ."
            }
        },
        {
            title: {
                en: "Appointment requests",
                mr: "भेट विनंती",
                kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿಗಳು"
            },
            body: {
                en: "A request is not a confirmed appointment until the centre confirms it. Please give accurate details. No payment is taken on this website.",
                mr: "केंद्राने निश्चित करेपर्यंत विनंती म्हणजे ठरलेली भेट नव्हे. कृपया अचूक माहिती द्या. या संकेतस्थळावर कोणतेही पैसे घेतले जात नाहीत.",
                kn: "ಕೇಂದ್ರವು ದೃಢೀಕರಿಸುವವರೆಗೆ ವಿನಂತಿಯು ದೃಢಪಟ್ಟ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಆಗುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಖರವಾದ ವಿವರಗಳನ್ನು ನೀಡಿ. ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಯಾವುದೇ ಪಾವತಿಯನ್ನು ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ."
            }
        },
        {
            title: {
                en: "Content ownership",
                mr: "मजकुराचे हक्क",
                kn: "ವಿಷಯದ ಮಾಲೀಕತ್ವ"
            },
            body: {
                en: "Text, images and the logo belong to the centre. Ask for permission before reusing them.",
                mr: "मजकूर, चित्रे व बोधचिन्ह केंद्राच्या मालकीचे आहेत. पुनर्वापरापूर्वी परवानगी घ्या.",
                kn: "ಪಠ್ಯ, ಚಿತ್ರಗಳು ಮತ್ತು ಲೋಗೋ ಕೇಂದ್ರಕ್ಕೆ ಸೇರಿವೆ. ಅವುಗಳನ್ನು ಮರುಬಳಸುವ ಮೊದಲು ಅನುಮತಿ ಕೇಳಿ."
            }
        },
        {
            title: {
                en: "External links",
                mr: "बाह्य दुवे",
                kn: "ಬಾಹ್ಯ ಲಿಂಕ್‌ಗಳು"
            },
            body: {
                en: "The centre is not responsible for the content of other websites linked from here.",
                mr: "येथून जोडलेल्या इतर संकेतस्थळांवरील मजकुरासाठी केंद्र जबाबदार नाही.",
                kn: "ಇಲ್ಲಿಂದ ಲಿಂಕ್ ಮಾಡಿದ ಇತರ ವೆಬ್‌ಸೈಟ್‌ಗಳ ವಿಷಯಕ್ಕೆ ಕೇಂದ್ರವು ಜವಾಬ್ದಾರರಲ್ಲ."
            }
        },
        {
            title: {
                en: "Governing law",
                mr: "लागू कायदा",
                kn: "ಅನ್ವಯವಾಗುವ ಕಾನೂನು"
            },
            body: {
                en: "These terms are governed by the laws of India, with jurisdiction in Maharashtra.",
                mr: "या अटींना भारतीय कायदे लागू आहेत व अधिकारक्षेत्र महाराष्ट्र आहे.",
                kn: "ಈ ನಿಯಮಗಳು ಭಾರತದ ಕಾನೂನುಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ, ನ್ಯಾಯವ್ಯಾಪ್ತಿ ಮಹಾರಾಷ್ಟ್ರದಲ್ಲಿರುತ್ತದೆ."
            }
        }
    ]
};
}),"[project]/src/content/services.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/lib/schema.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "breadcrumbSchema",
    ()=>breadcrumbSchema,
    "clinicSchema",
    ()=>clinicSchema,
    "doctorSchema",
    ()=>doctorSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$doctors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/doctors.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/services.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seo.ts [app-ssr] (ecmascript)");
;
;
;
;
;
const clinicId = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].url}/#clinic`;
const clinicSchema = (locale)=>({
        "@context": "https://schema.org",
        "@type": "MedicalClinic",
        "@id": clinicId,
        name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].name, locale),
        alternateName: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locales"].filter((l)=>l !== locale).map((l)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].name, l)),
        slogan: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].tagline, locale),
        url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["absolute"])(locale),
        logo: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].url}/images/logo.png`,
        image: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].url}/images/og.png`,
        email: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].email,
        foundingDate: String(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].established),
        hasMap: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].mapLink,
        sameAs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].social.map((s)=>s.url),
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ],
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].openingHours
        },
        telephone: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].phones.map((p)=>p.tel),
        address: {
            "@type": "PostalAddress",
            streetAddress: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].address, locale),
            addressLocality: "Latur",
            addressRegion: "Maharashtra",
            postalCode: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].postalCode,
            addressCountry: "IN"
        },
        availableService: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["services"].map((s)=>({
                "@type": s.category === "procedures" ? "MedicalProcedure" : s.category === "scans" ? "MedicalTest" : "MedicalTherapy",
                name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(s.title, locale),
                url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["absolute"])(locale, `/services/${s.slug}`)
            }))
    });
const doctorSchema = (locale)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$doctors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doctors"].map((d)=>({
            "@context": "https://schema.org",
            "@type": "Person",
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(d.name, locale),
            jobTitle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(d.role, locale),
            honorificSuffix: d.qualifications,
            worksFor: {
                "@id": clinicId
            },
            url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["absolute"])(locale, `/doctors#${d.id}`)
        }));
const breadcrumbSchema = (locale, items)=>({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i)=>({
                "@type": "ListItem",
                position: i + 1,
                name: item.name,
                item: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["absolute"])(locale, item.path)
            }))
    });
}),"[project]/src/lib/seo.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "absolute",
    ()=>absolute,
    "pageMetadata",
    ()=>pageMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
;
;
const absolute = (locale, path = "")=>`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].url}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localePath"])(locale, path)}`;
function pageMetadata(locale, path, title, description) {
    const pageTitle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(title, locale);
    const text = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(description, locale);
    const image = {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].name.en
    };
    const isHome = path === "";
    return {
        title: isHome ? {
            absolute: pageTitle
        } : pageTitle,
        description: text,
        alternates: {
            canonical: absolute(locale, path),
            languages: {
                ...Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locales"].map((l)=>[
                        `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localeInfo"][l].htmlLang}-IN`,
                        absolute(l, path)
                    ])),
                "x-default": absolute("en", path)
            }
        },
        openGraph: {
            type: "website",
            siteName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].name, locale),
            locale: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localeInfo"][locale].ogLocale,
            alternateLocale: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locales"].filter((l)=>l !== locale).map((l)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localeInfo"][l].ogLocale),
            title: pageTitle,
            description: text,
            url: absolute(locale, path),
            images: [
                image
            ]
        },
        twitter: {
            card: "summary_large_image",
            title: pageTitle,
            description: text,
            images: [
                image.url
            ]
        }
    };
}
})];})()

//# sourceMappingURL=src_17anb30yhxb-x._.js.map