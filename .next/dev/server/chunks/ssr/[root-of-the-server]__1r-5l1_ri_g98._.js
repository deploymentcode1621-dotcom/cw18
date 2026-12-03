module.exports=[(()=>{"use strict";return["[project]/src/app/[locale]/health-library/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LibraryPage,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$library$2f$ArticleGrid$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/library/ArticleGrid.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/PageHeader.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/articles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seo.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
async function generateMetadata({ params }) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pageMetadata"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocale"])(params), "/health-library", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["library"].seo.title, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["library"].seo.description);
}
async function LibraryPage({ params }) {
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocale"])(params);
    const title = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["library"].title, locale);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PageHeader$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageHeader"], {
                locale: locale,
                title: title,
                intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["library"].intro, locale),
                crumbs: [
                    {
                        name: title,
                        path: "/health-library"
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/app/[locale]/health-library/page.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "shell py-14",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "sr-only",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/health-library/page.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$library$2f$ArticleGrid$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArticleGrid"], {
                        locale: locale
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/health-library/page.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-10 rounded-2xl border-l-4 border-rose bg-white p-5 text-sm",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["library"].education, locale)
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/health-library/page.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/[locale]/health-library/page.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/[locale]/health-library/page.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),"[project]/src/app/apple-icon.png.mjs { IMAGE => \"[project]/src/app/apple-icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/apple-icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 180,
    height: 180
};
}),"[project]/src/app/icon.png.mjs { IMAGE => \"[project]/src/app/icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 64,
    height: 64
};
}),"[project]/src/components/library/ArticleGrid.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ArticleGrid",
    ()=>ArticleGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/articles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icon.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
