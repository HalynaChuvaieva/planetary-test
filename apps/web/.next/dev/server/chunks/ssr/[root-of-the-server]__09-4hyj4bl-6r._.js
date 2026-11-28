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
"[project]/apps/web/lib/solarMath.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cartesianToAngle",
    ()=>cartesianToAngle,
    "parsePlanetsFromApi",
    ()=>parsePlanetsFromApi,
    "polarToPercent",
    ()=>polarToPercent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$types$2f$planet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/types/planet.ts [app-ssr] (ecmascript)");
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
    return Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$types$2f$planet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PLANET_CONFIG"]).map(([id, config])=>{
        const body = bodies[id];
        const signIndex = body ? Math.max(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$types$2f$planet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZODIAC_SIGNS"].findIndex((s)=>s.toLowerCase() === body.sign?.toLowerCase())) : 0;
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
"[project]/apps/web/lib/types/planet.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/web/store/StoreProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StoreProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$store$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/store/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function StoreProvider({ children }) {
    const [store] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$store$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["makeStore"])());
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Provider"], {
        store: store,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/store/StoreProvider.tsx",
        lineNumber: 14,
        columnNumber: 10
    }, this);
}
}),
"[project]/apps/web/store/planetsSlice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$solarMath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/lib/solarMath.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    items: [],
    status: 'idle',
    error: null,
    lastUpdated: null
};
const fetchPlanets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('planets/fetchPlanets', async (_, { rejectWithValue })=>{
    try {
        const res = await fetch('/api/planets', {
            cache: 'no-store'
        });
        if (!res.ok) {
            return rejectWithValue(`Помилка сервера: ${res.status}`);
        }
        const data = await res.json();
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$solarMath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parsePlanetsFromApi"])(data);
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
            const { xPercent, yPercent } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$lib$2f$solarMath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["polarToPercent"])(planet.orbitPercent, action.payload.angle);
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
"[project]/apps/web/store/store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeStore",
    ()=>makeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$store$2f$planetsSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/store/planetsSlice.ts [app-ssr] (ecmascript)");
;
;
const makeStore = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            planets: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$store$2f$planetsSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
        }
    });
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__09-4hyj4bl-6r._.js.map