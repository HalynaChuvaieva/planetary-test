module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/apps/web/components/Header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/packages/store/index.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$planetsSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/store/planetsSlice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/store/hooks.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function Header() {
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const { status, lastUpdated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppSelector"])((state)=>state.planets);
    const isLoading = status === 'loading';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "w-full border-b border-slate-800/80 px-4 py-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Керування даними Сонячної системи",
            className: "mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "text-xl font-semibold tracking-tight text-white sm:text-2xl",
                    children: "Solar System"
                }, void 0, false, {
                    fileName: "[project]/apps/web/components/Header.tsx",
                    lineNumber: 17,
                    columnNumber: 11
                }, this),
                lastUpdated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-slate-400",
                    children: [
                        "Оновлено:",
                        ' ',
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                            dateTime: lastUpdated,
                            children: new Date(lastUpdated).toLocaleTimeString()
                        }, void 0, false, {
                            fileName: "[project]/apps/web/components/Header.tsx",
                            lineNumber: 23,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/components/Header.tsx",
                    lineNumber: 21,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$planetsSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchPlanets"])('/api/planets')),
                    disabled: isLoading,
                    className: "rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50",
                    children: isLoading ? 'Оновлення...' : 'Оновити дані'
                }, void 0, false, {
                    fileName: "[project]/apps/web/components/Header.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/web/components/Header.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/web/components/Header.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
"[project]/apps/web/components/StoreProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StoreProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/packages/store/index.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/store/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function StoreProvider({ children }) {
    const [store] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["makeStore"])());
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Provider"], {
        store: store,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/components/StoreProvider.tsx",
        lineNumber: 14,
        columnNumber: 10
    }, this);
}
}),
"[project]/packages/api/client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EXTERNAL_PLANETS_API_URL",
    ()=>EXTERNAL_PLANETS_API_URL,
    "fetchPlanetaryPositions",
    ()=>fetchPlanetaryPositions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$solarMath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/api/solarMath.ts [app-ssr] (ecmascript)");
;
const EXTERNAL_PLANETS_API_URL = 'https://freehoroscopeapi.com/api/v1/planetary-positions?zodiac=tropical';
async function fetchPlanetaryPositions(endpoint = EXTERNAL_PLANETS_API_URL) {
    const res = await fetch(endpoint, {
        cache: 'no-store'
    });
    if (!res.ok) {
        throw new Error(`Помилка сервера: ${res.status}`);
    }
    const data = await res.json();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$solarMath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parsePlanetsFromApi"])(data);
}
}),
"[project]/packages/api/constants.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PLANET_CONFIG",
    ()=>PLANET_CONFIG,
    "ZODIAC_SIGNS",
    ()=>ZODIAC_SIGNS
]);
const ZODIAC_SIGNS = [
    'Aries',
    'Taurus',
    'Gemini',
    'Cancer',
    'Leo',
    'Virgo',
    'Libra',
    'Scorpio',
    'Sagittarius',
    'Capricorn',
    'Aquarius',
    'Pisces'
];
const PLANET_CONFIG = {
    mercury: {
        name: 'Mercury',
        orbitPercent: 10,
        sizePercent: 2.0,
        color: 'bg-stone-400'
    },
    venus: {
        name: 'Venus',
        orbitPercent: 14.5,
        sizePercent: 2.5,
        color: 'bg-amber-200'
    },
    moon: {
        name: 'Moon',
        orbitPercent: 19,
        sizePercent: 2.2,
        color: 'bg-slate-200'
    },
    mars: {
        name: 'Mars',
        orbitPercent: 23.5,
        sizePercent: 2.4,
        color: 'bg-red-500'
    },
    jupiter: {
        name: 'Jupiter',
        orbitPercent: 29,
        sizePercent: 4.2,
        color: 'bg-orange-400'
    },
    saturn: {
        name: 'Saturn',
        orbitPercent: 34.5,
        sizePercent: 3.6,
        color: 'bg-yellow-500'
    },
    uranus: {
        name: 'Uranus',
        orbitPercent: 39,
        sizePercent: 3.0,
        color: 'bg-cyan-400'
    },
    neptune: {
        name: 'Neptune',
        orbitPercent: 43,
        sizePercent: 3.0,
        color: 'bg-blue-600'
    },
    pluto: {
        name: 'Pluto',
        orbitPercent: 46.5,
        sizePercent: 1.8,
        color: 'bg-purple-300'
    }
};
}),
"[project]/packages/api/solarMath.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cartesianToAngle",
    ()=>cartesianToAngle,
    "parsePlanetsFromApi",
    ()=>parsePlanetsFromApi,
    "polarToPercent",
    ()=>polarToPercent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$constants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/api/constants.ts [app-ssr] (ecmascript)");