const tones = [
    "bg-blush",
    "bg-mint",
    "bg-lilac"
];
function ArticleGrid({ locale, limit }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["articles"].slice(0, limit).map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, `/health-library/${a.slug}`),
                    className: "card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl hover:shadow-plum/10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `p-6 text-sm font-bold text-plum ${tones[i % 3]}`,
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(a.topic, locale)
                        }, void 0, false, {
                            fileName: "[project]/src/components/library/ArticleGrid.tsx",
                            lineNumber: 14,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex grow flex-col p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-display text-2xl font-semibold leading-snug",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(a.title, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/library/ArticleGrid.tsx",
                                    lineNumber: 16,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-3 grow text-sm text-ink/70",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(a.summary, locale)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/library/ArticleGrid.tsx",
                                    lineNumber: 17,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-5 flex items-center gap-2 text-sm font-bold text-rose",
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$articles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["library"].read, locale),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Icon"], {
                                            name: "arrow",
                                            className: "size-4 transition group-hover:translate-x-1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/library/ArticleGrid.tsx",
                                            lineNumber: 18,
                                            columnNumber: 115
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/library/ArticleGrid.tsx",
                                    lineNumber: 18,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/library/ArticleGrid.tsx",
                            lineNumber: 15,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/library/ArticleGrid.tsx",
                    lineNumber: 13,
                    columnNumber: 11
                }, this)
            }, a.slug, false, {
                fileName: "[project]/src/components/library/ArticleGrid.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/library/ArticleGrid.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/PageHeader.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PageHeader",
    ()=>PageHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/ui.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schema.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo/JsonLd.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Helix$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Helix.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
function PageHeader({ locale, title, intro, crumbs }) {
    const trail = [
        {
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ui"].nav.home, locale),
            path: ""
        },
        ...crumbs
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "relative overflow-hidden bg-lilac",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["breadcrumbSchema"])(locale, trail)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/PageHeader.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Helix$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Helix"], {
                className: "pointer-events-none absolute -top-10 right-6 hidden h-[26rem] rotate-12 text-plum opacity-25 md:block"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/PageHeader.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "shell relative py-12 sm:py-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ui"].labels.breadcrumb, locale),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                            className: "flex flex-wrap gap-2 text-sm text-ink/70",
                            children: trail.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "flex gap-2",
                                    children: [
                                        i > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            children: "/"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/PageHeader.tsx",
                                            lineNumber: 21,
                                            columnNumber: 27
                                        }, this),
                                        i === trail.length - 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-current": "page",
                                            children: c.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/PageHeader.tsx",
                                            lineNumber: 23,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            className: "underline-offset-4 hover:underline",
                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, c.path),
                                            children: c.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/PageHeader.tsx",
                                            lineNumber: 25,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, c.path || "home", true, {
                                    fileName: "[project]/src/components/ui/PageHeader.tsx",
                                    lineNumber: 20,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/PageHeader.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageHeader.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "rise mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageHeader.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 max-w-2xl text-lg text-ink/75",
                        children: intro
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageHeader.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/PageHeader.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/PageHeader.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),"[project]/src/content/articles.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "articles",
    ()=>articles,
    "getArticle",
    ()=>getArticle,
    "library",
    ()=>library,
    "visuals",
    ()=>visuals
]);
const articles = [
    {
        slug: "amniocentesis-and-cvs",
        topic: {
            en: "Prenatal diagnosis",
            mr: "प्रसूतिपूर्व निदान",
            kn: "ಜನನಪೂರ್ವ ರೋಗನಿರ್ಣಯ"
        },
        title: {
            en: "Amniocentesis and CVS: how they differ",
            mr: "अ‍ॅम्निओसेन्टेसिस व सीव्हीएस: फरक काय",
            kn: "ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್ ಮತ್ತು ಸಿವಿಎಸ್: ಇವುಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ"
        },
        summary: {
            en: "Two tests that can check the baby's genes or chromosomes during pregnancy.",
            mr: "गर्भावस्थेत बाळाची जनुके किंवा गुणसूत्रे तपासू शकणाऱ्या दोन तपासण्या.",
            kn: "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಮಗುವಿನ ಜೀನ್‌ಗಳು ಅಥವಾ ವರ್ಣತಂತುಗಳನ್ನು ಪರೀಕ್ಷಿಸಬಲ್ಲ ಎರಡು ಪರೀಕ್ಷೆಗಳು."
        },
        visual: "compare",
        related: [
            "amniocentesis",
            "chorionic-villus-biopsy",
            "genetic-clinic"
        ],
        sections: [
            {
                id: "what",
                heading: {
                    en: "What these tests do",
                    mr: "या तपासण्या काय करतात",
                    kn: "ಈ ಪರೀಕ್ಷೆಗಳು ಏನು ಮಾಡುತ್ತವೆ"
                },
                body: {
                    en: "Both collect a small sample that carries the baby's genetic information. Amniocentesis takes fluid from around the baby. CVS takes tissue from the placenta. A laboratory then looks for the specific conditions agreed during counselling.",
                    mr: "दोन्हींमध्ये बाळाची जनुकीय माहिती असलेला लहान नमुना घेतला जातो. अ‍ॅम्निओसेन्टेसिसमध्ये बाळाभोवतीचे पाणी, तर सीव्हीएसमध्ये वारेतील ऊती घेतल्या जातात. नंतर समुपदेशनात ठरलेले विकार प्रयोगशाळेत तपासले जातात.",
                    kn: "ಎರಡೂ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಮಗುವಿನ ಆನುವಂಶಿಕ ಮಾಹಿತಿಯನ್ನು ಹೊಂದಿರುವ ಸಣ್ಣ ಮಾದರಿಯನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ. ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್‌ನಲ್ಲಿ ಮಗುವಿನ ಸುತ್ತಲಿನ ದ್ರವವನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ. ಸಿವಿಎಸ್‌ನಲ್ಲಿ ಜರಾಯುವಿನ ಅಂಗಾಂಶವನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ. ನಂತರ ಪ್ರಯೋಗಾಲಯವು ಸಮಾಲೋಚನೆಯಲ್ಲಿ ಒಪ್ಪಿಕೊಂಡ ನಿರ್ದಿಷ್ಟ ಸ್ಥಿತಿಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ."
                }
            },
            {
                id: "why",
                heading: {
                    en: "Why a doctor may suggest one",
                    mr: "डॉक्टर या तपासणीचा सल्ला का देतात",
                    kn: "ವೈದ್ಯರು ಒಂದನ್ನು ಏಕೆ ಸೂಚಿಸಬಹುದು"
                },
                list: [
                    {
                        en: "A screening test shows a higher chance of a chromosomal condition",
                        mr: "स्क्रीनिंगमध्ये गुणसूत्रीय विकाराची शक्यता जास्त आल्यास",
                        kn: "ಸ್ಕ್ರೀನಿಂಗ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ವರ್ಣತಂತು ಸಂಬಂಧಿತ ಸ್ಥಿತಿಯ ಸಾಧ್ಯತೆ ಹೆಚ್ಚಾಗಿ ಕಂಡುಬಂದಾಗ"
                    },
                    {
                        en: "Both parents carry an inherited condition",
                        mr: "दोन्ही पालक आनुवंशिक विकाराचे वाहक असल्यास",
                        kn: "ಇಬ್ಬರೂ ಪೋಷಕರು ಒಂದೇ ಆನುವಂಶಿಕ ಸ್ಥಿತಿಯ ವಾಹಕರಾಗಿದ್ದಾಗ"
                    },
                    {
                        en: "A previous child had a genetic condition",
                        mr: "आधीच्या अपत्याला जनुकीय विकार असल्यास",
                        kn: "ಹಿಂದಿನ ಮಗುವಿಗೆ ಆನುವಂಶಿಕ ಸ್ಥಿತಿ ಇದ್ದಾಗ"
                    },
                    {
                        en: "An ultrasound finding needs a genetic explanation",
                        mr: "सोनोग्राफीतील निष्कर्षाचे जनुकीय कारण शोधायचे असल्यास",
                        kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಸಂಶೋಧನೆಗೆ ಆನುವಂಶಿಕ ವಿವರಣೆ ಬೇಕಾದಾಗ"
                    }
                ]
            },
            {
                id: "risk",
                heading: {
                    en: "Risks and limits",
                    mr: "जोखीम व मर्यादा",
                    kn: "ಅಪಾಯಗಳು ಮತ್ತು ಮಿತಿಗಳು"
                },
                body: {
                    en: "Both are invasive and carry a small risk of miscarriage, bleeding, leaking fluid or infection. A normal result covers only what was tested. Ask for the risk figure that applies to you before deciding. Having the test is your choice.",
                    mr: "दोन्ही तपासण्या शरीरात सुई घालून केल्या जातात; गर्भपात, रक्तस्राव, पाणी जाणे किंवा संसर्गाची थोडी जोखीम असते. सामान्य अहवाल फक्त तपासलेल्या बाबींपुरताच असतो. निर्णयापूर्वी तुमच्या बाबतीतील जोखीम विचारा. तपासणी करायची की नाही हा तुमचा निर्णय आहे.",
                    kn: "ಎರಡೂ ಪರೀಕ್ಷೆಗಳು ದೇಹದೊಳಗೆ ಪ್ರವೇಶಿಸುವ (ಇನ್‌ವೇಸಿವ್) ಪರೀಕ್ಷೆಗಳಾಗಿದ್ದು, ಗರ್ಭಸ್ರಾವ, ರಕ್ತಸ್ರಾವ, ದ್ರವ ಸೋರಿಕೆ ಅಥವಾ ಸೋಂಕಿನ ಸಣ್ಣ ಅಪಾಯವಿರುತ್ತದೆ. ಸಾಮಾನ್ಯ ಫಲಿತಾಂಶವು ಪರೀಕ್ಷಿಸಿದ ಅಂಶಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ. ನಿರ್ಧಾರ ಮಾಡುವ ಮೊದಲು ನಿಮಗೆ ಅನ್ವಯವಾಗುವ ಅಪಾಯದ ಪ್ರಮಾಣವನ್ನು ಕೇಳಿ. ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳುವುದು ನಿಮ್ಮ ಆಯ್ಕೆ."
                }
            },
            {
                id: "after",
                heading: {
                    en: "Call your doctor after the test if",
                    mr: "तपासणीनंतर डॉक्टरांना त्वरित कळवा",
                    kn: "ಪರೀಕ್ಷೆಯ ನಂತರ ಈ ಲಕ್ಷಣಗಳಿದ್ದರೆ ವೈದ್ಯರಿಗೆ ಕರೆ ಮಾಡಿ"
                },
                list: [
                    {
                        en: "You have fever or chills",
                        mr: "ताप किंवा थंडी वाजत असल्यास",
                        kn: "ಜ್ವರ ಅಥವಾ ಚಳಿ ಇದ್ದರೆ"
                    },
                    {
                        en: "There is bleeding or fluid leaking",
                        mr: "रक्तस्राव किंवा पाणी जात असल्यास",
                        kn: "ರಕ್ತಸ್ರಾವ ಅಥವಾ ದ್ರವ ಸೋರಿಕೆ ಇದ್ದರೆ"
                    },
                    {
                        en: "You have persistent or severe abdominal pain",
                        mr: "पोटात सतत किंवा तीव्र वेदना होत असल्यास",
                        kn: "ಹೊಟ್ಟೆ ನೋವು ನಿರಂತರವಾಗಿದ್ದರೆ ಅಥವಾ ತೀವ್ರವಾಗಿದ್ದರೆ"
                    }
                ]
            }
        ]
    },
    {
        slug: "thalassaemia-and-sickle-cell",
        topic: {
            en: "Inherited conditions",
            mr: "आनुवंशिक विकार",
            kn: "ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳು"
        },
        title: {
            en: "Thalassaemia and sickle cell disease",
            mr: "थॅलेसेमिया व सिकल सेल आजार",
            kn: "ಥಲಸ್ಸೀಮಿಯಾ ಮತ್ತು ಸಿಕಲ್ ಸೆಲ್ ಕಾಯಿಲೆ"
        },
        summary: {
            en: "How these blood disorders pass in families and why carrier testing matters.",
            mr: "हे रक्तविकार कुटुंबात कसे पुढे जातात आणि वाहक तपासणी का महत्त्वाची आहे.",
            kn: "ಈ ರಕ್ತ ಸಂಬಂಧಿ ಕಾಯಿಲೆಗಳು ಕುಟುಂಬಗಳಲ್ಲಿ ಹೇಗೆ ಹರಡುತ್ತವೆ ಮತ್ತು ವಾಹಕ ಪರೀಕ್ಷೆ ಏಕೆ ಮುಖ್ಯ."
        },
        visual: "inheritance",
        related: [
            "genetic-clinic",
            "chorionic-villus-biopsy",
            "amniocentesis"
        ],
        sections: [
            {
                id: "what",
                heading: {
                    en: "Two conditions of haemoglobin",
                    mr: "हिमोग्लोबिनचे दोन विकार",
                    kn: "ಹಿಮೋಗ್ಲೋಬಿನ್‌ಗೆ ಸಂಬಂಧಿಸಿದ ಎರಡು ಸ್ಥಿತಿಗಳು"
                },
                body: {
                    en: "Haemoglobin carries oxygen in red blood cells. In thalassaemia the body makes too little of it. In sickle cell disease the haemoglobin is altered, so red cells can become stiff and curved and block small blood vessels.",
                    mr: "लाल रक्तपेशींतील हिमोग्लोबिन ऑक्सिजन वाहते. थॅलेसेमियामध्ये ते कमी तयार होते. सिकल सेल आजारात हिमोग्लोबिन बदललेले असल्याने पेशी ताठर व वक्र होऊन बारीक रक्तवाहिन्या अडवू शकतात.",
                    kn: "ಹಿಮೋಗ್ಲೋಬಿನ್ ಕೆಂಪು ರಕ್ತಕಣಗಳಲ್ಲಿ ಆಮ್ಲಜನಕವನ್ನು ಸಾಗಿಸುತ್ತದೆ. ಥಲಸ್ಸೀಮಿಯಾದಲ್ಲಿ ದೇಹವು ಅದನ್ನು ಅಗತ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ ತಯಾರಿಸುತ್ತದೆ. ಸಿಕಲ್ ಸೆಲ್ ಕಾಯಿಲೆಯಲ್ಲಿ ಹಿಮೋಗ್ಲೋಬಿನ್ ಬದಲಾಗಿರುತ್ತದೆ, ಹೀಗಾಗಿ ಕೆಂಪು ಕಣಗಳು ಗಟ್ಟಿಯಾಗಿ ಬಾಗಿದ ಆಕಾರ ಪಡೆದು ಸಣ್ಣ ರಕ್ತನಾಳಗಳನ್ನು ಅಡ್ಡಗಟ್ಟಬಹುದು."
                }
            },
            {
                id: "carrier",
                heading: {
                    en: "Carriers usually feel well",
                    mr: "वाहक सहसा निरोगी असतात",
                    kn: "ವಾಹಕರು ಸಾಮಾನ್ಯವಾಗಿ ಆರೋಗ್ಯವಾಗಿಯೇ ಇರುತ್ತಾರೆ"
                },
                body: {
                    en: "A carrier has one changed gene and one usual gene. Many people do not know they are carriers until they are tested. A blood count with haemoglobin analysis is commonly used, ideally before pregnancy or early in it. Partners should be tested if one is a carrier.",
                    mr: "वाहकामध्ये एक बदललेले व एक सामान्य जनुक असते. तपासणी होईपर्यंत अनेकांना हे माहीत नसते. रक्त तपासणी व हिमोग्लोबिन विश्लेषण सहसा गर्भधारणेपूर्वी किंवा सुरुवातीला केले जाते. एक जोडीदार वाहक असल्यास दुसऱ्याचीही तपासणी करावी.",
                    kn: "ವಾಹಕರಲ್ಲಿ ಒಂದು ಬದಲಾದ ಜೀನ್ ಮತ್ತು ಒಂದು ಸಾಮಾನ್ಯ ಜೀನ್ ಇರುತ್ತದೆ. ಅನೇಕರಿಗೆ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳುವವರೆಗೆ ತಾವು ವಾಹಕರೆಂದು ತಿಳಿದಿರುವುದಿಲ್ಲ. ಹಿಮೋಗ್ಲೋಬಿನ್ ವಿಶ್ಲೇಷಣೆಯೊಂದಿಗಿನ ರಕ್ತ ಪರೀಕ್ಷೆಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ; ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲು ಅಥವಾ ಆರಂಭದಲ್ಲೇ ಮಾಡಿಸುವುದು ಉತ್ತಮ. ಒಬ್ಬರು ವಾಹಕರಾಗಿದ್ದರೆ ಸಂಗಾತಿಯನ್ನೂ ಪರೀಕ್ಷಿಸಬೇಕು."
                }
            },
            {
                id: "test",
                heading: {
                    en: "If both parents are carriers",
                    mr: "दोन्ही पालक वाहक असल्यास",
                    kn: "ಇಬ್ಬರೂ ಪೋಷಕರು ವಾಹಕರಾಗಿದ್ದರೆ"
                },
                body: {
                    en: "Genetic counselling explains the chances for each pregnancy. CVS or amniocentesis can test whether the baby has inherited the condition. Planning early leaves more time for these options.",
                    mr: "प्रत्येक गर्भावस्थेतील शक्यता जनुकीय समुपदेशनात समजावली जाते. बाळाला विकार वारशाने मिळाला आहे का हे सीव्हीएस किंवा अ‍ॅम्निओसेन्टेसिसने तपासता येते. लवकर नियोजन केल्यास या पर्यायांसाठी अधिक वेळ मिळतो.",
                    kn: "ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆಯು ಪ್ರತಿ ಗರ್ಭಾವಸ್ಥೆಗೆ ಇರುವ ಸಾಧ್ಯತೆಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ. ಮಗುವಿಗೆ ಆ ಸ್ಥಿತಿ ಬಂದಿದೆಯೇ ಎಂದು ಸಿವಿಎಸ್ ಅಥವಾ ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್ ಮೂಲಕ ಪರೀಕ್ಷಿಸಬಹುದು. ಬೇಗ ಯೋಜನೆ ಮಾಡಿದರೆ ಈ ಆಯ್ಕೆಗಳಿಗೆ ಹೆಚ್ಚಿನ ಸಮಯ ಸಿಗುತ್ತದೆ."
                }
            },
            {
                id: "care",
                heading: {
                    en: "Care for an affected person",
                    mr: "बाधित व्यक्तीची काळजी",
                    kn: "ಬಾಧಿತ ವ್ಯಕ್ತಿಗೆ ಆರೈಕೆ"
                },
                body: {
                    en: "Treatment depends on the type and severity. It may include regular transfusions, medicines to remove excess iron, hydroxyurea in sickle cell disease, infection prevention and, in selected cases, stem cell transplant. A blood specialist guides this care.",
                    mr: "उपचार प्रकार व तीव्रतेनुसार ठरतात. नियमित रक्त संक्रमण, अतिरिक्त लोह काढणारी औषधे, सिकल सेल आजारात हायड्रॉक्सीयुरिया, संसर्ग प्रतिबंध आणि निवडक प्रकरणांत स्टेम सेल प्रत्यारोपण यांचा समावेश होऊ शकतो. रक्तरोग तज्ज्ञ मार्गदर्शन करतात.",
                    kn: "ಚಿಕಿತ್ಸೆಯು ಸ್ಥಿತಿಯ ಪ್ರಕಾರ ಮತ್ತು ತೀವ್ರತೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಇದರಲ್ಲಿ ನಿಯಮಿತ ರಕ್ತ ವರ್ಗಾವಣೆ, ಹೆಚ್ಚುವರಿ ಕಬ್ಬಿಣ ಹೊರಹಾಕುವ ಔಷಧಿಗಳು, ಸಿಕಲ್ ಸೆಲ್ ಕಾಯಿಲೆಯಲ್ಲಿ ಹೈಡ್ರಾಕ್ಸಿಯೂರಿಯಾ, ಸೋಂಕು ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಸ್ಟೆಮ್ ಸೆಲ್ ಕಸಿ ಸೇರಿರಬಹುದು. ರಕ್ತರೋಗ ತಜ್ಞರು ಈ ಆರೈಕೆಯನ್ನು ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತಾರೆ."
                }
            }
        ]
    },
    {
        slug: "raised-nt-scan",
        topic: {
            en: "First trimester",
            mr: "पहिली तिमाही",
            kn: "ಮೊದಲ ತ್ರೈಮಾಸಿಕ"
        },
        title: {
            en: "A raised NT result: what it means",
            mr: "एनटी माप वाढलेले आल्यास त्याचा अर्थ",
            kn: "ಎನ್‌ಟಿ ಮೌಲ್ಯ ಹೆಚ್ಚಿದ್ದರೆ: ಇದರ ಅರ್ಥವೇನು"
        },
        summary: {
            en: "A raised measurement signals a need to look further. It is not a diagnosis.",
            mr: "वाढलेले माप पुढील तपासणीची गरज दर्शवते. ते निदान नाही.",
            kn: "ಹೆಚ್ಚಿದ ಅಳತೆಯು ಇನ್ನಷ್ಟು ಪರಿಶೀಲನೆ ಬೇಕು ಎಂಬ ಸೂಚನೆ. ಇದು ರೋಗನಿರ್ಣಯವಲ್ಲ."
        },
        visual: "nt",
        related: [
            "nt-scan-dual-marker",
            "fetal-echocardiography",
            "genetic-clinic"
        ],
        sections: [
            {
                id: "what",
                heading: {
                    en: "What is measured",
                    mr: "काय मोजले जाते",
                    kn: "ಏನನ್ನು ಅಳೆಯಲಾಗುತ್ತದೆ"
                },
                body: {
                    en: "Nuchal translucency is a thin layer of fluid at the back of the baby's neck. It is measured between 11 weeks and 13 weeks 6 days, and is read against the baby's length.",
                    mr: "बाळाच्या मानेमागील द्रवाचा पातळ थर म्हणजे न्युकल ट्रान्सल्युसन्सी. ११ आठवडे ते १३ आठवडे ६ दिवसांत त्याचे माप घेऊन बाळाच्या लांबीच्या तुलनेत पाहिले जाते.",
                    kn: "ನ್ಯೂಕಲ್ ಟ್ರಾನ್ಸ್‌ಲೂಸೆನ್ಸಿ ಎಂದರೆ ಮಗುವಿನ ಕುತ್ತಿಗೆಯ ಹಿಂಭಾಗದಲ್ಲಿರುವ ತೆಳುವಾದ ದ್ರವದ ಪದರ. ಇದನ್ನು ೧೧ ವಾರದಿಂದ ೧೩ ವಾರ ೬ ದಿನಗಳ ನಡುವೆ ಅಳೆಯಲಾಗುತ್ತದೆ ಮತ್ತು ಮಗುವಿನ ಉದ್ದಕ್ಕೆ ಹೋಲಿಸಿ ಅರ್ಥೈಸಲಾಗುತ್ತದೆ."
                }
            },
            {
                id: "means",
                heading: {
                    en: "What a higher value can be linked to",
                    mr: "जास्त माप कशाशी संबंधित असू शकते",
                    kn: "ಹೆಚ್ಚಿನ ಮೌಲ್ಯವು ಯಾವುದರ ಜೊತೆ ಸಂಬಂಧಿಸಿರಬಹುದು"
                },
                list: [
                    {
                        en: "Chromosomal conditions such as Down syndrome",
                        mr: "डाऊन सिंड्रोमसारखे गुणसूत्रीय विकार",
                        kn: "ಡೌನ್ ಸಿಂಡ್ರೋಮ್‌ನಂತಹ ವರ್ಣತಂತು ಸಂಬಂಧಿತ ಸ್ಥಿತಿಗಳು"
                    },
                    {
                        en: "Heart conditions",
                        mr: "हृदयविकार",
                        kn: "ಹೃದಯ ಸಂಬಂಧಿ ಸ್ಥಿತಿಗಳು"
                    },
                    {
                        en: "Some other structural or genetic conditions",
                        mr: "इतर काही रचनात्मक किंवा जनुकीय विकार",
                        kn: "ಇತರ ಕೆಲವು ರಚನಾತ್ಮಕ ಅಥವಾ ಆನುವಂಶಿಕ ಸ್ಥಿತಿಗಳು"
                    },
                    {
                        en: "No problem at all: many such babies are healthy, depending on the measurement and later findings",
                        mr: "कोणताही विकार नसणे: माप व पुढील निष्कर्षांनुसार अशी अनेक बाळे निरोगी असतात",
                        kn: "ಯಾವುದೇ ಸಮಸ್ಯೆ ಇಲ್ಲದಿರುವುದೂ ಸಾಧ್ಯ: ಅಳತೆ ಮತ್ತು ನಂತರದ ಸಂಶೋಧನೆಗಳನ್ನು ಅವಲಂಬಿಸಿ, ಇಂತಹ ಅನೇಕ ಮಕ್ಕಳು ಆರೋಗ್ಯವಾಗಿರುತ್ತಾರೆ"
                    }
                ]
            },
            {
                id: "next",
                heading: {
                    en: "Possible next steps",
                    mr: "पुढील संभाव्य पावले",
                    kn: "ಸಾಧ್ಯವಿರುವ ಮುಂದಿನ ಹಂತಗಳು"
                },
                list: [
                    {
                        en: "Genetic counselling",
                        mr: "जनुकीय समुपदेशन",
                        kn: "ಆನುವಂಶಿಕ ಸಮಾಲೋಚನೆ"
                    },
                    {
                        en: "Blood screening such as NIPT, which is still a screening test",
                        mr: "एनआयपीटीसारखी रक्त स्क्रीनिंग; हीसुद्धा स्क्रीनिंग तपासणीच आहे",
                        kn: "ಎನ್‌ಐಪಿಟಿಯಂತಹ ರಕ್ತ ಸ್ಕ್ರೀನಿಂಗ್; ಇದು ಕೂಡ ಸ್ಕ್ರೀನಿಂಗ್ ಪರೀಕ್ಷೆ ಮಾತ್ರ"
                    },
                    {
                        en: "CVS or amniocentesis for diagnosis",
                        mr: "निदानासाठी सीव्हीएस किंवा अ‍ॅम्निओसेन्टेसिस",
                        kn: "ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ಸಿವಿಎಸ್ ಅಥವಾ ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್"
                    },
                    {
                        en: "Detailed anomaly scan and fetal echocardiography later",
                        mr: "नंतर सविस्तर अ‍ॅनोमली स्कॅन व फिटल इकोकार्डिओग्राफी",
                        kn: "ನಂತರ ವಿವರವಾದ ಅನೋಮಲಿ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಭ್ರೂಣದ ಹೃದಯ ಪರೀಕ್ಷೆ (ಫೀಟಲ್ ಎಕೋಕಾರ್ಡಿಯೋಗ್ರಫಿ)"
                    }
                ]
            },
            {
                id: "feel",
                heading: {
                    en: "Take your questions with you",
                    mr: "तुमचे प्रश्न सोबत घेऊन या",
                    kn: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಜೊತೆಗೆ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ"
                },
                body: {
                    en: "Waiting for results can be stressful. Write down your questions, bring a family member if you wish, and ask what each test can and cannot tell you.",
                    mr: "अहवालाची वाट पाहणे तणावाचे असू शकते. प्रश्न लिहून ठेवा, हवे असल्यास कुटुंबीयांना सोबत आणा आणि प्रत्येक तपासणीतून काय समजते व काय समजत नाही ते विचारा.",
                    kn: "ಫಲಿತಾಂಶಕ್ಕಾಗಿ ಕಾಯುವುದು ಒತ್ತಡದಾಯಕವಾಗಿರಬಹುದು. ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ, ಬಯಸಿದರೆ ಕುಟುಂಬದ ಸದಸ್ಯರೊಬ್ಬರನ್ನು ಜೊತೆಗೆ ಕರೆತನ್ನಿ ಮತ್ತು ಪ್ರತಿ ಪರೀಕ್ಷೆಯು ಏನನ್ನು ಹೇಳಬಲ್ಲದು, ಏನನ್ನು ಹೇಳಲಾರದು ಎಂದು ಕೇಳಿ."
                }
            }
        ]
    },
    {
        slug: "genetic-ultrasound",
        topic: {
            en: "Second trimester",
            mr: "दुसरी तिमाही",
            kn: "ಎರಡನೇ ತ್ರೈಮಾಸಿಕ"
        },
        title: {
            en: "Genetic ultrasound explained",
            mr: "जेनेटिक सोनोग्राफी समजून घ्या",
            kn: "ಜೆನೆಟಿಕ್ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಎಂದರೇನು"
        },
        summary: {
            en: "A focused scan for signs that may suggest a genetic condition.",
            mr: "जनुकीय विकार सूचित करू शकणाऱ्या खुणांसाठी केला जाणारा विशेष स्कॅन.",
            kn: "ಆನುವಂಶಿಕ ಸ್ಥಿತಿಯನ್ನು ಸೂಚಿಸಬಹುದಾದ ಲಕ್ಷಣಗಳಿಗಾಗಿ ನಡೆಸುವ ಕೇಂದ್ರೀಕೃತ ಸ್ಕ್ಯಾನ್."
        },
        related: [
            "genetic-sonogram",
            "anomaly-scan",
            "genetic-clinic"
        ],
        sections: [
            {
                id: "what",
                heading: {
                    en: "How it differs from a routine scan",
                    mr: "नियमित स्कॅनपेक्षा वेगळेपण",
                    kn: "ಸಾಮಾನ್ಯ ಸ್ಕ್ಯಾನ್‌ಗಿಂತ ಇದು ಹೇಗೆ ಭಿನ್ನ"
                },
                body: {
                    en: "Along with the usual structures, the doctor looks for specific markers such as certain measurements of limbs and features of the heart, face or kidneys. It is commonly done between 18 and 22 weeks.",
                    mr: "नेहमीच्या अवयवरचनेसोबत हातपायांची विशिष्ट मापे आणि हृदय, चेहरा किंवा मूत्रपिंडाची वैशिष्ट्ये यांसारख्या खुणा पाहिल्या जातात. हा स्कॅन सहसा १८ ते २२ आठवड्यांत होतो.",
                    kn: "ಸಾಮಾನ್ಯ ರಚನೆಗಳ ಜೊತೆಗೆ, ವೈದ್ಯರು ಕೈಕಾಲುಗಳ ಕೆಲವು ಅಳತೆಗಳು ಮತ್ತು ಹೃದಯ, ಮುಖ ಅಥವಾ ಮೂತ್ರಪಿಂಡಗಳ ಲಕ್ಷಣಗಳಂತಹ ನಿರ್ದಿಷ್ಟ ಗುರುತುಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ. ಇದನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ೧೮ ರಿಂದ ೨೨ ವಾರಗಳ ನಡುವೆ ಮಾಡಲಾಗುತ್ತದೆ."
                }
            },
            {
                id: "who",
                heading: {
                    en: "When it may be advised",
                    mr: "सल्ला केव्हा दिला जातो",
                    kn: "ಯಾವಾಗ ಸಲಹೆ ನೀಡಬಹುದು"
                },
                list: [
                    {
                        en: "Higher maternal age",
                        mr: "आईचे वय जास्त असणे",
                        kn: "ತಾಯಿಯ ವಯಸ್ಸು ಹೆಚ್ಚಿದ್ದಾಗ"
                    },
                    {
                        en: "A higher-risk screening result",
                        mr: "स्क्रीनिंगमध्ये जास्त जोखीम",
                        kn: "ಸ್ಕ್ರೀನಿಂಗ್ ಫಲಿತಾಂಶದಲ್ಲಿ ಅಪಾಯ ಹೆಚ್ಚಾಗಿ ಕಂಡುಬಂದಾಗ"
                    },
                    {
                        en: "A genetic condition in the family or an earlier pregnancy",
                        mr: "कुटुंबात किंवा आधीच्या गर्भावस्थेत जनुकीय विकार",
                        kn: "ಕುಟುಂಬದಲ್ಲಿ ಅಥವಾ ಹಿಂದಿನ ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಆನುವಂಶಿಕ ಸ್ಥಿತಿ ಇದ್ದಾಗ"
                    }
                ]
            },
            {
                id: "limit",
                heading: {
                    en: "Important limits",
                    mr: "महत्त्वाच्या मर्यादा",
                    kn: "ಪ್ರಮುಖ ಮಿತಿಗಳು"
                },
                body: {
                    en: "A marker can be seen in a healthy baby, and a baby with a genetic condition may show no marker. The scan cannot confirm a diagnosis. It never includes disclosure of the baby's sex.",
                    mr: "निरोगी बाळातही एखादी खूण दिसू शकते आणि जनुकीय विकार असलेल्या बाळात खूण न दिसणेही शक्य आहे. या स्कॅनने निदान निश्चित होत नाही. बाळाचे लिंग कधीही सांगितले जात नाही.",
                    kn: "ಆರೋಗ್ಯವಂತ ಮಗುವಿನಲ್ಲೂ ಗುರುತು ಕಾಣಿಸಬಹುದು, ಮತ್ತು ಆನುವಂಶಿಕ ಸ್ಥಿತಿ ಇರುವ ಮಗುವಿನಲ್ಲಿ ಯಾವುದೇ ಗುರುತು ಕಾಣಿಸದೆಯೂ ಇರಬಹುದು. ಈ ಸ್ಕ್ಯಾನ್ ರೋಗನಿರ್ಣಯವನ್ನು ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಇದರಲ್ಲಿ ಮಗುವಿನ ಲಿಂಗವನ್ನು ಎಂದಿಗೂ ತಿಳಿಸಲಾಗುವುದಿಲ್ಲ."
                }
            }
        ]
    },
    {
        slug: "recurrent-pregnancy-loss",
        topic: {
            en: "Before the next pregnancy",
            mr: "पुढील गर्भधारणेपूर्वी",
            kn: "ಮುಂದಿನ ಗರ್ಭಧಾರಣೆಗೆ ಮೊದಲು"
        },
        title: {
            en: "Repeated pregnancy loss",
            mr: "वारंवार होणारा गर्भपात",
            kn: "ಪುನರಾವರ್ತಿತ ಗರ್ಭಸ್ರಾವ"
        },
        summary: {
            en: "Possible causes, the tests that may be advised, and why support matters.",
            mr: "संभाव्य कारणे, सुचवल्या जाऊ शकणाऱ्या तपासण्या आणि आधाराचे महत्त्व.",
            kn: "ಸಾಧ್ಯವಿರುವ ಕಾರಣಗಳು, ಸೂಚಿಸಬಹುದಾದ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಬೆಂಬಲ ಏಕೆ ಮುಖ್ಯ."
        },
        related: [
            "genetic-clinic",
            "gynaec-scan",
            "fetal-clinic"
        ],
        sections: [
            {
                id: "what",
                heading: {
                    en: "When to seek assessment",
                    mr: "तपासणी केव्हा करावी",
                    kn: "ಯಾವಾಗ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳಬೇಕು"
                },
                body: {
                    en: "Doctors commonly advise assessment after two or more pregnancy losses. It is not your fault, and in many couples no single cause is found.",
                    mr: "दोन किंवा अधिक गर्भपात झाल्यास डॉक्टर सहसा तपासणीचा सल्ला देतात. यात तुमचा दोष नाही आणि अनेक दाम्पत्यांत कोणतेही एक कारण सापडत नाही.",
                    kn: "ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಗರ್ಭಸ್ರಾವಗಳಾದ ನಂತರ ಮೌಲ್ಯಮಾಪನ ಮಾಡಿಸಿಕೊಳ್ಳಲು ವೈದ್ಯರು ಸಾಮಾನ್ಯವಾಗಿ ಸಲಹೆ ನೀಡುತ್ತಾರೆ. ಇದು ನಿಮ್ಮ ತಪ್ಪಲ್ಲ, ಮತ್ತು ಅನೇಕ ದಂಪತಿಗಳಲ್ಲಿ ಒಂದೇ ಕಾರಣ ಪತ್ತೆಯಾಗುವುದಿಲ್ಲ."
                }
            },
            {
                id: "causes",
                heading: {
                    en: "Possible factors",
                    mr: "संभाव्य कारणे",
                    kn: "ಸಾಧ್ಯವಿರುವ ಅಂಶಗಳು"
                },
                list: [
                    {
                        en: "Chromosome changes in the pregnancy or in a parent",
                        mr: "गर्भातील किंवा पालकातील गुणसूत्रीय बदल",
                        kn: "ಗರ್ಭದಲ್ಲಿ ಅಥವಾ ಪೋಷಕರಲ್ಲಿ ವರ್ಣತಂತು ಬದಲಾವಣೆಗಳು"
                    },
                    {
                        en: "Differences in the shape of the uterus, or fibroids",
                        mr: "गर्भाशयाच्या आकारातील फरक किंवा गाठी",
                        kn: "ಗರ್ಭಾಶಯದ ಆಕಾರದಲ್ಲಿ ವ್ಯತ್ಯಾಸ ಅಥವಾ ಫೈಬ್ರಾಯ್ಡ್‌ಗಳು"
                    },
                    {
                        en: "Thyroid disease or poorly controlled diabetes",
                        mr: "थायरॉईडचा आजार किंवा अनियंत्रित मधुमेह",
                        kn: "ಥೈರಾಯ್ಡ್ ಕಾಯಿಲೆ ಅಥವಾ ಸರಿಯಾಗಿ ನಿಯಂತ್ರಣದಲ್ಲಿಲ್ಲದ ಮಧುಮೇಹ"
                    },
                    {
                        en: "Antiphospholipid syndrome",
                        mr: "अँटीफॉस्फोलिपिड सिंड्रोम",
                        kn: "ಆಂಟಿಫಾಸ್ಫೋಲಿಪಿಡ್ ಸಿಂಡ್ರೋಮ್"
                    }
                ]
            },
            {
                id: "next",
                heading: {
                    en: "What helps",
                    mr: "काय उपयोगी ठरते",
                    kn: "ಏನು ಸಹಾಯ ಮಾಡುತ್ತದೆ"
                },
                body: {
                    en: "Treatment depends on what the tests show, so do not start medicines on your own. Plan the next pregnancy with your doctor. Counselling and family support can help with grief and worry.",
                    mr: "उपचार तपासणीच्या निष्कर्षांवर अवलंबून असतात; त्यामुळे स्वतःहून औषधे सुरू करू नका. पुढील गर्भधारणेचे नियोजन डॉक्टरांसोबत करा. दुःख व काळजीसाठी समुपदेशन आणि कुटुंबाचा आधार उपयोगी ठरतो.",
                    kn: "ಪರೀಕ್ಷೆಗಳು ತೋರಿಸುವುದರ ಮೇಲೆ ಚಿಕಿತ್ಸೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ವಂತವಾಗಿ ಔಷಧಿ ಪ್ರಾರಂಭಿಸಬೇಡಿ. ಮುಂದಿನ ಗರ್ಭಧಾರಣೆಯನ್ನು ನಿಮ್ಮ ವೈದ್ಯರೊಂದಿಗೆ ಯೋಜಿಸಿ. ಸಮಾಲೋಚನೆ ಮತ್ತು ಕುಟುಂಬದ ಬೆಂಬಲ ದುಃಖ ಮತ್ತು ಆತಂಕವನ್ನು ನಿಭಾಯಿಸಲು ನೆರವಾಗಬಹುದು."
                }
            }
        ]
    },
    {
        slug: "female-infertility",
        topic: {
            en: "Women's health",
            mr: "महिला आरोग्य",
            kn: "ಮಹಿಳೆಯರ ಆರೋಗ್ಯ"
        },
        title: {
            en: "Difficulty conceiving in women",
            mr: "महिलांमधील गर्भधारणेतील अडचण",
            kn: "ಮಹಿಳೆಯರಲ್ಲಿ ಗರ್ಭಧರಿಸಲು ಕಷ್ಟ"
        },
        summary: {
            en: "When to ask for help, common causes and how they are checked.",
            mr: "मदत केव्हा घ्यावी, सामान्य कारणे आणि त्यांची तपासणी.",
            kn: "ಯಾವಾಗ ಸಹಾಯ ಕೇಳಬೇಕು, ಸಾಮಾನ್ಯ ಕಾರಣಗಳು ಮತ್ತು ಅವುಗಳನ್ನು ಹೇಗೆ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ."
        },
        related: [
            "gynaec-scan",
            "genetic-clinic"
        ],
        sections: [
            {
                id: "when",
                heading: {
                    en: "When to consult",
                    mr: "सल्ला केव्हा घ्यावा",
                    kn: "ಯಾವಾಗ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಬೇಕು"
                },
                body: {
                    en: "Consult after 12 months of regular unprotected intercourse without pregnancy, or after 6 months if the woman is over 35. Consult earlier if periods are very irregular or there is a known condition. Causes may involve either partner or both, so both should be assessed.",
                    mr: "संरक्षणाशिवाय नियमित संबंध ठेवूनही १२ महिन्यांत गर्भधारणा न झाल्यास, किंवा महिलेचे वय ३५ पेक्षा जास्त असल्यास ६ महिन्यांनंतर सल्ला घ्या. पाळी खूप अनियमित असल्यास किंवा ज्ञात आजार असल्यास लवकर सल्ला घ्या. कारण कोणत्याही एका किंवा दोघांमध्ये असू शकते, म्हणून दोघांची तपासणी करावी.",
                    kn: "ಗರ್ಭನಿರೋಧಕ ಬಳಸದೆ ನಿಯಮಿತ ಸಂಭೋಗದ ೧೨ ತಿಂಗಳ ನಂತರವೂ ಗರ್ಭಧಾರಣೆ ಆಗದಿದ್ದರೆ, ಅಥವಾ ಮಹಿಳೆಯ ವಯಸ್ಸು ೩೫ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ೬ ತಿಂಗಳ ನಂತರ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ. ಮುಟ್ಟು ತುಂಬಾ ಅನಿಯಮಿತವಾಗಿದ್ದರೆ ಅಥವಾ ತಿಳಿದಿರುವ ಸ್ಥಿತಿ ಇದ್ದರೆ ಇನ್ನೂ ಬೇಗ ಭೇಟಿಯಾಗಿ. ಕಾರಣಗಳು ಇಬ್ಬರಲ್ಲಿ ಯಾರಲ್ಲಾದರೂ ಅಥವಾ ಇಬ್ಬರಲ್ಲೂ ಇರಬಹುದು, ಆದ್ದರಿಂದ ಇಬ್ಬರೂ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳಬೇಕು."
                }
            },
            {
                id: "causes",
                heading: {
                    en: "Common causes in women",
                    mr: "महिलांमधील सामान्य कारणे",
                    kn: "ಮಹಿಳೆಯರಲ್ಲಿ ಸಾಮಾನ್ಯ ಕಾರಣಗಳು"
                },
                list: [
                    {
                        en: "Irregular ovulation, including polycystic ovary syndrome",
                        mr: "पीसीओएससह अनियमित बीजोत्सर्जन",
                        kn: "ಪಾಲಿಸಿಸ್ಟಿಕ್ ಓವರಿ ಸಿಂಡ್ರೋಮ್ ಸೇರಿದಂತೆ ಅನಿಯಮಿತ ಅಂಡೋತ್ಪತ್ತಿ"
                    },
                    {
                        en: "Thyroid disorders",
                        mr: "थायरॉईडचे विकार",
                        kn: "ಥೈರಾಯ್ಡ್ ಸಮಸ್ಯೆಗಳು"
                    },
                    {
                        en: "Blocked or damaged fallopian tubes",
                        mr: "बंद किंवा इजा झालेल्या गर्भनलिका",
                        kn: "ಫಲೋಪಿಯನ್ ನಾಳಗಳಲ್ಲಿ ಅಡಚಣೆ ಅಥವಾ ಹಾನಿ"
                    },
                    {
                        en: "Endometriosis, fibroids or polyps",
                        mr: "एंडोमेट्रिओसिस, गाठी किंवा पॉलिप",
                        kn: "ಎಂಡೋಮೆಟ್ರಿಯೋಸಿಸ್, ಫೈಬ್ರಾಯ್ಡ್‌ಗಳು ಅಥವಾ ಪಾಲಿಪ್‌ಗಳು"
                    },
                    {
                        en: "Age-related decline in egg number and quality",
                        mr: "वयानुसार बीजांची संख्या व गुणवत्ता कमी होणे",
                        kn: "ವಯಸ್ಸಿನೊಂದಿಗೆ ಅಂಡಾಣುಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಕಡಿಮೆಯಾಗುವುದು"
                    }
                ]
            },
            {
                id: "tests",
                heading: {
                    en: "How it is checked",
                    mr: "तपासणी कशी होते",
                    kn: "ಹೇಗೆ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ"
                },
                body: {
                    en: "Assessment may include history, hormone blood tests, ultrasound, a tube patency test and, in selected cases, laparoscopy. Treatment is chosen according to the cause.",
                    mr: "तपासणीत पूर्वइतिहास, हार्मोन रक्त तपासण्या, सोनोग्राफी, गर्भनलिका तपासणी आणि निवडक प्रकरणांत लॅप्रोस्कोपी यांचा समावेश होऊ शकतो. कारणानुसार उपचार ठरतात.",
                    kn: "ಮೌಲ್ಯಮಾಪನದಲ್ಲಿ ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ, ಹಾರ್ಮೋನ್ ರಕ್ತ ಪರೀಕ್ಷೆಗಳು, ಅಲ್ಟ್ರಾಸೌಂಡ್, ನಾಳಗಳ ತೆರೆದಿರುವಿಕೆಯ ಪರೀಕ್ಷೆ ಮತ್ತು ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಲ್ಯಾಪರೋಸ್ಕೋಪಿ ಸೇರಿರಬಹುದು. ಕಾರಣಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಚಿಕಿತ್ಸೆಯನ್ನು ಆರಿಸಲಾಗುತ್ತದೆ."
                }
            }
        ]
    }
];
const getArticle = (slug)=>articles.find((a)=>a.slug === slug);
const library = {
    seo: {
        title: {
            en: "Pregnancy & Genetics Health Library",
            mr: "गर्भावस्था व जनुकीय आरोग्य माहिती",
            kn: "ಗರ್ಭಾವಸ್ಥೆ ಮತ್ತು ಜೆನೆಟಿಕ್ಸ್ ಆರೋಗ್ಯ ಗ್ರಂಥಾಲಯ"
        },
        description: {
            en: "Plain-language articles on amniocentesis, CVS, thalassaemia, sickle cell disease, NT scan, pregnancy loss and infertility.",
            mr: "अ‍ॅम्निओसेन्टेसिस, सीव्हीएस, थॅलेसेमिया, सिकल सेल, एनटी स्कॅन, गर्भपात व वंध्यत्व यांवरील सोप्या भाषेतील लेख.",
            kn: "ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್, ಸಿವಿಎಸ್, ಥಲಸ್ಸೀಮಿಯಾ, ಸಿಕಲ್ ಸೆಲ್ ಕಾಯಿಲೆ, ಎನ್‌ಟಿ ಸ್ಕ್ಯಾನ್, ಗರ್ಭಸ್ರಾವ ಮತ್ತು ಬಂಜೆತನದ ಬಗ್ಗೆ ಸರಳ ಭಾಷೆಯ ಲೇಖನಗಳು."
        }
    },
    title: {
        en: "Health library",
        mr: "आरोग्य माहिती",
        kn: "ಆರೋಗ್ಯ ಗ್ರಂಥಾಲಯ"
    },
    intro: {
        en: "Plain-language reading for public awareness.",
        mr: "जनजागृतीसाठी सोप्या भाषेतील माहिती.",
        kn: "ಸಾರ್ವಜನಿಕ ಜಾಗೃತಿಗಾಗಿ ಸರಳ ಭಾಷೆಯ ಓದು."
    },
    read: {
        en: "Read article",
        mr: "लेख वाचा",
        kn: "ಲೇಖನ ಓದಿ"
    },
    inThis: {
        en: "In this article",
        mr: "या लेखात",
        kn: "ಈ ಲೇಖನದಲ್ಲಿ"
    },
    related: {
        en: "Related information",
        mr: "संबंधित माहिती",
        kn: "ಸಂಬಂಧಿತ ಮಾಹಿತಿ"
    },
    education: {
        en: "Educational information only. Speak to a qualified doctor about your own situation.",
        mr: "ही केवळ शैक्षणिक माहिती आहे. तुमच्या परिस्थितीविषयी पात्र डॉक्टरांशी बोला.",
        kn: "ಇದು ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ಮಾತ್ರ. ನಿಮ್ಮ ಸ್ವಂತ ಪರಿಸ್ಥಿತಿಯ ಬಗ್ಗೆ ಅರ್ಹ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ."
    }
};
const visuals = {
    compare: {
        title: {
            en: "Side by side",
            mr: "तुलना",
            kn: "ಅಕ್ಕಪಕ್ಕ ಹೋಲಿಕೆ"
        },
        columns: [
            {
                en: "Point",
                mr: "मुद्दा",
                kn: "ವಿಷಯ"
            },
            {
                en: "CVS",
                mr: "सीव्हीएस",
                kn: "ಸಿವಿಎಸ್"
            },
            {
                en: "Amniocentesis",
                mr: "अ‍ॅम्निओसेन्टेसिस",
                kn: "ಆಮ್ನಿಯೋಸೆಂಟೆಸಿಸ್"
            }
        ],
        rows: [
            {
                id: "when",
                cells: [
                    {
                        en: "Usual timing",
                        mr: "सहसा वेळ",
                        kn: "ಸಾಮಾನ್ಯ ಸಮಯ"
                    },
                    {
                        en: "About 11–14 weeks",
                        mr: "सुमारे ११–१४ आठवडे",
                        kn: "ಸುಮಾರು ೧೧–೧೪ ವಾರಗಳು"
                    },
                    {
                        en: "From about 15–16 weeks",
                        mr: "सुमारे १५–१६ आठवड्यांनंतर",
                        kn: "ಸುಮಾರು ೧೫–೧೬ ವಾರಗಳಿಂದ"
                    }
                ]
            },
            {
                id: "sample",
                cells: [
                    {
                        en: "Sample",
                        mr: "नमुना",
                        kn: "ಮಾದರಿ"
                    },
                    {
                        en: "Placental tissue",
                        mr: "वारेतील ऊती",
                        kn: "ಜರಾಯುವಿನ ಅಂಗಾಂಶ"
                    },
                    {
                        en: "Amniotic fluid",
                        mr: "गर्भजल",
                        kn: "ಆಮ್ನಿಯೋಟಿಕ್ ದ್ರವ"
                    }
                ]
            },
            {
                id: "route",
                cells: [
                    {
                        en: "Route",
                        mr: "मार्ग",
                        kn: "ವಿಧಾನ"
                    },
                    {
                        en: "Through abdomen or cervix",
                        mr: "पोटातून किंवा गर्भाशयमुखातून",
                        kn: "ಹೊಟ್ಟೆ ಅಥವಾ ಗರ್ಭಕಂಠದ ಮೂಲಕ"
                    },
                    {
                        en: "Through abdomen",
                        mr: "पोटातून",
                        kn: "ಹೊಟ್ಟೆಯ ಮೂಲಕ"
                    }
                ]
            }
        ]
    },
    inheritance: {
        title: {
            en: "Chance in each pregnancy when both parents are carriers",
            mr: "दोन्ही पालक वाहक असल्यास प्रत्येक गर्भावस्थेतील शक्यता",
            kn: "ಇಬ್ಬರೂ ಪೋಷಕರು ವಾಹಕರಾಗಿದ್ದಾಗ ಪ್ರತಿ ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿರುವ ಸಾಧ್ಯತೆ"
        },
        parts: [
            {
                id: "none",
                value: {
                    en: "25%",
                    mr: "२५%",
                    kn: "೨೫%"
                },
                label: {
                    en: "Does not inherit the changed gene",
                    mr: "बदललेले जनुक मिळत नाही",
                    kn: "ಬದಲಾದ ಜೀನ್ ಬರುವುದಿಲ್ಲ"
                }
            },
            {
                id: "carrier",
                value: {
                    en: "50%",
                    mr: "५०%",
                    kn: "೫೦%"
                },
                label: {
                    en: "Carrier, usually well",
                    mr: "वाहक, सहसा निरोगी",
                    kn: "ವಾಹಕ, ಸಾಮಾನ್ಯವಾಗಿ ಆರೋಗ್ಯವಾಗಿರುತ್ತಾರೆ"
                }
            },
            {
                id: "affected",
                value: {
                    en: "25%",
                    mr: "२५%",
                    kn: "೨೫%"
                },
                label: {
                    en: "Inherits the condition",
                    mr: "विकार वारशाने मिळतो",
                    kn: "ಆ ಸ್ಥಿತಿ ಬರುತ್ತದೆ"
                }
            }
        ]
    },
    nt: {
        title: {
            en: "How an NT value is commonly read",
            mr: "एनटी माप सहसा कसे समजले जाते",
            kn: "ಎನ್‌ಟಿ ಮೌಲ್ಯವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಹೇಗೆ ಅರ್ಥೈಸಲಾಗುತ್ತದೆ"
        },
        parts: [
            {
                id: "low",
                value: {
                    en: "Below 2.5 mm",
                    mr: "२.५ मिमी पेक्षा कमी",
                    kn: "೨.೫ ಮಿಮೀಗಿಂತ ಕಡಿಮೆ"
                },
                label: {
                    en: "Usually within the expected range",
                    mr: "सहसा अपेक्षित मर्यादेत",
                    kn: "ಸಾಮಾನ್ಯವಾಗಿ ನಿರೀಕ್ಷಿತ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುತ್ತದೆ"
                }
            },
            {
                id: "mid",
                value: {
                    en: "2.5–3.5 mm",
                    mr: "२.५–३.५ मिमी",
                    kn: "೨.೫–೩.೫ ಮಿಮೀ"
                },
                label: {
                    en: "Borderline: read with length and blood tests",
                    mr: "सीमारेषेवर: लांबी व रक्त तपासणीसह विचार",
                    kn: "ಗಡಿಯಲ್ಲಿದೆ: ಉದ್ದ ಮತ್ತು ರಕ್ತ ಪರೀಕ್ಷೆಗಳೊಂದಿಗೆ ಸೇರಿಸಿ ಅರ್ಥೈಸಲಾಗುತ್ತದೆ"
                }
            },
            {
                id: "high",
                value: {
                    en: "Above 3.5 mm",
                    mr: "३.५ मिमी पेक्षा जास्त",
                    kn: "೩.೫ ಮಿಮೀಗಿಂತ ಹೆಚ್ಚು"
                },
                label: {
                    en: "Raised: further testing is usually discussed",
                    mr: "वाढलेले: सहसा पुढील तपासणीवर चर्चा",
                    kn: "ಹೆಚ್ಚಾಗಿದೆ: ಹೆಚ್ಚಿನ ಪರೀಕ್ಷೆಗಳ ಬಗ್ಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ"
                }
            }
        ],
        note: {
            en: "Cut-offs vary with the baby's length. Only your doctor can interpret your report.",
            mr: "बाळाच्या लांबीनुसार मर्यादा बदलतात. तुमच्या अहवालाचा अर्थ फक्त डॉक्टर सांगू शकतात.",
            kn: "ಮಿತಿಗಳು ಮಗುವಿನ ಉದ್ದಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತವೆ. ನಿಮ್ಮ ವರದಿಯನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ಮಾತ್ರ ಅರ್ಥೈಸಬಲ್ಲರು."
        }
    }
};
}),"[project]/src/lib/locale.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getLocale",
    ()=>getLocale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-rsc] (ecmascript)");
;
;
async function getLocale(params) {
    const { locale } = await params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLocale"])(locale)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return locale;
}
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/[locale]/health-library/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[locale]/health-library/page.tsx [app-rsc] (ecmascript)"));
}),"[project]/src/app/apple-icon.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/apple-icon.1n3ss8f_qg4ad.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/src/app/icon.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.0w61wo27432qx.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1r-5l1_ri_g98._.js.map