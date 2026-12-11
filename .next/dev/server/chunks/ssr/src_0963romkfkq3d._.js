(()=>{"use strict";module.exports=["[project]/src/components/gallery/PhotoGallery.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PhotoGallery",
    ()=>PhotoGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content/gallery.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/config.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function PhotoGallery({ locale }) {
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const photos = filter === "all" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gallery"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gallery"].filter((p)=>p.category === filter);
    const count = (id)=>id === "all" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gallery"].length : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gallery"].filter((p)=>p.category === id).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "group",
                "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].filter, locale),
                className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0",
                children: [
                    {
                        id: "all",
                        title: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].all
                    },
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryCategories"]
                ].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-pressed": filter === c.id,
                        onClick: ()=>setFilter(c.id),
                        className: `shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${filter === c.id ? "bg-gradient-to-r from-rose to-[#d81b60] text-white shadow-lg shadow-rose/30" : "border border-ink/15 bg-white text-ink hover:border-ink"}`,
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(c.title, locale),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "opacity-70",
                                children: [
                                    "· ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(count(c.id), locale)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 26,
                                columnNumber: 34
                            }, this)
                        ]
                    }, c.id, true, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "mt-10 grid grid-flow-dense auto-rows-[8.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 md:grid-cols-3 lg:auto-rows-[14rem] lg:grid-cols-4",
                children: photos.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: `gal-item row-span-2 ${p.width > p.height ? "col-span-2" : ""}`,
                        style: {
                            animationDelay: `${Math.min(i, 12) * 40}ms`
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>setIndex(i),
                            "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fill"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].open, locale), {
                                caption: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(p.caption, locale)
                            }),
                            className: "group relative block size-full overflow-hidden rounded-3xl bg-lilac focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-rose",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["photoSrc"])(p.id),
                                    alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(p.caption, locale),
                                    fill: true,
                                    sizes: p.width > p.height ? "(min-width: 1024px) 640px, (min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 320px, (min-width: 768px) 33vw, 50vw",
                                    className: "object-cover transition duration-700 group-hover:scale-105"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                    lineNumber: 40,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent opacity-0 [@media(hover:none)]:opacity-100 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                    lineNumber: 47,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute inset-x-0 bottom-0 translate-y-2 p-4 sm:p-5 text-left text-white opacity-0 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-xs font-bold uppercase tracking-wide text-[#ff8fb8]",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryCategories"].find((c)=>c.id === p.category).title, locale)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                            lineNumber: 49,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mt-1 block font-display text-base font-semibold sm:text-lg",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(p.caption, locale)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                            lineNumber: 50,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                    lineNumber: 48,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "absolute right-4 top-4 grid size-10 scale-75 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:scale-100 group-hover:opacity-100",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 24 24",
                                        className: "size-5",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                            lineNumber: 53,
                                            columnNumber: 133
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                        lineNumber: 53,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                    lineNumber: 52,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                            lineNumber: 34,
                            columnNumber: 13
                        }, this)
                    }, p.id, false, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            index !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Lightbox, {
                locale: locale,
                photos: photos,
                index: index,
                onChange: setIndex,
                onClose: ()=>setIndex(null)
            }, void 0, false, {
                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                lineNumber: 60,
                columnNumber: 26
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
function Lightbox({ locale, photos, index, onChange, onClose }) {
    const p = photos[index];
    const closeBtn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const touchX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((step)=>onChange((index + step + photos.length) % photos.length), [
        index,
        onChange,
        photos.length
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const opener = document.activeElement;
        closeBtn.current?.focus();
        const overflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return ()=>{
            document.body.style.overflow = overflow;
            opener?.focus();
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onKey = (e)=>{
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowRight") go(1);
            else if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        return ()=>window.removeEventListener("keydown", onKey);
    }, [
        go,
        onClose
    ]);
    const arrow = "grid size-12 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-ink";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(p.caption, locale),
        className: "gal-fade fixed inset-0 z-[60] flex flex-col bg-[#150f26]/95 backdrop-blur-md",
        onClick: (e)=>e.target === e.currentTarget && onClose(),
        onTouchStart: (e)=>touchX.current = e.touches[0].clientX,
        onTouchEnd: (e)=>{
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-4 p-4 text-white sm:p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-bold text-white/70",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(index + 1, locale),
                            " / ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["num"])(photos.length, locale)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: closeBtn,
                        type: "button",
                        onClick: onClose,
                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].close, locale),
                        className: arrow,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            className: "size-5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M6 6l12 12M18 6L6 18"
                            }, void 0, false, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 112,
                                columnNumber: 146
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                            lineNumber: 112,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 111,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-h-0 grow items-center justify-center gap-3 px-3 sm:gap-6 sm:px-6",
                onClick: (e)=>e.target === e.currentTarget && onClose(),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>go(-1),
                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].prev, locale),
                        className: `${arrow} hidden sm:grid`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            className: "size-5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M15 6l-6 6 6 6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 117,
                                columnNumber: 146
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        className: "gal-zoom flex h-full min-h-0 max-w-5xl flex-col items-center justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["photoSrc"])(p.id),
                                alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(p.caption, locale),
                                width: p.width,
                                height: p.height,
                                sizes: "(min-width: 1024px) 1024px, 100vw",
                                className: "max-h-[calc(100svh-11rem)] w-auto rounded-2xl object-contain shadow-2xl",
                                priority: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                className: "mt-4 text-center font-display text-lg font-semibold text-white sm:text-xl",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(p.caption, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this)
                        ]
                    }, p.id, true, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>go(1),
                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].next, locale),
                        className: `${arrow} hidden sm:grid`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            className: "size-5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M9 6l6 6-6 6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 132,
                                columnNumber: 146
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-center gap-3 p-4 sm:hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>go(-1),
                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].prev, locale),
                        className: arrow,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            className: "size-5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M15 6l-6 6 6 6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 137,
                                columnNumber: 146
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>go(1),
                        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["t"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2f$gallery$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["galleryText"].next, locale),
                        className: arrow,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            className: "size-5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M9 6l6 6-6 6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                                lineNumber: 140,
                                columnNumber: 146
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/gallery/PhotoGallery.tsx",
        lineNumber: 95,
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
}),"[project]/src/content/gallery.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "gallery",
    ()=>gallery,
    "galleryCategories",
    ()=>galleryCategories,
    "galleryText",
    ()=>galleryText,
    "homeGalleryIds",
    ()=>homeGalleryIds,
    "photo",
    ()=>photo,
    "photoSrc",
    ()=>photoSrc
]);
const galleryText = {
    title: {
        en: "Gallery",
        mr: "छायाचित्रे",
        kn: "ಚಿತ್ರಸಂಪುಟ"
    },
    seoTitle: {
        en: "Photo gallery of the centre",
        mr: "केंद्राची छायाचित्रे",
        kn: "ಕೇಂದ್ರದ ಚಿತ್ರಸಂಪುಟ"
    },
    intro: {
        en: "A look inside Latur Fetal Medicine Centre: the building, the reception and waiting area, the consultation and scan rooms, and the team who will greet you.",
        mr: "लातूर फिटल मेडिसिन सेन्टरची एक झलक: इमारत, स्वागत कक्ष व प्रतीक्षा कक्ष, सल्ला व स्कॅन कक्ष आणि तुमचे स्वागत करणारी आमची टीम.",
        kn: "ಲಾತೂರ್ ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್‌ನ ಒಳನೋಟ: ಕಟ್ಟಡ, ಸ್ವಾಗತ ಮತ್ತು ಕಾಯುವ ಸ್ಥಳ, ಸಮಾಲೋಚನೆ ಮತ್ತು ಸ್ಕ್ಯಾನ್ ಕೊಠಡಿಗಳು ಹಾಗೂ ನಿಮ್ಮನ್ನು ಸ್ವಾಗತಿಸುವ ತಂಡ."
    },
    homeTitle: {
        en: "Inside our centre",
        mr: "आमच्या केंद्रात एक फेरफटका",
        kn: "ನಮ್ಮ ಕೇಂದ್ರದ ಒಳಗೆ"
    },
    homeBody: {
        en: "Clean, calm rooms designed so that you feel at ease from the moment you walk in.",
        mr: "स्वच्छ व शांत कक्ष, जेणेकरून आत आल्या क्षणापासून तुम्हाला निश्चिंत वाटेल.",
        kn: "ಒಳಗೆ ಕಾಲಿಟ್ಟ ಕ್ಷಣದಿಂದಲೇ ನೀವು ನಿರಾಳವಾಗಿರುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಿದ ಸ್ವಚ್ಛ, ಶಾಂತ ಕೊಠಡಿಗಳು."
    },
    viewAll: {
        en: "View full gallery",
        mr: "सर्व छायाचित्रे पहा",
        kn: "ಎಲ್ಲ ಚಿತ್ರಗಳನ್ನು ನೋಡಿ"
    },
    all: {
        en: "All",
        mr: "सर्व",
        kn: "ಎಲ್ಲ"
    },
    photos: {
        en: "{n} photos",
        mr: "{n} छायाचित्रे",
        kn: "{n} ಚಿತ್ರಗಳು"
    },
    open: {
        en: "Open photo: {caption}",
        mr: "छायाचित्र उघडा: {caption}",
        kn: "ಚಿತ್ರ ತೆರೆಯಿರಿ: {caption}"
    },
    close: {
        en: "Close",
        mr: "बंद करा",
        kn: "ಮುಚ್ಚಿ"
    },
    prev: {
        en: "Previous photo",
        mr: "मागील छायाचित्र",
        kn: "ಹಿಂದಿನ ಚಿತ್ರ"
    },
    next: {
        en: "Next photo",
        mr: "पुढील छायाचित्र",
        kn: "ಮುಂದಿನ ಚಿತ್ರ"
    },
    filter: {
        en: "Filter photos",
        mr: "छायाचित्रे निवडा",
        kn: "ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ"
    },
    aboutTitle: {
        en: "A calm space for every visit",
        mr: "प्रत्येक भेटीसाठी शांत वातावरण",
        kn: "ಪ್ರತಿ ಭೇಟಿಗೂ ಶಾಂತ ವಾತಾವರಣ"
    },
    aboutBody: {
        en: "From the front desk to the scan room, every space at the centre is kept clean, private and comfortable for mothers and families.",
        mr: "स्वागत कक्षापासून स्कॅन कक्षापर्यंत, केंद्रातील प्रत्येक जागा माता व कुटुंबियांसाठी स्वच्छ, खाजगी व आरामदायी ठेवली जाते.",
        kn: "ಸ್ವಾಗತ ಮೇಜಿನಿಂದ ಸ್ಕ್ಯಾನ್ ಕೊಠಡಿಯವರೆಗೆ, ಕೇಂದ್ರದ ಪ್ರತಿಯೊಂದು ಸ್ಥಳವನ್ನೂ ತಾಯಂದಿರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗಾಗಿ ಸ್ವಚ್ಛ, ಖಾಸಗಿ ಮತ್ತು ಆರಾಮದಾಯಕವಾಗಿ ಇರಿಸಲಾಗಿದೆ."
    },
    findUsPhoto: {
        en: "Look for this entrance and signboard",
        mr: "हे प्रवेशद्वार व फलक शोधा",
        kn: "ಈ ಪ್ರವೇಶದ್ವಾರ ಮತ್ತು ನಾಮಫಲಕವನ್ನು ಗುರುತಿಸಿ"
    }
};
const galleryCategories = [
    {
        id: "building",
        title: {
            en: "Our building",
            mr: "आमची इमारत",
            kn: "ನಮ್ಮ ಕಟ್ಟಡ"
        }
    },
    {
        id: "reception",
        title: {
            en: "Reception & waiting",
            mr: "स्वागत व प्रतीक्षा कक्ष",
            kn: "ಸ್ವಾಗತ ಮತ್ತು ಕಾಯುವ ಸ್ಥಳ"
        }
    },
    {
        id: "consult",
        title: {
            en: "Consultation rooms",
            mr: "सल्ला कक्ष",
            kn: "ಸಮಾಲೋಚನಾ ಕೊಠಡಿಗಳು"
        }
    },
    {
        id: "scan",
        title: {
            en: "Scan & examination",
            mr: "स्कॅन व तपासणी कक्ष",
            kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಪರೀಕ್ಷಾ ಕೊಠಡಿ"
        }
    },
    {
        id: "care",
        title: {
            en: "Pharmacy & team",
            mr: "औषधालय व टीम",
            kn: "ಔಷಧಾಲಯ ಮತ್ತು ತಂಡ"
        }
    }
];
const P = 1067;
const W = 1600;
const tall = {
    width: P,
    height: W
};
const wide = {
    width: W,
    height: P
};
const gallery = [
    // Building
    {
        id: "building-front",
        category: "building",
        ...tall,
        caption: {
            en: "The centre's building",
            mr: "केंद्राची इमारत",
            kn: "ಕೇಂದ್ರದ ಕಟ್ಟಡ"
        }
    },
    {
        id: "building-entrance",
        category: "building",
        ...tall,
        caption: {
            en: "Main entrance",
            mr: "मुख्य प्रवेशद्वार",
            kn: "ಮುಖ್ಯ ಪ್ರವೇಶದ್ವಾರ"
        }
    },
    {
        id: "building-signboard",
        category: "building",
        ...tall,
        caption: {
            en: "Signboard at the gate",
            mr: "प्रवेशद्वारावरील फलक",
            kn: "ದ್ವಾರದಲ್ಲಿನ ನಾಮಫಲಕ"
        }
    },
    {
        id: "building-street",
        category: "building",
        ...tall,
        caption: {
            en: "View from the street",
            mr: "रस्त्यावरून दिसणारे दृश्य",
            kn: "ರಸ್ತೆಯಿಂದ ಕಾಣುವ ನೋಟ"
        }
    },
    {
        id: "entrance-staircase",
        category: "building",
        ...tall,
        caption: {
            en: "Staircase to the centre",
            mr: "केंद्राकडे जाणारा जिना",
            kn: "ಕೇಂದ್ರಕ್ಕೆ ಹೋಗುವ ಮೆಟ್ಟಿಲು"
        }
    },
    {
        id: "clinic-entry",
        category: "building",
        ...tall,
        caption: {
            en: "Entry to the centre",
            mr: "केंद्राचे प्रवेशद्वार",
            kn: "ಕೇಂದ್ರದ ಪ್ರವೇಶ"
        }
    },
    // Reception and waiting
    {
        id: "reception-desk",
        category: "reception",
        ...wide,
        caption: {
            en: "Reception desk",
            mr: "स्वागत कक्ष",
            kn: "ಸ್ವಾಗತ ಮೇಜು"
        }
    },
    {
        id: "reception-wide",
        category: "reception",
        ...wide,
        caption: {
            en: "Reception and enquiry",
            mr: "स्वागत व चौकशी",
            kn: "ಸ್ವಾಗತ ಮತ್ತು ವಿಚಾರಣೆ"
        }
    },
    {
        id: "front-desk",
        category: "reception",
        ...tall,
        caption: {
            en: "Front desk",
            mr: "नोंदणी कक्ष",
            kn: "ನೋಂದಣಿ ಮೇಜು"
        }
    },
    {
        id: "waiting-area",
        category: "reception",
        ...wide,
        caption: {
            en: "Waiting area",
            mr: "प्रतीक्षा कक्ष",
            kn: "ಕಾಯುವ ಸ್ಥಳ"
        }
    },
    {
        id: "waiting-lounge",
        category: "reception",
        ...wide,
        caption: {
            en: "Waiting lounge",
            mr: "प्रतीक्षा दालन",
            kn: "ಕಾಯುವ ಕೋಣೆ"
        }
    },
    {
        id: "waiting-bench",
        category: "reception",
        ...wide,
        caption: {
            en: "Seating for families",
            mr: "कुटुंबियांसाठी बैठक व्यवस्था",
            kn: "ಕುಟುಂಬಗಳಿಗೆ ಆಸನ ವ್ಯವಸ್ಥೆ"
        }
    },
    {
        id: "logo-glass",
        category: "reception",
        ...tall,
        caption: {
            en: "Our emblem: care begins before birth",
            mr: "आमचे बोधचिन्ह: काळजी जन्मापूर्वीच सुरू होते",
            kn: "ನಮ್ಮ ಲಾಂಛನ: ಆರೈಕೆ ಜನನಕ್ಕೂ ಮುನ್ನವೇ ಆರಂಭ"
        }
    },
    {
        id: "corridor",
        category: "reception",
        ...tall,
        caption: {
            en: "Corridor to the rooms",
            mr: "कक्षांकडे जाणारा मार्ग",
            kn: "ಕೊಠಡಿಗಳಿಗೆ ಹೋಗುವ ಹಜಾರ"
        }
    },
    {
        id: "corridor-long",
        category: "reception",
        ...tall,
        caption: {
            en: "Bright, wide corridor",
            mr: "प्रशस्त व प्रकाशमान मार्ग",
            kn: "ವಿಶಾಲ, ಬೆಳಕಿನ ಹಜಾರ"
        }
    },
    {
        id: "shrine-niche",
        category: "reception",
        ...tall,
        caption: {
            en: "Shrine at the entrance",
            mr: "प्रवेशाजवळील देवघर",
            kn: "ಪ್ರವೇಶದ ಬಳಿಯ ದೇವರ ಗೂಡು"
        }
    },
    // Consultation
    {
        id: "doctor-cabin",
        category: "consult",
        ...tall,
        caption: {
            en: "Doctor's consultation cabin",
            mr: "डॉक्टरांचा सल्ला कक्ष",
            kn: "ವೈದ್ಯರ ಸಮಾಲೋಚನಾ ಕೊಠಡಿ"
        }
    },
    {
        id: "doctor-room-door",
        category: "consult",
        ...tall,
        caption: {
            en: "Consultant's room",
            mr: "तज्ज्ञांचा कक्ष",
            kn: "ತಜ್ಞರ ಕೊಠಡಿ"
        }
    },
    {
        id: "doctor-nameplate",
        category: "consult",
        ...wide,
        caption: {
            en: "Dr. Padmavati Biyani, Fetal Medicine Consultant",
            mr: "डॉ. पद्मावती बियाणी, फिटल मेडिसिन तज्ज्ञ",
            kn: "ಡಾ. ಪದ್ಮಾವತಿ ಬಿಯಾನಿ, ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ತಜ್ಞೆ"
        }
    },
    {
        id: "counselling-lounge",
        category: "consult",
        ...tall,
        caption: {
            en: "Counselling lounge",
            mr: "समुपदेशन दालन",
            kn: "ಆಪ್ತಸಲಹಾ ಕೋಣೆ"
        }
    },
    {
        id: "counselling-room",
        category: "consult",
        ...tall,
        caption: {
            en: "Counselling room",
            mr: "समुपदेशन कक्ष",
            kn: "ಆಪ್ತಸಲಹಾ ಕೊಠಡಿ"
        }
    },
    {
        id: "counselling-desk",
        category: "consult",
        ...tall,
        caption: {
            en: "Consultation desk",
            mr: "सल्ला टेबल",
            kn: "ಸಮಾಲೋಚನಾ ಮೇಜು"
        }
    },
    {
        id: "counselling-seating",
        category: "consult",
        ...tall,
        caption: {
            en: "Seating for couples",
            mr: "जोडप्यांसाठी बैठक",
            kn: "ದಂಪತಿಗಳಿಗೆ ಆಸನ"
        }
    },
    {
        id: "counselling-view",
        category: "consult",
        ...tall,
        caption: {
            en: "A private, quiet room",
            mr: "खाजगी व शांत कक्ष",
            kn: "ಖಾಸಗಿ, ಶಾಂತ ಕೊಠಡಿ"
        }
    },
    // Scan and examination
    {
        id: "ultrasound-room",
        category: "scan",
        ...tall,
        caption: {
            en: "Ultrasound scan room",
            mr: "सोनोग्राफी कक्ष",
            kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಸ್ಕ್ಯಾನ್ ಕೊಠಡಿ"
        }
    },
    {
        id: "ultrasound-room-door",
        category: "scan",
        ...tall,
        caption: {
            en: "Ultrasound room entrance",
            mr: "सोनोग्राफी कक्षाचे प्रवेशद्वार",
            kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್ ಕೊಠಡಿಯ ಪ್ರವೇಶ"
        }
    },
    {
        id: "scan-workstation",
        category: "scan",
        ...tall,
        caption: {
            en: "Reporting workstation",
            mr: "अहवाल तयार करण्याची जागा",
            kn: "ವರದಿ ತಯಾರಿಕಾ ಸ್ಥಳ"
        }
    },
    {
        id: "scan-room-wide",
        category: "scan",
        ...tall,
        caption: {
            en: "Scan and reporting room",
            mr: "स्कॅन व अहवाल कक्ष",
            kn: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ವರದಿ ಕೊಠಡಿ"
        }
    },
    {
        id: "examination-room",
        category: "scan",
        ...tall,
        caption: {
            en: "Examination room",
            mr: "तपासणी कक्ष",
            kn: "ಪರೀಕ್ಷಾ ಕೊಠಡಿ"
        }
    },
    {
        id: "examination-bed",
        category: "scan",
        ...tall,
        caption: {
            en: "Examination bed",
            mr: "तपासणीचा बेड",
            kn: "ಪರೀಕ್ಷಾ ಹಾಸಿಗೆ"
        }
    },
    {
        id: "procedure-room",
        category: "scan",
        ...tall,
        caption: {
            en: "Procedure room",
            mr: "प्रक्रिया कक्ष",
            kn: "ಪ್ರಕ್ರಿಯಾ ಕೊಠಡಿ"
        }
    },
    {
        id: "recovery-room",
        category: "scan",
        ...tall,
        caption: {
            en: "Rest and recovery room",
            mr: "विश्रांती कक्ष",
            kn: "ವಿಶ್ರಾಂತಿ ಕೊಠಡಿ"
        }
    },
    // Pharmacy and team
    {
        id: "pharmacy-counter",
        category: "care",
        ...tall,
        caption: {
            en: "Pharmacy counter",
            mr: "औषधालय काउंटर",
            kn: "ಔಷಧಾಲಯ ಕೌಂಟರ್"
        }
    },
    {
        id: "pharmacy-desk",
        category: "care",
        ...tall,
        caption: {
            en: "In-house pharmacy",
            mr: "केंद्रातील औषधालय",
            kn: "ಕೇಂದ್ರದೊಳಗಿನ ಔಷಧಾಲಯ"
        }
    },
    {
        id: "pharmacy-door",
        category: "care",
        ...tall,
        caption: {
            en: "Pharmacy entrance",
            mr: "औषधालयाचे प्रवेशद्वार",
            kn: "ಔಷಧಾಲಯದ ಪ್ರವೇಶ"
        }
    },
    {
        id: "team-front-office",
        category: "care",
        ...tall,
        caption: {
            en: "Our front-office team",
            mr: "आमची कार्यालयीन टीम",
            kn: "ನಮ್ಮ ಕಚೇರಿ ತಂಡ"
        }
    },
    {
        id: "team-records",
        category: "care",
        ...wide,
        caption: {
            en: "Keeping your records in order",
            mr: "तुमच्या नोंदी व्यवस्थित ठेवताना",
            kn: "ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಕ್ರಮವಾಗಿ ಇಡುತ್ತಿರುವುದು"
        }
    },
    {
        id: "records-desk",
        category: "care",
        ...wide,
        caption: {
            en: "Records and reports desk",
            mr: "नोंदी व अहवाल कक्ष",
            kn: "ದಾಖಲೆ ಮತ್ತು ವರದಿ ಮೇಜು"
        }
    },
    {
        id: "diploma-fetal-medicine",
        category: "care",
        ...wide,
        caption: {
            en: "Diploma in Maternal-Fetal Medicine",
            mr: "मॅटर्नल-फिटल मेडिसिन पदविका",
            kn: "ಮ್ಯಾಟರ್ನಲ್-ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಡಿಪ್ಲೊಮಾ"
        }
    },
    {
        id: "certificates-wall",
        category: "care",
        ...wide,
        caption: {
            en: "Training and registration certificates",
            mr: "प्रशिक्षण व नोंदणी प्रमाणपत्रे",
            kn: "ತರಬೇತಿ ಮತ್ತು ನೋಂದಣಿ ಪ್ರಮಾಣಪತ್ರಗಳು"
        }
    }
];
const photo = (id)=>{
    const p = gallery.find((g)=>g.id === id);
    if (!p) throw new Error(`Unknown gallery photo: ${id}`);
    return p;
};
const photoSrc = (id)=>`/images/gallery/${id}.jpg`;
const homeGalleryIds = [
    "reception-desk",
    "ultrasound-room",
    "counselling-lounge",
    "building-front",
    "doctor-cabin"
];
})];})()

//# sourceMappingURL=src_0963romkfkq3d._.js.map