;
function polarToPercent(orbitPercent, angleDeg) {
    const rad = angleDeg * Math.PI / 180;
    return {
        xPercent: 50 + Math.cos(rad) * orbitPercent,
        yPercent: 50 + Math.sin(rad) * orbitPercent
    };
}
function cartesianToAngle(dx, dy) {
    const rad = Math.atan2(dy, dx);
    const deg = rad * 180 / Math.PI;
    return (deg + 360) % 360;
}
function parsePlanetsFromApi(apiData) {
    const bodies = apiData.bodies ?? {};
    return Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$constants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PLANET_CONFIG"]).map(([id, config])=>{
        const body = bodies[id];
        const signIndex = body ? Math.max(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$constants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZODIAC_SIGNS"].findIndex((s)=>s.toLowerCase() === body.sign?.toLowerCase())) : 0;
        const degreesInSign = body?.degrees_in_sign ?? 0;
        const angle = signIndex * 30 + degreesInSign;
        const { xPercent, yPercent } = polarToPercent(config.orbitPercent, angle);
        return {
            id,
            name: config.name,
            sign: body?.sign ?? 'Aries',
            degreesInSign,
            angle,
            orbitPercent: config.orbitPercent,
            sizePercent: config.sizePercent,
            color: config.color,
            xPercent,
            yPercent
        };
    });
}
}),
"[project]/packages/store/hooks.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector,
    "useAppStore",
    ()=>useAppStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
;
const useAppDispatch = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDispatch"].withTypes();
const useAppSelector = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"].withTypes();
const useAppStore = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"].withTypes();
}),
"[project]/packages/store/index.ts [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/store/store.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/store/hooks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$planetsSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/store/planetsSlice.ts [app-ssr] (ecmascript)");
;
;
;
}),
"[project]/packages/store/planetsSlice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchPlanets",
    ()=>fetchPlanets,
    "updatePlanetAngle",
    ()=>updatePlanetAngle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$solarMath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/api/solarMath.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/api/client.ts [app-ssr] (ecmascript)");
;
;
;
const initialState = {
    items: [],
    status: 'idle',
    error: null,
    lastUpdated: null
};
const fetchPlanets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('planets/fetchPlanets', async (endpoint, { rejectWithValue })=>{
    try {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchPlanetaryPositions"])(endpoint);
    } catch (err) {
        return rejectWithValue(err instanceof Error ? err.message : 'Не вдалося завантажити дані планет');
    }
});
const planetsSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'planets',
    initialState,
    reducers: {
        updatePlanetAngle (state, action) {
            const planet = state.items.find((p)=>p.id === action.payload.id);
            if (!planet) return;
            planet.angle = action.payload.angle;
            const { xPercent, yPercent } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$api$2f$solarMath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["polarToPercent"])(planet.orbitPercent, action.payload.angle);
            planet.xPercent = xPercent;
            planet.yPercent = yPercent;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchPlanets.pending, (state)=>{
            state.status = 'loading';
            state.error = null;
        }).addCase(fetchPlanets.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.items = action.payload;
            state.lastUpdated = new Date().toISOString();
        }).addCase(fetchPlanets.rejected, (state, action)=>{
            state.status = 'failed';
            state.error = action.payload ?? 'Невідома помилка';
        });
    }
});
const __TURBOPACK__default__export__ = planetsSlice.reducer;
const { updatePlanetAngle } = planetsSlice.actions;
}),
"[project]/packages/store/store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeStore",
    ()=>makeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$planetsSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/store/planetsSlice.ts [app-ssr] (ecmascript)");
;
;
const makeStore = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            planets: __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$store$2f$planetsSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
        }
    });
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__02-m1dqnqx0nt._.js.map