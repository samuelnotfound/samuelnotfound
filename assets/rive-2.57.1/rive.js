(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["rive"] = factory();
	else
		root["rive"] = factory();
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Animation: () => (/* reexport safe */ _Animation__WEBPACK_IMPORTED_MODULE_0__.Animation)
/* harmony export */ });
/* harmony import */ var _Animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);



/***/ }),
/* 2 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Animation: () => (/* binding */ Animation)
/* harmony export */ });
/**
 * Represents an animation that can be played on an Artboard.
 * Wraps animations and instances from the runtime and keeps track of playback state.
 *
 * The `Animation` class manages the state and behavior of a single animation instance,
 * including its current time, loop count, and ability to scrub to a specific time.
 *
 * The class provides methods to advance the animation, apply its interpolated keyframe
 * values to the Artboard, and clean up the underlying animation instance when the
 * animation is no longer needed.
 */
var Animation = /** @class */ (function () {
    /**
     * Constructs a new animation
     * @constructor
     * @param {any} animation: runtime animation object
     * @param {any} instance: runtime animation instance object
     */
    function Animation(animation, artboard, runtime, playing) {
        this.animation = animation;
        this.artboard = artboard;
        this.playing = playing;
        this.loopCount = 0;
        /**
         * The time to which the animation should move to on the next render.
         * If not null, the animation will scrub to this time instead of advancing by the given time.
         */
        this.scrubTo = null;
        this.instance = new runtime.LinearAnimationInstance(animation, artboard);
    }
    Object.defineProperty(Animation.prototype, "name", {
        /**
         * Returns the animation's name
         */
        get: function () {
            return this.animation.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animation.prototype, "time", {
        /**
         * Returns the animation's name
         */
        get: function () {
            return this.instance.time;
        },
        /**
         * Sets the animation's current time
         */
        set: function (value) {
            this.instance.time = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animation.prototype, "loopValue", {
        /**
         * Returns the animation's loop type
         */
        get: function () {
            return this.animation.loopValue;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animation.prototype, "needsScrub", {
        /**
         * Indicates whether the animation needs to be scrubbed.
         * @returns `true` if the animation needs to be scrubbed, `false` otherwise.
         */
        get: function () {
            return this.scrubTo !== null;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Advances the animation by the give time. If the animation needs scrubbing,
     * time is ignored and the stored scrub value is used.
     * @param time the time to advance the animation by if no scrubbing required
     */
    Animation.prototype.advance = function (time) {
        if (this.scrubTo === null) {
            this.instance.advance(time);
        }
        else {
            this.instance.time = 0;
            this.instance.advance(this.scrubTo);
            this.scrubTo = null;
        }
    };
    /**
     * Apply interpolated keyframe values to the artboard. This should be called after calling
     * .advance() on an animation instance so that new values are applied to properties.
     *
     * Note: This does not advance the artboard, which updates all objects on the artboard
     * @param mix - Mix value for the animation from 0 to 1
     */
    Animation.prototype.apply = function (mix) {
        this.instance.apply(mix);
    };
    /**
     * Deletes the backing Wasm animation instance; once this is called, this
     * animation is no more.
     */
    Animation.prototype.cleanup = function () {
        this.instance.delete();
    };
    return Animation;
}());



/***/ }),
/* 3 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RuntimeLoader: () => (/* binding */ RuntimeLoader),
/* harmony export */   cloudOptions: () => (/* binding */ cloudOptions)
/* harmony export */ });
/* harmony import */ var _rive_advanced_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4);
/* harmony import */ var _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var package_json__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6);
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};



// A module with a shared memory, an atomic load and a SIMD constant.
var threadsProbe = new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09, 0x02, 0x60, 0x00,
    0x01, 0x7f, 0x60, 0x00, 0x01, 0x7b, 0x03, 0x03, 0x02, 0x00, 0x01, 0x05, 0x04,
    0x01, 0x03, 0x01, 0x01, 0x0a, 0x1f, 0x02, 0x08, 0x00, 0x41, 0x00, 0xfe, 0x10,
    0x02, 0x00, 0x0b, 0x14, 0x00, 0xfd, 0x0c, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0b,
]);
// Words for the refusals the loader warns about when it decides; the
// package's and host's choices stay silent.
var pageRefusalWords = {
    notIsolated: "the page is not cross origin isolated",
    isolationUnsupported: "the page is not cross origin isolated",
    noSharedMemory: "the page cannot share memory with workers",
    noWasmThreads: "the browser cannot run wasm threads with SIMD",
};
// A page that is not isolated gets no shared memory, and the threaded build
// never loads.
function pageThreadsRefusal() {
    if (globalThis.crossOriginIsolated !== true) {
        return globalThis.crossOriginIsolated === undefined
            ? "isolationUnsupported"
            : "notIsolated";
    }
    try {
        new MessageChannel().port1.postMessage(new SharedArrayBuffer(1));
    }
    catch (_a) {
        return "noSharedMemory";
    }
    if (typeof WebAssembly !== "object" || !WebAssembly.validate(threadsProbe)) {
        return "noWasmThreads";
    }
    return null;
}
/**
 * @internal A copy of `options`, as plain strings, which is what the runtime
 * is given.
 */
var cloudOptions = function (options) { return (__assign({ url: String(options.url), namespace: String(options.namespace) }, (options.signInUrl ? { signInUrl: String(options.signInUrl) } : {}))); };
// Whole bytes that fit in a uint32; 0 keeps the runtime's default.
var responseBytesOption = function (value) {
    return typeof value === "number" && value > 0
        ? Math.min(Math.max(Math.floor(value), 1), 0xffffffff)
        : 0;
};
var hostPattern = /^(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)*$/;
// Warns about allowedHosts entries that never match, or match a whole
// top-level domain.
var checkAllowedHosts = function (hosts) {
    for (var _i = 0, hosts_1 = hosts; _i < hosts_1.length; _i++) {
        var entry = hosts_1[_i];
        var given = String(entry).trim().toLowerCase();
        if (given === "*") {
            continue;
        }
        // A trailing dot names the same host, but "*." is not "*".
        var host = given.replace(/\.$/, "");
        if (!hostPattern.test(host)) {
            console.warn("[Rive] allowedHosts entry \"".concat(entry, "\" never matches. Use a host name ") +
                "(\"api.example.com\"), \"*.example.com\" or \"*\".");
        }
        else if (host.startsWith("*.") && !host.includes(".", 2)) {
            console.warn("[Rive] allowedHosts entry \"".concat(entry, "\" allows every host under a ") +
                "top-level domain.");
        }
    }
};
// Warns about a proxy on this page's own origin, where the iframe's sandbox
// keeps nothing apart from the page.
var checkProxyUrl = function (proxyUrl) {
    var origin;
    try {
        origin = new URL(proxyUrl, document.baseURI).origin;
    }
    catch (_a) {
        return;
    }
    if (origin === location.origin) {
        console.warn("[Rive] proxyUrl \"".concat(proxyUrl, "\" is on this page's origin, so the proxy ") +
            "is not isolated from it. Host it on a separate domain.");
    }
};
// Runtime singleton; use getInstance to provide a callback that returns the
// Rive runtime
var RuntimeLoader = /** @class */ (function () {
    // Class is never instantiated
    function RuntimeLoader() {
    }
    // Rejects all pending awaitInstance() promises and resets loading state so
    // the next call to getInstance() / awaitInstance() can retry with a new URL.
    RuntimeLoader.notifyError = function (error) {
        var _a;
        RuntimeLoader.isLoading = false;
        // The retry decides again, so the answer follows the settings until then.
        if (!RuntimeLoader.triedThreads) {
            RuntimeLoader.threadsOutcome = undefined;
        }
        while (RuntimeLoader.errorCallbackQueue.length > 0) {
            (_a = RuntimeLoader.errorCallbackQueue.shift()) === null || _a === void 0 ? void 0 : _a(error);
        }
        RuntimeLoader.callBackQueue = [];
    };
    RuntimeLoader.setSystemLanguages = function (languages) {
        RuntimeLoader.systemLanguages = languages;
        RuntimeLoader.applySystemLanguages();
    };
    RuntimeLoader.applySystemLanguages = function () {
        var _a, _b;
        var rive = RuntimeLoader.runtime;
        if (!rive) {
            // Applied once it loads.
            return;
        }
        var languages = (_a = RuntimeLoader.systemLanguages) !== null && _a !== void 0 ? _a : (typeof navigator !== "undefined" && navigator.languages
            ? navigator.languages
            : []);
        (_b = rive.setSystemLanguages) === null || _b === void 0 ? void 0 : _b.call(rive, __spreadArray([], languages, true));
    };
    RuntimeLoader.loaded = function (rive) {
        var _a, _b;
        if (RuntimeLoader.enablePerfMarks) {
            performance.mark('rive:wasm-init:end');
            performance.measure('rive:wasm-init', 'rive:wasm-init:start', 'rive:wasm-init:end');
        }
        RuntimeLoader.runtime = rive;
        RuntimeLoader.applyParallelParts();
        RuntimeLoader.applySystemLanguages();
        if (!RuntimeLoader.listeningForLanguageChange &&
            typeof window !== "undefined" &&
            typeof window.addEventListener === "function") {
            RuntimeLoader.listeningForLanguageChange = true;
            window.addEventListener("languagechange", function () {
                if (RuntimeLoader.systemLanguages === null) {
                    RuntimeLoader.applySystemLanguages();
                }
            });
        }
        RuntimeLoader.errorCallbackQueue = [];
        // Before any callback can import a file, so its images reach the worker.
        if (RuntimeLoader.replayWorker) {
            (_a = rive.enableReplayWorker) === null || _a === void 0 ? void 0 : _a.call(rive);
        }
        RuntimeLoader.applyScriptFetch();
        RuntimeLoader.applyCloud();
        // Fire all the callbacks
        while (RuntimeLoader.callBackQueue.length > 0) {
            (_b = RuntimeLoader.callBackQueue.shift()) === null || _b === void 0 ? void 0 : _b(RuntimeLoader.runtime);
        }
    };
    // @rive-app/webgpu can't run without a WebGPU adapter, so it says so before
    // downloading its wasm or starting threads.
    RuntimeLoader.loadRuntime = function () {
        if (false) {}
        RuntimeLoader.loadRuntimeBuild();
    };
    RuntimeLoader.findWebGPUAdapter = function () {
        var gpu = typeof navigator !== "undefined"
            ? navigator.gpu
            : undefined;
        if (!gpu) {
            return Promise.resolve(false);
        }
        return gpu.requestAdapter().then(function (adapter) { return !!adapter; }, function () { return false; });
    };
    // Loads the runtime, threaded once per page where it can be, and otherwise
    // without threads.
    RuntimeLoader.loadRuntimeBuild = function () {
        if (RuntimeLoader.triedThreads) {
            RuntimeLoader.loadUnthreaded();
            return;
        }
        var refusal = RuntimeLoader.decideThreads();
        RuntimeLoader.threadsOutcome = refusal;
        var words = refusal && pageRefusalWords[refusal];
        // A package's or host's choice stays silent, and a retry decides again.
        if (refusal !== null && !words) {
            RuntimeLoader.loadUnthreaded();
            return;
        }
        RuntimeLoader.triedThreads = true;
        if (words) {
            console.warn("Rive is running without threads: ".concat(words, "."));
            RuntimeLoader.loadUnthreaded();
            return;
        }
        var threadsUrl = RuntimeLoader.wasmThreadsURL;
        if (RuntimeLoader.enablePerfMarks)
            performance.mark('rive:wasm-init:start');
        // Not a catch, which would also take a throw from a callback.
        _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()({ locateFile: function () { return threadsUrl; } }).then(RuntimeLoader.loaded, function (error) {
            var _a;
            RuntimeLoader.threadsOutcome = "loadFailed";
            console.warn("Rive is running without threads: the threaded build failed to load (".concat((_a = error === null || error === void 0 ? void 0 : error.message) !== null && _a !== void 0 ? _a : error, ")."));
            RuntimeLoader.loadUnthreaded();
        });
    };
    // Shared by the loader and threadsRefusal, so the two never disagree.
    RuntimeLoader.decideThreads = function () {
        // Other packages bundle an empty module here, which webpack's interop
        // hands over as an object rather than undefined.
        if (typeof (_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()) !== "function") {
            return "noThreadedBuild";
        }
        if (RuntimeLoader.wasmThreadsURL === null) {
            return "threadsOff";
        }
        // A host's own binary is a build without threads.
        if (RuntimeLoader.wasmBinary !== null) {
            return "wasmBinary";
        }
        return pageThreadsRefusal();
    };
    RuntimeLoader.loadUnthreaded = function () {
        // Capture the URL at call time so the catch closure always refers to the
        // URL this particular attempt used, even if wasmURL is mutated for a retry.
        var attemptedUrl = RuntimeLoader.wasmURL;
        var wasmBinary = RuntimeLoader.wasmBinary;
        if (RuntimeLoader.enablePerfMarks)
            performance.mark('rive:wasm-init:start');
        _rive_advanced_mjs__WEBPACK_IMPORTED_MODULE_0__["default"](__assign({ 
            // Loads Wasm bundle
            locateFile: function () { return attemptedUrl; } }, (wasmBinary ? { wasmBinary: wasmBinary } : {})))
            .then(RuntimeLoader.loaded)
            .catch(function (error) {
            // Capture specific error details
            var errorDetails = {
                message: (error === null || error === void 0 ? void 0 : error.message) || "Unknown error",
                type: (error === null || error === void 0 ? void 0 : error.name) || "Error",
                // Some browsers may provide additional WebAssembly-specific details
                wasmError: typeof WebAssembly !== "undefined" &&
                    (error instanceof WebAssembly.CompileError ||
                        error instanceof WebAssembly.RuntimeError),
                originalError: error,
            };
            // Log detailed error for debugging
            console.debug("Rive WASM load error details:", errorDetails);
            // In case the primary URL fails, or the wasm was not supported, try the
            // fallback URL (a rive_fallback.wasm compiled for older architectures).
            // The fallback can be customised or disabled via setWasmFallbackUrl().
            // TODO: (Gordon): preemptively test browser support and load the correct wasm file. Then use the fallback only if the primary fails.
            var fallbackUrl = RuntimeLoader.wasmFallbackURL;
            var alreadyOnFallback = fallbackUrl !== null &&
                attemptedUrl.toLowerCase() === fallbackUrl.toLowerCase();
            if (fallbackUrl !== null && !alreadyOnFallback) {
                console.warn("Failed to load WASM from ".concat(attemptedUrl, " (").concat(errorDetails.message, "), trying fallback URL: ").concat(fallbackUrl));
                // Clear wasmBinary so the retry actually fetches via locateFile
                // instead of re-using the same (failing) in-memory binary.
                RuntimeLoader.wasmBinary = null;
                RuntimeLoader.setWasmUrl(fallbackUrl);
                RuntimeLoader.loadUnthreaded();
            }
            else {
                // When alreadyOnFallback is true, wasmURL has already been overwritten
                // with the fallback URL, so we can no longer recover the original
                // primary URL here. The primary URL was logged in the earlier warning.
                var triedUrls = alreadyOnFallback
                    ? "the configured WASM URL or its fallback (".concat(fallbackUrl, ")")
                    : attemptedUrl;
                var errorMessage = [
                    "Could not load Rive WASM file from ".concat(triedUrls, "."),
                    "Possible reasons:",
                    "- Network connection is down",
                    "- WebAssembly is not supported in this environment",
                    "- The WASM file is corrupted or incompatible",
                    "\nError details:",
                    "- Type: ".concat(errorDetails.type),
                    "- Message: ".concat(errorDetails.message),
                    "- WebAssembly-specific error: ".concat(errorDetails.wasmError),
                    "\nTo resolve, you may need to:",
                    "1. Check your network connection",
                    "2. Set a new WASM source via RuntimeLoader.setWasmUrl()",
                    "3. Call RuntimeLoader.awaitInstance() again",
                ].join("\n");
                console.error(errorMessage);
                RuntimeLoader.notifyError(new Error(errorMessage));
            }
        });
    };
    // Provides a runtime instance via a callback
    RuntimeLoader.getInstance = function (callback, onError) {
        // If it's not loading, start loading runtime
        if (!RuntimeLoader.isLoading) {
            RuntimeLoader.isLoading = true;
            RuntimeLoader.loadRuntime();
        }
        if (!RuntimeLoader.runtime) {
            RuntimeLoader.callBackQueue.push(callback);
            if (onError) {
                RuntimeLoader.errorCallbackQueue.push(onError);
            }
        }
        else {
            callback(RuntimeLoader.runtime);
        }
    };
    // Provides a runtime instance via a promise; rejects if WASM fails to load.
    RuntimeLoader.awaitInstance = function () {
        return new Promise(function (resolve, reject) {
            return RuntimeLoader.getInstance(resolve, reject);
        });
    };
    /**
     * @internal Resolves once the replay worker's device caps reach the page,
     * so scripts init against them. Null when there is nothing left to wait
     * for, which keeps every later instance's load synchronous.
     */
    RuntimeLoader.awaitReplayCaps = function () {
        var _a, _b;
        if (RuntimeLoader.replayCapsArrived) {
            return null;
        }
        var pending = (_b = (_a = RuntimeLoader.runtime) === null || _a === void 0 ? void 0 : _a.awaitReplayCaps) === null || _b === void 0 ? void 0 : _b.call(_a);
        if (!pending) {
            return null;
        }
        // A worker that never answers must not hold every load back; its caps
        // then bind when the surface does, as before.
        var timeout = new Promise(function (resolve) {
            return setTimeout(resolve, RuntimeLoader.replayCapsTimeoutMs);
        });
        return Promise.race([pending, timeout]).then(function () {
            RuntimeLoader.replayCapsArrived = true;
        });
    };
    // Manually sets the wasm url
    RuntimeLoader.setWasmUrl = function (url) {
        RuntimeLoader.wasmURL = url;
    };
    // Gets the current wasm url
    RuntimeLoader.getWasmUrl = function () {
        return RuntimeLoader.wasmURL;
    };
    /**
     * Sets the URL used as a fallback when the primary WASM URL fails to load.
     * Pass `null` to disable the fallback entirely.
     *
     * Defaults to pulling from the jsdelivr CDN.
     */
    RuntimeLoader.setWasmFallbackUrl = function (url) {
        RuntimeLoader.wasmFallbackURL = url;
    };
    // Gets the current fallback wasm url (null means fallback is disabled)
    RuntimeLoader.getWasmFallbackUrl = function () {
        return RuntimeLoader.wasmFallbackURL;
    };
    /**
     * Sets the URL of the threaded build's wasm, which
     * `@rive-app/webgl2-threads` and `@rive-app/webgpu` load on a cross origin
     * isolated page. Pass
     * `null` to always load the build without threads. Other packages have no
     * threaded build and ignore it.
     *
     * Defaults to pulling from the unpkg CDN.
     */
    RuntimeLoader.setWasmThreadsUrl = function (url) {
        RuntimeLoader.wasmThreadsURL = url;
    };
    // Gets the threaded build's wasm url (null means threads are off)
    RuntimeLoader.getWasmThreadsUrl = function () {
        return RuntimeLoader.wasmThreadsURL;
    };
    /**
     * @experimental Why this page doesn't run the threaded build, or null when
     * it does. Before load, what the loader would do with the current settings;
     * after, what it did. Never loads or logs.
     */
    RuntimeLoader.threadsRefusal = function () {
        return RuntimeLoader.threadsOutcome === undefined
            ? RuntimeLoader.decideThreads()
            : RuntimeLoader.threadsOutcome;
    };
    /**
     * Sets how many parts a script's parallel call gets on a page that runs
     * the threaded build, the page's thread and one worker thread for each
     * other part. 1 turns parallel calls off, and null leaves the runtime's
     * default of one part per core, up to 8. Set it before the first file
     * loads.
     */
    RuntimeLoader.setParallelParts = function (parts) {
        RuntimeLoader.parallelParts = parts;
        RuntimeLoader.applyParallelParts();
    };
    // Gets the parts set with setParallelParts (null means the default)
    RuntimeLoader.getParallelParts = function () {
        return RuntimeLoader.parallelParts;
    };
    RuntimeLoader.applyParallelParts = function () {
        var _a;
        var scripting = (_a = RuntimeLoader.runtime) === null || _a === void 0 ? void 0 : _a.riveScripting;
        if (scripting) {
            scripting.parallelParts = RuntimeLoader.parallelParts;
        }
    };
    /**
     * @experimental When the threaded build loads, instances with
     * `enableGPUCanvas` hand their canvas to one worker that replays every
     * instance's frames while the page records the next ones. Pass `false`
     * before the runtime loads to keep replay on the page's thread, or `true`
     * to use the worker; a single instance can opt out with
     * `useReplayWorker: false`. Pages where the browser cannot draw on a
     * transferred canvas stay on the page's thread regardless.
     *
     * True by default on `@rive-app/webgl2-threads`, false on
     * `@rive-app/webgpu`.
     */
    RuntimeLoader.setReplayWorker = function (enabled) {
        RuntimeLoader.replayWorker = enabled;
    };
    // Gets whether a threaded runtime may replay on a worker
    RuntimeLoader.getReplayWorker = function () {
        return RuntimeLoader.replayWorker;
    };
    /**
     * @experimental Lets scripts in Rive files call `fetch()`. Pass `true` or
     * options to enable it for every file on the page, `false` to disable it.
     * Only `@rive-app/webgl2-threads` running its threaded build, and
     * `@rive-app/webgpu`, have it; elsewhere this warns once and does nothing.
     *
     * Enabling it lets any script in any file this page loads send what it
     * can read to the hosts it may reach. Limit them with `allowedHosts`.
     * Scripts can't fetch this page's own host unless `allowedHosts` names it.
     *
     * Each call replaces the previous options, and any option left out goes
     * back to its default (an omitted `allowedHosts` allows every host). To
     * change one option, spread the current ones:
     *
     * ```ts
     * RuntimeLoader.setScriptFetch({
     *   ...RuntimeLoader.getScriptFetch(),
     *   maxResponseBytes: 32 * 1024 * 1024,
     * });
     * ```
     *
     * Disabled by default.
     */
    RuntimeLoader.setScriptFetch = function (options) {
        if (options === true) {
            RuntimeLoader.scriptFetch = {};
        }
        else if (options && typeof options === "object") {
            var hosts = options.allowedHosts;
            // Anything else, such as a single host as a string, allows no host
            // rather than falling back to every host.
            if (hosts != null && !Array.isArray(hosts)) {
                console.warn("[Rive] allowedHosts must be an array of host names. Scripts may " +
                    "fetch from no host.");
                hosts = [];
            }
            if (hosts) {
                checkAllowedHosts(hosts);
            }
            if (options.proxyUrl) {
                checkProxyUrl(options.proxyUrl);
            }
            RuntimeLoader.scriptFetch = __assign(__assign({}, options), { allowedHosts: hosts === null || hosts === void 0 ? void 0 : hosts.slice() });
        }
        else {
            RuntimeLoader.scriptFetch = null;
        }
        RuntimeLoader.applyScriptFetch();
    };
    // Gets the script fetch options (null means disabled)
    RuntimeLoader.getScriptFetch = function () {
        var _a;
        var options = RuntimeLoader.scriptFetch;
        return options
            ? __assign(__assign({}, options), { allowedHosts: (_a = options.allowedHosts) === null || _a === void 0 ? void 0 : _a.slice() }) : null;
    };
    RuntimeLoader.applyScriptFetch = function () {
        var _a;
        var runtime = RuntimeLoader.runtime;
        if (!runtime) {
            return;
        }
        var options = RuntimeLoader.scriptFetch;
        if (!runtime.configureScriptFetch) {
            if (options && !RuntimeLoader.warnedNoScriptFetch) {
                RuntimeLoader.warnedNoScriptFetch = true;
                console.warn("[Rive] Script fetch is only available in @rive-app/webgpu, and in " +
                    "@rive-app/webgl2-threads on a cross origin isolated page. " +
                    "Scripts' fetch() stays disabled.");
            }
            return;
        }
        runtime.configureScriptFetch(options && {
            proxyUrl: options.proxyUrl || null,
            allowedHosts: (_a = options.allowedHosts) !== null && _a !== void 0 ? _a : null,
            maxResponseBytes: responseBytesOption(options.maxResponseBytes),
        });
    };
    /**
     * @experimental Lets scripts in Rive files use `rive/cloud`, which talks to
     * a Rive Cloud namespace as this browser's player, or turns it off with
     * `null`. Scripts get no other network access from this: that is
     * {@link RuntimeLoader.setScriptFetch}. Only scripts on the page's main
     * thread can reach Cloud, and only in `@rive-app/webgl2-threads` running
     * its threaded build, or `@rive-app/webgpu`; elsewhere this warns once and
     * does nothing.
     *
     * The player is a device key made on first use and kept in this origin's
     * IndexedDB, so clearing the site's data makes a new player. The page's
     * origin must be on the namespace's `web.origins` list.
     *
     * Off by default.
     */
    RuntimeLoader.setCloud = function (options) {
        // The runtime checks both, as every host's does, and says why it refuses.
        RuntimeLoader.cloud = options ? cloudOptions(options) : null;
        RuntimeLoader.applyCloud();
    };
    /**
     * @internal Adds the endpoint a file's `cloud` option names, for that file
     * to own: the id to import it with, or 0 for the page's. Warns when the
     * runtime refuses it or has no Rive Cloud.
     */
    RuntimeLoader.addFileCloud = function (runtime, cloud) {
        if (!cloud) {
            return 0;
        }
        if (!runtime.addScriptCloud) {
            RuntimeLoader.warnNoCloud();
            return 0;
        }
        var added = runtime.addScriptCloud(cloudOptions(cloud));
        if (added.refused) {
            console.warn("[Rive] cloud: ".concat(added.refused, ". This file's rive/cloud calls fail."));
        }
        return added.id;
    };
    // Gets the Cloud options (null means off)
    RuntimeLoader.getCloud = function () {
        return RuntimeLoader.cloud && __assign({}, RuntimeLoader.cloud);
    };
    RuntimeLoader.warnNoCloud = function () {
        if (!RuntimeLoader.warnedNoCloud) {
            RuntimeLoader.warnedNoCloud = true;
            console.warn("[Rive] Rive Cloud is only available in @rive-app/webgpu, and in " +
                "@rive-app/webgl2-threads on a cross origin isolated page. " +
                "Scripts' rive/cloud calls fail.");
        }
    };
    RuntimeLoader.applyCloud = function () {
        var runtime = RuntimeLoader.runtime;
        if (!runtime) {
            return;
        }
        if (!runtime.configureScriptCloud) {
            if (RuntimeLoader.cloud) {
                RuntimeLoader.warnNoCloud();
            }
            return;
        }
        var refused = runtime.configureScriptCloud(RuntimeLoader.cloud);
        if (refused) {
            console.warn("[Rive] setCloud: ".concat(refused, ". Scripts' rive/cloud calls fail."));
        }
    };
    // Manually sets the wasm binary or clears it with null
    RuntimeLoader.setWasmBinary = function (value) {
        if ((value instanceof ArrayBuffer) || value === null) {
            RuntimeLoader.wasmBinary = value;
            return;
        }
        console.error("setWasmBinary expects an ArrayBuffer or null");
    };
    // Gets the current wasm build as ArrayBuffer or null
    RuntimeLoader.getWasmBinary = function () {
        return RuntimeLoader.wasmBinary;
    };
    var _a;
    // Flag to indicate that loading has started/completed
    RuntimeLoader.isLoading = false;
    // List of callbacks for the runtime that come in while loading
    RuntimeLoader.callBackQueue = [];
    // Path to the Wasm file; default path works for testing only;
    // if embedded wasm is used then this is never used.
    RuntimeLoader.wasmURL = "https://unpkg.com/".concat(package_json__WEBPACK_IMPORTED_MODULE_2__.name, "@").concat(package_json__WEBPACK_IMPORTED_MODULE_2__.version, "/rive.wasm");
    // Fallback WASM URL tried when the primary URL fails. Set to null to disable
    // the fallback entirely. Defaults to pulling from the jsdelivr CDN, in the
    // packages that ship one.
    RuntimeLoader.wasmFallbackURL = ((_a = package_json__WEBPACK_IMPORTED_MODULE_2__.files) === null || _a === void 0 ? void 0 : _a.includes("rive_fallback.wasm"))
        ? "https://cdn.jsdelivr.net/npm/".concat(package_json__WEBPACK_IMPORTED_MODULE_2__.name, "@").concat(package_json__WEBPACK_IMPORTED_MODULE_2__.version, "/rive_fallback.wasm")
        : null;
    RuntimeLoader.wasmBinary = null;
    // The threaded build's wasm, tried first on a page that can run it. Null
    // in packages without one, or to stay on the build without threads.
    RuntimeLoader.wasmThreadsURL = typeof (_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()) === "function"
        ? "https://unpkg.com/".concat(package_json__WEBPACK_IMPORTED_MODULE_2__.name, "@").concat(package_json__WEBPACK_IMPORTED_MODULE_2__.version, "/rive_threads.wasm")
        : null;
    RuntimeLoader.triedThreads = false;
    // The parts a script's parallel call gets on the threaded build, or null
    // for the runtime's default.
    RuntimeLoader.parallelParts = null;
    // Whether a threaded runtime replays deferred frames on a worker.
    // @rive-app/webgpu replays on the page unless the page turns it on.
    RuntimeLoader.replayWorker = !( true && false);
    RuntimeLoader.replayCapsArrived = false;
    RuntimeLoader.replayCapsTimeoutMs = 2000;
    // Script fetch options, or null while disabled.
    RuntimeLoader.scriptFetch = null;
    RuntimeLoader.warnedNoScriptFetch = false;
    // Where scripts' rive/cloud calls go, or null while they are off.
    RuntimeLoader.cloud = null;
    RuntimeLoader.warnedNoCloud = false;
    // Error callbacks enqueued from .getInstance()
    RuntimeLoader.errorCallbackQueue = [];
    /**
     * When true, performance.mark / performance.measure entries are emitted for
     * WASM initialization.
     */
    RuntimeLoader.enablePerfMarks = false;
    // The languages text without one of its own shapes and falls back with,
    // most preferred first. Null follows navigator.languages, including when
    // the browser's change. See RiveFont.setSystemLanguages.
    RuntimeLoader.systemLanguages = null;
    RuntimeLoader.listeningForLanguageChange = false;
    return RuntimeLoader;
}());



/***/ }),
/* 4 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
var Rive=(()=>{var _scriptName=globalThis.document?.currentScript?.src;return async function(moduleArg={}){var moduleRtn;var K=moduleArg,oa=!!globalThis.window,ua=!!globalThis.WorkerGlobalScope;
function va(){let d=null,h=null;const m=(D,F,E)=>{const J=D?-1:1;let P=0,S=0,T=new Map;const U=ka=>{const pa=T;S=P=0;T=new Map;pa.forEach(wa=>{try{wa(ka)}catch(aa){console.error(aa)}});this.wb();d&&d.sc(D)};return{add:ka=>{P||=F(U);const pa=++S;T.set(pa,ka);return J*pa},remove:ka=>{T.delete(J*ka);P&&0==T.size&&(E(P),P=0)}}},u=m(!1,D=>requestAnimationFrame(D),D=>cancelAnimationFrame(D)),A=m(!0,D=>null.request(D),D=>null.cancel(D));this.requestAnimationFrame=function(D){return u.add(D)};this.cancelAnimationFrame=
function(D){(0>D?A:u).remove(D)};this.nc=function(D){h&&(document.body.remove(h),h=null);D||(h=document.createElement("div"),h.style.backgroundColor="black",h.style.position="fixed",h.style.right=0,h.style.top=0,h.style.color="white",h.style.padding="4px",h.innerHTML="RIVE FPS",D=function(F){h.innerHTML="RIVE FPS "+F.toFixed(1)},document.body.appendChild(h));d=new function(){let F=[0,0],E=0;this.sc=function(J){const P=performance.now();E?(++F[J?1:0],J=P-E,1E3<J&&(D(1E3*Math.max(F[0],F[1])/J),E=0)):
(E=P,F=[0,0])}}};this.wb=function(){}}function Ca(){console.assert(!0);const d=new Map;let h=-Infinity;this.push=function(m){m=m+255>>8;d.has(m)&&clearTimeout(d.get(m));d.set(m,setTimeout(function(){d.delete(m);0==d.length?h=-Infinity:m==h&&(h=Math.max(...d.keys()),console.assert(h<m))},1E3));h=Math.max(m,h);return h<<8}}function Ha(d){return function(){d();const h=K.riveScripting;if(h)for(const m of h.frameBoundary())console.warn(m)}}const Ka=K.onRuntimeInitialized;
K.onRuntimeInitialized=function(){function d(){K.onAssetChange&&K.onAssetChange()}Ka&&Ka();K.startFileScripts=function(E){const J=K.riveScripting;return E&&J&&E.startScripts?J.prepare().then(function(){E.startScripts();return E}):Promise.resolve(E)};let h=K.decodeAudio;K.decodeAudio=function(E,J,P=null){E=h(E,P??null);J(E)};let m=K.decodeFont;K.decodeFont=function(E,J,P=null){E=m(E,P??null);J(E)};const u=K.FileAsset.prototype.decode;K.FileAsset.prototype.decode=function(E,J){E=u.call(this,E,J??null);
d();return E};[["ImageAsset","setRenderImage"],["FontAsset","setFont"],["AudioAsset","setAudioSource"]].forEach(function([E,J]){if(K[E]){E=K[E].prototype;var P=E[J];E[J]=function(S){P.call(this,S);d()}}});let A=K.setFallbackFontCb;K.setFallbackFontCallback="function"===typeof A?function(E){A(E)}:function(){console.warn("Module.setFallbackFontCallback called, but text support is not enabled in this build.")};"function"!==typeof K.setSystemLanguages&&(K.setSystemLanguages=function(){});const D=K.FileAssetLoader;
K.ptrToAsset=E=>{let J=K.ptrToFileAsset(E);return J.isImage?K.ptrToImageAsset(E):J.isFont?K.ptrToFontAsset(E):J.isAudio?K.ptrToAudioAsset(E):J};K.CustomFileAssetLoader=D.extend("CustomFileAssetLoader",{__construct:function({loadContents:E}){this.__parent.__construct.call(this);this.Tb=E},loadContents:function(E,J){E=K.ptrToAsset(E);return this.Tb(E,J)}});K.CDNFileAssetLoader=D.extend("CDNFileAssetLoader",{__construct:function(E){this.__parent.__construct.call(this);this.Vb=E??null},loadContents:function(E){let J=
K.ptrToAsset(E);E=J.cdnUuid;if(""===E)return!1;const P=this.Vb??null;(function(S,T){var U=new XMLHttpRequest;U.responseType="arraybuffer";U.onreadystatechange=function(){4==U.readyState&&200==U.status&&T(U)};U.open("GET",S,!0);U.send(null)})(J.cdnBaseUrl+"/"+E,S=>{J.decode(new Uint8Array(S.response),P)});return!0}});K.FallbackFileAssetLoader=D.extend("FallbackFileAssetLoader",{__construct:function(){this.__parent.__construct.call(this);this.tb=[]},addLoader:function(E){this.tb.push(E)},loadContents:function(E,
J){for(let P of this.tb)if(P.loadContents(E,J))return!0;return!1}});let F=K.computeAlignment;K.computeAlignment=function(E,J,P,S,T=1){return F.call(this,E,J,P,S,T)}};
(function(){function d(q,a,f=null){const c=q.dc,n=q.ra,p=q.qa,t=q.Da??{i:!1};let k=null;const b=()=>{const z=a().buffer;if(null===k||k.buffer!==z)k=new Uint8Array(z);return k},e=(z,x)=>{if(0>x||(z>>>0)+x>b().length)throw new RangeError("module range out of bounds");z=4096<x?q.ab(x):q.Ma(x);if(0===z)throw Error(`could not stage ${x} bytes for the host`);return z},g=(z,x)=>{const r=e(z,x);z>>>=0;q.Y().set(k.subarray(z,z+x),r);t.i&&(t.Ba+=x);return r},l=(z,x)=>{0!==z&&4096<x&&q.da(z)},w=(z,x,r)=>{0!==
r&&(b().set(q.Y().subarray(z,z+r),x>>>0),t.i&&(t.za+=r))},G=(z,x)=>{const r=A(a().buffer,z),y=n();let v=0;try{v=g(z,r),x(v,r)}finally{l(v,r),p(y)}},N=z=>x=>G(x,(r,y)=>c.Pe(z,r,y));return{env:{seed:()=>Date.now()*Math.random(),emscripten_get_now:()=>performance.now(),emscripten_date_now:()=>Date.now(),trace:(z,x,r,y,v,C,I)=>G(z,(Q,ea)=>c.zk(Q,ea,x,r,y,v,C,I)),"console.caller":()=>{},"console.log":N(0),"console.debug":N(0),"console.info":N(0),"console.warn":N(0),"console.error":N(0),"console.time":N(1),
"console.timeLog":N(2),"console.timeEnd":N(3)},rive_rt_v1:(null===f||"rive_rt_v1"===f)&&{log:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r),c.xj(z,v,r)}finally{l(v,r),p(y)}},mark_needs_update:c.yj,budget_exceeded:c.rj,error:(z,x)=>{const r=n();let y=0;try{y=g(z,x),c.vj(y,x)}finally{l(y,x),p(r)}},now:()=>performance.now(),date_now:()=>Date.now(),features:()=>7,debug_enter:c.sj,debug_line:c.uj,debug_leave:c.tj,utc_offset:c.zj,is_dst:c.wj,zone_name:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.Aj(z,
v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},arg:(z,x,r,y)=>{const v=n();let C=0,I=0;try{C=g(z,x);I=g(r,y);const Q=c.qj(C,x,I,y);w(I,r,y);return Q}finally{l(I,y),l(C,x),p(v)}},release_pages:()=>{}},rive_data_v1:(null===f||"rive_data_v1"===f)&&{view_model:c.Uf,root_view_model:c.Of,global_view_model:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.sf(z,v,r)}finally{l(v,r),p(y)}},global_view_model_names:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.tf(z,v,r);w(v,x,r);return C}finally{l(v,r),
p(y)}},context:c.df,context_parent:c.gf,context_view_model:c.jf,context_release:c.hf,context_equal:c.ef,context_identity:c.ff,has_view_model:(z,x)=>{const r=n();let y=0;try{return y=g(z,x),c.uf(y,x)}finally{l(y,x),p(r)}},new_view_model:(z,x,r,y)=>{const v=n();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.If(C,x,I,y)}finally{l(I,y),l(C,x),p(v)}},vmi_release:c.jg,vmi_number:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.hg(z,v,r)}finally{l(v,r),p(y)}},vmi_boolean:(z,x,r)=>{const y=n();let v=0;try{return v=
g(x,r),c.Zf(z,v,r)}finally{l(v,r),p(y)}},vmi_string:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.kg(z,v,r)}finally{l(v,r),p(y)}},vmi_trigger:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.mg(z,v,r)}finally{l(v,r),p(y)}},vmi_color:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.$f(z,v,r)}finally{l(v,r),p(y)}},vmi_view_model:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.ng(z,v,r)}finally{l(v,r),p(y)}},vmi_property:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{I=g(x,r);Q=g(y,4*v);const ea=
c.ig(z,I,r,Q,v);w(Q,y,4*v);return ea}finally{l(Q,4*v),l(I,r),p(C)}},vmi_instance:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.fg(z,v,r)}finally{l(v,r),p(y)}},vmi_symbol_index:c.lg,vmi_equal:c.bg,vmi_identity:c.dg,view_model_get:c.Vf,vmi_list:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.gg(z,v,r)}finally{l(v,r),p(y)}},vmi_enum:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.ag(z,v,r)}finally{l(v,r),p(y)}},vmi_image:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.eg(z,v,r)}finally{l(v,
r),p(y)}},vmi_font:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.cg(z,v,r)}finally{l(v,r),p(y)}},vmi_blob:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Yf(z,v,r)}finally{l(v,r),p(y)}},vmi_artboard:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Xf(z,v,r)}finally{l(v,r),p(y)}},image_get:c.vf,image_set:c.wf,font_get:c.pf,font_set:c.rf,font_release:c.qf,blob_present:c.We,blob_get:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.Ue(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},blob_read:(z,
x,r,y)=>{const v=n();let C=0;try{C=e(r,y);const I=c.Xe(z,x,C,y);w(C,r,I>>>0<=y?I>>>0:0);return I}finally{l(C,y),p(v)}},blob_name:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.Ve(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},blob_set:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r),c.Ze(z,v,r)}finally{l(v,r),p(y)}},blob_clear:c.Te,blob_seen:c.Ye,blob_changed:c.Se,artboard_get:c.Qe,artboard_set:c.Re,enum_get:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.lf(z,v,r);w(v,x,r);return C}finally{l(v,
r),p(y)}},enum_set:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r),c.mf(z,v,r)}finally{l(v,r),p(y)}},enum_values:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.nf(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},prop_release:c.Nf,prop_equal:c.Lf,prop_identity:c.Mf,trigger_fire:c.Sf,list_length:c.Af,list_push:c.Cf,list_pop:c.Bf,list_shift:c.Gf,list_clear:c.xf,list_swap:c.Hf,list_insert:c.zf,list_remove:c.Df,list_remove_at:c.Ff,list_remove_all_of:c.Ef,list_get:c.yf,view_model_set:c.Wf,color_get:c.bf,
color_set:c.cf,number_get:c.Jf,number_set:c.Kf,boolean_get:c.$e,boolean_set:c.af,string_get:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.Qf(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},string_changed:c.Pf,string_set:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r),c.Rf(z,v,r)}finally{l(v,r),p(y)}},watch:c.og,unwatch:c.Tf,convert_result:(z,x,r,y,v,C)=>{const I=n();let Q=0;try{Q=g(v,C),c.kf(z,x,r,y,Q,C)}finally{l(Q,C),p(I)}}},rive_artboard_v1:(null===f||"rive_artboard_v1"===f)&&{release:c.Ld,advance:c.Vc,
draw:c.cd,instance:c.pd,data:c.bd,width:c.Rd,height:c.md,set_width:c.Pd,set_height:c.Od,frame_origin:c.kd,set_frame_origin:c.Nd,bounds:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.ad(z,v,r),w(v,x,4*r)}finally{l(v,4*r),p(y)}},pointer_event:c.Jd,scroll_event:c.Md,gamepad_event:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.ld(z,v,r)}finally{l(v,r),p(y)}},keyboard_event:c.qd,text_event:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Qd(z,v,r)}finally{l(v,r),p(y)}},animation:(z,x,r)=>{const y=
n();let v=0;try{return v=g(x,r),c.Wc(z,v,r)}finally{l(v,r),p(y)}},animation_release:c.Zc,animation_duration:c.Yc,animation_advance:c.Xc,animation_set_time:c.$c,add_to_path:c.Uc,node:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.rd(z,v,r)}finally{l(v,r),p(y)}},node_release:c.Ed,node_transform:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.Hd(z,v,r),w(v,x,4*r)}finally{l(v,4*r),p(y)}},node_set:c.Fd,node_world_transform:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.Id(z,v,r),w(v,x,4*r)}finally{l(v,
4*r),p(y)}},node_set_world_transform:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.Gd(z,v,r)}finally{l(v,4*r),p(y)}},node_decompose:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.vd(z,v,r)}finally{l(v,4*r),p(y)}},node_path_verbs:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.Cd(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},node_path_points:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.Bd(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},node_paint:(z,x,r)=>{const y=n();let v=0;try{v=
g(x,4*r);const C=c.zd(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},node_children:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.ud(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},node_parent:c.Ad,property_key:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Kd(z,v,r)}finally{l(v,r),p(y)}},draw_visit:c.ed,draw_modulated:c.dd,drawable_draw:c.fd,drawable_value:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,4*y);const I=c.jd(z,x,C,y);w(C,r,4*y);return I}finally{l(C,4*y),p(v)}},drawable_string:(z,
x,r,y)=>{const v=n();let C=0;try{C=g(r,y);const I=c.hd(z,x,C,y);w(C,r,y);return I}finally{l(C,y),p(v)}},drawable_properties:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.gd(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},node_ref:c.Dd,node_live:c.xd,host_artboard:c.nd,host_node:c.od,node_name:(z,x,r)=>{const y=n();let v=0;try{v=e(x,r);const C=c.yd(z,v,r);w(v,x,C>>>0<=r?C>>>0:0);return C}finally{l(v,r),p(y)}},node_find:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.wd(z,v,r)}finally{l(v,
r),p(y)}},node_artboard_metrics:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.sd(z,v,r),w(v,x,4*r)}finally{l(v,4*r),p(y)}},node_bounds:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,4*y),c.td(z,x,C,y),w(C,r,4*y)}finally{l(C,4*y),p(v)}}},rive_audio_v1:(null===f||"rive_audio_v1"===f)&&{source:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.le(z,v,r)}finally{l(v,r),p(y)}},source_release:c.oe,source_duration:c.ne,source_sample_rate:c.pe,source_channels:c.me,source_to_blob:c.qe,stream:c.re,stream_ring:c.ve,
stream_seeks:c.ye,stream_channels:c.se,stream_sample_rate:c.we,stream_seek_frame:c.xe,stream_set_loop:c.ze,stream_ended:c.te,stream_release:c.ue,play:c.Sd,play_at_time:c.Ud,play_in_time:c.Wd,play_at_frame:c.Td,play_in_frame:c.Vd,time:c.Ae,time_frame:c.Be,sample_rate:c.Zd,processor_sample_rate:c.Yd,processor_channels:c.Xd,sound_release:c.ce,sound_play:c.be,sound_pause:c.ae,sound_resume:c.de,sound_stop:c.he,sound_seek:c.ee,sound_seek_frame:c.fe,sound_completed:c.$d,sound_time:c.ie,sound_time_frame:c.je,
sound_volume:c.ke,sound_set_volume:c.ge},rive_path_v1:(null===f||"rive_path_v1"===f)&&{"new":c.bj,update:(z,x,r,y,v,C)=>{const I=n();let Q=0,ea=0;try{Q=g(x,r),ea=g(y,4*v),c.ej(z,Q,r,ea,v,C)}finally{l(ea,4*v),l(Q,r),p(I)}},release:c.dj,add:c.$i,verbs:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.fj(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},points:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.cj(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},effect_result:(z,x,r,y)=>{const v=
n();let C=0,I=0;try{C=g(z,x),I=g(r,4*y),c.aj(C,x,I,y)}finally{l(I,4*y),l(C,x),p(v)}}},rive_measure_v1:(null===f||"rive_measure_v1"===f)&&{path_new:(z,x,r,y)=>{const v=n();let C=0,I=0;try{return C=g(z,x),I=g(r,4*y),c.yi(C,x,I,y)}finally{l(I,4*y),l(C,x),p(v)}},contours_new:(z,x,r,y)=>{const v=n();let C=0,I=0;try{return C=g(z,x),I=g(r,4*y),c.ti(C,x,I,y)}finally{l(I,4*y),l(C,x),p(v)}},contour_next:c.si,length:c.xi,is_closed:c.wi,pos_tan:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,4*y),c.zi(z,x,C,y),w(C,
r,4*y)}finally{l(C,4*y),p(v)}},warp:(z,x,r,y,v)=>{const C=n();let I=0;try{I=g(y,4*v),c.Bi(z,x,r,I,v),w(I,y,4*v)}finally{l(I,4*v),p(C)}},extract:c.ui,extract_read:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{I=g(x,r);Q=g(y,4*v);const ea=c.vi(z,I,r,Q,v);w(I,x,r);w(Q,y,4*v);return ea}finally{l(Q,4*v),l(I,r),p(C)}},release:c.Ai},rive_paint_v1:(null===f||"rive_paint_v1"===f)&&{"new":c.Si,release:c.Ti,style:c.Wi,color:c.Pi,thickness:c.Xi,join:c.Ri,cap:c.Oi,blend_mode:c.Ni,feather:c.Qi,shader:c.Ui,shader_transform:(z,
x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.Vi(z,v,r)}finally{l(v,4*r),p(y)}}},rive_canvas_v1:(null===f||"rive_canvas_v1"===f)&&{"new":c.Le,release:c.Me,width:c.Oe,height:c.Je,resize:c.Ne,image:c.Ke,begin_frame:c.He,end_frame:c.Ie},rive_gpu_v1:(null===f||"rive_gpu_v1"===f)&&{features:(z,x)=>{const r=n();let y=0;try{y=g(z,4*x);const v=c.oh(y,x);w(y,z,4*x);return v}finally{l(y,4*x),p(r)}},canvas_new:c.gh,canvas_release:c.hh,canvas_color_view:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.eh(z,
v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},canvas_image:c.fh,canvas_resize:(z,x,r,y,v)=>{const C=n();let I=0;try{I=g(y,4*v);const Q=c.ih(z,x,r,I,v);w(I,y,4*v);return Q}finally{l(I,4*v),p(C)}},target_view:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.Oh(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},pass_begin:(z,x,r,y)=>{const v=n();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.qh(C,x,I,y)}finally{l(I,y),l(C,x),p(v)}},pass_set_pipeline:c.zh,pass_set_vertex_buffer:c.Ch,pass_set_index_buffer:c.yh,
pass_set_bind_group:(z,x,r,y,v)=>{const C=n();let I=0;try{I=g(y,v),c.wh(z,x,r,I,v)}finally{l(I,v),p(C)}},pass_set_viewport:c.Dh,pass_set_scissor:c.Ah,pass_set_stencil_reference:c.Bh,pass_set_blend_color:c.xh,pass_draw:c.rh,pass_draw_indexed:c.sh,pass_finish:c.uh,pass_release:c.vh,image_view:c.ph,buffer_new:(z,x,r,y,v)=>{const C=n();let I=0;try{return I=g(y,v),c.Zg(z,x,r,I,v)}finally{l(I,v),p(C)}},buffer_update:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,y),c.bh(z,x,C,y)}finally{l(C,y),p(v)}},buffer_update_blob:c.dh,
buffer_new_blob:c.$g,buffer_release:c.ah,texture_new:(z,x)=>{const r=n();let y=0;try{return y=g(z,x),c.Ph(y,x)}finally{l(y,x),p(r)}},texture_upload:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{I=g(x,r),Q=g(y,v),c.Rh(z,I,r,Q,v)}finally{l(Q,v),l(I,r),p(C)}},texture_release:c.Qh,sampler_new:(z,x)=>{const r=n();let y=0;try{return y=g(z,x),c.Gh(y,x)}finally{l(y,x),p(r)}},sampler_release:c.Hh,texture_view_new:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Sh(z,v,r)}finally{l(v,r),p(y)}},texture_view_release:c.Th,
shader_target:c.Nh,shader_asset_bytes:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{I=g(x,r);Q=g(y,v);const ea=c.Ih(z,I,r,Q,v);w(Q,y,v);return ea}finally{l(Q,v),l(I,r),p(C)}},shader_asset_id:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Jh(z,v,r)}finally{l(v,r),p(y)}},shader_module_from_asset:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(x,r),c.Kh(z,C,r,y)}finally{l(C,r),p(v)}},shader_module_from_rstb:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(z,x),c.Lh(C,x,r,y)}finally{l(C,x),p(v)}},shader_module_release:c.Mh,
bind_group_layout_new:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Ug(z,v,r)}finally{l(v,r),p(y)}},bind_group_layout_release:c.Vg,bind_group_layout_from_shader:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(r,4*y),c.Sg(z,x,C,y)}finally{l(C,4*y),p(v)}},bind_group_layout_from_shaders:(z,x,r,y,v)=>{const C=n();let I=0;try{return I=g(y,4*v),c.Tg(z,x,r,I,v)}finally{l(I,4*v),p(C)}},bind_group_layout_from_entries:(z,x,r,y,v,C,I)=>{const Q=n();let ea=0,ra=0;try{return ea=g(x,r),ra=g(v,C),c.Rg(z,ea,
r,y,ra,C,I)}finally{l(ra,C),l(ea,r),p(Q)}},bind_group_new:(z,x,r,y,v,C,I)=>{const Q=n();let ea=0,ra=0,za=0;try{return ea=g(x,r),ra=g(y,v),za=g(C,I),c.Wg(z,ea,r,ra,v,za,I)}finally{l(za,I),l(ra,v),l(ea,r),p(Q)}},bind_group_release:c.Yg,pipeline_new:(z,x,r,y)=>{const v=n();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.Eh(C,x,I,y)}finally{l(I,y),l(C,x),p(v)}},pipeline_release:c.Fh,bind_group_layout_from_compute_entry:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(x,r),c.Qg(z,C,r,y)}finally{l(C,r),p(v)}},
bind_group_new_v2:(z,x,r,y)=>{const v=n();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.Xg(C,x,I,y)}finally{l(I,y),l(C,x),p(v)}},compute_pipeline_new:(z,x,r,y,v,C,I)=>{const Q=n();let ea=0,ra=0,za=0;try{return ea=g(x,r),ra=g(y,4*v),za=g(C,I),c.nh(z,ea,r,ra,v,za,I)}finally{l(za,I),l(ra,4*v),l(ea,r),p(Q)}},compute_pass_begin:(z,x)=>{const r=n();let y=0;try{return y=g(z,x),c.jh(y,x)}finally{l(y,x),p(r)}},compute_pass_set_pipeline:c.mh,compute_pass_dispatch:c.kh,pass_draw_indirect:c.th,compute_pass_dispatch_indirect:c.lh},
rive_mat4_v1:(null===f||"rive_mat4_v1"===f)&&{multiply:(z,x,r,y,v,C)=>{const I=n();let Q=0,ea=0,ra=0;try{Q=g(z,x),ea=g(r,y),ra=g(v,C),c.ri(Q,x,ea,y,ra,C),w(Q,z,x)}finally{l(ra,C),l(ea,y),l(Q,x),p(I)}},invert:(z,x,r,y)=>{const v=n();let C=0,I=0;try{C=g(z,x);I=g(r,y);const Q=c.pi(C,x,I,y);w(C,z,x);return Q}finally{l(I,y),l(C,x),p(v)}}},rive_buffer_v1:(null===f||"rive_buffer_v1"===f)&&{"new":c.Ee,update:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r),c.Ge(z,v,r)}finally{l(v,r),p(y)}},release:c.Fe},rive_mesh_instances_v1:(null===
f||"rive_mesh_instances_v1"===f)&&{"new":c.Ci,resize:c.Ei,update:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,y),c.Fi(z,x,C,y)}finally{l(C,y),p(v)}},release:c.Di},rive_blob_v1:(null===f||"rive_blob_v1"===f)&&{asset_bytes:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{I=g(x,r);Q=g(y,v);const ea=c.Ce(z,I,r,Q,v);w(Q,y,v);return ea}finally{l(Q,v),l(I,r),p(C)}},asset_read:(z,x,r,y,v,C)=>{const I=n();let Q=0,ea=0;try{Q=g(x,r);ea=e(v,C);const ra=c.De(z,Q,r,y,ea,C);w(ea,v,ra>>>0<=C?ra>>>0:0);return ra}finally{l(ea,
C),l(Q,r),p(I)}}},rive_image_v1:(null===f||"rive_image_v1"===f)&&{from_asset:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Wh(z,v,r)}finally{l(v,r),p(y)}},width:c.ai,height:c.Yh,release:c.$h,decode:(z,x,r)=>{const y=n();let v=0;try{return v=g(z,x),c.Uh(v,x,r)}finally{l(v,x),p(y)}},decode_cancel:c.Vh,load:(z,x)=>{const r=n();let y=0;try{return y=g(z,x),c.Zh(y,x)}finally{l(y,x),p(r)}},from_pixels:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(r,y),c.Xh(z,x,C,y)}finally{l(C,y),p(v)}}},rive_font_v1:(null===
f||"rive_font_v1"===f)&&{from_asset:(z,x,r)=>{const y=n();let v=0;try{return v=g(x,r),c.Hg(z,v,r)}finally{l(v,r),p(y)}},decode:(z,x)=>{const r=n();let y=0;try{return y=g(z,x),c.Fg(y,x)}finally{l(y,x),p(r)}},release:c.Ng,metrics:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.Mg(z,v,r),w(v,x,4*r)}finally{l(v,4*r),p(y)}},weight:c.Og,is_italic:c.Lg,axis_count:c.Dg,axis:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,4*y),c.Cg(z,x,C,y),w(C,r,4*y)}finally{l(C,4*y),p(v)}},axis_value:c.Eg,features:(z,x,r)=>{const y=
n();let v=0;try{v=g(x,4*r);const C=c.Gg(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},has_glyph:c.Kg,with_options:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{return I=g(x,4*r),Q=g(y,4*v),c.Pg(z,I,r,Q,v)}finally{l(Q,4*v),l(I,4*r),p(C)}},glyph_verbs:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,y);const I=c.Jg(z,x,C,y);w(C,r,y);return I}finally{l(C,y),p(v)}},glyph_points:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,4*y);const I=c.Ig(z,x,C,y);w(C,r,4*y);return I}finally{l(C,4*y),p(v)}}},rive_text_v1:(null===
f||"rive_text_v1"===f)&&{"new":c.uk,release:c.vk,append:(z,x,r,y,v,C,I,Q,ea)=>{const ra=n();let za=0;try{za=g(x,r),c.ik(z,za,r,y,v,C,I,Q,ea)}finally{l(za,r),p(ra)}},set_marks:c.yk,clear:c.lk,layout:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r),c.rk(z,v,r)}finally{l(v,r),p(y)}},draw:c.mk,draw_lines:c.nk,bounds:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r),c.jk(z,v,r),w(v,x,4*r)}finally{l(v,4*r),p(y)}},length:c.sk,lines:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.tk(z,v,r);w(v,x,4*r);return C}finally{l(v,
4*r),p(y)}},runs:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.wk(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},glyphs:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.pk(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},hit_test:c.qk,caret:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,4*y);const I=c.kk(z,x,C,y);w(C,r,4*y);return I}finally{l(C,4*y),p(v)}},selection_rects:(z,x,r,y,v)=>{const C=n();let I=0;try{I=g(y,4*v);const Q=c.xk(z,x,r,I,v);w(I,y,4*v);return Q}finally{l(I,4*v),
p(C)}}},rive_shader_v1:(null===f||"rive_shader_v1"===f)&&{linear:c.Bj,radial:c.Cj,release:c.Dj},rive_test_v1:(null===f||"rive_test_v1"===f)&&{blob:(z,x,r,y)=>{const v=n();let C=0,I=0;try{C=g(z,x);I=g(r,y);const Q=c.hk(C,x,I,y);w(I,r,y);return Q}finally{l(I,y),l(C,x),p(v)}}},rive_transition_v1:(null===f||"rive_transition_v1"===f)&&{child_draw:c.Ak,child_width:c.Ck,child_height:c.Bk},rive_renderer_v1:(null===f||"rive_renderer_v1"===f)&&{save:c.oj,restore:c.nj,transform:c.pj,draw_path:c.kj,clip_path:c.gj,
modulate_opacity:c.mj,modulate_color:c.lj,draw_image:c.hj,draw_image_mesh:c.ij,draw_image_mesh_instanced:c.jj},rive_net_v1:(null===f||"rive_net_v1"===f)&&{fetch:(z,x,r)=>{const y=n();let v=0;try{return v=g(z,x),c.Li(v,x,r)}finally{l(v,x),p(y)}},fetch_cancel:c.Mi,body_read:c.Ii,body_take:(z,x,r)=>{const y=n();let v=0;try{v=e(x,r);const C=c.Ji(z,v,r);w(v,x,C>>>0<=r?C>>>0:0);return C}finally{l(v,r),p(y)}},body_blob:c.Gi,body_unwait:c.Ki,body_cancel:c.Hi},rive_file_v1:(null===f||"rive_file_v1"===f)&&
{decode:(z,x,r,y)=>{const v=n();let C=0,I=0;try{C=g(z,x);I=g(r,4*y);const Q=c.yg(C,x,I,y);w(I,r,4*y);return Q}finally{l(I,4*y),l(C,x),p(v)}},decode_blob:(z,x,r)=>{const y=n();let v=0;try{v=g(x,4*r);const C=c.zg(z,v,r);w(v,x,4*r);return C}finally{l(v,4*r),p(y)}},release:c.Bg,artboard_count:c.qg,artboard_name:(z,x,r,y)=>{const v=n();let C=0;try{C=g(r,y);const I=c.rg(z,x,C,y);w(C,r,y);return I}finally{l(C,y),p(v)}},bindable:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(x,r),c.sg(z,C,r,y)}finally{l(C,
r),p(v)}},bindable_release:c.xg,bindable_name:(z,x,r)=>{const y=n();let v=0;try{v=g(x,r);const C=c.wg(z,v,r);w(v,x,r);return C}finally{l(v,r),p(y)}},bindable_data:c.tg,host_bindable:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(x,r),c.Ag(z,C,r,y)}finally{l(C,r),p(v)}},bindable_equal:c.ug,bindable_identity:c.vg,artboard:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(x,r),c.pg(z,C,r,y)}finally{l(C,r),p(v)}}},rive_lanes_v1:(null===f||"rive_lanes_v1"===f)&&{start:(z,x,r,y,v,C)=>{const I=n();let Q=0,
ea=0;try{return Q=g(r,y),ea=g(v,4*C),c.ii(z,x,Q,y,ea,C)}finally{l(ea,4*C),l(Q,y),p(I)}},state:c.ki,failed:(z,x,r)=>{const y=n();let v=0;try{v=e(x,r);const C=c.fi(z,v,r);w(v,x,C>>>0<=r?C>>>0:0);return C}finally{l(v,r),p(y)}},stop:c.li,release:c.gi,result:c.hi,watch:c.oi,wait:c.mi,cancel_wait:c.ei,wait_within:c.ni},rive_jobs_v1:(null===f||"rive_jobs_v1"===f)&&{threads:c.di,join:c.bi,join_any:(z,x,r)=>{const y=n();let v=0;try{return v=g(z,4*x),c.ci(v,x,r)}finally{l(v,4*x),p(y)}}},rive_parallel_v1:(null===
f||"rive_parallel_v1"===f)&&{size:c.Zi,run:c.Yi,waiting:()=>{}},rive_shared_v1:(null===f||"rive_shared_v1"===f)&&{region_create:c.Mj,region_size:c.Qj,region_lock:c.Nj,region_unlock:c.Rj,region_read:(z,x,r,y)=>{const v=n();let C=0;try{C=e(r,y);const I=c.Pj(z,x,C,y);w(C,r,0!==I?y:0);return I}finally{l(C,y),p(v)}},region_write:(z,x,r,y)=>{const v=n();let C=0;try{return C=g(r,y),c.Sj(z,x,C,y)}finally{l(C,y),p(v)}},region_poisoned:c.Oj,atomic_load:c.Gj,atomic_store:c.Hj,atomic_add:c.Ej,atomic_cas:c.Fj,
ring_create:c.Vj,ring_write:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{return I=g(x,r),Q=g(y,4*v),c.$j(z,I,r,Q,v)}finally{l(Q,4*v),l(I,r),p(C)}},ring_read:(z,x,r)=>{const y=n();let v=0;try{v=e(x,r);const C=c.Xj(z,v,r);z=C-1;w(v,x,z>>>0<=r?z>>>0:0);return C}finally{l(v,r),p(y)}},ring_drop:c.Wj,ring_used:c.Zj,ring_signal:c.Yj,snapshot_create:c.dk,snapshot_publish:(z,x,r,y,v)=>{const C=n();let I=0,Q=0;try{return I=g(x,r),Q=g(y,4*v),c.ek(z,I,r,Q,v)}finally{l(Q,4*v),l(I,r),p(C)}},snapshot_read:(z,x,r)=>
{const y=n();let v=0;try{v=e(x,r);const C=c.fk(z,v,r);z=C-1;w(v,x,z>>>0<=r?z>>>0:0);return C}finally{l(v,r),p(y)}},snapshot_seq:c.gk,read_done:c.Lj,signal_create:c.ak,signal_notify:c.bk,signal_seq:c.ck,blob_create:(z,x)=>{const r=n();let y=0;try{return y=g(z,x),c.Ij(y,x)}finally{l(y,x),p(r)}},blob_size:c.Kj,blob_read:(z,x,r,y)=>{const v=n();let C=0;try{C=e(r,y);const I=c.Jj(z,x,C,y);w(C,r,I>>>0<=y?I>>>0:0);return I}finally{l(C,y),p(v)}},retain:c.Uj,release:c.Tj}}}function h(q,a,f=null){const c=a.Da??
{i:!1},n=()=>{const k=Error(a.j);a.j=null;throw k;},p=()=>{throw Error("librive faulted in a nested script call");},t=()=>{throw Error("script VM was released");};return{xj:(null===f||"rive_rt_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(0)),yj:(null===f||"rive_rt_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(1)),rj:(null===f||"rive_rt_v1"===f)&&(k=>b=>{0===
a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(2)),vj:(null===f||"rive_rt_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(3)),sj:(null===f||"rive_rt_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(4)),uj:(null===f||"rive_rt_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;
}a.h&&p();null!==a.j&&n();return e})(q(5)),tj:(null===f||"rive_rt_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{k(a.g)}catch(e){var b=e;a.h=!0;throw b;}a.h&&p();null!==a.j&&n()})(q(6)),zj:(null===f||"rive_rt_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(7)),wj:(null===f||"rive_rt_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(8)),Aj:(null===
f||"rive_rt_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(9)),qj:(null===f||"rive_rt_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(10)),Uf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(11)),Of:(null===f||
"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(12)),sf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(13)),tf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(14)),df:(null===f||"rive_data_v1"===
f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(15)),gf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(16)),jf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(17)),hf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&
t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(18)),ef:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(19)),ff:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(20)),uf:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,
b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(21)),If:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(22)),jg:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(23)),hg:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=
w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(24)),Zf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(25)),kg:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(26)),mg:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=
w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(27)),$f:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(28)),ng:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(29)),ig:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=
N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(30)),fg:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(31)),lg:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(32)),bg:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=
!0,b;}a.h&&p();null!==a.j&&n();return g})(q(33)),dg:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(34)),Vf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(35)),gg:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&
p();null!==a.j&&n();return l})(q(36)),ag:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(37)),eg:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(38)),cg:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,
b;}a.h&&p();null!==a.j&&n();return l})(q(39)),Yf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(40)),Xf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(41)),vf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;
}a.h&&p();null!==a.j&&n();return e})(q(42)),wf:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(43)),pf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(44)),rf:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(45)),
qf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(46)),We:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(47)),Ue:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(48)),Xe:(null===f||"rive_data_v1"===
f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(49)),Ve:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(50)),Ze:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(51)),Te:(null===f||"rive_data_v1"===f)&&
(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(52)),Ye:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(53)),Se:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(54)),Qe:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(55)),Re:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(56)),lf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(57)),mf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();
null!==a.j&&n()})(q(58)),nf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(59)),Nf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(60)),Lf:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(61)),
Mf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(62)),Sf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(63)),Af:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(64)),Cf:(null===f||"rive_data_v1"===f)&&(k=>
(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(65)),Bf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(66)),Gf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(67)),xf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,
b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(68)),Hf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(69)),zf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(70)),Df:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==
a.j&&n()})(q(71)),Ff:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(72)),Ef:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(73)),yf:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(74)),Wf:(null===f||"rive_data_v1"===
f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(75)),bf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(76)),cf:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(77)),Jf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=
k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(78)),Kf:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(79)),$e:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(80)),af:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,
b;}a.h&&p();null!==a.j&&n()})(q(81)),Qf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(82)),Pf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(83)),Rf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==
a.j&&n()})(q(84)),og:(null===f||"rive_data_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(85)),Tf:(null===f||"rive_data_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(86)),kf:(null===f||"rive_data_v1"===f)&&(k=>(b,e,g,l,w,G)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(87)),Ld:(null===f||"rive_artboard_v1"===
f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(88)),Vc:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(89)),cd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(90)),pd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&
c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(91)),bd:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(92)),Rd:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(93)),md:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;
try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(94)),Pd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(95)),Od:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(96)),kd:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(97)),Nd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(98)),ad:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(99)),Jd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,
b;}a.h&&p();null!==a.j&&n();return G})(q(100)),Md:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l,w,G,N,z,x)=>{0===a.g&&t();c.i&&c.l++;let r;try{r=k(a.g,b,e,g,l,w,G,N,z,x)}catch(y){throw b=y,a.h=!0,b;}a.h&&p();null!==a.j&&n();return r})(q(101)),ld:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(102)),qd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;
let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(103)),Qd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(104)),Wc:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(105)),Zc:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===
a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(106)),Yc:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(107)),Xc:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(108)),$c:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&
c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(109)),Uc:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l,w,G,N,z)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N,z)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(110)),rd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(111)),Ed:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&
c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(112)),Hd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(113)),Fd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(114)),Id:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(115)),Gd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(116)),vd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(117)),Cd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();
null!==a.j&&n();return l})(q(118)),Bd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(119)),zd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(120)),ud:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=
w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(121)),Ad:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(122)),Kd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(123)),ed:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(124)),dd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(125)),fd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(126)),jd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();
null!==a.j&&n();return w})(q(127)),hd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(128)),gd:(null===f||"rive_artboard_v1"===f)&&(k=>void 0===k?m("rive_artboard_v1","drawable_properties"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(129)),Dd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===
a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(130)),xd:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(131)),nd:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(132)),od:(null===f||"rive_artboard_v1"===f)&&(k=>b=>{0===a.g&&
t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(133)),yd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(134)),wd:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(135)),sd:(null===f||"rive_artboard_v1"===f)&&(k=>
(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(136)),td:(null===f||"rive_artboard_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(137)),le:(null===f||"rive_audio_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(138)),oe:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&
t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(139)),ne:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(140)),pe:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(141)),me:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,
b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(142)),qe:(null===f||"rive_audio_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(143)),re:(null===f||"rive_audio_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(144)),ve:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;
try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(145)),ye:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(146)),se:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(147)),we:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(148)),xe:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(149)),ze:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(150)),te:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();
null!==a.j&&n();return e})(q(151)),ue:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(152)),Sd:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(153)),Ud:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(154)),
Wd:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(155)),Td:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(156)),Vd:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(157)),
Ae:(null===f||"rive_audio_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(158)),Be:(null===f||"rive_audio_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(159)),Zd:(null===f||"rive_audio_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(160)),Yd:(null===f||"rive_audio_v1"===
f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(161)),Xd:(null===f||"rive_audio_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(162)),ce:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(163)),be:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,
b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(164)),ae:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(165)),de:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(166)),he:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(167)),
ee:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(168)),fe:(null===f||"rive_audio_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(169)),$d:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(170)),ie:(null===
f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(171)),je:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(172)),ke:(null===f||"rive_audio_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(173)),ge:(null===f||"rive_audio_v1"===
f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(174)),bj:(null===f||"rive_path_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(175)),ej:(null===f||"rive_path_v1"===f)&&(k=>(b,e,g,l,w,G)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(176)),dj:(null===f||"rive_path_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&
c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(177)),$i:(null===f||"rive_path_v1"===f)&&(k=>(b,e,g,l,w,G,N,z)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N,z)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(178)),fj:(null===f||"rive_path_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(179)),cj:(null===f||"rive_path_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;
let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(180)),aj:(null===f||"rive_path_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(181)),yi:(null===f||"rive_measure_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(182)),ti:(null===f||"rive_measure_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();
c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(183)),si:(null===f||"rive_measure_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(184)),xi:(null===f||"rive_measure_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(185)),wi:(null===f||"rive_measure_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&
c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(186)),zi:(null===f||"rive_measure_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(187)),Bi:(null===f||"rive_measure_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(188)),ui:(null===f||"rive_measure_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;
let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(189)),vi:(null===f||"rive_measure_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(190)),Ai:(null===f||"rive_measure_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(191)),Si:(null===f||"rive_paint_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=
k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(192)),Ti:(null===f||"rive_paint_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(193)),Wi:(null===f||"rive_paint_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(194)),Pi:(null===f||"rive_paint_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();
null!==a.j&&n()})(q(195)),Xi:(null===f||"rive_paint_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(196)),Ri:(null===f||"rive_paint_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(197)),Oi:(null===f||"rive_paint_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(198)),Ni:(null===f||"rive_paint_v1"===
f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(199)),Qi:(null===f||"rive_paint_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(200)),Ui:(null===f||"rive_paint_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(201)),Vi:(null===f||"rive_paint_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,
b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(202)),Le:(null===f||"rive_canvas_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(203)),Me:(null===f||"rive_canvas_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(204)),Oe:(null===f||"rive_canvas_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,
b;}a.h&&p();null!==a.j&&n();return e})(q(205)),Je:(null===f||"rive_canvas_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(206)),Ne:(null===f||"rive_canvas_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(207)),Ke:(null===f||"rive_canvas_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;
}a.h&&p();null!==a.j&&n();return e})(q(208)),He:(null===f||"rive_canvas_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(209)),Ie:(null===f||"rive_canvas_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(210)),oh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&
n();return g})(q(211)),gh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(212)),hh:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(213)),eh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(214)),
fh:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(215)),ih:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(216)),Oh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(217)),
qh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(218)),zh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(219)),Ch:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(220)),yh:(null===f||"rive_gpu_v1"===
f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(221)),wh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(222)),Dh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w,G,N)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(223)),Ah:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,
l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(224)),Bh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(225)),xh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(226)),rh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;
try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(227)),sh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w,G)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(228)),uh:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(229)),vh:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&
p();null!==a.j&&n()})(q(230)),ph:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(231)),Zg:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(232)),bh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&
p();null!==a.j&&n()})(q(233)),dh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(234)),$g:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(235)),ah:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(236)),
Ph:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(237)),Rh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(238)),Qh:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(239)),Gh:(null===f||"rive_gpu_v1"===f)&&
(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(240)),Hh:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(241)),Sh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(242)),Th:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&
c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(243)),Nh:(null===f||"rive_gpu_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(244)),Ih:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(245)),Jh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=
k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(246)),Kh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(247)),Lh:(null===f||"rive_gpu_v1"===f)&&(k=>void 0===k?m("rive_gpu_v1","shader_module_from_rstb"):(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(248)),Mh:(null===f||
"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(249)),Ug:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(250)),Vg:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(251)),Sg:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&
t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(252)),Tg:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(253)),Rg:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l,w,G,N)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=k(a.g,b,e,g,l,w,G,N)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n();return z})(q(254)),Wg:(null===f||"rive_gpu_v1"===
f)&&(k=>(b,e,g,l,w,G,N)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=k(a.g,b,e,g,l,w,G,N)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n();return z})(q(255)),Yg:(null===f||"rive_gpu_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(256)),Eh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(257)),Fh:(null===f||"rive_gpu_v1"===
f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(258)),Qg:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(259)),Xg:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(260)),nh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,
e,g,l,w,G,N)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=k(a.g,b,e,g,l,w,G,N)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n();return z})(q(261)),jh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(262)),mh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(263)),kh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,
e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(264)),th:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(265)),lh:(null===f||"rive_gpu_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(266)),ri:(null===f||"rive_mat4_v1"===f)&&(k=>(b,e,g,l,w,G)=>{0===a.g&&t();c.i&&c.l++;
try{k(a.g,b,e,g,l,w,G)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(267)),pi:(null===f||"rive_mat4_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(268)),Ee:(null===f||"rive_buffer_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(269)),Ge:(null===f||"rive_buffer_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&
c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(270)),Fe:(null===f||"rive_buffer_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(271)),Ci:(null===f||"rive_mesh_instances_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(272)),Ei:(null===f||"rive_mesh_instances_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(273)),Fi:(null===f||"rive_mesh_instances_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(274)),Di:(null===f||"rive_mesh_instances_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(275)),Ce:(null===f||"rive_blob_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,
b;}a.h&&p();null!==a.j&&n();return G})(q(276)),De:(null===f||"rive_blob_v1"===f)&&(k=>(b,e,g,l,w,G)=>{0===a.g&&t();c.i&&c.l++;let N;try{N=k(a.g,b,e,g,l,w,G)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&n();return N})(q(277)),Wh:(null===f||"rive_image_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(278)),ai:(null===f||"rive_image_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(279)),Yh:(null===f||"rive_image_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(280)),$h:(null===f||"rive_image_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(281)),Uh:(null===f||"rive_image_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==
a.j&&n();return l})(q(282)),Vh:(null===f||"rive_image_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(283)),Zh:(null===f||"rive_image_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(284)),Xh:(null===f||"rive_image_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(285)),
Hg:(null===f||"rive_font_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(286)),Fg:(null===f||"rive_font_v1"===f)&&(k=>void 0===k?m("rive_font_v1","decode"):(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(287)),Ng:(null===f||"rive_font_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==
a.j&&n()})(q(288)),Mg:(null===f||"rive_font_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(289)),Og:(null===f||"rive_font_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(290)),Lg:(null===f||"rive_font_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(291)),Dg:(null===
f||"rive_font_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(292)),Cg:(null===f||"rive_font_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(293)),Eg:(null===f||"rive_font_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(294)),Gg:(null===f||"rive_font_v1"===
f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(295)),Kg:(null===f||"rive_font_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(296)),Pg:(null===f||"rive_font_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(297)),Jg:(null===f||"rive_font_v1"===
f)&&(k=>void 0===k?m("rive_font_v1","glyph_verbs"):(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(298)),Ig:(null===f||"rive_font_v1"===f)&&(k=>void 0===k?m("rive_font_v1","glyph_points"):(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(299)),uk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","new"):()=>{0===a.g&&t();c.i&&
c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(300)),vk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","release"):b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(301)),ik:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","append"):(b,e,g,l,w,G,N,z,x)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N,z,x)}catch(r){throw b=r,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(302)),yk:(null===
f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","set_marks"):(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(303)),lk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","clear"):b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(304)),rk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","layout"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(305)),mk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","draw"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(306)),nk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","draw_lines"):(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(307)),jk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1",
"bounds"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(308)),sk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","length"):b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(309)),tk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","lines"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==
a.j&&n();return l})(q(310)),wk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","runs"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(311)),pk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","glyphs"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(312)),qk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1",
"hit_test"):(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(313)),kk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","caret"):(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(314)),xk:(null===f||"rive_text_v1"===f)&&(k=>void 0===k?m("rive_text_v1","selection_rects"):(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,
g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(315)),Bj:(null===f||"rive_shader_v1"===f)&&(k=>(b,e,g,l,w,G,N)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=k(a.g,b,e,g,l,w,G,N)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n();return z})(q(316)),Cj:(null===f||"rive_shader_v1"===f)&&(k=>(b,e,g,l,w,G)=>{0===a.g&&t();c.i&&c.l++;let N;try{N=k(a.g,b,e,g,l,w,G)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&n();return N})(q(317)),Dj:(null===f||"rive_shader_v1"===f)&&(k=>b=>{0===
a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(318)),hk:(null===f||"rive_test_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(319)),Ak:(null===f||"rive_transition_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(320)),Ck:(null===f||"rive_transition_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;
let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(321)),Bk:(null===f||"rive_transition_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(322)),oj:(null===f||"rive_renderer_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(323)),nj:(null===f||"rive_renderer_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=
e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(324)),pj:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e,g,l,w,G,N)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(325)),kj:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(326)),gj:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&
p();null!==a.j&&n()})(q(327)),mj:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(328)),lj:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(329)),hj:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(330)),
ij:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e,g,l,w,G,N,z)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N,z)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(331)),jj:(null===f||"rive_renderer_v1"===f)&&(k=>(b,e,g,l,w,G,N)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(332)),Li:(null===f||"rive_net_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();
return l})(q(333)),Mi:(null===f||"rive_net_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(334)),Ii:(null===f||"rive_net_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(335)),Ji:(null===f||"rive_net_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(336)),Gi:(null===
f||"rive_net_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(337)),Ki:(null===f||"rive_net_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(338)),Hi:(null===f||"rive_net_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(339)),yg:(null===f||"rive_file_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&
c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(340)),zg:(null===f||"rive_file_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(341)),Bg:(null===f||"rive_file_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(342)),qg:(null===f||"rive_file_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,
b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(343)),rg:(null===f||"rive_file_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(344)),sg:(null===f||"rive_file_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(345)),xg:(null===f||"rive_file_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,
b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(346)),wg:(null===f||"rive_file_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(347)),tg:(null===f||"rive_file_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(348)),Ag:(null===f||"rive_file_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=
G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(349)),ug:(null===f||"rive_file_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(350)),vg:(null===f||"rive_file_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(351)),pg:(null===f||"rive_file_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=
G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(352)),ii:(null===f||"rive_lanes_v1"===f)&&(k=>(b,e,g,l,w,G)=>{0===a.g&&t();c.i&&c.l++;let N;try{N=k(a.g,b,e,g,l,w,G)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&n();return N})(q(353)),ki:(null===f||"rive_lanes_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(354)),fi:(null===f||"rive_lanes_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=
w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(355)),li:(null===f||"rive_lanes_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(356)),gi:(null===f||"rive_lanes_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(357)),hi:(null===f||"rive_lanes_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(358)),
oi:(null===f||"rive_lanes_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(359)),mi:(null===f||"rive_lanes_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(360)),ei:(null===f||"rive_lanes_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(361)),ni:(null===f||"rive_lanes_v1"===
f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(362)),di:(null===f||"rive_jobs_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(363)),bi:(null===f||"rive_jobs_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(364)),ci:(null===f||"rive_jobs_v1"===f)&&(k=>
(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(365)),Zi:(null===f||"rive_parallel_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(366)),Yi:(null===f||"rive_parallel_v1"===f)&&(k=>void 0===k?m("rive_parallel_v1","run"):b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(367)),Mj:(null===
f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(368)),Qj:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(369)),Nj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(370)),Rj:(null===f||"rive_shared_v1"===
f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(371)),Pj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(372)),Sj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(373)),Oj:(null===f||"rive_shared_v1"===f)&&
(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(374)),Gj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(375)),Hj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(376)),Ej:(null===f||"rive_shared_v1"===
f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(377)),Fj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(378)),Vj:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(379)),$j:(null===f||"rive_shared_v1"===
f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(380)),Xj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(381)),Wj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(382)),Zj:(null===
f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(383)),Yj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(384)),dk:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(385)),ek:(null===f||"rive_shared_v1"===
f)&&(k=>(b,e,g,l,w)=>{0===a.g&&t();c.i&&c.l++;let G;try{G=k(a.g,b,e,g,l,w)}catch(N){throw b=N,a.h=!0,b;}a.h&&p();null!==a.j&&n();return G})(q(386)),fk:(null===f||"rive_shared_v1"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=k(a.g,b,e,g)}catch(w){throw b=w,a.h=!0,b;}a.h&&p();null!==a.j&&n();return l})(q(387)),gk:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(388)),Lj:(null===f||"rive_shared_v1"===
f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{k(a.g)}catch(e){var b=e;a.h=!0;throw b;}a.h&&p();null!==a.j&&n()})(q(389)),ak:(null===f||"rive_shared_v1"===f)&&(k=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=k(a.g)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n();return b})(q(390)),bk:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(391)),ck:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=
k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(392)),Ij:(null===f||"rive_shared_v1"===f)&&(k=>(b,e)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=k(a.g,b,e)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&n();return g})(q(393)),Kj:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(394)),Jj:(null===f||"rive_shared_v1"===f)&&(k=>(b,e,g,l)=>{0===a.g&&t();c.i&&c.l++;let w;try{w=
k(a.g,b,e,g,l)}catch(G){throw b=G,a.h=!0,b;}a.h&&p();null!==a.j&&n();return w})(q(395)),Uj:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;let e;try{e=k(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&n();return e})(q(396)),Tj:(null===f||"rive_shared_v1"===f)&&(k=>b=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b)}catch(e){throw b=e,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(397)),Pe:(null===f||"env"===f)&&(k=>(b,e,g)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g)}catch(l){throw b=l,a.h=
!0,b;}a.h&&p();null!==a.j&&n()})(q(398)),zk:(null===f||"env"===f)&&(k=>(b,e,g,l,w,G,N,z)=>{0===a.g&&t();c.i&&c.l++;try{k(a.g,b,e,g,l,w,G,N,z)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&n()})(q(399))}}function m(q,a){return()=>{throw Error("failed to call unlinked import function "+q+"."+a);}}function u(q,a,f){if(a+f>q.byteLength)throw Error("out of bounds memory access");}function A(q,a){a>>>=0;if(4>a)return 0;u(q,a,0);const f=(new DataView(q)).getUint32(a-4,!0);u(q,a,f);return f}function D(q,
a,f){a>>>=0;f>>>=0;u(q,a,f);if("undefined"!==typeof TextDecoder)return(new TextDecoder("utf-16le",{ignoreBOM:!0})).decode(new Uint8Array(q,a,f));q=0===a%2?new Uint16Array(q,a,f>>1):new Uint16Array(q.slice(a,a+f-f%2));a="";for(f=0;f<q.length;f+=4096)a+=String.fromCharCode.apply(null,q.subarray(f,f+4096));return a}function F(q,a){let f=Sc.get(a);if(void 0===f){for(let c=0;32>c&&void 0===f;c++){const n=a+16+4*c>>>2;0===Atomics.compareExchange(q,n,0,1)&&(f={ga:n,hb:2+c})}f??={ga:-1,hb:34+Atomics.add(q,
a+144>>>2,1)};Sc.set(a,f)}return f}function E(q,a,f,c,n=null,p=()=>{}){a>>>=0;const t=f%4294967296,k=Math.floor(f/4294967296);let b=null,e=null,g=null,l=null,w=null,G=null;const N=()=>{const L=q();L!==b&&(b=L,e=new Uint8Array(b),g=new Int32Array(b),l=new Uint32Array(b))};N();const z=F(g,a);null!==n&&Atomics.store(n,2,z.hb);const x=(L,Y)=>{const W=c().buffer;W!==w&&(w=W,G=new Uint8Array(W));return L+Y<=G.length?G:null},r=(L,Y,W,ca,na)=>{for(let ia=0;ia<na;ia++)L[Y+ia]=W[ca+ia]},y=L=>{for(null!==n&&
Atomics.store(n,3,L);0!==Atomics.compareExchange(g,L>>>2,0,z.hb););},v=L=>{Atomics.store(g,L>>>2,0);null!==n&&Atomics.store(n,3,0)};let C=0;const I=(L,Y)=>{N();L>>>=0;if(0===(L&2147483648))return 0;var W=(L&2147483647)>>>12,ca=Atomics.load(l,a+148+4*(W>>>10)>>>2);if(0===ca)return 0;W=ca+24*(W&1023);ca=W>>>2;if(0<=z.ga){if(Atomics.store(l,z.ga,W),ca=Atomics.load(l,ca),0===(ca&4096)||0!==((ca^L)&4095))return Atomics.store(l,z.ga,1),0}else for(;;){const na=Atomics.load(l,ca);if(0===(na&4096)||0!==((na^
L)&4095))return 0;if(Atomics.compareExchange(l,ca,na,na+8192)===na)break}C=W;L=Atomics.load(l,W+4>>>2);return l[L>>>2]!==Y||l[W+16>>>2]!==t||l[W+20>>>2]!==k?(Q(),0):L},Q=()=>{0<=z.ga?Atomics.store(l,z.ga,1):Atomics.sub(l,C+0>>>2,8192)},ea=L=>{L=I(L,3);if(0!==L){4294967295===Atomics.add(l,L+24>>>2,1)&&Atomics.add(l,L+28>>>2,1);y(L+4);try{const Y=l[L+16>>>2],W=l[L+32>>>2]>>>2;for(let ca=0;ca<Y;ca++){const na=l[W+ca]+0>>>2;Atomics.add(g,na,1);Atomics.notify(g,na)}}finally{v(L+4),Q()}}},ra=(L,Y,W,ca,
na)=>{const ia=Math.min(na,l[L+8>>>2]-Y);r(e,L+32+Y,W,ca,ia);r(e,L+32,W,ca+ia,na-ia)},za=(L,Y,W,ca,na)=>{var ia=l[L+8>>>2];Y%=ia;ia=Math.min(na,ia-Y);r(W,ca,e,L+32+Y,ia);r(W,ca+ia,e,L+32,na-ia)},wb=new Uint8Array(4),xb=new Uint32Array(wb.buffer),$a=()=>{p("a processor cannot pass shared objects through rings or snapshots, as the audio thread may not hold or give them back; pass them in Audio.start's argument");return 0},Qb=(L,Y,W,ca)=>{L=I(L,1);if(0===L)return 0;let na=0,ia=0;y(L+4);try{const Ja=
l[L+20>>>2];if(0===Ja)return 0;const Z=l[L+16>>>2];za(L,Z,wb,0,4);ia=xb[0];if(0!==(ia&2147483648))return $a();if(null===Y){if(ia<=ca)return 0}else{if(0===W||ia>ca)return ia+1;za(L,Z+4,Y,W,ia)}l[L+16>>>2]=(Z+4+ia)%l[L+8>>>2];l[L+20>>>2]=Ja-4-ia;na=l[L+28>>>2]}finally{v(L+4),Q()}ea(na);return ia+1},ob=(L,Y,W)=>{L=I(L,0);if(0===L)return-1;try{Y>>>=0;var ca=0!==(Y&3)||Y+4>l[L+8>>>2]?-1:L+32+Y>>>2;return 0>ca?-1:W(ca)>>>0}finally{Q()}};return{region_create:()=>0,region_size:L=>{L=I(L,0);if(0===L)return 0;
L=l[L+8>>>2];Q();return L},region_lock:()=>0,region_unlock:()=>{},region_read:()=>0,region_write:()=>0,region_poisoned:L=>{L=I(L,0);if(0===L)return 0;L=0!==l[L+16>>>2]?1:0;Q();return L},atomic_load:(L,Y)=>ob(L,Y,W=>Atomics.load(g,W)),atomic_store:(L,Y,W)=>ob(L,Y,ca=>{Atomics.store(g,ca,W|0);return 0}),atomic_add:(L,Y,W)=>ob(L,Y,ca=>Atomics.add(g,ca,W|0)),atomic_cas:(L,Y,W,ca)=>ob(L,Y,na=>Atomics.compareExchange(g,na,W|0,ca|0)),ring_create:()=>0,ring_write:(L,Y,W,ca,na)=>{Y>>>=0;W>>>=0;ca=x(Y,W);L=
null!==ca?I(L,1):0;if(0===L)return 0;if(0!==na)return Q(),$a();na=0;y(L+4);try{const ia=l[L+8>>>2];if(4+W>ia)return 2;const Ja=l[L+20>>>2];if(Ja+4+W>ia)return 0;const Z=l[L+16>>>2];xb[0]=W;ra(L,(Z+Ja)%ia,wb,0,4);ra(L,(Z+Ja+4)%ia,ca,Y,W);l[L+20>>>2]=Ja+4+W;na=l[L+24>>>2]}finally{v(L+4),Q()}ea(na);return 1},ring_read:(L,Y,W)=>{Y>>>=0;W>>>=0;const ca=x(Y,W);return null!==ca?Qb(L,ca,Y,W):0},ring_drop:(L,Y)=>Qb(L,null,0,Y>>>0),ring_used:L=>{L=I(L,1);if(0===L)return 0;y(L+4);const Y=l[L+20>>>2];v(L+4);
Q();return Y},ring_signal:(L,Y)=>{L=I(L,1);if(0===L)return 0;Y=l[L+(0!==Y?28:24)>>>2];Q();return Y},snapshot_create:()=>0,snapshot_publish:(L,Y,W,ca,na)=>{Y>>>=0;W>>>=0;ca=x(Y,W);L=null!==ca?I(L,2):0;if(0===L)return 0;try{const Ja=l[L+8>>>2];if(0!==na)return $a();if(W>Ja)return 0;y(L+4);try{na=L+16>>>2;var ia=Atomics.load(l,na);const Z=L+40>>>2;if(0!==((0!==ia?Atomics.load(l,Z+ia-1):0)&2147483648))return $a();ia%=2;const Sa=(L+32>>>2)+ia,Ia=Atomics.load(l,Sa)|1;Atomics.store(l,Sa,Ia);Atomics.load(l,
Sa);r(e,L+48+ia*Ja,ca,Y,W);Atomics.store(l,Z+ia,W);Atomics.store(l,Sa,Ia+1);Atomics.store(l,na,ia+1);4294967295===Atomics.add(l,L+24>>>2,1)&&Atomics.add(l,L+28>>>2,1)}finally{v(L+4)}return 1}finally{Q()}},snapshot_read:(L,Y,W)=>{Y>>>=0;W>>>=0;const ca=x(Y,W);L=null!==ca?I(L,2):0;if(0===L)return 0;try{for(;;){const ia=Atomics.load(l,L+16>>>2);if(0===ia)return 0;var na=ia-1;const Ja=(L+32>>>2)+na,Z=Atomics.load(l,Ja);if(0!==(Z&1))continue;const Sa=Atomics.load(l,(L+40>>>2)+na),Ia=l[L+8>>>2];na=L+48+
na*Ia;const Da=0!==(Sa&2147483648),ib=Math.min(Sa,Ia);!Da&&0!==Y&&ib<=W&&r(ca,Y,e,na,ib);if(Atomics.compareExchange(l,Ja,Z,Z)===Z)return Da?$a():ib+1}}finally{Q()}},snapshot_seq:L=>{L=I(L,2);if(0===L)return 0;L=4294967296*Atomics.load(l,L+28>>>2)+Atomics.load(l,L+24>>>2);Q();return L},signal_create:()=>0,signal_notify:L=>ea(L),signal_seq:L=>{L=I(L,3);if(0===L)return 0;L=4294967296*Atomics.load(l,L+28>>>2)+Atomics.load(l,L+24>>>2);Q();return L},blob_create:()=>0,blob_size:L=>{L=I(L,4);if(0===L)return 0;
L=l[L+8>>>2];Q();return L},blob_read:(L,Y,W,ca)=>{Y>>>=0;W>>>=0;ca>>>=0;const na=x(W,ca);L=null!==na?I(L,4):0;if(0===L)return 0;const ia=l[L+8>>>2];ca=Y<ia?Math.min(ca,ia-Y):0;r(na,W,e,L+16+Y,ca);Q();return ca},retain:()=>0,release:()=>{}}}function J(q,a,f){const c=Atomics.load(f,2);2>c||(q=new Int32Array(q()),f=Atomics.load(f,3),0!==f&&Atomics.compareExchange(q,f>>>2,c,0),34>c&&Atomics.store(q,((a>>>0)+16>>>2)+c-2,0))}function P(q){return String(q?.message??q)}function S(q,a,f=new Map){const c=t=>
{const k=q().buffer;return D(k,t,A(k,t))},n={};for(var p of ie)n[p]=t=>a(c(t));p=t=>k=>{k=c(k);const b=f.get(k);void 0===b?a(`Timer '${k}' does not exist`):(t&&f.delete(k),a(`${k}: ${(ab()-b).toFixed(3)}ms`))};n["console.caller"]=()=>{};n["console.time"]=t=>f.set(c(t),ab());n["console.timeLog"]=p(!1);n["console.timeEnd"]=p(!0);return n}function T(q){let a=null,f=null;const c=p=>f??P(p),n={env:S(()=>a,q.log,q.Oa),rive_shared_v1:q.fb(()=>a),rive_rt_v1:{now:q.now??ab},rive_lane_v1:{error:(p,t)=>{f=D(a.buffer,
p,t);q.Ic?.(f)},fuel_check:q.Va??je}};void 0!==q.bb&&(n[q.bb]=q.xb(()=>a));try{const p=(new WebAssembly.Instance(q.module,n)).exports;a=p.memory;return{exports:p,memory:a,Ua:c}}catch(p){return{error:f??P(p)}}}function U(q,a,f=!1){try{const c=q.exports;c[f?"__riveLaneReset":"__riveLiftedStart"]?.();const n=a.input,p=c.__rive_lane_alloc(n.length)>>>0;(new Uint8Array(q.memory.buffer,p,n.length)).set(n);const t=c[a.prefix+a.Ta](p,n.length,...(a.Wb??[]));a.da&&c.__rive_lane_free(p);return{result:t}}catch(c){return{error:q.Ua(c)}}}
function ka(q){const a=T(q);q=void 0===a.error?U(a,q):a;return void 0===q.error?{...a,result:q.result}:q}function pa(q,a,f,c,n,p){let t=null;const k=N=>{t??=N};var b=ab()+1E3,e="processor init overran its budget";const g=ka({module:q,fb:N=>n(N,k),log:p,Va:()=>{if(ab()>b)throw e;},prefix:ic.processor,Ta:a,input:f,Wb:[c.sampleRate,c.Gc,c.channels],da:!0});if(void 0!==g.error||null!==t)return{error:g.error??t};b=Infinity;e="processor overran its block budget";const l=g.exports,w=g.memory;let G=null;
return{na:{Tc(N,z,x,r=0){0<r&&(b=ab()+r);try{const y=l.__rive_processor_process(N,z)>>>0;if(null!==t)return t;const v=N*c.channels;if(null===G||G.buffer!==w.buffer||G.byteOffset!==y||G.length!==v)G=new Float32Array(w.buffer,y,v);x(G);l.__riveFrameMinor?.();return null}catch(y){return g.Ua(y)}finally{b=Infinity}}}}}function wa(q,a){a=performance.now()+a;for(let f=1;;f++){if(q())return!0;if(0===(f&63)&&performance.now()>=a)return!1}}function aa(){const q=new MessageChannel;return new Promise(a=>{q.port1.onmessage=
()=>{q.port1.close();a()};q.port2.postMessage(0)})}function ba(q,a,f,c){const n={},p={rive_rt_v1:{now:()=>{if(null!==f.view&&0!==Atomics.load(f.view,f.stop))throw Error("stopped by another part");return performance.now()+c},budget_exceeded:t=>{f.ya=t;throw Error("execution exceeded timeout");},error:(t,k)=>{f.aa=[t,k]},debug_enter:()=>{},debug_line:()=>0,debug_leave:()=>{}},rive_parallel_v1:{waiting:()=>{}}};for(const t of WebAssembly.Module.imports(q)){let k,b;q=(k=n)[b=t.module]??(k[b]={});"memory"===
t.kind?q[t.name]=a:"function"===t.kind&&(q[t.name]=p[t.module]?.[t.name]??(()=>{throw Error(`parallel code called the host through ${t.module}.${t.name}`);}))}return n}function fa(){function q(t,k,b){-1===Atomics.compareExchange(n,48,-1,t)&&(t=k.state,null!==t.aa?(n[49]=2,n[50]=t.aa[0],n[51]=t.aa[1]):0<=t.ya?(n[49]=3,n[52]=t.ya):(n[49]=1,b=(new TextEncoder).encode(String(b?.message??b)).subarray(0,512),(new Uint8Array(n.buffer,4544,b.length)).set(b),n[53]=b.length),Atomics.store(k.view,k.state.stop,
1))}function a(t){var k=128+16*p;if(Atomics.compareExchange(n,k+1,t,0)!==t)return!1;t=n[k+2];k=n[32];const b=c.get(n[33]);if(void 0===b)return!0;var e=b.memory.buffer;b.buffer!==e&&(b.buffer=e,b.view=new Int32Array(e));e=b.view;var g=n[34]>>>0;const l=b.state;l.aa=null;l.ya=-1;l.view=e;l.stop=g+640>>>2;var w=b.exports;0!==b.Hb&&(w.__riveCallSpill.value=b.Hb+65520);try{w.__riveLoadGlobals(n[35])}catch(x){return q(t,b,x),!0}const G=e[g+12>>>2],N=e[g>>>2],z=e[g+4>>>2];g=e[g+8>>>2]>>>2;w=w.__riveParallelCall;
for(let x=t;x<G&&0===Atomics.load(e,l.stop);x+=k)try{w(N,e[g+x],z)}catch(r){q(t,b,r);break}return!0}async function f(){if(String(p)!==globalThis.process?.env?.RIVE_PARALLEL_DEAF_THREAD){var t=Atomics.load(n,0),k=()=>Atomics.load(n,0)!==t,b=globalThis.navigator?.userAgent??"";b="function"===typeof Atomics.waitAsync&&!(b.includes("AppleWebKit/")&&!b.includes("Chrome/"))&&void 0===globalThis.process?.env?.RIVE_PARALLEL_TIMED_WAITS;Atomics.store(n,54,b?1:2);for(var e=performance.now();;)if(wa(k,.05))t=
Atomics.load(n,0),Atomics.store(n,16*p+131,t),a(t)&&Atomics.store(n,128+16*p,t);else{Atomics.add(n,16,1);if(b){const g=Atomics.waitAsync(n,0,t);g.async&&await g.value}else 2<=performance.now()-e?(await aa(),e=performance.now()):Atomics.wait(n,0,t,2);Atomics.sub(n,16,1)}}}const c=new Map;let n=null,p=-1;return{message(t){var k=t?.riveParallelTeam;if(void 0!==k)return n=new Int32Array(k.words),p=k.index,f(),!0;k=t?.riveParallelVm;if(void 0!==k){t=new Int32Array(k.ready);const e={aa:null,ya:-1,view:null,
stop:0};try{var b=new WebAssembly.Module(k.bytes);const g=k.memory,l=(new WebAssembly.Instance(b,ba(b,g,e,performance.timeOrigin-k.origin))).exports,w=void 0===l.__riveSpillFloor?0:k.spill;0!==w&&(l.__riveSpillFloor.value=w);c.set(k.key,{exports:l,memory:g,state:e,Hb:w,buffer:null,view:null});Atomics.store(t,p,1)}catch(g){Atomics.store(t,p,2)}Atomics.notify(t,p);return!0}b=t?.riveParallelDrop;return void 0!==b?(c.delete(b),!0):!1}}}function ja(q){function a(b){for(p??={R:new Int32Array(new SharedArrayBuffer(5056)),
ha:[],$a:[]};p.ha.length+1<Math.min(b,64);){const e=p.ha.length,g=q.start();if(null===g)break;g.postMessage({riveParallelTeam:{words:p.R.buffer,index:e}});p.ha.push(g)}return p}function f(b){const e=p.$a[b];if(void 0===e)return!0;if(Atomics.load(p.R,16*b+131)===e)return!1;p.$a[b]=void 0;return!0}function c(b,e,g){const l=p.R,w=128+16*e;Atomics.load(l,w+1)===b.Ea&&(0===Atomics.load(b.view,b.stop)&&1E3<=g-b.Zb&&b.ka(Error("a thread of the page's team did not start its part of a parallel call within 1000 ms")),
0!==Atomics.load(b.view,b.stop)?Atomics.compareExchange(l,w+1,b.Ea,0)===b.Ea&&(p.$a[e]=Atomics.load(l,w+3),b.Ib.add(e)):1<=g-b.Nb&&(b.Nb=g,Atomics.notify(l,0)))}function n(b,e){const g=p.R;for(const l of b.ub){const w=128+16*l;for(let G=1;Atomics.load(g,w)!==b.Ea;G++)if(0===(G&1023)){if(b.Ib.has(l))break;if(0===Atomics.load(b.view,b.stop)&&void 0!==e)try{e()}catch(N){b.ka(N)}c(b,l,performance.now())}}}let p=null,t=1,k=null;return{Ek:function(b,e,g){const l=b.instance.exports;if(1>=g||!q.ec()||void 0===
l.__riveParallelCall||void 0===l.__riveSaveGlobals||void 0===l.__riveRawAlloc)return null;({ha:g}=a(g));if(0===g.length)return null;const w=z=>{try{return l.__riveRawAlloc(z)>>>0}catch{return 0}},G=w(Math.max(l.__riveGlobalBytes.value,4));if(0===G)return null;const N={key:t++,rb:G,ready:new Int32Array(new SharedArrayBuffer(4*g.length)),eb:!1};g.forEach((z,x)=>{const r=w(65520);0===r?Atomics.store(N.ready,x,2):z.postMessage({riveParallelVm:{key:N.key,bytes:e,memory:b.memory,spill:r,ready:N.ready.buffer,
origin:performance.timeOrigin}})});return N},ready:async function(b){const e=performance.now()+1E4;for(;b.ready.some(g=>0===g)&&performance.now()<e;)await new Promise(g=>setTimeout(g,1))},release:function(b){for(const e of p?.ha??[])e.postMessage({riveParallelDrop:b.key})},Dk:function(b,e,g,l){if(e?.eb)throw Error("parallel calls cannot nest");if(0!==(g&3))throw Error("parallel call control block is not aligned");var w=b.memory.buffer;b.Mb?.buffer!==w&&(b.Mb=new Int32Array(w));const G=b.Mb;w=G[g+
12>>>2];const N=[];for(var z=0;z<(e?.ready.length??0)&&N.length+1<w;z++)1===Atomics.load(e.ready,z)&&f(z)&&N.push(z);z=N.length+1;0!==G[g+16>>>2]&&(w=z,G[g+12>>>2]=w);G[g+16>>>2]=z>=w?1:0;for(var x of[128,256,384,512,516,640,20])Atomics.store(G,g+x>>>2,0);const r=b.instance.exports;b=r.__riveParallelCall;x=G[g+0>>>2];const y=G[g+4>>>2],v=G[g+8>>>2]>>>2;if(1===z){for(e=0;e<w;e++)b(x,G[v+e],y);return 1}const C=p.R;e.eb=!0;try{r.__riveSaveGlobals(e.rb);C[32]=z;C[33]=e.key;C[34]=g;C[35]=e.rb;Atomics.store(C,
48,-1);const Q=Atomics.load(C,0)+1|0||1;N.forEach((ra,za)=>{ra=128+16*ra;C[ra+2]=za+1;Atomics.store(C,ra+1,Q)});Atomics.store(C,0,Q);0!==Atomics.load(C,16)&&Atomics.notify(C,0);let ea=null;var I=performance.now();k={ub:N,Ea:Q,view:G,stop:g+640>>>2,Zb:I,Nb:I,Ib:new Set,ka(ra){ea??=ra;-1===Atomics.compareExchange(C,48,-1,0)&&Atomics.store(G,g+640>>>2,1)}};for(I=0;I<w&&0===Atomics.load(G,g+640>>>2);I+=z)try{b(x,G[v+I],y)}catch(ra){k.ka(ra);break}n(k,r.__riveFuelCheck);if(0<Atomics.load(C,48)){const ra=
C[49];if(2===ra)l.aa(C[50],C[51]);else if(3===ra&&(l.ac(C[52]),null!==ea))throw ea;const za=new Uint8Array(C[53]);za.set(new Uint8Array(C.buffer,4544,za.length));throw Error(1===ra?(new TextDecoder).decode(za):"parallel part trapped");}if(null!==ea)throw ea;return z}finally{e.eb=!1,k=null}},waiting:function(){const b=k;if(null!==b){var e=performance.now();for(const g of b.ub)c(b,g,e)}},message:fa().message,Mc(b){b=Math.trunc(b??NaN);return Number.isFinite(b)?Math.min(Math.max(b,1),64):Math.min(globalThis.navigator?.hardwareConcurrency??
1,8)},state(){const b=null===p?0:Atomics.load(p.R,54);return{team:p?.ha.length??0,waits:1===b?"async":2===b?"timed":"none"}}}}function sa(q){q=[0,...q,11];return new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,q.length+2,1,q.length,...q])}function Ea(q){let a=0,f=8;const c=()=>{const [e,g]=la(q,f);f=g;return e},n=()=>{const e=q[f++];123===e&&(a=Math.max(a,1));return 99!==e&&100!==e},p=()=>{var e=q[f++];if(253===e)e=c(),a=Math.max(a,256<=e&&275>=e?2:1),11>=e||92===e||93===e?(c()&64&&
c(),c()):12===e||13===e?f+=16:21<=e&&34>=e?f+=1:84<=e&&91>=e&&(c()&64&&c(),c(),f+=1);else if(252===e){e=c();if(e>=Tc.length)return!1;for(let g=0;g<Tc[e];g++)c()}else if(254===e)3===c()?f+=1:(c()&64&&c(),c());else if(40<=e&&62>=e)c()&64&&c(),c();else if(2<=e&&4>=e)123===q[f]&&(a=Math.max(a,1)),c();else if(14===e)for(e=c();0<=e&&f<q.length;e--)c();else if(28===e)for(e=c();0<e&&f<q.length;e--){if(!n())return!1}else if(17===e||19===e)c(),c();else if(67===e||68===e)f+=67===e?4:8;else if(32<=e&&38>=e||
ke.includes(e))c();else if(!(1>=e||5===e||11===e||15===e||26===e||27===e||209===e||69<=e&&196>=e))return!1;return!0};for(;f<q.length;){var t=q[f];const [e,g]=la(q,f+1);f=g;if(1===t)for(t=c();0<t&&f<q.length;t--){if(96!==q[f++])return-1;for(var k=0;2>k;k++)for(var b=c();0<b&&f<q.length;b--)if(!n())return-1}else if(10===t)for(t=c();0<t&&f<q.length;t--){k=Math.min(c()+f,q.length);for(b=c();0<b&&f<k;b--)if(c(),!n())return-1;for(;f<k;)if(!p())return-1}f=g+e}return a}function la(q,a){let f=0,c=0,n;do n=
q[a++],f|=(n&127)<<c,c+=7;while(n&128);return[f>>>0,a]}function Ga(q){const a=[];do{const f=q&127;q>>>=7;a.push(q?f|128:f)}while(q);return a}function ya(q){const a=[];for(let f=8;f<q.length;){const [c,n]=la(q,f+1);a.push({id:q[f],at:f,body:n,end:n+c});f=n+c}return a}function xa(q){const a=[];for(const f of ya(q)){if(0!==f.id)continue;const [c,n]=la(q,f.body);le.some(p=>p.length===c&&p.every((t,k)=>q[n+k]===t))&&a.push(q.subarray(n+c,f.end))}return a}function jb(q){var a=ya(q);const f=a.find(t=>8===
t.id);var c=a.filter(t=>t!==f);if(void 0===f||!c.some(t=>7===t.id))return q;const n=la(q,f.body)[0];a=[q.subarray(0,8)];for(var p of c){c=q.subarray(p.body,p.end);if(7===p.id){const [t,k]=la(q,p.body);c=Array.from("__riveLiftedStart",b=>b.charCodeAt(0));c=Uint8Array.from([...Ga(t+1),...q.subarray(k,p.end),...Ga(c.length),...c,0,...Ga(n)])}a.push(Uint8Array.from([p.id,...Ga(c.length)]),c)}q=new Uint8Array(a.reduce((t,k)=>t+k.length,0));p=0;for(const t of a)q.set(t,p),p+=t.length;return q}function jc(q){var a=
ya(q),f=a.find(N=>5===N.id);const c=a.find(N=>2===N.id);if(void 0===f||void 0===c)return{N:q,memory:null};let [n,p]=la(q,f.body);var t=q[p++];if(1!==n||0===(t&2))return{N:q,memory:null};const [k,b]=la(q,p);var e=t&1?la(q,b)[0]:65536,g="function"===typeof SharedArrayBuffer&&!1!==globalThis.crossOriginIsolated,l=e;t=null;if(g)for(l=Math.min(e,32768);;)try{t=new WebAssembly.Memory({initial:k,maximum:l,shared:g});break}catch(N){if(!(N instanceof RangeError)||l<=k)throw N;l=Math.max(k,l>>>1)}else t=new WebAssembly.Memory({initial:k,
maximum:l});e=N=>[...Ga(N.length),...Array.from(N,z=>z.charCodeAt(0))];l=[...e(Rb[0]),...e(Rb[1]),2,g?3:1,...Ga(k),...Ga(l)];const [w,G]=la(q,c.body);g=[q.subarray(0,8)];for(const N of a)N!==f&&(a=q.subarray(N.body,N.end),N===c&&(a=Uint8Array.from([...Ga(w+1),...q.subarray(G,N.end),...l])),g.push(Uint8Array.from([N.id,...Ga(a.length)]),a));q=new Uint8Array(g.reduce((N,z)=>N+z.length,0));f=0;for(const N of g)q.set(N,f),f+=N.length;return{N:q,memory:t}}function Uc(q){var a=ya(q);const f=a.find(b=>11===
b.id);if(void 0===f)return q;let [c,n]=la(q,f.body);const p=[Uint8Array.from(Ga(c))];for(var t=0;t<c;t++){var k=void 0;[k,n]=la(q,n);2===k&&(n=la(q,n)[1]);if(1!==k)for(k=q[n++];11!==k;k=q[n++])n=la(q,n)[1];const [b,e]=la(q,n);p.push(Uint8Array.from([1,...Ga(b)]),q.subarray(e,e+b));n=e+b}t=[q.subarray(0,8)];for(const b of a)a=b===f?Vc(p):q.subarray(b.body,b.end),t.push(Uint8Array.from([b.id,...Ga(a.length)]),a);return Vc(t)}function Vc(q){const a=new Uint8Array(q.reduce((c,n)=>c+n.length,0));let f=
0;for(const c of q)a.set(c,f),f+=c.length;return a}function me(q,a,f,c){switch(c){case 0:return q();case 1:return q(a[f]);case 2:return q(a[f],a[f+1]);case 3:return q(a[f],a[f+1],a[f+2]);case 4:return q(a[f],a[f+1],a[f+2],a[f+3]);case 5:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4]);case 6:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4],a[f+5]);case 7:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4],a[f+5],a[f+6]);case 8:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4],a[f+5],a[f+6],a[f+7]);default:return q(...a.subarray(f,
f+c))}}const ie="console.caller console.log console.debug console.info console.warn console.error".split(" "),ne=[["rive_rt_v1","now",["job","worker"],null],["rive_lanes_v1","wait_within",[],"blocks on a signal, which only the main lane may; a worker awaits Signal.next or Port.receive instead"],["rive_shared_v1","region_lock",["job","worker"],"locks a shared region, which the audio thread may not wait on; share through atomics, rings and snapshots instead"],["rive_shared_v1","read_done",[],null],
["rive_shared_v1",null,["job","worker","processor"],null],["rive_lane_v1",null,["job","worker","processor"],null],["rive_job_v1",null,["job"],null],["rive_worker_v1",null,["worker"],null],["env","console.caller",["job","worker","processor"],null],["env","console.log",["job","worker","processor"],null],["env","console.debug",["job","worker","processor"],null],["env","console.info",["job","worker","processor"],null],["env","console.warn",["job","worker","processor"],null],["env","console.error",["job",
"worker","processor"],null],["env","console.time",["job","worker"],null],["env","console.timeLog",["job","worker"],null],["env","console.timeEnd",["job","worker"],null]],kc=[["rive.jobs","job"],["rive.workers","worker"],["rive.audio","processor"]],ic={job:"__rive_job_",worker:"__rive_worker_",processor:"__rive_processor_"},Wc={starting:0,running:1,done:2,failed:3,stopped:4},Sc=new Map,ab=void 0!==globalThis.performance?()=>globalThis.performance.now():Date.now,je=()=>{},lc=[253,12,...Array(16).fill(0)],
oe=sa([...lc]),pe=sa([...lc,...lc,253,128,2]),Tc=[0,0,0,0,0,0,0,0,2,1,2,1,2,1,2,1,1,1],ke=[12,13,16,18,63,64,65,66,208,210],le=kc.map(([q])=>Array.from(q,a=>a.charCodeAt(0))),Rb=["rive_parallel_v1","memory"];(function(q){function a(B,H=null){return{dc:h(Z.zc,B,H),Y:Z.Y,ra:Z.ra,Ma:Z.Ma,qa:Z.qa,ab:Z.ab,da:Z.da,Da}}function f(B){yb??={Gb:ib(oe),Db:ib(pe)};B=[B,...xa(B)];if(yb.Gb&&yb.Db||B.every(H=>ib(H)))return null;B=Math.max(...B.map(Ea));return!yb.Gb&&0<B?"this browser lacks WebAssembly SIMD, so this file's scripts are off; bake with wasmSimd: off to support it":
yb.Db||2!==B?null:"this browser lacks WebAssembly relaxed SIMD, so this file's scripts are off; bake with wasmSimd: on to support it"}function c(B){const {N:H,memory:O}=jc(B.N);B.Ka=O;return H}function n(B,H){null!==H&&null!==B.instance&&(B.ea=db.Ek(B,H,B.zb()))}function p(B,H){const O=d(a(B.I),()=>{if(null===B.memory)throw Error("script passed memory to the host while its module was still starting");return B.memory});if(null!==B.Ka){let R;const V=O[R=Rb[0]]??(O[R]={});V[Rb[1]]=B.Ka;const da=V.size,
ha=mc(B);V.size=()=>ha&&1<da()?db.Mc(Aa.parallelParts):1;const qa=O.rive_rt_v1,ma=qa.budget_exceeded;qa.budget_exceeded=ta=>{B.mb=!0;return ma(ta)};const Fa={aa:(ta,zb)=>qa.error(ta,zb),ac:ta=>B.mb?void 0:ma(ta)};V.run=ta=>{B.mb=!1;return db.Dk(B,B.ea,ta>>>0,Fa)};V.waiting=db.waiting;B.zb=V.size}for(const R of WebAssembly.Module.imports(H))if("function"===R.kind){let V,da,ha,qa;(ha=(V=O)[da=R.module]??(V[da]={}))[qa=R.name]??(ha[qa]=m(R.module,R.name))}return O}function t(B,H){const O=Z.ra();for(const {name:R}of WebAssembly.Module.exports(H)){if(!R.startsWith("__rive"))continue;
H=3*R.length+1;const V=Z.Ma(H);Z.Ob(R,V,H);Z.exports._rive_web_vm_module_export(B.I.g,V)}Z.qa(O);B=Z.exports._rive_web_vm_start_refusal(B.I.g);if(0!==B)throw Error(Z.ua(B));}function k(B,H){B.memory=H.exports.memory;B.N=null;B.cc=Object.keys(H.exports).filter(ma=>ma.startsWith("__riveCall")).map(ma=>H.exports[ma]).filter(ma=>{if(!(ma instanceof WebAssembly.Global))return!1;try{return ma.value=ma.value,!0}catch{return!1}});B.bc=[];const O=Z.exports._rive_web_vm_start_fuel(B.I.g),R=H.exports.__riveFuelArm,
V=H.exports.__riveFuelEnd,da=0<O&&void 0!==R&&void 0!==V,ha=Z.exports._rive_web_vm_booting;ha(B.I.g);const qa=Z.ra();B.instance=H;try{da&&R(O),H.exports.__riveLiftedStart?.(),da&&V()}catch(ma){throw B.instance=null,Z.qa(qa),B.I.j=null,ma;}finally{ha(0)}}async function b(B){try{const R=jb(c(B)),V=await WebAssembly.compile(R),da=mc(B)&&null!==Ab?Uc(R):null;if(0!==B.I.g){t(B,V);var H=G(V);ca(V);var O=await WebAssembly.instantiate(V,p(B,V));await H;0!==B.I.g&&(k(B,O),n(B,da),null!==B.ea&&await db.ready(B.ea))}}catch(R){B.error=
P(R)}}function e(B,H){if(B.length!==H.length)return!1;for(let O=0;O<B.length;O++)if(B[O]!==H[O])return!1;return!0}function g(B,H,O){B={N:B,module:H,error:O,la:new Set,Xa:null};pb.push(B);8<pb.length&&pb.shift();return B}function l(B,H){if(!Xc(B)){g(B,H,null);for(const O of Yc())O.postMessage({riveLane:{bytes:B,module:H}})}}function w(B,H){for(const V of WebAssembly.Module.imports(B)){a:{B=H;var O=V.module,R=V.name;for(const [da,ha,qa,ma]of ne)if(O===da&&(null===ha||R===ha)){B=qa.includes(B)?null:
ma??"";break a}B=""}if(null!==B)throw Error("lane module imports "+V.module+"."+V.name+", which it cannot reach");}}function G(B,H=!1){const O=[];for(const [R,V]of kc)for(const da of WebAssembly.Module.customSections(B,R)){const ha=jb(new Uint8Array(da));if(Xc(ha))continue;const qa=ma=>{w(ma,V);l(ha,ma)};if(H)try{qa(new WebAssembly.Module(ha))}catch(ma){}else O.push(WebAssembly.compile(ha).then(qa).catch(()=>{}))}return Promise.all(O)}function N(B,H,O){let R=pb.find(V=>V.la.has(B));if(void 0===R){const V=
H();R=pb.find(da=>e(da.N,V));if(void 0===R){R=g(V,null,null);try{const da=new WebAssembly.Module(V);w(da,O);R.module=da}catch(da){R.error=P(da)}}R.la.add(B);8<R.la.size&&R.la.delete(R.la.values().next().value)}return R}function z(B=!1,H=0){return(O,R)=>B?E(()=>Z.Y().buffer,Z.exports._rive_shared_table(),H,O,null,R):d(a({g:1,j:null,h:!1,Da},"rive_shared_v1"),O,"rive_shared_v1").rive_shared_v1}function x(B){B=Z.Fc(B);if(null!==B)throw B;}function r(B){const H=B.Xa;B.Xa=null;if(null!==H)return H.Oa.clear(),
H;const O={na:0,nb:null,Eb:0,Oa:new Map,reset:!1};return Object.assign(O,T({module:B.module,bb:"rive_job_v1",xb:()=>({cancelled:()=>O.nb(),reuse_pages:()=>O.Eb}),fb:z(),log:R=>Z.Za(O.na,R),Oa:O.Oa,now:Sa,Va:()=>x(O.na)}))}function y(){var B=Aa.audioWorkletUrl;if("string"===typeof B)return B;B=q.riveAudioWorkletSource;if(Sb()||"string"!==typeof B)return null;Zc??=URL.createObjectURL(new Blob([B],{type:"text/javascript"}));return Zc}function v(){if(!Sb()&&!0!==globalThis.crossOriginIsolated)return"real time audio needs cross origin isolation";
if("undefined"===typeof SharedArrayBuffer||!(Z.memory().buffer instanceof SharedArrayBuffer))return"real time audio needs librive built with threads";if(null===y())return"real time audio needs riveScripting.audioWorkletUrl";if("undefined"===typeof AudioContext)return"real time audio needs Web Audio";const B=Aa.audioContext;return"closed"===B?.state?"real time audio cannot start on a closed AudioContext":nc.get(B)?.gb?"real time audio stalled the host's AudioContext; hand riveScripting a new one":
null}function C(){let B=[],H=null;return{oa(O){null!==H?H(O):B.push(O)},open(O){H=O;for(const R of B)H(R);B=[]},ka(O){for(const R of B)Ja({id:R.id,kind:"failed",text:O});B=[]}}}function I(B){return{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{memory:Z.memory(),table:Z.exports._rive_shared_table(),counter:B.buffer}}}function Q(B){for(const H of[...Ba.Z.keys()])Ja({id:H,kind:"failed",text:B})}function ea(B,H,O,R,V,da=V){let ha=!1,qa=-1,ma=0;const Fa=setInterval(()=>{if("closed"===
B.state)clearInterval(Fa),da("script audio context closed");else{var ta=Atomics.load(H,0),zb=(0<Ba.Z.size||0<ma)&&"running"===B.state;ma=ta===qa&&zb?ma+1:0;qa=ta;ta=ha?0!==Atomics.load(H,1)?30:R:O;ma>=ta&&(clearInterval(Fa),V(ha?"processor stalled the audio thread":"script audio worklet never answered"))}},50);return{ready(){ha=!0;ma=0},stop:()=>clearInterval(Fa)}}function ra(B,H){return{context:B,oa:H.oa,pa:new Set,Qc:H,M:null}}function za(B,H,O=!0){B.Qc.ka(H);Ba.output===B&&(Ba.output=null);O&&
void 0===Aa.audioContext&&B.context.close?.()}function wb(B){let H=nc.get(B);void 0===H&&(H={R:new Int32Array(new SharedArrayBuffer(16)),gb:!1},nc.set(B,H),B.addEventListener("statechange",()=>{"closed"!==B.state||H.gb||$c(H.R)}));return H}function xb(){const B=globalThis.navigator?.audioSession;"auto"===B?.type&&(B.type="playback")}function $a(B,H=()=>B.resume()){if(!oc.has(B)){oc.add(B);var O=["pointerdown","pointerup","keydown","touchend"],R=()=>H(),V=setTimeout(()=>console.warn("script audio waits for a click, tap or key press on the page"),
1E3),da=()=>{if("running"===B.state||"closed"===B.state){oc.delete(B);clearTimeout(V);B.removeEventListener("statechange",da);for(const ha of O)globalThis.removeEventListener(ha,R,{capture:!0})}};for(const ha of O)globalThis.addEventListener(ha,R,{capture:!0});B.addEventListener("statechange",da);da()}}function Qb(){xb();const B=new AudioContext;$a(B);return B}function ob(B,H){let O=!0,R=!1;const V=()=>{O&&"running"===B.state&&(R=!0,B.suspend())};B.addEventListener("statechange",V);V();return()=>
{O=!1;B.removeEventListener("statechange",V);xb();const da=globalThis.navigator?.userActivation;var ha=globalThis.document?.permissionsPolicy??globalThis.document?.featurePolicy;ha=(globalThis.top??globalThis)!==globalThis&&!1!==ha?.allowsFeature?.("autoplay");(R||ha||!1!==da?.hasBeenActive)&&B.resume();"running"!==B.state&&$a(B);H()}}function L(B=!1){const H=Aa.audioContext??(B?new AudioContext:Qb()),O=C(),R=ra(H,O),V=wb(H);let da=null,ha=null;const qa=ta=>{Ba.output===R&&(ha?.stop(),Q(ta),za(R,
ta,!1))},ma=ta=>{V.gb=!0;da.port.onmessage=null;da.port.postMessage({kind:"end"});da.disconnect();Q(ta);za(R,ta,!1)},Fa=()=>{ha=ea(H,V.R,Infinity,20,ma,qa);null!==da&&ha.ready()};H.addEventListener("statechange",()=>{"closed"===H.state&&qa("script audio context closed")});H.audioWorklet.addModule(y()).then(()=>{da=new AudioWorkletNode(H,"rive-processors",I(V.R));da.port.onmessage=ta=>Ja(ta.data);da.connect(H.destination);ha?.ready();O.open(ta=>da.port.postMessage(ta))}).catch(ta=>{ha?.stop();za(R,
pc(ta))});B?R.M=ob(H,Fa):Fa();return R}function Y(){const B=Aa.audioWorkletUrl;let H=Aa.audioContext;void 0===H&&(globalThis.nrdp.audio.output.open(),H=new AudioContext);H.forceStart?.();const O=C(),R=ra(H,O),V=new Int32Array(new SharedArrayBuffer(16));let da=null,ha=!1,qa=!1;const ma=Na=>{if(!qa){qa=!0;Fa.stop();da?.terminate();if(ha){for(const qb=ab()+200;ab()<qb;);$c(V);Q(Na)}za(R,Na)}},Fa=ea(H,V,40,2,ma),ta=Na=>(...qb)=>{try{Na(...qb)}catch(Tb){ma(pc(Tb))}},zb=ta(()=>{(new AudioWorkletNode(H,
"rive-processors",I(V))).connect(H.destination);ha=!0;Fa.ready();O.open(Na=>da.send(Na))});fetch(B).then(Na=>{if(!Na.ok)throw Error(B+" answered HTTP "+Na.status);return Na.text()}).then(Na=>{if(!qa){var qb=H.audioWorklet;qb.active=!0;qb.init(ta(()=>{qa||(da=globalThis.nrdp.thread.start({url:B,source:Na,audio:H}),da.addEventListener("raw-message",Tb=>"ready"===Tb.kind?zb():Ja(Tb)))}))}}).catch(Na=>ma(pc(Na)));return R}function W(){Ba.output?.M&&void 0!==Aa.audioContext&&(Ba.output.context.close(),
Ba.output=null);let B;(B=Ba).output??(B.output=Sb()?Y():L());return Ba.output}function ca(B){try{null===Ba.output&&!1!==Aa.audioEarly&&void 0===Aa.audioContext&&!Sb()&&kc.some(([H,O])=>"processor"===O&&0<WebAssembly.Module.customSections(B,H).length)&&!0===globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches&&0===globalThis.navigator?.maxTouchPoints&&"disallowed"!==globalThis.navigator?.getAutoplayPolicy?.("audiocontext")&&null===v()&&(Ba.output=L(!0))}catch{}}function na(B){const H=
new Set([...Ba.Z.values()].map(O=>O.vb));for(const O of B.pa){if(8>=B.pa.size)break;H.has(O)||(B.pa.delete(O),B.oa({kind:"forget",moduleId:O}))}}function ia(B,H,O){const R=H.hc;B.pa.add(H.vb);B.oa({...H.start,bytes:O?R.N:null})}function Ja(B){const H=Ba.Z.get(B.id);void 0!==H&&("resend"===B.kind?null!==Ba.output&&ia(Ba.output,H,!0):Z.Pc(H.Jc,qe[B.kind],B.text??""))}let Z=null,Sa=ab;const Ia=new Map,Da={i:!1,l:0,Ba:0,za:0,Aa:0,Ca:0},ib=q.riveScriptingValidate??(B=>WebAssembly.validate(B)),re=!0===
q.riveScriptingLaneTwin;let yb=null;const mc=B=>"function"===typeof SharedArrayBuffer&&B.Ka?.buffer instanceof SharedArrayBuffer,pb=[];let Yc=()=>[],Ab=null;const db=ja({ec:()=>null!==Ab,start(){const B=Z.exports._rive_web_parallel_team_thread();return 0===B?null:Ab(B)??null}}),Xc=B=>pb.some(H=>e(H.N,B)),ad=B=>{db.message(B)||(B=B?.riveLane,void 0!==B&&l(B.bytes,B.module))},bd=globalThis.process?.Ok?.("worker_threads");!1===bd?.Pk?bd.Tk.i("message",ad):void 0!==globalThis.WorkerGlobalScope&&globalThis.addEventListener("message",
B=>ad(B.data));const Ub=new Map;let se=1;const qc=new Map;let te=1;const Ba={output:null,Z:new Map,next:1},Sb=()=>void 0!==globalThis.nrdp?.audio?.output;let Zc=null;const $c=B=>J(()=>Z.memory().buffer,Z.exports._rive_shared_table(),B),pc=B=>"script audio has no worklet: "+P(B),nc=new WeakMap,oc=new WeakSet,qe={running:Wc.running,failed:Wc.failed,log:4294967295},Aa={Yb(B){if(null===Z){Z=B;var H=performance.timeOrigin-Z.Kc||0;Sa=()=>performance.now()+H}},Mk(B,H){Yc=B;Ab=H},register(B,H){H=H.slice();
Ia.set(B,{I:{g:B,j:null,h:!1,Da},N:H,instance:null,memory:null,Ka:null,zb:null,ea:null,$:null,error:f(H),names:new Map})},release(B){const H=Ia.get(B);H&&(H.I.g=0,Ia.delete(B),null!==H.ea&&db.release(H.ea))},Sk(){return db.state()},Oc(){const B=[];for(const H of Ia.values())if(null===H.instance&&null===H.error){let O;(O=H).$??(O.$=b(H));B.push(H.$)}return Promise.all(B)},start(B){B=Ia.get(B);if(!B)return"script module was never registered";if(null===B.instance&&null===B.error){if(null!==B.$)return"script module is still being prepared";
try{const H=jb(c(B)),O=new WebAssembly.Module(H);t(B,O);G(O,!0);ca(O);k(B,new WebAssembly.Instance(O,p(B,O)));n(B,mc(B)&&null!==Ab?Uc(H):null)}catch(H){B.error=P(H)}}return B.error},$(B){B=Ia.get(B);return null===B?.instance&&null===B.error&&null!==B.$?1:0},yc(B,H){return"function"===typeof Ia.get(B)?.instance?.exports[Z.ua(H)]?1:0},call(B,H,O,R,V,da,ha){B=Ia.get(B);if(!B||null===B.instance)return 1;let qa=B.names.get(H);void 0===qa&&(qa=B.instance.exports[Z.ua(H)]??null,B.names.set(H,qa));if("function"!==
typeof qa)return 1;H=B.cc;const ma=B.bc,Fa=ma.length;for(let ta=0;ta<H.length;ta++)ma.push(H[ta].value);try{const ta=me(qa,Z.sb(),R>>3,O);Z.sb()[V>>3]="number"===typeof ta?ta:0;return 0}catch(ta){return B.I.j=null,Z.Ob(P(ta),da,ha),B.I.h?3:2}finally{for(O=0;O<H.length;O++)H[O].value=ma[Fa+O];ma.length=Fa}},Rc(B,H){if(B=Ia.get(B))B.I.j=Z.ua(H)},read(B,H,O,R){B=Ia.get(B)?.memory;if(!B||H+R>B.buffer.byteLength)return 0;Z.Y().set(new Uint8Array(B.buffer,H,R),O);Da.i&&(Da.Aa+=R);return 1},write(B,H,O,
R){B=Ia.get(B)?.memory;if(!B||H+R>B.buffer.byteLength)return 0;(new Uint8Array(B.buffer,H,R)).set(Z.Y().subarray(O,O+R));Da.i&&(Da.Ca+=R);return 1},Kk(B,H){B=Ia.get(B)?.memory;if(!B||H>=B.buffer.byteLength)return-1;B=(new Uint8Array(B.buffer)).indexOf(0,H);return 0>B?-1:B-H},Lc(B){return(B=Ia.get(B)?.memory)?B.buffer.byteLength/65536:0},rc(){const B=[];for(const H of Ia.keys()){const O=Z.exports._rive_web_vm_frame_boundary(H);0!==O&&B.push(Z.ua(O))}return B},jc(B){Da.i=!!B;Da.l=0;Da.Ba=0;Da.za=0;
Da.Aa=0;Da.Ca=0},Ac(){return{hostCalls:Da.l,bytesStaged:Da.Ba,bytesCopiedOut:Da.za,bytesRead:Da.Aa,bytesWritten:Da.Ca}},runJob:function(B,H,O,R,V,da,ha){H=N(H,O,"job");if(null!==H.error)return{ok:!1,error:H.error};O=r(H);if(void 0!==O.error)return{ok:!1,error:O.error};O.na=B;O.nb=da;O.Eb=ha;B=U(O,{prefix:ic.job,Ta:R,input:V},O.reset);if(void 0!==B.error)return{ok:!1,error:B.error};try{const qa=O.memory.buffer,ma=new Uint32Array(qa,B.result>>>0,2),Fa=0===ma[1]?new Uint8Array(0):new Uint8Array(qa,ma[0],
ma[1]);void 0!==O.exports.__riveLaneReset&&qa.byteLength<=65536*ha&&!da()&&(O.reset=!0,H.Xa=O);return{ok:!0,output:Fa}}catch(qa){return{ok:!1,error:O.Ua(qa)}}},workerStart:function(B,H,O,R,V,da){H=N(H,O,"worker");if(null!==H.error)return{ok:!1,error:H.error};R=ka({module:H.module,bb:"rive_worker_v1",xb:ha=>({finished:(qa,ma,Fa)=>da.finished(qa,new Uint8Array(ha().buffer,ma>>>0,Fa>>>0)),wait:da.wait,stopping:da.Jk}),Ic:ha=>Z.Ec(B,ha),fb:z(),log:ha=>Z.Za(B,ha),now:Sa,Va:()=>x(B),prefix:ic.worker,Ta:R,
input:V,da:!0});if(void 0!==R.error)return{ok:!1,error:R.error};V=se++;Ub.set(V,{wake:R.exports.__rive_worker_wake,fc:R.exports.__riveFrameMinor});return{ok:!0,id:V}},workerWake:function(B,H,O){try{return Ub.get(B).wake(H,O),null}catch(R){return P(R)}},workerCollect:function(B){try{return Ub.get(B)?.fc?.(),null}catch(H){return P(H)}},workerEnd:function(B){Ub.delete(B)},processorStart:function(B,H,O,R,V,da,ha){H=N(H,O,"processor");if(null!==H.error)return{ok:!1,error:H.error};R=pa(H.module,R,V,da,
z(re,ha),qa=>Z.Za(B,qa));if(void 0!==R.error)return{ok:!1,error:R.error};V=te++;qc.set(V,R.na);return{ok:!0,id:V}},processorRender:function(B,H,O,R){return qc.get(B).Tc(H,O,R)},processorEnd:function(B){qc.delete(B)}};Aa.audioRefusal=v;Aa.audioSampleRate=()=>{const B=W();!0===globalThis.navigator?.userActivation?.isActive?(B.M?.(),B.M=null):B.M&&$a(B.context,()=>{if(B.M){B.M?.();B.M=null;var H=void 0}else H=B.context.resume();return H});return B.context.sampleRate};Aa.audioStart=function(B,H,O,R,V,
da,ha,qa){const ma=N(H,O,"processor");if(null!==ma.error)return{ok:!1,error:ma.error};O=W();O.M?.();O.M=null;const Fa=Ba.next++;B={Jc:B,vb:H,hc:ma,start:{kind:"start",id:Fa,moduleId:H,entry:R,input:V,format:{sampleRate:da.sampleRate,maxFrames:da.Gc,channels:da.channels},hardBlocks:ha,sharedOwner:qa}};Ba.Z.set(Fa,B);ia(O,B,!O.pa.has(H));na(O);return{ok:!0,id:Fa}};Aa.audioStop=function(B){Ba.Z.delete(B);null!==Ba.output&&(Ba.output.oa({kind:"stop",id:B}),na(Ba.output))};Aa.audioState=()=>({context:Ba.output?.context.state??
"none",processors:Ba.Z.size});Aa.prepare=Aa.Oc;Aa.frameBoundary=Aa.rc;Aa.countHostCalls=Aa.jc;Aa.hostCallCounts=Aa.Ac;return q.riveScripting=Aa})(K)})();function La(d,h){return{alpha:!0,depth:d||h,stencil:d||h,antialias:d&&!h,premultipliedAlpha:!0,preserveDrawingBuffer:0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:0,enableExtensionsByDefault:!1,explicitSwapControl:0,renderViaOffscreenBackBuffer:0}}const Ma=K.onRuntimeInitialized;
K.onRuntimeInitialized=function(){function d(aa){this.G=aa;this.Rb=aa.getContext("2d");this.kb=u;this.S=[];this.ia=0;this.clear=function(){console.assert(0==this.ia);this.S=[];A.delete(this)};this.save=function(){++this.ia;this.S.push(u.save.bind(u))};this.restore=function(){0<this.ia&&(this.S.push(u.restore.bind(u)),--this.ia)};this.transform=function(ba){this.S.push(u.transform.bind(u,ba))};this.align=function(ba,fa,ja,sa,Ea=1){this.S.push(u.align.bind(u,ba,fa,ja,sa,Ea))};this.flush=function(){console.assert(0==
this.ia);A.add(this);u.Sb||m()};this.bindContext=function(){const ba=this.kb;ba&&ba.V&&Oa(ba.V)};this["delete"]=function(){}}function h(aa,ba=!1,fa=!1){var ja=La(ba,fa);ba=aa.getContext("webgl2",ja);if(!ba)return null;ja=Pa(ba,ja);Oa(ja);const sa=F(aa.width,aa.height);sa.V=ja;sa.G=aa;sa.Ra=aa.width;sa.Qa=aa.height;sa.jb=ba;sa.$b=function(){this.V&&Oa(this.V)};var Ea=sa.delete;sa.delete=function(){this.$b();Ea.call(this);var la=this.V;Qa===Ra[la]&&(Qa=null);"object"==typeof JSEvents&&JSEvents.Uk(Ra[la].F.canvas);
Ra[la]?.F.canvas&&(Ra[la].F.canvas.Pb=void 0);this.V=this.G=this.Ra=this.Qa=this.jb=Ra[la]=null};fa&&sa.setInkbleed(!0);return sa}function m(){if(u){var aa=u.Ub,ba=0,fa=0,ja=0,sa=Array(A.size),Ea=0;for(var la of A)la.ca=Math.min(la.G.width,aa),la.ba=Math.min(la.G.height,aa),la.Pa=la.ba*la.ca,ba=Math.max(ba,la.ca),fa=Math.max(fa,la.ba),ja+=la.Pa,sa[Ea++]=la;A.clear();if(!(0>=ja)){ba=1<<(0>=ba?0:32-Math.clz32(ba-1));for(fa=1<<(0>=fa?0:32-Math.clz32(fa-1));fa*ba<ja;)ba<=fa?ba*=2:fa*=2;ba=Math.min(ba,
aa);fa=Math.min(fa,aa);sa.sort((jb,jc)=>jc.Pa-jb.Pa);u.lb||(u.lb=new K.DynamicRectanizer(aa),u.Qb=new K.Mat2D);ja=u.lb;Ea=u.Qb;for(var Ga=0;Ga<sa.length;){ja.reset(ba,fa);for(la=Ga;la<sa.length;++la){var ya=sa[la],xa=ja.addRect(ya.ca,ya.ba);if(0>xa){console.assert(la>Ga);break}ya.wa=xa&65535;ya.xa=xa>>16}ya=P.push(ja.drawWidth());xa=S.push(ja.drawHeight());console.assert(ya>=ja.drawWidth());console.assert(xa>=ja.drawHeight());console.assert(ya<=aa);console.assert(xa<=aa);u.G.width!=ya&&(u.G.width=
ya);u.G.height!=xa&&(u.G.height=xa);u.clear();for(ya=Ga;ya<la;++ya){xa=sa[ya];u.saveClipRect(xa.wa,xa.xa,xa.wa+xa.ca,xa.xa+xa.ba);Ea.xx=xa.ca/xa.G.width;Ea.yy=xa.ba/xa.G.height;Ea.xy=Ea.yx=0;Ea.tx=xa.wa;Ea.ty=xa.xa;u.transform(Ea);for(const jb of xa.S)jb();u.restoreClipRect();xa.S=[]}for(u.flush();Ga<la;++Ga)ya=sa[Ga],xa=ya.Rb,xa.globalCompositeOperation="copy",xa.drawImage(u.G,ya.wa,ya.xa,ya.ca,ya.ba,0,0,ya.G.width,ya.G.height);Ga=la}}}}Ma&&Ma();let u=null;const A=new Set;let D=null;const F=K.makeRenderer;
K.makeRenderer=function(aa,ba,fa){fa=!(!fa||!fa.inkbleed);if(null===D){var ja=document.createElement("canvas");ja.width=1;ja.height=1;ja=ja.getContext("webgl2",La(!0,!1));if(!ja)throw"Unable to create WebGL context, your environment may not support WebGL. Try out @rive-app/canvas as an alternative.";a:if(ja.getExtension("WEBGL_shader_pixel_local_storage"))var sa=!1;else{if(sa=ja.getExtension("WEBGL_debug_renderer_info")){const Ea=ja.getParameter(sa.UNMASKED_RENDERER_WEBGL);if(ja.getParameter(sa.UNMASKED_VENDOR_WEBGL).includes("Google")&&
Ea.includes("ANGLE Metal Renderer")){sa=!1;break a}}sa=!0}(ja=ja.getExtension("WEBGL_lose_context"))&&ja.loseContext();D=sa}if(ba){if(!u){ba=document.createElement("canvas");ba.width=1;ba.height=1;ba=h(ba,D);if(!ba)throw"Unable to create WebGL context, your environment may not support WebGL. Try out @rive-app/canvas as an alternative.";fa=ba.jb;ba.Sb=!!fa.getExtension("WEBGL_shader_pixel_local_storage");ba.Ub=Math.min(fa.getParameter(fa.MAX_RENDERBUFFER_SIZE),fa.getParameter(fa.MAX_TEXTURE_SIZE));
u=ba}return new d(aa)}return h(aa,D,fa)};const E=K.Artboard.prototype["delete"];K.Artboard.prototype["delete"]=function(){this.Xb=!0;E.call(this)};const J=K.Artboard.prototype.draw;K.Artboard.prototype.draw=function(aa){aa.S?aa.S.push(()=>{this.Xb||J.call(this,aa.kb)}):J.call(this,aa)};const P=new Ca,S=new Ca,T=new va;K.requestAnimationFrame=T.requestAnimationFrame.bind(T);K.cancelAnimationFrame=T.cancelAnimationFrame.bind(T);K.enableFPSCounter=T.nc.bind(T);const U=Ha(m);T.wb=U;K.resolveAnimationFrame=
U;let ka=K.load;K.load=function(aa,ba,fa=!0,ja=null,sa=!1,Ea=0){const la=new K.FallbackFileAssetLoader;void 0!==ba&&la.addLoader(ba);fa&&(ba=new K.CDNFileAssetLoader(ja),la.addLoader(ba));return K.startFileScripts(ka(aa,la,ja??null,!!sa,Ea>>>0))};const pa=K.WebGL2Renderer.prototype.clear;K.WebGL2Renderer.prototype.clear=function(){Oa(this.V);const aa=this.G;if(this.Ra!=aa.width||this.Qa!=aa.height)this.resize(aa.width,aa.height),this.Ra=aa.width,this.Qa=aa.height;pa.call(this)};K.decodeImage=function(aa,
ba,fa=null){aa=K.decodeWebGL2Image(aa,fa??null);ba(aa)};let wa=K.Renderer.prototype.align;K.Renderer.prototype.align=function(aa,ba,fa,ja,sa=1){wa.call(this,aa,ba,fa,ja,sa)}};var Ta="./this.program";ua&&(_scriptName=self.location.href);var Ua="",Va,Wa;
if(oa||ua){try{Ua=(new URL(".",_scriptName)).href}catch{}ua&&(Wa=d=>{var h=new XMLHttpRequest;h.open("GET",d,!1);h.responseType="arraybuffer";h.send(null);return new Uint8Array(h.response)});Va=async d=>{if(Xa(d))return new Promise((m,u)=>{var A=new XMLHttpRequest;A.open("GET",d,!0);A.responseType="arraybuffer";A.onload=()=>{200==A.status||0==A.status&&A.response?m(A.response):u(A.status)};A.onerror=u;A.send(null)});var h=await fetch(d,{credentials:"same-origin"});if(h.ok)return h.arrayBuffer();throw Error(h.status+
" : "+h.url);}}var Ya=console.log.bind(console),Za=console.error.bind(console),bb,cb=!1,Xa=d=>d.startsWith("file://"),eb,fb,gb,hb,kb,lb,M,mb,nb,rb,sb=!1;function tb(){var d=ub.buffer;K.HEAP8=gb=new Int8Array(d);kb=new Int16Array(d);K.HEAPU8=hb=new Uint8Array(d);K.HEAPU16=lb=new Uint16Array(d);K.HEAP32=M=new Int32Array(d);K.HEAPU32=mb=new Uint32Array(d);K.HEAPF32=nb=new Float32Array(d);rb=new Float64Array(d)}
function vb(d){K.onAbort?.(d);d="Aborted("+d+")";Za(d);cb=!0;d=new WebAssembly.RuntimeError(d+". Build with -sASSERTIONS for more info.");fb?.(d);throw d;}var Bb;async function Cb(d){if(!bb)try{var h=await Va(d);return new Uint8Array(h)}catch{}if(d==Bb&&bb)d=new Uint8Array(bb);else if(Wa)d=Wa(d);else throw"both async and sync fetching of the wasm failed";return d}
async function Db(d,h){try{var m=await Cb(d);return await WebAssembly.instantiate(m,h)}catch(u){Za(`failed to asynchronously prepare wasm: ${u}`),vb(u)}}async function Eb(d){var h=Bb;if(!bb&&!Xa(h))try{var m=fetch(h,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(m,d)}catch(u){Za(`wasm streaming compile failed: ${u}`),Za("falling back to ArrayBuffer instantiation")}return Db(h,d)}
var Fb,Gb,Hb=d=>{for(;0<d.length;)d.shift()(K)},Ib=[],Jb=[],Kb=()=>{var d=K.preRun.shift();Jb.push(d)},Mb=d=>Lb(d),Ob=()=>Nb(),Pb=globalThis.TextDecoder&&new TextDecoder,Vb=(d,h,m,u)=>{m=h+m;if(u)return m;for(;d[h]&&!(h>=m);)++h;return h},Wb=(d,h=0,m,u)=>{m=Vb(d,h,m,u);if(16<m-h&&d.buffer&&Pb)return Pb.decode(d.subarray(h,m));for(u="";h<m;){var A=d[h++];if(A&128){var D=d[h++]&63;if(192==(A&224))u+=String.fromCharCode((A&31)<<6|D);else{var F=d[h++]&63;A=224==(A&240)?(A&15)<<12|D<<6|F:(A&7)<<18|D<<
12|F<<6|d[h++]&63;65536>A?u+=String.fromCharCode(A):(A-=65536,u+=String.fromCharCode(55296|A>>10,56320|A&1023))}}else u+=String.fromCharCode(A)}return u},Xb=(d,h)=>Object.defineProperty(h,"name",{value:d}),Yb=[],Zb=[0,1,,1,null,1,!0,1,!1,1],$b=class extends Error{constructor(d){super(d);this.name="BindingError"}},ac=d=>{if(!d)throw new $b(`Cannot use deleted val. handle = ${d}`);return Zb[d]},bc=d=>{switch(d){case void 0:return 2;case null:return 4;case !0:return 6;case !1:return 8;default:const h=
Yb.pop()||Zb.length;Zb[h]=d;Zb[h+1]=1;return h}};class cc extends Error{}
var dc=d=>{for(var h="";;){var m=hb[d++];if(!m)return h;h+=String.fromCharCode(m)}},ec={},fc=(d,h)=>{if(void 0===h)throw new $b("ptr should not be undefined");for(;d.C;)h=d.ta(h),d=d.C;return h},gc={},sc=d=>{d=hc(d);var h=dc(d);rc(d);return h},tc=(d,h)=>{var m=gc[d];if(void 0===m)throw d=`${h} has unknown type ${sc(d)}`,new $b(d);return m},uc=()=>{},vc=!1,wc=d=>{if(!globalThis.FinalizationRegistry)return wc=h=>h,d;vc=new FinalizationRegistry(h=>{h=h.m;--h.count.value;0===h.count.value&&(h.D?h.K.P(h.D):
h.v.o.P(h.u))});wc=h=>{var m=h.m;m.D&&vc.register(h,{m},h);return h};uc=h=>{vc.unregister(h)};return wc(d)},xc={},yc=d=>{for(;d.length;){var h=d.pop();d.pop()(h)}};function zc(d){return this.s(mb[d>>2])}
var Ac={},Bc={},Cc=class extends Error{constructor(d){super(d);this.name="InternalError"}},Ec=(d,h,m)=>{function u(E){E=m(E);if(E.length!==d.length)throw new Cc("Mismatched type converter count");for(var J=0;J<d.length;++J)Dc(d[J],E[J])}d.forEach(E=>Bc[E]=h);var A=Array(h.length),D=[],F=0;for(let [E,J]of h.entries())gc.hasOwnProperty(J)?A[E]=gc[J]:(D.push(J),Ac.hasOwnProperty(J)||(Ac[J]=[]),Ac[J].push(()=>{A[E]=gc[J];++F;F===D.length&&u(A)}));0===D.length&&u(A)};
function Fc(d,h,m={}){var u=h.name;if(!d)throw new $b(`type "${u}" must have a positive integer typeid pointer`);if(gc.hasOwnProperty(d)){if(m.Bc)return;throw new $b(`Cannot register type '${u}' twice`);}gc[d]=h;delete Bc[d];Ac.hasOwnProperty(d)&&(h=Ac[d],delete Ac[d],h.forEach(A=>A()))}function Dc(d,h,m={}){return Fc(d,h,m)}var Gc=d=>{throw new $b(d.m.v.o.name+" instance already deleted");},Hc=[];function Ic(){}
var Jc={},Kc=(d,h,m)=>{if(void 0===d[h].A){var u=d[h];d[h]=function(...A){if(!d[h].A.hasOwnProperty(A.length))throw new $b(`Function '${m}' called with an invalid number of arguments (${A.length}) - expects one of (${d[h].A})!`);return d[h].A[A.length].apply(this,A)};d[h].A=[];d[h].A[u.T]=u}},Lc=(d,h,m)=>{if(K.hasOwnProperty(d)){if(void 0===m||void 0!==K[d].A&&void 0!==K[d].A[m])throw new $b(`Cannot register public name '${d}' twice`);Kc(K,d,d);if(K[d].A.hasOwnProperty(m))throw new $b(`Cannot register multiple overloads of a function with the same number of arguments (${m})!`);
K[d].A[m]=h}else K[d]=h,K[d].T=m},Mc=d=>{d=d.replace(/[^a-zA-Z0-9_]/g,"$");var h=d.charCodeAt(0);return 48<=h&&57>=h?`_${d}`:d};function Nc(d,h,m,u,A,D,F,E){this.name=d;this.constructor=h;this.O=m;this.P=u;this.C=A;this.tc=D;this.ta=F;this.lc=E;this.Ab=[]}
var Oc=(d,h,m)=>{for(;h!==m;){if(!h.ta)throw new $b(`Expected null or instance of ${m.name}, got an instance of ${h.name}`);d=h.ta(d);h=h.C}return d},Pc=d=>{if(null===d)return"null";var h=typeof d;return"object"===h||"array"===h||"function"===h?d.toString():""+d};
function Qc(d,h){if(null===h){if(this.Wa)throw new $b(`null is not a valid ${this.name}`);return 0}if(!h.m)throw new $b(`Cannot pass "${Pc(h)}" as a ${this.name}`);if(!h.m.u)throw new $b(`Cannot pass deleted object as a pointer of type ${this.name}`);return Oc(h.m.u,h.m.v.o,this.o)}
function Rc(d,h){if(null===h){if(this.Wa)throw new $b(`null is not a valid ${this.name}`);if(this.Ga){var m=this.cb();null!==d&&d.push(this.P,m);return m}return 0}if(!h||!h.m)throw new $b(`Cannot pass "${Pc(h)}" as a ${this.name}`);if(!h.m.u)throw new $b(`Cannot pass deleted object as a pointer of type ${this.name}`);if(!this.Fa&&h.m.v.Fa)throw new $b(`Cannot convert argument of type ${h.m.K?h.m.K.name:h.m.v.name} to parameter type ${this.name}`);m=Oc(h.m.u,h.m.v.o,this.o);if(this.Ga){if(void 0===
h.m.D)throw new $b("Passing raw pointer to smart pointer is illegal");switch(this.Ik){case 0:if(h.m.K===this)m=h.m.D;else throw new $b(`Cannot convert argument of type ${h.m.K?h.m.K.name:h.m.v.name} to parameter type ${this.name}`);break;case 1:m=h.m.D;break;case 2:if(h.m.K===this)m=h.m.D;else{var u=h.clone();m=this.Sc(m,bc(()=>u["delete"]()));null!==d&&d.push(this.P,m)}break;default:throw new $b("Unsupported sharing policy");}}return m}
function cd(d,h){if(null===h){if(this.Wa)throw new $b(`null is not a valid ${this.name}`);return 0}if(!h.m)throw new $b(`Cannot pass "${Pc(h)}" as a ${this.name}`);if(!h.m.u)throw new $b(`Cannot pass deleted object as a pointer of type ${this.name}`);if(h.m.v.Fa)throw new $b(`Cannot convert argument of type ${h.m.v.name} to parameter type ${this.name}`);return Oc(h.m.u,h.m.v.o,this.o)}
var dd=(d,h,m)=>{if(h===m)return d;if(void 0===m.C)return null;d=dd(d,h,m.C);return null===d?null:m.lc(d)},ed=(d,h)=>{h=fc(d,h);return ec[h]},fd=(d,h)=>{if(!h.v||!h.u)throw new Cc("makeClassHandle requires ptr and ptrType");if(!!h.K!==!!h.D)throw new Cc("Both smartPtrType and smartPtr must be specified");h.count={value:1};return wc(Object.create(d,{m:{value:h,writable:!0}}))};
function gd(d,h,m,u,A,D,F,E,J,P,S){this.name=d;this.o=h;this.Wa=m;this.Fa=u;this.Ga=A;this.Nc=D;this.Ik=F;this.Cb=E;this.cb=J;this.Sc=P;this.P=S;A||void 0!==h.C?this.B=Rc:(this.B=u?Qc:cd,this.H=null)}
var hd=(d,h,m)=>{if(!K.hasOwnProperty(d))throw new Cc("Replacing nonexistent public symbol");void 0!==K[d].A&&void 0!==m?K[d].A[m]=h:(K[d]=h,K[d].T=m)},jd={},ld=(d,h,m=[])=>{d.includes("j")?(d=d.replace(/p/g,"i"),h=(0,jd[d])(h,...m)):h=kd.get(h)(...m);return h},md=(d,h)=>(...m)=>ld(d,h,m),nd=(d,h)=>{d=dc(d);var m=d.includes("j")?md(d,h):kd.get(h);if("function"!=typeof m)throw new $b(`unknown function pointer with signature ${d}: ${h}`);return m};class od extends Error{}
var pd=(d,h)=>{function m(D){A[D]||gc[D]||(Bc[D]?Bc[D].forEach(m):(u.push(D),A[D]=!0))}var u=[],A={};h.forEach(m);throw new od(`${d}: `+u.map(sc).join([", "]));};function qd(d){for(var h=1;h<d.length;++h)if(null!==d[h]&&void 0===d[h].H)return!0;return!1}
function rd(d,h,m,u,A){var D=h.length;if(2>D)throw new $b("argTypes array size mismatch! Must at least get return value and 'this' types!");var F=null!==h[1]&&null!==m,E=qd(h),J=!h[0].Dc,P=D-2,S=Array(P),T=[],U=[];return Xb(d,function(...ka){U.length=0;T.length=F?2:1;T[0]=A;if(F){var pa=h[1].B(U,this);T[1]=pa}for(var wa=0;wa<P;++wa)S[wa]=h[wa+2].B(U,ka[wa]),T.push(S[wa]);ka=u(...T);if(E)yc(U);else for(wa=F?1:2;wa<h.length;wa++){var aa=1===wa?pa:S[wa-2];null!==h[wa].H&&h[wa].H(aa)}pa=J?h[0].s(ka):
void 0;return pa})}
var sd=(d,h)=>{for(var m=[],u=0;u<d;u++)m.push(mb[h+4*u>>2]);return m},td=d=>{d=d.trim();const h=d.indexOf("(");return-1===h?d:d.slice(0,h)},ud=(d,h,m)=>{if(!(d instanceof Object))throw new $b(`${m} with invalid "this": ${d}`);if(!(d instanceof h.o.constructor))throw new $b(`${m} incompatible with "this" of type ${d.constructor.name}`);if(!d.m.u)throw new $b(`cannot call emscripten binding method ${m} on deleted object`);return Oc(d.m.u,d.m.v.o,h.o)},vd=d=>{9<d&&0===--Zb[d+1]&&(Zb[d]=void 0,Yb.push(d))},
wd={name:"emscripten::val",s:d=>{var h=ac(d);vd(d);return h},B:(d,h)=>bc(h),J:zc,H:null},xd=(d,h,m)=>{switch(h){case 1:return m?function(u){return this.s(gb[u])}:function(u){return this.s(hb[u])};case 2:return m?function(u){return this.s(kb[u>>1])}:function(u){return this.s(lb[u>>1])};case 4:return m?function(u){return this.s(M[u>>2])}:function(u){return this.s(mb[u>>2])};default:throw new TypeError(`invalid integer width (${h}): ${d}`);}},yd=(d,h)=>{switch(h){case 4:return function(m){return this.s(nb[m>>
2])};case 8:return function(m){return this.s(rb[m>>3])};default:throw new TypeError(`invalid float width (${h}): ${d}`);}},zd=(d,h,m)=>{switch(h){case 1:return m?u=>gb[u]:u=>hb[u];case 2:return m?u=>kb[u>>1]:u=>lb[u>>1];case 4:return m?u=>M[u>>2]:u=>mb[u>>2];default:throw new TypeError(`invalid integer width (${h}): ${d}`);}},Ad=(d,h,m)=>{var u=hb;if(!(0<m))return 0;var A=h;m=h+m-1;for(var D=0;D<d.length;++D){var F=d.codePointAt(D);if(127>=F){if(h>=m)break;u[h++]=F}else if(2047>=F){if(h+1>=m)break;
u[h++]=192|F>>6;u[h++]=128|F&63}else if(65535>=F){if(h+2>=m)break;u[h++]=224|F>>12;u[h++]=128|F>>6&63;u[h++]=128|F&63}else{if(h+3>=m)break;u[h++]=240|F>>18;u[h++]=128|F>>12&63;u[h++]=128|F>>6&63;u[h++]=128|F&63;D++}}u[h]=0;return h-A},Bd=d=>{for(var h=0,m=0;m<d.length;++m){var u=d.charCodeAt(m);127>=u?h++:2047>=u?h+=2:55296<=u&&57343>=u?(h+=4,++m):h+=3}return h},Cd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Dd=(d,h,m)=>{d>>=1;h=Vb(lb,d,h/2,m);if(16<h-d&&Cd)return Cd.decode(lb.subarray(d,
h));for(m="";d<h;++d)m+=String.fromCharCode(lb[d]);return m},Ed=(d,h,m)=>{m??=2147483647;if(2>m)return 0;m-=2;var u=h;m=m<2*d.length?m/2:d.length;for(var A=0;A<m;++A)kb[h>>1]=d.charCodeAt(A),h+=2;kb[h>>1]=0;return h-u},Fd=d=>2*d.length,Gd=(d,h,m)=>{var u="";d>>=2;for(var A=0;!(A>=h/4);A++){var D=mb[d+A];if(!D&&!m)break;u+=String.fromCodePoint(D)}return u},Hd=(d,h,m)=>{m??=2147483647;if(4>m)return 0;var u=h;m=u+m-4;for(var A=0;A<d.length;++A){var D=d.codePointAt(A);65535<D&&A++;M[h>>2]=D;h+=4;if(h+
4>m)break}M[h>>2]=0;return h-u},Id=d=>{for(var h=0,m=0;m<d.length;++m)65535<d.codePointAt(m)&&m++,h+=4;return h},Jd=[],Kd=d=>{var h=Jd.length;Jd.push(d);return h},Ld=(d,h)=>{for(var m=Array(d),u=0;u<d;++u)m[u]=tc(mb[h+4*u>>2],`parameter ${u}`);return m},Md={},Nd=d=>{var h=Md[d];return void 0===h?dc(d):h},Od=[0,31,60,91,121,152,182,213,244,274,305,335],Pd=[0,31,59,90,120,151,181,212,243,273,304,334],Qd=[],Rd=d=>{d.Nk=d.getExtension("WEBGL_draw_instanced_base_vertex_base_instance")},Sd=d=>{d.Rk=d.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance")},
X,Td=d=>{var h="EXT_color_buffer_float EXT_conservative_depth EXT_disjoint_timer_query_webgl2 EXT_texture_norm16 NV_shader_noperspective_interpolation WEBGL_clip_cull_distance EXT_clip_control EXT_color_buffer_half_float EXT_depth_clamp EXT_float_blend EXT_polygon_offset_clamp EXT_texture_compression_bptc EXT_texture_compression_rgtc EXT_texture_filter_anisotropic KHR_parallel_shader_compile OES_texture_float_linear WEBGL_blend_func_extended WEBGL_compressed_texture_astc WEBGL_compressed_texture_etc WEBGL_compressed_texture_etc1 WEBGL_compressed_texture_s3tc WEBGL_compressed_texture_s3tc_srgb WEBGL_debug_renderer_info WEBGL_debug_shaders WEBGL_lose_context WEBGL_multi_draw WEBGL_polygon_mode".split(" ");
return(d.getSupportedExtensions()||[]).filter(m=>h.includes(m))},Ud=1,Vd=[],Wd=[],Xd=[],Yd=[],Zd=[],$d=[],ae=[],Ra=[],be=[],ce=[],de={},ee={},fe=4,ge=0,he=d=>{for(var h=Ud++,m=d.length;m<h;m++)d[m]=null;return h},ve=(d,h,m,u)=>{for(var A=0;A<d;A++){var D=X[m](),F=D&&he(u);D?(D.name=F,u[F]=D):ue||=1282;M[h+4*A>>2]=F}},Pa=(d,h)=>{var m=he(Ra),u={handle:m,attributes:h,version:h.Qk,F:d};d.canvas&&(d.canvas.Pb=u);Ra[m]=u;if("undefined"==typeof h.mc||h.mc)if((d=u)||(d=Qa),!d.Cc){d.Cc=!0;h=d.F;h.Hc=h.getExtension("WEBGL_multi_draw");
h.pc=h.getExtension("EXT_polygon_offset_clamp");h.oc=h.getExtension("EXT_clip_control");h.Lk=h.getExtension("WEBGL_polygon_mode");Rd(h);Sd(h);2<=d.version&&(h.pb=h.getExtension("EXT_disjoint_timer_query_webgl2"));if(2>d.version||!h.pb)h.pb=h.getExtension("EXT_disjoint_timer_query");for(var A of Td(h))A.includes("lose_context")||A.includes("debug")||h.getExtension(A)}return m},Oa=d=>{Qa=Ra[d];K.ctx=X=Qa?.F;return!(d&&!X)},ue,Qa,we={},ye=()=>{if(!xe){var d={USER:"web_user",LOGNAME:"web_user",PATH:"/",
PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:Ta||"./this.program"},h;for(h in we)void 0===we[h]?delete d[h]:d[h]=we[h];var m=[];for(h in d)m.push(`${h}=${d[h]}`);xe=m}return xe},xe,ze=[null,[],[]],Ae=[],Be=()=>{var d=Td(X);return d=d.concat(d.map(h=>"GL_"+h))},Ce=(d,h,m)=>{if(h){var u=void 0;switch(d){case 36346:u=1;break;case 36344:0!=m&&1!=m&&(ue||=1280);return;case 34814:case 36345:u=0;break;case 34466:var A=X.getParameter(34467);u=A?A.length:
0;break;case 33309:if(2>Qa.version){ue||=1282;return}u=Be().length;break;case 33307:case 33308:if(2>Qa.version){ue||=1280;return}u=33307==d?3:0}if(void 0===u)switch(A=X.getParameter(d),typeof A){case "number":u=A;break;case "boolean":u=A?1:0;break;case "string":ue||=1280;return;case "object":if(null===A)switch(d){case 34964:case 35725:case 34965:case 36006:case 36007:case 32873:case 34229:case 36662:case 36663:case 35053:case 35055:case 36010:case 35097:case 35869:case 32874:case 36389:case 35983:case 35368:case 34068:u=
0;break;default:ue||=1280;return}else{if(A instanceof Float32Array||A instanceof Uint32Array||A instanceof Int32Array||A instanceof Array){for(d=0;d<A.length;++d)switch(m){case 0:M[h+4*d>>2]=A[d];break;case 2:nb[h+4*d>>2]=A[d];break;case 4:gb[h+d]=A[d]?1:0}return}try{u=A.name|0}catch(D){ue||=1280;Za(`GL_INVALID_ENUM in glGet${m}v: Unknown object returned from WebGL getParameter(${d})! (error: ${D})`);return}}break;default:ue||=1280;Za(`GL_INVALID_ENUM in glGet${m}v: Native code calling glGet${m}v(${d}) and it returns ${A} of type ${typeof A}!`);
return}switch(m){case 1:m=u;mb[h>>2]=m;mb[h+4>>2]=(m-mb[h>>2])/4294967296;break;case 0:M[h>>2]=u;break;case 2:nb[h>>2]=u;break;case 4:gb[h]=u?1:0}}else ue||=1281},Ee=d=>{var h=Bd(d)+1,m=De(h);m&&Ad(d,m,h);return m},Fe=d=>"]"==d.slice(-1)&&d.lastIndexOf("["),Ge=d=>{var h=d.sa,m=d.Kb,u;if(!h){d.sa=h={};d.Jb={};var A=X.getProgramParameter(d,35718);for(u=0;u<A;++u){var D=X.getActiveUniform(d,u);var F=D.name;D=D.size;var E=Fe(F);E=0<E?F.slice(0,E):F;var J=d.ib;d.ib+=D;m[E]=[D,J];for(F=0;F<D;++F)h[J]=F,
d.Jb[J++]=E}}},He=d=>{var h=X.kc;if(h){var m=h.sa[d];"number"==typeof m&&(h.sa[d]=m=X.getUniformLocation(h,h.Jb[d]+(0<m?`[${m}]`:"")));return m}ue||=1282},Ie=d=>{d-=5120;return 0==d?gb:1==d?hb:2==d?kb:4==d?M:6==d?nb:5==d||28922==d||28520==d||30779==d||30782==d?mb:lb},Je=(d,h,m,u,A)=>{d=Ie(d);h=u*((ge||m)*({5:3,6:4,8:2,29502:3,29504:4,26917:2,26918:2,29846:3,29847:4}[h-6402]||1)*d.BYTES_PER_ELEMENT+fe-1&-fe);return d.subarray(A>>>31-Math.clz32(d.BYTES_PER_ELEMENT),A+h>>>31-Math.clz32(d.BYTES_PER_ELEMENT))},
Le=d=>Ke(d);
(()=>{let d=Ic.prototype;Object.assign(d,{isAliasOf:function(m){if(!(this instanceof Ic&&m instanceof Ic))return!1;var u=this.m.v.o,A=this.m.u;m.m=m.m;var D=m.m.v.o;for(m=m.m.u;u.C;)A=u.ta(A),u=u.C;for(;D.C;)m=D.ta(m),D=D.C;return u===D&&A===m},clone:function(){this.m.u||Gc(this);if(this.m.fa)return this.m.count.value+=1,this;var m=wc,u=Object,A=u.create,D=Object.getPrototypeOf(this),F=this.m;m=m(A.call(u,D,{m:{value:{count:F.count,ja:F.ja,fa:F.fa,u:F.u,v:F.v,D:F.D,K:F.K}}}));m.m.count.value+=1;m.m.ja=
!1;return m},["delete"](){this.m.u||Gc(this);if(this.m.ja&&!this.m.fa)throw new $b("Object already scheduled for deletion");uc(this);var m=this.m;--m.count.value;0===m.count.value&&(m.D?m.K.P(m.D):m.v.o.P(m.u));this.m.fa||(this.m.D=void 0,this.m.u=void 0)},isDeleted:function(){return!this.m.u},deleteLater:function(){this.m.u||Gc(this);if(this.m.ja&&!this.m.fa)throw new $b("Object already scheduled for deletion");Hc.push(this);this.m.ja=!0;return this}});const h=Symbol.dispose;h&&(d[h]=d["delete"])})();
Object.assign(gd.prototype,{uc(d){this.Cb&&(d=this.Cb(d));return d},ob(d){this.P?.(d)},J:zc,s:function(d){function h(){return this.Ga?fd(this.o.O,{v:this.Nc,u:m,K:this,D:d}):fd(this.o.O,{v:this,u:d})}var m=this.uc(d);if(!m)return this.ob(d),null;var u=ed(this.o,m);if(void 0!==u){if(0===u.m.count.value)return u.m.u=m,u.m.D=d,u.clone();u=u.clone();this.ob(d);return u}u=this.o.tc(m);u=Jc[u];if(!u)return h.call(this);u=this.Fa?u.ic:u.pointerType;var A=dd(m,this.o,u.o);return null===A?h.call(this):this.Ga?
fd(u.o.O,{v:u,u:A,K:this,D:d}):fd(u.o.O,{v:u,u:A})}});for(let d=0;32>d;++d)Ae.push(Array(d));K.print&&(Ya=K.print);K.printErr&&(Za=K.printErr);K.wasmBinary&&(bb=K.wasmBinary);K.thisProgram&&(Ta=K.thisProgram);if(K.preInit)for("function"==typeof K.preInit&&(K.preInit=[K.preInit]);0<K.preInit.length;)K.preInit.shift()();
var Pe={419096:()=>{K.onAssetChange&&K.onAssetChange()},419154:(d,h,m,u,A)=>{if("undefined"===typeof window||void 0===(window.AudioContext||window.webkitAudioContext))return 0;if("undefined"===typeof window.miniaudio){window.miniaudio={referenceCount:0};window.miniaudio.device_type={};window.miniaudio.device_type.playback=d;window.miniaudio.device_type.capture=h;window.miniaudio.device_type.duplex=m;window.miniaudio.device_state={};window.miniaudio.device_state.stopped=u;window.miniaudio.device_state.started=
A;let D=window.miniaudio;D.devices=[];D.track_device=function(F){for(var E=0;E<D.devices.length;++E)if(null==D.devices[E])return D.devices[E]=F,E;D.devices.push(F);return D.devices.length-1};D.untrack_device_by_index=function(F){for(D.devices[F]=null;0<D.devices.length;)if(null==D.devices[D.devices.length-1])D.devices.pop();else break};D.untrack_device=function(F){for(var E=0;E<D.devices.length;++E)if(D.devices[E]==F)return D.untrack_device_by_index(E)};D.get_device_by_index=function(F){return D.devices[F]};
D.unlock_event_types=["touchend","click"];D.unlock=function(){for(var F=0;F<D.devices.length;++F){var E=D.devices[F];null!=E&&null!=E.L&&E.state===D.device_state.started&&E.L.resume().then(()=>{Me(E.yb)},J=>{console.error("Failed to resume audiocontext",J)})}D.unlock_event_types.map(function(J){document.removeEventListener(J,D.unlock,!0)})};D.unlock_event_types.map(function(F){document.addEventListener(F,D.unlock,!0)})}window.miniaudio.referenceCount+=1;return 1},421332:()=>{"undefined"!==typeof window.miniaudio&&
(window.miniaudio.unlock_event_types.map(function(d){document.removeEventListener(d,window.miniaudio.unlock,!0)}),--window.miniaudio.referenceCount,0===window.miniaudio.referenceCount&&delete window.miniaudio)},421636:()=>void 0!==navigator.mediaDevices&&void 0!==navigator.mediaDevices.getUserMedia,421740:()=>{try{var d=new (window.AudioContext||window.webkitAudioContext),h=d.sampleRate;d.close();return h}catch(m){return 0}},421911:(d,h,m,u,A,D)=>{if("undefined"===typeof window.miniaudio)return-1;
var F={},E={};d==window.miniaudio.device_type.playback&&0!=m&&(E.sampleRate=m);F.L=new (window.AudioContext||window.webkitAudioContext)(E);F.L.suspend();F.state=window.miniaudio.device_state.stopped;m=0;d!=window.miniaudio.device_type.playback&&(m=h);F.U=F.L.createScriptProcessor(u,m,h);F.U.onaudioprocess=function(J){if(null==F.ma||0==F.ma.length||F.ma.buffer!==nb.buffer)F.ma=new Float32Array(nb.buffer,Number(A),u*h);if(d==window.miniaudio.device_type.capture||d==window.miniaudio.device_type.duplex){for(var P=
0;P<h;P+=1)for(var S=J.inputBuffer.getChannelData(P),T=F.ma,U=0;U<u;U+=1)T[U*h+P]=S[U];Ne(D,u,A)}if(d==window.miniaudio.device_type.playback||d==window.miniaudio.device_type.duplex)for(Oe(D,u,A),P=0;P<J.outputBuffer.numberOfChannels;++P)for(S=J.outputBuffer.getChannelData(P),T=F.ma,U=0;U<u;U+=1)S[U]=T[U*h+P];else for(P=0;P<J.outputBuffer.numberOfChannels;++P)J.outputBuffer.getChannelData(P).fill(0)};d!=window.miniaudio.device_type.capture&&d!=window.miniaudio.device_type.duplex||navigator.mediaDevices.getUserMedia({audio:!0,
video:!1}).then(function(J){F.Na=F.L.createMediaStreamSource(J);F.Na.connect(F.U);F.U.connect(F.L.destination)}).catch(function(J){console.log("Failed to get user media: "+J)});d==window.miniaudio.device_type.playback&&F.U.connect(F.L.destination);F.yb=D;return window.miniaudio.track_device(F)},424855:d=>window.miniaudio.get_device_by_index(d).L.sampleRate,424928:d=>{d=window.miniaudio.get_device_by_index(d);void 0!==d.U&&(d.U.onaudioprocess=function(){},d.U.disconnect(),d.U=void 0);void 0!==d.Na&&
(d.Na.disconnect(),d.Na=void 0);d.L.close();d.L=void 0;d.yb=void 0},425328:d=>{window.miniaudio.untrack_device_by_index(d)},425378:d=>{d=window.miniaudio.get_device_by_index(d);d.L.resume();d.state=window.miniaudio.device_state.started},425517:d=>{d=window.miniaudio.get_device_by_index(d);d.L.suspend();d.state=window.miniaudio.device_state.stopped}},rc,De,hc,Qe,Re,Se,Te,Ue,Ve,We,Xe,Ye,Ze,$e,Me,Ne,Oe,af,bf,Lb,Ke,Nb,ub,kd,df={__syscall_fcntl64:function(){return 0},__syscall_ioctl:function(){return 0},
__syscall_openat:function(){},_abort_js:()=>vb(""),_embind_create_inheriting_constructor:(d,h,m)=>{d=dc(d);h=tc(h,"wrapper");m=ac(m);var u=h.o,A=u.O,D=u.C.O,F=u.C.constructor;d=Xb(d,function(...E){for(var J of u.C.Ab)if(this[J]===D[J])throw new cc(`Pure virtual function ${J} must be implemented in JavaScript`);Object.defineProperty(this,"__parent",{value:A});this.__construct(...E)});A.__construct=function(...E){if(this===A)throw new $b("Pass correct 'this' to __construct");E=F.implement(this,...E);
uc(E);var J=E.m;E.notifyOnDestruction();J.fa=!0;Object.defineProperties(this,{m:{value:J}});wc(this);E=J.u;E=fc(u,E);if(ec.hasOwnProperty(E))throw new $b(`Tried to register registered instance: ${E}`);ec[E]=this};A.__destruct=function(){if(this===A)throw new $b("Pass correct 'this' to __destruct");uc(this);var E=this.m.u;E=fc(u,E);if(ec.hasOwnProperty(E))delete ec[E];else throw new $b(`Tried to unregister unregistered instance: ${E}`);};d.prototype=Object.create(A);Object.assign(d.prototype,m);return bc(d)},
_embind_finalize_value_object:d=>{var h=xc[d];delete xc[d];var m=h.cb,u=h.P,A=h.qb,D=A.map(F=>F.xc).concat(A.map(F=>F.Gk));Ec([d],D,F=>{var E={},J,P;for([J,P]of A.entries()){const S=F[J],T=P.vc,U=P.wc,ka=F[J+A.length],pa=P.Fk,wa=P.Hk;E[P.qc]={read:aa=>S.s(T(U,aa)),write:(aa,ba)=>{var fa=[];pa(wa,aa,ka.B(fa,ba));yc(fa)},optional:S.optional}}return[{name:h.name,s:S=>{var T={},U;for(U in E)T[U]=E[U].read(S);u(S);return T},B:(S,T)=>{for(var U in E)if(!(U in T||E[U].optional))throw new TypeError(`Missing field: "${U}"`);
var ka=m();for(U in E)E[U].write(ka,T[U]);null!==S&&S.push(u,ka);return ka},J:zc,H:u}]})},_embind_register_bigint:()=>{},_embind_register_bool:(d,h,m,u)=>{h=dc(h);Dc(d,{name:h,s:function(A){return!!A},B:function(A,D){return D?m:u},J:function(A){return this.s(hb[A])},H:null})},_embind_register_class:(d,h,m,u,A,D,F,E,J,P,S,T,U)=>{S=dc(S);D=nd(A,D);E&&=nd(F,E);P&&=nd(J,P);U=nd(T,U);var ka=Mc(S);Lc(ka,function(){pd(`Cannot construct ${S} due to unbound types`,[u])});Ec([d,h,m],u?[u]:[],pa=>{pa=pa[0];
if(u){var wa=pa.o;var aa=wa.O}else aa=Ic.prototype;pa=Xb(S,function(...sa){if(Object.getPrototypeOf(this)!==ba)throw new $b(`Use 'new' to construct ${S}`);if(void 0===fa.W)throw new $b(`${S} has no accessible constructor`);var Ea=fa.W[sa.length];if(void 0===Ea)throw new $b(`Tried to invoke ctor of ${S} with invalid number of parameters (${sa.length}) - expected (${Object.keys(fa.W).toString()}) parameters instead!`);return Ea.apply(this,sa)});var ba=Object.create(aa,{constructor:{value:pa}});pa.prototype=
ba;var fa=new Nc(S,pa,ba,U,wa,D,E,P);if(fa.C){var ja;(ja=fa.C).va??(ja.va=[]);fa.C.va.push(fa)}wa=new gd(S,fa,!0,!1,!1);ja=new gd(S+"*",fa,!1,!1,!1);aa=new gd(S+" const*",fa,!1,!0,!1);Jc[d]={pointerType:ja,ic:aa};hd(ka,pa);return[wa,ja,aa]})},_embind_register_class_class_function:(d,h,m,u,A,D,F)=>{var E=sd(m,u);h=dc(h);h=td(h);D=nd(A,D);Ec([],[d],J=>{function P(){pd(`Cannot call ${S} due to unbound types`,E)}J=J[0];var S=`${J.name}.${h}`;h.startsWith("@@")&&(h=Symbol[h.substring(2)]);var T=J.o.constructor;
void 0===T[h]?(P.T=m-1,T[h]=P):(Kc(T,h,S),T[h].A[m-1]=P);Ec([],E,U=>{U=rd(S,[U[0],null].concat(U.slice(1)),null,D,F);void 0===T[h].A?(U.T=m-1,T[h]=U):T[h].A[m-1]=U;if(J.o.va)for(const ka of J.o.va)ka.constructor.hasOwnProperty(h)||(ka.constructor[h]=U);return[]});return[]})},_embind_register_class_class_property:(d,h,m,u,A,D,F,E)=>{h=dc(h);D=nd(A,D);Ec([],[d],J=>{J=J[0];var P=`${J.name}.${h}`,S={get(){pd(`Cannot access ${P} due to unbound types`,[m])},enumerable:!0,configurable:!0};S.set=E?()=>{pd(`Cannot access ${P} due to unbound types`,
[m])}:()=>{throw new $b(`${P} is a read-only property`);};Object.defineProperty(J.o.constructor,h,S);Ec([],[m],T=>{T=T[0];var U={get(){return T.s(D(u))},enumerable:!0};E&&(E=nd(F,E),U.set=ka=>{var pa=[];E(u,T.B(pa,ka));yc(pa)});Object.defineProperty(J.o.constructor,h,U);return[]});return[]})},_embind_register_class_constructor:(d,h,m,u,A,D)=>{var F=sd(h,m);A=nd(u,A);Ec([],[d],E=>{E=E[0];var J=`constructor ${E.name}`;void 0===E.o.W&&(E.o.W=[]);if(void 0!==E.o.W[h-1])throw new $b(`Cannot register multiple constructors with identical number of parameters (${h-
1}) for class '${E.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);E.o.W[h-1]=()=>{pd(`Cannot construct ${E.name} due to unbound types`,F)};Ec([],F,P=>{P.splice(1,0,null);E.o.W[h-1]=rd(J,P,null,A,D);return[]});return[]})},_embind_register_class_function:(d,h,m,u,A,D,F,E)=>{var J=sd(m,u);h=dc(h);h=td(h);D=nd(A,D);Ec([],[d],P=>{function S(){pd(`Cannot call ${T} due to unbound types`,J)}P=P[0];var T=`${P.name}.${h}`;h.startsWith("@@")&&(h=Symbol[h.substring(2)]);
E&&P.o.Ab.push(h);var U=P.o.O,ka=U[h];void 0===ka||void 0===ka.A&&ka.className!==P.name&&ka.T===m-2?(S.T=m-2,S.className=P.name,U[h]=S):(Kc(U,h,T),U[h].A[m-2]=S);Ec([],J,pa=>{pa=rd(T,pa,P,D,F);void 0===U[h].A?(pa.T=m-2,U[h]=pa):U[h].A[m-2]=pa;return[]});return[]})},_embind_register_class_property:(d,h,m,u,A,D,F,E,J,P)=>{h=dc(h);A=nd(u,A);Ec([],[d],S=>{S=S[0];var T=`${S.name}.${h}`,U={get(){pd(`Cannot access ${T} due to unbound types`,[m,F])},enumerable:!0,configurable:!0};U.set=J?()=>pd(`Cannot access ${T} due to unbound types`,
[m,F]):()=>{throw new $b(T+" is a read-only property");};Object.defineProperty(S.o.O,h,U);Ec([],J?[m,F]:[m],ka=>{var pa=ka[0],wa={get(){var ba=ud(this,S,T+" getter");return pa.s(A(D,ba))},enumerable:!0};if(J){J=nd(E,J);var aa=ka[1];wa.set=function(ba){var fa=ud(this,S,T+" setter"),ja=[];J(P,fa,aa.B(ja,ba));yc(ja)}}Object.defineProperty(S.o.O,h,wa);return[]});return[]})},_embind_register_emval:d=>Dc(d,wd),_embind_register_enum:(d,h,m,u,A)=>{h=dc(h);A=0===A?"object":1===A?"number":"string";switch(A){case "object":function F(){}F.values=
{};Dc(d,{name:h,constructor:F,valueType:A,s:function(E){return this.constructor.values[E]},B:(E,J)=>J.value,J:xd(h,m,u),H:null});Lc(h,F);break;case "number":var D={};Dc(d,{name:h,Ya:D,valueType:A,s:E=>E,B:(E,J)=>J,J:xd(h,m,u),H:null});Lc(h,D);delete K[h].T;break;case "string":D={},Dc(d,{name:h,Lb:{},Fb:{},Ya:D,valueType:A,s:function(E){return this.Fb[E]},B:function(E,J){return this.Lb[J]},J:xd(h,m,u),H:null}),Lc(h,D),delete K[h].T}},_embind_register_enum_value:(d,h,m)=>{var u=tc(d,"enum");h=dc(h);
switch(u.valueType){case "object":d=u.constructor;u=Object.create(u.constructor.prototype,{value:{value:m},constructor:{value:Xb(`${u.name}_${h}`,function(){})}});d.values[m]=u;d[h]=u;break;case "number":u.Ya[h]=m;break;case "string":u.Lb[h]=m,u.Fb[m]=h,u.Ya[h]=h}},_embind_register_float:(d,h,m)=>{h=dc(h);Dc(d,{name:h,s:u=>u,B:(u,A)=>A,J:yd(h,m),H:null})},_embind_register_function:(d,h,m,u,A,D)=>{var F=sd(h,m);d=dc(d);d=td(d);A=nd(u,A);Lc(d,function(){pd(`Cannot call ${d} due to unbound types`,F)},
h-1);Ec([],F,E=>{hd(d,rd(d,[E[0],null].concat(E.slice(1)),null,A,D),h-1);return[]})},_embind_register_integer:(d,h,m,u,A)=>{h=dc(h);let D=E=>E;if(0===u){var F=32-8*m;D=E=>E<<F>>>F;A=D(A)}Dc(d,{name:h,s:D,B:(E,J)=>J,J:zd(h,m,0!==u),H:null})},_embind_register_memory_view:(d,h,m)=>{function u(D){return new A(gb.buffer,mb[D+4>>2],mb[D>>2])}var A=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array][h];m=dc(m);Dc(d,{name:m,s:u,J:u},{Bc:!0})},_embind_register_std_string:(d,
h)=>{h=dc(h);Dc(d,{name:h,s(m){var u=(u=m+4)?Wb(hb,u,mb[m>>2],!0):"";rc(m);return u},B(m,u){u instanceof ArrayBuffer&&(u=new Uint8Array(u));var A="string"==typeof u;if(!(A||ArrayBuffer.isView(u)&&1==u.BYTES_PER_ELEMENT))throw new $b("Cannot pass non-string to std::string");var D=A?Bd(u):u.length;var F=De(4+D+1),E=F+4;mb[F>>2]=D;A?Ad(u,E,D+1):hb.set(u,E);null!==m&&m.push(rc,F);return F},J:zc,H(m){rc(m)}})},_embind_register_std_wstring:(d,h,m)=>{m=dc(m);if(2===h){var u=Dd;var A=Ed;var D=Fd}else u=Gd,
A=Hd,D=Id;Dc(d,{name:m,s:F=>{var E=u(F+4,mb[F>>2]*h,!0);rc(F);return E},B:(F,E)=>{if("string"!=typeof E)throw new $b(`Cannot pass non-string to C++ string type ${m}`);var J=D(E),P=De(4+J+h);mb[P>>2]=J/h;A(E,P+4,J+h);null!==F&&F.push(rc,P);return P},J:zc,H(F){rc(F)}})},_embind_register_value_object:(d,h,m,u,A,D)=>{xc[d]={name:dc(h),cb:nd(m,u),P:nd(A,D),qb:[]}},_embind_register_value_object_field:(d,h,m,u,A,D,F,E,J,P)=>{xc[d].qb.push({qc:dc(h),xc:m,vc:nd(u,A),wc:D,Gk:F,Fk:nd(E,J),Hk:P})},_embind_register_void:(d,
h)=>{h=dc(h);Dc(d,{Dc:!0,name:h,s:()=>{},B:()=>{}})},_emscripten_throw_longjmp:()=>{throw Infinity;},_emval_create_invoker:(d,h,m)=>{var [u,...A]=Ld(d,h),D=u.B.bind(u),F=A.map(J=>J.J.bind(J));d--;var E=Array(d);h=`methodCaller<(${A.map(J=>J.name)}) => ${u.name}>`;return Kd(Xb(h,(J,P,S,T)=>{for(var U=0,ka=0;ka<d;++ka)E[ka]=F[ka](T+U),U+=8;switch(m){case 0:var pa=ac(J).apply(null,E);break;case 2:pa=Reflect.construct(ac(J),E);break;case 3:pa=E[0];break;case 1:pa=ac(J)[Nd(P)](...E)}J=[];pa=D(J,pa);J.length&&
(mb[S>>2]=bc(J));return pa}))},_emval_decref:vd,_emval_get_property:(d,h)=>{d=ac(d);h=ac(h);return bc(d[h])},_emval_incref:d=>{9<d&&(Zb[d+1]+=1)},_emval_invoke:(d,h,m,u,A)=>Jd[d](h,m,u,A),_emval_new_array:()=>bc([]),_emval_new_cstring:d=>bc(Nd(d)),_emval_new_object:()=>bc({}),_emval_run_destructors:d=>{var h=ac(d);yc(h);vd(d)},_emval_set_property:(d,h,m)=>{d=ac(d);h=ac(h);m=ac(m);d[h]=m},_gmtime_js:function(d,h,m){d=new Date(1E3*(h+2097152>>>0<4194305-!!d?(d>>>0)+4294967296*h:NaN));M[m>>2]=d.getUTCSeconds();
M[m+4>>2]=d.getUTCMinutes();M[m+8>>2]=d.getUTCHours();M[m+12>>2]=d.getUTCDate();M[m+16>>2]=d.getUTCMonth();M[m+20>>2]=d.getUTCFullYear()-1900;M[m+24>>2]=d.getUTCDay();M[m+28>>2]=(d.getTime()-Date.UTC(d.getUTCFullYear(),0,1,0,0,0,0))/864E5|0},_localtime_js:function(d,h,m){d=new Date(1E3*(h+2097152>>>0<4194305-!!d?(d>>>0)+4294967296*h:NaN));M[m>>2]=d.getSeconds();M[m+4>>2]=d.getMinutes();M[m+8>>2]=d.getHours();M[m+12>>2]=d.getDate();M[m+16>>2]=d.getMonth();M[m+20>>2]=d.getFullYear()-1900;M[m+24>>2]=
d.getDay();h=d.getFullYear();M[m+28>>2]=(0!==h%4||0===h%100&&0!==h%400?Pd:Od)[d.getMonth()]+d.getDate()-1|0;M[m+36>>2]=-(60*d.getTimezoneOffset());h=(new Date(d.getFullYear(),6,1)).getTimezoneOffset();var u=(new Date(d.getFullYear(),0,1)).getTimezoneOffset();M[m+32>>2]=(h!=u&&d.getTimezoneOffset()==Math.min(u,h))|0},_timegm_js:function(d){var h=new Date(Date.UTC(M[d+20>>2]+1900,M[d+16>>2],M[d+12>>2],M[d+8>>2],M[d+4>>2],M[d>>2],0));M[d+24>>2]=h.getUTCDay();M[d+28>>2]=(h.getTime()-Date.UTC(h.getUTCFullYear(),
0,1,0,0,0,0))/864E5|0;d=h.getTime()/1E3;bf((Fb=d,1<=+Math.abs(Fb)?0<Fb?+Math.floor(Fb/4294967296)>>>0:~~+Math.ceil((Fb-+(~~Fb>>>0))/4294967296)>>>0:0));return d>>>0},_tzset_js:(d,h,m,u)=>{var A=(new Date).getFullYear(),D=(new Date(A,0,1)).getTimezoneOffset();A=(new Date(A,6,1)).getTimezoneOffset();mb[d>>2]=60*Math.max(D,A);M[h>>2]=Number(D!=A);h=F=>{var E=Math.abs(F);return`UTC${0<=F?"-":"+"}${String(Math.floor(E/60)).padStart(2,"0")}${String(E%60).padStart(2,"0")}`};d=h(D);h=h(A);A<D?(Ad(d,m,17),
Ad(h,u,17)):(Ad(d,u,17),Ad(h,m,17))},beginPixelLocalStorageWEBGL:function(d,h,m){(d=Ra[d].F.La)&&d.beginPixelLocalStorageWEBGL(new Uint32Array(ub.buffer,4*m,h))},clock_time_get:function(d,h,m,u){if(!(0<=d&&3>=d))return 28;d=0===d?Date.now():performance.now();d=Math.round(1E6*d);Gb=[d>>>0,(Fb=d,1<=+Math.abs(Fb)?0<Fb?+Math.floor(Fb/4294967296)>>>0:~~+Math.ceil((Fb-+(~~Fb>>>0))/4294967296)>>>0:0)];M[u>>2]=Gb[0];M[u+4>>2]=Gb[1];return 0},decode_image:function(d,h,m,u,A){var D=K.images;D||(D=new Map,K.images=
D);m=new Uint8Array(ub.buffer,m,u);u=new Uint8Array(u);u.set(m);u=new Blob([u],{type:"image/png"});if(A)A=K.imageBlobs,A||(A=new Map,K.imageBlobs=A),A.set(h,u),K.riveReplayWorkerDecodeImage(d,h,u);else{var F=new Image;D.set(h,F);F.src=URL.createObjectURL(u);F.onload=function(){K._setWebImage(d,F.width,F.height)}}},delete_image:function(d){var h=K.images,m=h&&h.get(d);m&&(m.close&&m.close(),h.delete(d));(h=K.imageBlobs)&&h.delete(d)},emscripten_asm_const_int:(d,h,m)=>{Qd.length=0;for(var u;u=hb[h++];){var A=
105!=u;A&=112!=u;m+=A&&m%8?4:0;Qd.push(112==u?mb[m>>2]:105==u?M[m>>2]:rb[m>>3]);m+=A?8:4}return Pe[d](...Qd)},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_is_main_browser_thread:()=>!ua,emscripten_resize_heap:d=>{var h=hb.length;d>>>=0;if(2147483648<d)return!1;for(var m=1;4>=m;m*=2){var u=h*(1+.2/m);u=Math.min(u,d+100663296);a:{u=(Math.min(2147483648,65536*Math.ceil(Math.max(d,u)/65536))-ub.buffer.byteLength+65535)/65536|0;try{ub.grow(u);tb();var A=1;break a}catch(D){}A=
void 0}if(A)return!0}return!1},emscripten_webgl_enable_extension:(d,h)=>{d=Ra[d];h=h?Wb(hb,h):"";h.startsWith("GL_")&&(h=h.slice(3));"WEBGL_draw_instanced_base_vertex_base_instance"==h&&Rd(X);"WEBGL_multi_draw_instanced_base_vertex_base_instance"==h&&Sd(X);"WEBGL_multi_draw"==h&&(X.Hc=X.getExtension("WEBGL_multi_draw"));"EXT_polygon_offset_clamp"==h&&(X.pc=X.getExtension("EXT_polygon_offset_clamp"));"EXT_clip_control"==h&&(X.oc=X.getExtension("EXT_clip_control"));"WEBGL_polygon_mode"==h&&(X.Lk=X.getExtension("WEBGL_polygon_mode"));
return!!d.F.getExtension(h)},emscripten_webgl_get_current_context:()=>Qa?Qa.handle:0,emscripten_webgl_make_context_current:d=>Oa(d)?0:-5,enable_WEBGL_provoking_vertex:function(d){d=Ra[d].F;d.Bb=d.getExtension("WEBGL_provoking_vertex");return!!d.Bb},enable_WEBGL_shader_pixel_local_storage_coherent:function(d){d=Ra[d].F;const h=d.getExtension("WEBGL_shader_pixel_local_storage");if(h&&h.isCoherent()){if(5==h.framebufferTexturePixelLocalStorageWEBGL.length)return d.La=h,!0;console.warn("WEBGL_shader_pixel_local_storage is advertised, but a deprecated version has been detected. Disabling.")}return!1},
endPixelLocalStorageWEBGL:function(d,h,m){(d=Ra[d].F.La)&&d.endPixelLocalStorageWEBGL(new Uint32Array(ub.buffer,4*m,h))},environ_get:(d,h)=>{var m=0,u=0,A;for(A of ye()){var D=h+m;mb[d+u>>2]=D;m+=Ad(A,D,Infinity)+1;u+=4}return 0},environ_sizes_get:(d,h)=>{var m=ye();mb[d>>2]=m.length;d=0;for(var u of m)d+=Bd(u)+1;mb[h>>2]=d;return 0},fd_close:()=>52,fd_read:()=>52,fd_seek:function(){return 70},fd_write:(d,h,m,u)=>{for(var A=0,D=0;D<m;D++){var F=mb[h>>2],E=mb[h+4>>2];h+=8;for(var J=0;J<E;J++){var P=
d,S=hb[F+J],T=ze[P];0===S||10===S?((1===P?Ya:Za)(Wb(T)),T.length=0):T.push(S)}A+=E}mb[u>>2]=A;return 0},framebufferPixelLocalClearValuefvWEBGL:function(d,h,m,u,A,D){(d=Ra[d].F.La)&&d.framebufferPixelLocalClearValuefvWEBGL(h,[m,u,A,D])},framebufferTexturePixelLocalStorageWEBGL:function(d,h,m,u,A,D){(d=Ra[d].F.La)&&d.framebufferTexturePixelLocalStorageWEBGL(h,Zd[m],u,A,D)},glActiveTexture:d=>X.activeTexture(d),glAttachShader:(d,h)=>{X.attachShader(Wd[d],$d[h])},glBindAttribLocation:(d,h,m)=>{X.bindAttribLocation(Wd[d],
h,m?Wb(hb,m):"")},glBindBuffer:(d,h)=>{35051==d?X.Sa=h:35052==d&&(X.X=h);X.bindBuffer(d,Vd[h])},glBindBufferRange:(d,h,m,u,A)=>{X.bindBufferRange(d,h,Vd[m],u,A)},glBindFramebuffer:(d,h)=>{X.bindFramebuffer(d,Xd[h])},glBindRenderbuffer:(d,h)=>{X.bindRenderbuffer(d,Yd[h])},glBindSampler:(d,h)=>{X.bindSampler(d,be[h])},glBindTexture:(d,h)=>{X.bindTexture(d,Zd[h])},glBindVertexArray:d=>{X.bindVertexArray(ae[d])},glBlendColor:(d,h,m,u)=>X.blendColor(d,h,m,u),glBlendEquation:d=>X.blendEquation(d),glBlendEquationSeparate:(d,
h)=>X.blendEquationSeparate(d,h),glBlendFunc:(d,h)=>X.blendFunc(d,h),glBlendFuncSeparate:(d,h,m,u)=>X.blendFuncSeparate(d,h,m,u),glBlitFramebuffer:(d,h,m,u,A,D,F,E,J,P)=>X.blitFramebuffer(d,h,m,u,A,D,F,E,J,P),glBufferData:(d,h,m,u)=>{m&&h?X.bufferData(d,hb,u,m,h):X.bufferData(d,h,u)},glBufferSubData:(d,h,m,u)=>{m&&X.bufferSubData(d,h,hb,u,m)},glCheckFramebufferStatus:d=>X.checkFramebufferStatus(d),glClear:d=>X.clear(d),glClearBufferfi:(d,h,m,u)=>X.clearBufferfi(d,h,m,u),glClearBufferfv:(d,h,m)=>{X.clearBufferfv(d,
h,nb,m>>2)},glClearBufferiv:(d,h,m)=>{X.clearBufferiv(d,h,M,m>>2)},glClearBufferuiv:(d,h,m)=>{X.clearBufferuiv(d,h,mb,m>>2)},glClearColor:(d,h,m,u)=>X.clearColor(d,h,m,u),glClearDepthf:d=>X.clearDepth(d),glClearStencil:d=>X.clearStencil(d),glClientWaitSync:(d,h,m,u)=>X.clientWaitSync(ce[d],h,(m>>>0)+4294967296*u),glColorMask:(d,h,m,u)=>{X.colorMask(!!d,!!h,!!m,!!u)},glCompileShader:d=>{X.compileShader($d[d])},glCompressedTexSubImage2D:(d,h,m,u,A,D,F,E,J)=>{X.X||!E?X.compressedTexSubImage2D(d,h,m,
u,A,D,F,E,J):X.compressedTexSubImage2D(d,h,m,u,A,D,F,hb,J,E)},glCompressedTexSubImage3D:(d,h,m,u,A,D,F,E,J,P,S)=>{X.X?X.compressedTexSubImage3D(d,h,m,u,A,D,F,E,J,P,S):X.compressedTexSubImage3D(d,h,m,u,A,D,F,E,J,hb,S,P)},glCreateProgram:()=>{var d=he(Wd),h=X.createProgram();h.name=d;h.Ja=h.Ha=h.Ia=0;h.ib=1;Wd[d]=h;return d},glCreateShader:d=>{var h=he($d);$d[h]=X.createShader(d);return h},glCullFace:d=>X.cullFace(d),glDeleteBuffers:(d,h)=>{for(var m=0;m<d;m++){var u=M[h+4*m>>2],A=Vd[u];A&&(X.deleteBuffer(A),
A.name=0,Vd[u]=null,u==X.Sa&&(X.Sa=0),u==X.X&&(X.X=0))}},glDeleteFramebuffers:(d,h)=>{for(var m=0;m<d;++m){var u=M[h+4*m>>2],A=Xd[u];A&&(X.deleteFramebuffer(A),A.name=0,Xd[u]=null)}},glDeleteProgram:d=>{if(d){var h=Wd[d];h?(X.deleteProgram(h),h.name=0,Wd[d]=null):ue||=1281}},glDeleteRenderbuffers:(d,h)=>{for(var m=0;m<d;m++){var u=M[h+4*m>>2],A=Yd[u];A&&(X.deleteRenderbuffer(A),A.name=0,Yd[u]=null)}},glDeleteSamplers:(d,h)=>{for(var m=0;m<d;m++){var u=M[h+4*m>>2],A=be[u];A&&(X.deleteSampler(A),A.name=
0,be[u]=null)}},glDeleteShader:d=>{if(d){var h=$d[d];h?(X.deleteShader(h),$d[d]=null):ue||=1281}},glDeleteSync:d=>{if(d){var h=ce[d];h?(X.deleteSync(h),h.name=0,ce[d]=null):ue||=1281}},glDeleteTextures:(d,h)=>{for(var m=0;m<d;m++){var u=M[h+4*m>>2],A=Zd[u];A&&(X.deleteTexture(A),A.name=0,Zd[u]=null)}},glDeleteVertexArrays:(d,h)=>{for(var m=0;m<d;m++){var u=M[h+4*m>>2];X.deleteVertexArray(ae[u]);ae[u]=null}},glDepthFunc:d=>X.depthFunc(d),glDepthMask:d=>{X.depthMask(!!d)},glDepthRangef:(d,h)=>X.depthRange(d,
h),glDisable:d=>X.disable(d),glDisableVertexAttribArray:d=>{X.disableVertexAttribArray(d)},glDrawArrays:(d,h,m)=>{X.drawArrays(d,h,m)},glDrawArraysInstanced:(d,h,m,u)=>{X.drawArraysInstanced(d,h,m,u)},glDrawBuffers:(d,h)=>{for(var m=Ae[d],u=0;u<d;u++)m[u]=M[h+4*u>>2];X.drawBuffers(m)},glDrawElements:(d,h,m,u)=>{X.drawElements(d,h,m,u)},glDrawElementsInstanced:(d,h,m,u,A)=>{X.drawElementsInstanced(d,h,m,u,A)},glEnable:d=>X.enable(d),glEnableVertexAttribArray:d=>{X.enableVertexAttribArray(d)},glFenceSync:(d,
h)=>(d=X.fenceSync(d,h))?(h=he(ce),d.name=h,ce[h]=d,h):0,glFlush:()=>X.flush(),glFramebufferRenderbuffer:(d,h,m,u)=>{X.framebufferRenderbuffer(d,h,m,Yd[u])},glFramebufferTexture2D:(d,h,m,u,A)=>{X.framebufferTexture2D(d,h,m,Zd[u],A)},glFramebufferTextureLayer:(d,h,m,u,A)=>{X.framebufferTextureLayer(d,h,Zd[m],u,A)},glFrontFace:d=>X.frontFace(d),glGenBuffers:(d,h)=>{ve(d,h,"createBuffer",Vd)},glGenFramebuffers:(d,h)=>{ve(d,h,"createFramebuffer",Xd)},glGenRenderbuffers:(d,h)=>{ve(d,h,"createRenderbuffer",
Yd)},glGenSamplers:(d,h)=>{ve(d,h,"createSampler",be)},glGenTextures:(d,h)=>{ve(d,h,"createTexture",Zd)},glGenVertexArrays:(d,h)=>{ve(d,h,"createVertexArray",ae)},glGenerateMipmap:d=>X.generateMipmap(d),glGetActiveUniform:(d,h,m,u,A,D,F)=>{d=Wd[d];if(h=X.getActiveUniform(d,h))m=F&&Ad(h.name,F,m),u&&(M[u>>2]=m),A&&(M[A>>2]=h.size),D&&(M[D>>2]=h.type)},glGetFloatv:(d,h)=>Ce(d,h,2),glGetFramebufferAttachmentParameteriv:(d,h,m,u)=>{d=X.getFramebufferAttachmentParameter(d,h,m);if(d instanceof WebGLRenderbuffer||
d instanceof WebGLTexture)d=d.name|0;M[u>>2]=d},glGetIntegerv:(d,h)=>Ce(d,h,0),glGetProgramInfoLog:(d,h,m,u)=>{d=X.getProgramInfoLog(Wd[d]);null===d&&(d="(unknown error)");h=0<h&&u?Ad(d,u,h):0;m&&(M[m>>2]=h)},glGetProgramiv:(d,h,m)=>{if(m)if(d>=Ud)ue||=1281;else if(d=Wd[d],35716==h)d=X.getProgramInfoLog(d),null===d&&(d="(unknown error)"),M[m>>2]=d.length+1;else if(35719==h){if(!d.Ja){var u=X.getProgramParameter(d,35718);for(h=0;h<u;++h)d.Ja=Math.max(d.Ja,X.getActiveUniform(d,h).name.length+1)}M[m>>
2]=d.Ja}else if(35722==h){if(!d.Ha)for(u=X.getProgramParameter(d,35721),h=0;h<u;++h)d.Ha=Math.max(d.Ha,X.getActiveAttrib(d,h).name.length+1);M[m>>2]=d.Ha}else if(35381==h){if(!d.Ia)for(u=X.getProgramParameter(d,35382),h=0;h<u;++h)d.Ia=Math.max(d.Ia,X.getActiveUniformBlockName(d,h).length+1);M[m>>2]=d.Ia}else M[m>>2]=X.getProgramParameter(d,h);else ue||=1281},glGetShaderInfoLog:(d,h,m,u)=>{d=X.getShaderInfoLog($d[d]);null===d&&(d="(unknown error)");h=0<h&&u?Ad(d,u,h):0;m&&(M[m>>2]=h)},glGetShaderiv:(d,
h,m)=>{m?35716==h?(d=X.getShaderInfoLog($d[d]),null===d&&(d="(unknown error)"),M[m>>2]=d?d.length+1:0):35720==h?(d=X.getShaderSource($d[d]),M[m>>2]=d?d.length+1:0):M[m>>2]=X.getShaderParameter($d[d],h):ue||=1281},glGetString:d=>{var h=de[d];if(!h){switch(d){case 7939:h=Ee(Be().join(" "));break;case 7936:case 7937:case 37445:case 37446:(h=X.getParameter(d))||(ue||=1280);h=h?Ee(h):0;break;case 7938:h=Ee(`OpenGL ES 3.0 (${X.getParameter(7938)})`);break;case 35724:h=X.getParameter(35724);var m=h.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);
null!==m&&(3==m[1].length&&(m[1]+="0"),h=`OpenGL ES GLSL ES ${m[1]} (${h})`);h=Ee(h);break;default:ue||=1280}de[d]=h}return h},glGetStringi:(d,h)=>{if(2>Qa.version)return ue||=1282,0;var m=ee[d];if(m)return 0>h||h>=m.length?(ue||=1281,0):m[h];switch(d){case 7939:return m=Be().map(Ee),m=ee[d]=m,0>h||h>=m.length?(ue||=1281,0):m[h];default:return ue||=1280,0}},glGetUniformBlockIndex:(d,h)=>X.getUniformBlockIndex(Wd[d],h?Wb(hb,h):""),glGetUniformLocation:(d,h)=>{h=h?Wb(hb,h):"";if(d=Wd[d]){Ge(d);var m=
d.sa,u=0,A=h,D=Fe(h);0<D&&(u=parseInt(h.slice(D+1))>>>0,A=h.slice(0,D));if((A=d.Kb[A])&&u<A[0]&&(u+=A[1],m[u]=m[u]||X.getUniformLocation(d,h)))return u}else ue||=1281;return-1},glGetUniformiv:(d,h,m)=>{if(m)if(d=Wd[d],Ge(d),h=X.getUniform(d,He(h)),"number"==typeof h||"boolean"==typeof h)M[m>>2]=h;else for(d=0;d<h.length;d++)M[m+4*d>>2]=h[d];else ue||=1281},glInvalidateFramebuffer:(d,h,m)=>{for(var u=Ae[h],A=0;A<h;A++)u[A]=M[m+4*A>>2];X.invalidateFramebuffer(d,u)},glIsEnabled:d=>X.isEnabled(d),glLinkProgram:d=>
{d=Wd[d];X.linkProgram(d);d.sa=0;d.Kb={}},glPixelStorei:(d,h)=>{3317==d?fe=h:3314==d&&(ge=h);X.pixelStorei(d,h)},glPolygonOffset:(d,h)=>X.polygonOffset(d,h),glReadBuffer:d=>X.readBuffer(d),glReadPixels:(d,h,m,u,A,D,F)=>{if(X.Sa)X.readPixels(d,h,m,u,A,D,F);else{var E=Ie(D);F>>>=31-Math.clz32(E.BYTES_PER_ELEMENT);X.readPixels(d,h,m,u,A,D,E,F)}},glRenderbufferStorage:(d,h,m,u)=>X.renderbufferStorage(d,h,m,u),glRenderbufferStorageMultisample:(d,h,m,u,A)=>X.renderbufferStorageMultisample(d,h,m,u,A),glSamplerParameterf:(d,
h,m)=>{X.samplerParameterf(be[d],h,m)},glSamplerParameteri:(d,h,m)=>{X.samplerParameteri(be[d],h,m)},glScissor:(d,h,m,u)=>X.scissor(d,h,m,u),glShaderSource:(d,h,m,u)=>{for(var A="",D=0;D<h;++D){var F=(F=mb[m+4*D>>2])?Wb(hb,F,u?mb[u+4*D>>2]:void 0):"";A+=F}X.shaderSource($d[d],A)},glStencilFunc:(d,h,m)=>X.stencilFunc(d,h,m),glStencilFuncSeparate:(d,h,m,u)=>X.stencilFuncSeparate(d,h,m,u),glStencilMask:d=>X.stencilMask(d),glStencilMaskSeparate:(d,h)=>X.stencilMaskSeparate(d,h),glStencilOp:(d,h,m)=>X.stencilOp(d,
h,m),glStencilOpSeparate:(d,h,m,u)=>X.stencilOpSeparate(d,h,m,u),glTexImage2D:(d,h,m,u,A,D,F,E,J)=>{if(X.X)X.texImage2D(d,h,m,u,A,D,F,E,J);else if(J){var P=Ie(E);J>>>=31-Math.clz32(P.BYTES_PER_ELEMENT);X.texImage2D(d,h,m,u,A,D,F,E,P,J)}else P=J?Je(E,F,u,A,J):null,X.texImage2D(d,h,m,u,A,D,F,E,P)},glTexParameteri:(d,h,m)=>X.texParameteri(d,h,m),glTexStorage2D:(d,h,m,u,A)=>X.texStorage2D(d,h,m,u,A),glTexStorage3D:(d,h,m,u,A,D)=>X.texStorage3D(d,h,m,u,A,D),glTexSubImage2D:(d,h,m,u,A,D,F,E,J)=>{if(X.X)X.texSubImage2D(d,
h,m,u,A,D,F,E,J);else if(J){var P=Ie(E);X.texSubImage2D(d,h,m,u,A,D,F,E,P,J>>>31-Math.clz32(P.BYTES_PER_ELEMENT))}else J=J?Je(E,F,A,D,J):null,X.texSubImage2D(d,h,m,u,A,D,F,E,J)},glTexSubImage3D:(d,h,m,u,A,D,F,E,J,P,S)=>{if(X.X)X.texSubImage3D(d,h,m,u,A,D,F,E,J,P,S);else if(S){var T=Ie(P);X.texSubImage3D(d,h,m,u,A,D,F,E,J,P,T,S>>>31-Math.clz32(T.BYTES_PER_ELEMENT))}else X.texSubImage3D(d,h,m,u,A,D,F,E,J,P,null)},glUniform1i:(d,h)=>{X.uniform1i(He(d),h)},glUniformBlockBinding:(d,h,m)=>{d=Wd[d];X.uniformBlockBinding(d,
h,m)},glUseProgram:d=>{d=Wd[d];X.useProgram(d);X.kc=d},glVertexAttribDivisor:(d,h)=>{X.vertexAttribDivisor(d,h)},glVertexAttribIPointer:(d,h,m,u,A)=>{X.vertexAttribIPointer(d,h,m,u,A)},glVertexAttribPointer:(d,h,m,u,A,D)=>{X.vertexAttribPointer(d,h,m,!!u,A,D)},glViewport:(d,h,m,u)=>X.viewport(d,h,m,u),invoke_vii:cf,isWindowsBrowser:function(){return-1<navigator.platform.indexOf("Win")},provokingVertexWEBGL:function(d,h){(d=Ra[d].F.Bb)&&d.provokingVertexWEBGL(h)},riveWebAttachRunner:function(d){const h=
K.riveScripting;if(!h)return 0;const m=(u,A)=>{u=Ee(u);A(u);rc(u)};h.Yb({exports:K,zc:u=>{u=mb[(Xe()>>2)+u];return 0===u?void 0:kd.get(u)},Y:()=>hb,sb:()=>rb,ra:Ob,Ma:Le,qa:Mb,ab:De,da:rc,ua:u=>u?Wb(hb,u):"",Ob:(u,A,D)=>Ad(u,A,D),memory:()=>ub,Pc:(u,A,D)=>m(D,F=>K._rive_web_processor_event(u,A,F)),Za:(u,A)=>m(A,D=>Ve(u,D)),Ec:(u,A)=>m(A,D=>Ue(u,D)),Fc:u=>{u=We(u);return 0===u?null:u?Wb(hb,u):""},Kc:d});return 1},riveWebAudioRefusal:function(){const d=K.riveScripting.audioRefusal();return null===d?
0:Ee(d)},riveWebCall:function(d,h,m,u,A,D,F){return K.riveScripting.call(d,h,m,u,A,D,F)},riveWebHasExport:function(d,h){return K.riveScripting.yc(d,h)},riveWebJobRun:function(d,h,m,u,A,D,F,E,J,P){d=K.riveScripting.runJob(d,h,()=>hb.slice(m,m+u),A,hb.slice(D,D+F),()=>Atomics.load(M,E>>2),J);if(!d.ok)return Ee(d.error);P=Te(P,d.output.length);hb.set(d.output,P);return 0},riveWebMemoryPages:function(d){return K.riveScripting.Lc(d)},riveWebPreparing:function(d){return K.riveScripting.$(d)},riveWebRaise:function(d,
h){K.riveScripting.Rc(d,h)},riveWebReadMemory:function(d,h,m,u){return K.riveScripting.read(d,h>>>0,m,u>>>0)},riveWebRegister:function(d,h,m){K.riveScripting.register(d,hb.subarray(h,h+m))},riveWebRelease:function(d){K.riveScripting?.release(d)},riveWebStart:function(d){d=K.riveScripting.start(d);return null===d?0:Ee(d)},riveWebStringLength:function(d,h){return K.riveScripting.Kk(d,h>>>0)},riveWebTimeOrigin:function(){return performance.timeOrigin},riveWebWorkerCollect:function(d){d=K.riveScripting.workerCollect(d);
return null===d?0:Ee(d)},riveWebWorkerEnd:function(d){K.riveScripting.workerEnd(d)},riveWebWorkerStart:function(d,h,m,u,A,D,F,E,J,P){let S=!1;h=K.riveScripting.workerStart(h,m,()=>hb.slice(u,u+A),D,hb.slice(F,F+E),{wait:(T,U,ka)=>Ye(d,T,U,ka),finished:(T,U)=>{if(!S){S=!0;if(T){const ka=Te(J,U.length);hb.set(U,ka)}Ze(d,T)}},Jk:()=>$e(d)});if(!h.ok)return Ee(h.error);mb[P>>2]=h.id;return 0},riveWebWorkerWake:function(d,h,m){d=K.riveScripting.workerWake(d,h,m);return null===d?0:Ee(d)},riveWebWriteMemory:function(d,
h,m,u){return K.riveScripting.write(d,h>>>0,m,u>>>0)},upload_image:function(d,h){var m=K.images;m&&(h=m.get(h))&&(d=Ra[d].F,d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1))},wasm_start_image_decode:function(d,h,m){h=new Uint8Array(ub.buffer,h,m);var u=new Uint8Array(m);u.set(h);Promise.resolve().then(function(){return createImageBitmap(new Blob([u]))}).then(function(A){var D=(new OffscreenCanvas(A.width,
A.height)).getContext("2d");D.drawImage(A,0,0);D=D.getImageData(0,0,A.width,A.height);var F=D.data.length,E=Qe(F);E?((new Uint8Array(ub.buffer,E,F)).set(D.data),Re(d,A.width,A.height,E,F)):Se(d)}).catch(function(){Se(d)})}};function cf(d,h,m){var u=Nb();try{kd.get(d)(h,m)}catch(A){Lb(u);if(A!==A+0)throw A;af(1,0)}}var ef;
ef=await (async function(){function d(m){m=ef=m.exports;rc=m.free;De=m.malloc;K._setWebImage=m.setWebImage;hc=m.__getTypeName;Qe=K._wasm_image_decode_alloc=m.wasm_image_decode_alloc;Re=K._wasm_image_decode_complete=m.wasm_image_decode_complete;Se=K._wasm_image_decode_error=m.wasm_image_decode_error;K._rive_web_vm_module_export=m.rive_web_vm_module_export;K._rive_web_vm_frame_boundary=m.rive_web_vm_frame_boundary;Te=K._rive_web_job_output=m.rive_web_job_output;Ue=K._rive_web_lane_fail=m.rive_web_lane_fail;
Ve=K._rive_web_lane_log=m.rive_web_lane_log;We=K._rive_web_lane_fuel=m.rive_web_lane_fuel;K._rive_web_vm_booting=m.rive_web_vm_booting;K._rive_web_vm_start_fuel=m.rive_web_vm_start_fuel;K._rive_web_vm_start_refusal=m.rive_web_vm_start_refusal;Xe=K._rive_web_calls=m.rive_web_calls;Ye=K._rive_web_worker_wait=m.rive_web_worker_wait;Ze=K._rive_web_worker_finished=m.rive_web_worker_finished;$e=K._rive_web_worker_stopping=m.rive_web_worker_stopping;Me=K._ma_device__on_notification_unlocked=m.ma_device__on_notification_unlocked;
K._ma_malloc_emscripten=m.ma_malloc_emscripten;K._ma_free_emscripten=m.ma_free_emscripten;Ne=K._ma_device_process_pcm_frames_capture__webaudio=m.ma_device_process_pcm_frames_capture__webaudio;Oe=K._ma_device_process_pcm_frames_playback__webaudio=m.ma_device_process_pcm_frames_playback__webaudio;af=m.setThrew;bf=m._emscripten_tempret_set;Lb=m._emscripten_stack_restore;Ke=m._emscripten_stack_alloc;Nb=m.emscripten_stack_get_current;jd.vij=m.dynCall_vij;jd.iij=m.dynCall_iij;jd.ji=m.dynCall_ji;jd.iijii=
m.dynCall_iijii;jd.iiiji=m.dynCall_iiiji;jd.iiji=m.dynCall_iiji;jd.jii=m.dynCall_jii;jd.vijj=m.dynCall_vijj;jd.jiji=m.dynCall_jiji;ub=m.memory;kd=m.__indirect_function_table;tb();return ef}var h={env:df,wasi_snapshot_preview1:df};if(K.instantiateWasm)return new Promise(m=>{K.instantiateWasm(h,(u,A)=>{m(d(u,A))})});Bb??=K.locateFile?K.locateFile("webgl2_advanced.wasm",Ua):Ua+"webgl2_advanced.wasm";return d((await Eb(h)).instance)}());
(function(){function d(){K.calledRun=!0;if(!cb){sb=!0;ef.__wasm_call_ctors();eb?.(K);K.onRuntimeInitialized?.();if(K.postRun)for("function"==typeof K.postRun&&(K.postRun=[K.postRun]);K.postRun.length;){var h=K.postRun.shift();Ib.push(h)}Hb(Ib)}}if(K.preRun)for("function"==typeof K.preRun&&(K.preRun=[K.preRun]);K.preRun.length;)Kb();Hb(Jb);K.setStatus?(K.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>K.setStatus(""),1);d()},1)):d()})();sb?moduleRtn=K:moduleRtn=new Promise((d,h)=>{eb=d;fb=h});
;return moduleRtn}})();
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Rive);


/***/ }),
/* 5 */
/***/ (() => {

/* (ignored) */

/***/ }),
/* 6 */
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"name":"@rive-app/webgl2","version":"2.57.1","description":"Rive web runtime with the WebGL2 renderer. Rive is an agent-native 2D and 3D engine for games, apps, and interactive UI.","main":"rive.js","homepage":"https://rive.app","repository":{"type":"git","url":"https://github.com/rive-app/rive-wasm/tree/master/js"},"keywords":["rive","animation","interactive","ui","game-engine","graphics"],"author":"Rive","contributors":["Luigi Rosso <luigi@rive.app> (https://rive.app)","Maxwell Talbot <max@rive.app> (https://rive.app)","Arthur Vivian <arthur@rive.app> (https://rive.app)","Umberto Sonnino <umberto@rive.app> (https://rive.app)","Matthew Sullivan <matt.j.sullivan@gmail.com> (mailto:matt.j.sullivan@gmail.com)","Chris Dalton <chris@rive.app> (https://rive.app)"],"license":"MIT","files":["rive.js","rive.wasm","rive_fallback.wasm","rive.js.map","rive.d.ts","rive_advanced.mjs.d.ts","runtimeLoader.d.ts","utils","semantics"],"typings":"rive.d.ts","dependencies":{},"browser":{"fs":false,"path":false}}');

/***/ }),
/* 7 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AccessibilityOverlay: () => (/* reexport safe */ _accessibilityOverlay__WEBPACK_IMPORTED_MODULE_1__.AccessibilityOverlay),
/* harmony export */   CHECK_STATE_MASK: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.CHECK_STATE_MASK),
/* harmony export */   CHECK_STATE_OFFSET: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.CHECK_STATE_OFFSET),
/* harmony export */   SemanticActionType: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType),
/* harmony export */   SemanticCheckState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState),
/* harmony export */   SemanticMode: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticMode),
/* harmony export */   SemanticRole: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole),
/* harmony export */   SemanticState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState),
/* harmony export */   SemanticTrait: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait),
/* harmony export */   SemanticTreeModel: () => (/* reexport safe */ _semanticTreeModel__WEBPACK_IMPORTED_MODULE_0__.SemanticTreeModel),
/* harmony export */   checkStateOf: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.checkStateOf),
/* harmony export */   hasState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.hasState),
/* harmony export */   hasTrait: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.hasTrait),
/* harmony export */   roleName: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.roleName),
/* harmony export */   stateNames: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.stateNames),
/* harmony export */   traitNames: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.traitNames)
/* harmony export */ });
/* harmony import */ var _semanticTreeModel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
/* harmony import */ var _accessibilityOverlay__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9);





/***/ }),
/* 8 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SemanticTreeModel: () => (/* binding */ SemanticTreeModel)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9);
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};

/**
 * Maintains an in-memory semantic tree built from incremental
 * {@link SemanticsDiff} updates received each frame from the WASM runtime.
 *
 * Processing order within {@link applyDiff} follows the contract defined in
 * `semantic_snapshot.hpp`: removed → added → moved → childrenUpdated →
 * updatedSemantic → updatedGeometry.
 */
var SemanticTreeModel = /** @class */ (function () {
    function SemanticTreeModel() {
        this._nodesById = new Map();
        this._roots = [];
        this._semanticVersion = 0;
        this._geometryVersion = 0;
        this._geometryChangedIds = new Set();
        this._semanticChangedIds = new Set();
        this._debug = false;
    }
    Object.defineProperty(SemanticTreeModel.prototype, "nodeCount", {
        get: function () {
            return this._nodesById.size;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "semanticVersion", {
        /** Bumped when semantic content or tree structure changes. */
        get: function () {
            return this._semanticVersion;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "geometryVersion", {
        /** Bumped when node bounds change without a semantic/structural change. */
        get: function () {
            return this._geometryVersion;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "geometryChangedIds", {
        /** Node IDs whose bounds changed in the most recent {@link applyDiff}. */
        get: function () {
            return this._geometryChangedIds;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "semanticChangedIds", {
        /**
         * Node IDs whose semantic fields (role/label/value/hint/flags/headingLevel)
         * changed in the most recent {@link applyDiff}. Structural changes (moves,
         * child reorders, removals) bump {@link semanticVersion} but don't mark
         * nodes here — element attributes don't depend on tree position.
         */
        get: function () {
            return this._semanticChangedIds;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "roots", {
        /** Root node IDs in sibling order. */
        get: function () {
            return this._roots;
        },
        enumerable: false,
        configurable: true
    });
    /** Look up a node by its ID, or undefined if not in the tree. */
    SemanticTreeModel.prototype.nodeById = function (id) {
        return this._nodesById.get(id);
    };
    /** The node with SemanticState.Focused, or undefined. */
    SemanticTreeModel.prototype.focusedNode = function () {
        // Manual iteration: runs every frame and must stop at the first hit (the
        // TS target forbids for-of over Map iterators).
        var it = this._nodesById.values();
        for (var r = it.next(); !r.done; r = it.next()) {
            if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.hasState)(r.value.stateFlags, _types__WEBPACK_IMPORTED_MODULE_0__.SemanticState.Focused))
                return r.value;
        }
        return;
    };
    /** Current index of a node among its siblings (or roots), or -1 if absent. */
    SemanticTreeModel.prototype.siblingIndexOf = function (id) {
        var node = this._nodesById.get(id);
        if (!node)
            return -1;
        if (node.parentId < 0)
            return this._roots.indexOf(id);
        var parent = this._nodesById.get(node.parentId);
        return parent ? parent.children.indexOf(id) : -1;
    };
    /** Detach a node from its current parent (or from roots). */
    SemanticTreeModel.prototype.detach = function (id) {
        var node = this._nodesById.get(id);
        if (!node)
            return;
        if (node.parentId < 0) {
            var idx = this._roots.indexOf(id);
            if (idx !== -1)
                this._roots.splice(idx, 1);
        }
        else {
            var parent_1 = this._nodesById.get(node.parentId);
            if (parent_1) {
                var idx = parent_1.children.indexOf(id);
                if (idx !== -1)
                    parent_1.children.splice(idx, 1);
            }
        }
    };
    /** Attach a node under a parent at a given sibling index (or as root). */
    SemanticTreeModel.prototype.attach = function (id, parentId, siblingIndex) {
        var node = this._nodesById.get(id);
        if (!node)
            return;
        if (parentId < 0) {
            node.parentId = -1;
            var idx = clamp(siblingIndex, 0, this._roots.length);
            this._roots.splice(idx, 0, id);
        }
        else {
            var parent_2 = this._nodesById.get(parentId);
            if (!parent_2) {
                node.parentId = -1;
                this._roots.push(id);
            }
            else {
                node.parentId = parentId;
                var idx = clamp(siblingIndex, 0, parent_2.children.length);
                parent_2.children.splice(idx, 0, id);
            }
        }
    };
    /** Recursively remove a node and all descendants. */
    SemanticTreeModel.prototype.removeSubtree = function (id) {
        var node = this._nodesById.get(id);
        if (!node)
            return;
        // Copy children array — we're mutating during traversal
        var kids = __spreadArray([], node.children, true);
        for (var _i = 0, kids_1 = kids; _i < kids_1.length; _i++) {
            var child = kids_1[_i];
            this.removeSubtree(child);
        }
        this.detach(id);
        this._nodesById.delete(id);
    };
    /**
     * Apply an incremental diff to the tree. Bumps version counters and notifies
     * listeners only when the tree actually changed.
     *
     * No-op diffs (field values identical to current model) do not bump
     * versions — the native side guards against emitting these, but applyDiff
     * defends its subscribers regardless.
     */
    SemanticTreeModel.prototype.applyDiff = function (diff) {
        var _a, _b;
        var _this = this;
        this._geometryChangedIds.clear();
        this._semanticChangedIds.clear();
        var semanticChanged = false;
        var geometryChanged = false;
        var markSemantic = function () {
            semanticChanged = true;
        };
        var markSemanticNode = function (id) {
            semanticChanged = true;
            _this._semanticChangedIds.add(id);
        };
        var markGeometry = function (id) {
            geometryChanged = true;
            _this._geometryChangedIds.add(id);
        };
        // 1. removed
        for (var _i = 0, _c = diff.removed; _i < _c.length; _i++) {
            var id = _c[_i];
            if (this._nodesById.has(id)) {
                this.removeSubtree(id);
                markSemantic();
            }
        }
        // 2. added
        for (var _d = 0, _e = diff.added; _d < _e.length; _d++) {
            var n = _e[_d];
            var existing = this._nodesById.get(n.id);
            if (existing) {
                if (semanticFieldsDiffer(existing, n)) {
                    applySemantic(existing, n);
                    markSemanticNode(n.id);
                }
                if (geometryFieldsDiffer(existing, n)) {
                    applyGeometry(existing, n);
                    markGeometry(n.id);
                }
            }
            else {
                this._nodesById.set(n.id, nodeFromDiff(n));
                markSemanticNode(n.id);
                markGeometry(n.id);
            }
            this.detach(n.id);
            this.attach(n.id, n.parentId, n.siblingIndex);
        }
        // 3. moved
        // The runtime emits a node as "moved" when its parentId OR siblingIndex
        // changes, so a reorder-only move (same parent, new index) is still a
        // structural/semantic change. Compare the actual position before and after
        // re-attaching so that geometry-only or no-op moves don't bump the semantic
        // version (which would defeat the semantic/geometry version split).
        for (var _f = 0, _g = diff.moved; _f < _g.length; _f++) {
            var n = _g[_f];
            var existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            var parentChanged = existing.parentId !== n.parentId;
            var oldIndex = this.siblingIndexOf(n.id);
            var geomChanged = geometryFieldsDiffer(existing, n);
            if (geomChanged) {
                applyGeometry(existing, n);
                markGeometry(n.id);
            }
            this.detach(n.id);
            this.attach(n.id, n.parentId, n.siblingIndex);
            if (parentChanged || this.siblingIndexOf(n.id) !== oldIndex) {
                markSemantic();
            }
        }
        // 4. childrenUpdated
        for (var _h = 0, _j = diff.childrenUpdated; _h < _j.length; _h++) {
            var update = _j[_h];
            if (update.parentId < 0) {
                var next = update.childIds.filter(function (id) { return _this._nodesById.has(id); });
                if (!arraysEqual(this._roots, next)) {
                    this._roots.length = 0;
                    (_a = this._roots).push.apply(_a, next);
                    for (var _k = 0, _l = this._roots; _k < _l.length; _k++) {
                        var id = _l[_k];
                        var node = this._nodesById.get(id);
                        if (node)
                            node.parentId = -1;
                    }
                    markSemantic();
                }
            }
            else {
                var parent_3 = this._nodesById.get(update.parentId);
                if (!parent_3)
                    continue;
                var next = update.childIds.filter(function (id) { return _this._nodesById.has(id); });
                if (!arraysEqual(parent_3.children, next)) {
                    parent_3.children.length = 0;
                    (_b = parent_3.children).push.apply(_b, next);
                    for (var _m = 0, _o = parent_3.children; _m < _o.length; _m++) {
                        var id = _o[_m];
                        var node = this._nodesById.get(id);
                        if (node)
                            node.parentId = update.parentId;
                    }
                    markSemantic();
                }
            }
        }
        // 5. updatedSemantic — semantic fields updated
        for (var _p = 0, _q = diff.updatedSemantic; _p < _q.length; _p++) {
            var n = _q[_p];
            var existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            if (!semanticFieldsDiffer(existing, n))
                continue;
            applySemantic(existing, n);
            markSemanticNode(n.id);
        }
        // 6. updatedGeometry — bounds of a semantic node updated
        for (var _r = 0, _s = diff.updatedGeometry; _r < _s.length; _r++) {
            var n = _s[_r];
            var existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            if (!geometryFieldsDiffer(existing, n))
                continue;
            applyGeometry(existing, n);
            markGeometry(n.id);
        }
        if (!semanticChanged && !geometryChanged)
            return;
        if (semanticChanged)
            this._semanticVersion++;
        if (geometryChanged)
            this._geometryVersion++;
        if (this._debug) {
            this.logDiff(diff, semanticChanged, geometryChanged);
        }
    };
    Object.defineProperty(SemanticTreeModel.prototype, "debug", {
        /** Enable/disable debug logging of diffs to the console. */
        set: function (enabled) {
            this._debug = enabled;
        },
        enumerable: false,
        configurable: true
    });
    SemanticTreeModel.prototype.logDiff = function (diff, semanticChanged, geometryChanged) {
        var lines = [
            "[rive:semantics] semantic v".concat(this._semanticVersion) +
                (geometryChanged ? " geometry v".concat(this._geometryVersion) : "") +
                (semanticChanged ? "" : " (geometry-only)"),
        ];
        for (var _i = 0, _a = diff.removed; _i < _a.length; _i++) {
            var id = _a[_i];
            lines.push("  - removed #".concat(id));
        }
        for (var _b = 0, _c = diff.added; _b < _c.length; _b++) {
            var n = _c[_b];
            lines.push("  + added #".concat(n.id, " ").concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.roleName)(n.role)) +
                (n.label ? " \"".concat(n.label, "\"") : "") +
                " bounds:(".concat(n.minX.toFixed(1), ",").concat(n.minY.toFixed(1), ")-(").concat(n.maxX.toFixed(1), ",").concat(n.maxY.toFixed(1), ")") +
                " states=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.stateNames)(n.stateFlags), "]") +
                " traits=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.traitNames)(n.traitFlags), "]"));
        }
        for (var _d = 0, _e = diff.moved; _d < _e.length; _d++) {
            var n = _e[_d];
            lines.push("  ~ moved #".concat(n.id, " \u2192 parent=").concat(n.parentId, " idx=").concat(n.siblingIndex) +
                " bounds:(".concat(n.minX.toFixed(1), ",").concat(n.minY.toFixed(1), ")-(").concat(n.maxX.toFixed(1), ",").concat(n.maxY.toFixed(1), ")"));
        }
        for (var _f = 0, _g = diff.childrenUpdated; _f < _g.length; _f++) {
            var u = _g[_f];
            lines.push("  \u2195 children of ".concat(u.parentId < 0 ? "root" : "#" + u.parentId, ": [").concat(u.childIds.join(", "), "]"));
        }
        for (var _h = 0, _j = diff.updatedSemantic; _h < _j.length; _h++) {
            var n = _j[_h];
            lines.push("  \u270E semantic #".concat(n.id, " ").concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.roleName)(n.role)) +
                (n.label ? " \"".concat(n.label, "\"") : "") +
                " states=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.stateNames)(n.stateFlags), "]") +
                " traits=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.traitNames)(n.traitFlags), "]"));
        }
        for (var _k = 0, _l = diff.updatedGeometry; _k < _l.length; _k++) {
            var n = _l[_k];
            lines.push("  \u229E geometry #".concat(n.id, " (").concat(n.minX.toFixed(1), ",").concat(n.minY.toFixed(1), ")-(").concat(n.maxX.toFixed(1), ",").concat(n.maxY.toFixed(1), ")"));
        }
        console.log(lines.join("\n"));
    };
    /**
     * Returns every node in depth-first order, paired with its depth level.
     * Useful for debug logging / rendering a flat list.
     */
    SemanticTreeModel.prototype.flattened = function () {
        var _this = this;
        var out = [];
        var walk = function (id, depth) {
            var node = _this._nodesById.get(id);
            if (!node)
                return;
            out.push({ depth: depth, node: node });
            for (var _i = 0, _a = node.children; _i < _a.length; _i++) {
                var child = _a[_i];
                walk(child, depth + 1);
            }
        };
        for (var _i = 0, _a = this._roots; _i < _a.length; _i++) {
            var root = _a[_i];
            walk(root, 0);
        }
        return out;
    };
    return SemanticTreeModel;
}());

function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
}
function arraysEqual(a, b) {
    if (a.length !== b.length)
        return false;
    for (var i = 0; i < a.length; i++) {
        if (a[i] !== b[i])
            return false;
    }
    return true;
}
function nodeFromDiff(n) {
    return {
        id: n.id,
        parentId: -1,
        role: n.role,
        label: n.label,
        value: n.value,
        hint: n.hint,
        stateFlags: n.stateFlags,
        traitFlags: n.traitFlags,
        headingLevel: n.headingLevel,
        minX: n.minX,
        minY: n.minY,
        maxX: n.maxX,
        maxY: n.maxY,
        children: [],
    };
}
/** Compare role/label/value/hint/stateFlags/traitFlags/headingLevel. */
function semanticFieldsDiffer(a, b) {
    return (a.role !== b.role ||
        a.label !== b.label ||
        a.value !== b.value ||
        a.hint !== b.hint ||
        a.stateFlags !== b.stateFlags ||
        a.traitFlags !== b.traitFlags ||
        a.headingLevel !== b.headingLevel);
}
/** Compare only bounds (minX/minY/maxX/maxY). */
function geometryFieldsDiffer(a, b) {
    return (a.minX !== b.minX ||
        a.minY !== b.minY ||
        a.maxX !== b.maxX ||
        a.maxY !== b.maxY);
}
function applySemantic(target, src) {
    target.role = src.role;
    target.label = src.label;
    target.value = src.value;
    target.hint = src.hint;
    target.stateFlags = src.stateFlags;
    target.traitFlags = src.traitFlags;
    target.headingLevel = src.headingLevel;
}
function applyGeometry(target, src) {
    target.minX = src.minX;
    target.minY = src.minY;
    target.maxX = src.maxX;
    target.maxY = src.maxY;
}


/***/ }),
/* 9 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CHECK_STATE_MASK: () => (/* binding */ CHECK_STATE_MASK),
/* harmony export */   CHECK_STATE_OFFSET: () => (/* binding */ CHECK_STATE_OFFSET),
/* harmony export */   SemanticActionType: () => (/* binding */ SemanticActionType),
/* harmony export */   SemanticCheckState: () => (/* binding */ SemanticCheckState),
/* harmony export */   SemanticMode: () => (/* binding */ SemanticMode),
/* harmony export */   SemanticRole: () => (/* binding */ SemanticRole),
/* harmony export */   SemanticState: () => (/* binding */ SemanticState),
/* harmony export */   SemanticTrait: () => (/* binding */ SemanticTrait),
/* harmony export */   checkStateOf: () => (/* binding */ checkStateOf),
/* harmony export */   hasState: () => (/* binding */ hasState),
/* harmony export */   hasTrait: () => (/* binding */ hasTrait),
/* harmony export */   roleName: () => (/* binding */ roleName),
/* harmony export */   stateNames: () => (/* binding */ stateNames),
/* harmony export */   traitNames: () => (/* binding */ traitNames)
/* harmony export */ });
// ---------------------------------------------------------------------------
// SemanticRole — mirrors rive::SemanticRole
// ---------------------------------------------------------------------------
var SemanticRole = {
    none: 0,
    button: 1,
    link: 2,
    checkbox: 3,
    switchControl: 4,
    slider: 5,
    textField: 6,
    text: 7,
    image: 8,
    group: 9,
    list: 10,
    listItem: 11,
    tab: 12,
    tabList: 13,
    dialog: 14,
    alertDialog: 15,
    radioGroup: 16,
    radioButton: 17,
};
// ---------------------------------------------------------------------------
// SemanticState — mirrors rive::SemanticState bitmask
//
// Bits 0-7 are trait-gated (only meaningful when the corresponding
// SemanticTrait is set). Bits 8-13 are non-trait states.
//
// Check state is the exception: it is a two-bit *field* at bits 2-3 rather
// than a flag, because a checkbox is tri-state. It is not a member of this
// table — read it with checkStateOf().
// ---------------------------------------------------------------------------
var SemanticState = {
    None: 0,
    // Trait-gated
    Expanded: 1 << 0, // requires Expandable
    Selected: 1 << 1, // requires Selectable
    // Bits 2-3 are the check state field, not independent flags -- see SemanticCheckState.
    Toggled: 1 << 4, // requires Toggleable
    Required: 1 << 5, // requires Requirable
    Disabled: 1 << 6, // requires Enablable
    Focused: 1 << 7, // requires Focusable
    // Non-trait
    Hidden: 1 << 8,
    LiveRegion: 1 << 9,
    ReadOnly: 1 << 10,
    Modal: 1 << 11,
    Obscured: 1 << 12,
    Multiline: 1 << 13,
};
function hasState(flags, state) {
    return (flags & state) !== 0;
}
// SemanticCheckState — mirrors rive::SemanticCheckState
//
// The tri-state of a checkable node. Occupies two bits of stateFlags at
// CHECK_STATE_OFFSET, so it is read as a value rather than tested as a flag.
// Only meaningful when the Checkable trait is set.
var SemanticCheckState = {
    Unchecked: 0,
    Checked: 1,
    Mixed: 2,
};
/** Bit offset of the check field within stateFlags. */
var CHECK_STATE_OFFSET = 2;
/** Mask of the check field within stateFlags. */
var CHECK_STATE_MASK = 3 << CHECK_STATE_OFFSET;
/**
 * Decodes the check field out of `flags`. The field is two bits. Returns 0, 1, or 2
 * per the mapping in SemanticCheckState.
 */
function checkStateOf(flags) {
    var value = (flags & CHECK_STATE_MASK) >> CHECK_STATE_OFFSET;
    return value >= SemanticCheckState.Mixed
        ? SemanticCheckState.Mixed
        : value;
}
/**
 * Controls when the instance builds semantic trees and accessibility overlays.
 *
 * - `disabled`: no semantics work.
 * - `enabled`: semantics and overlay are active immediately after load.
 */
var SemanticMode = {
    Disabled: "disabled",
    Enabled: "enabled",
};
// ---------------------------------------------------------------------------
// SemanticTrait — mirrors rive::SemanticTrait bitmask
//
// Traits declare what *capabilities* a node has. A state flag is only
// meaningful when its corresponding trait is set.
// ---------------------------------------------------------------------------
var SemanticTrait = {
    None: 0,
    Expandable: 1 << 0,
    Selectable: 1 << 1,
    Checkable: 1 << 2,
    Toggleable: 1 << 3,
    Requirable: 1 << 4,
    Enablable: 1 << 5,
    Focusable: 1 << 6,
};
function hasTrait(flags, trait) {
    return (flags & trait) !== 0;
}
// ---------------------------------------------------------------------------
// SemanticActionType — mirrors rive::SemanticActionType
// ---------------------------------------------------------------------------
var SemanticActionType = {
    tap: 0,
    increase: 1,
    decrease: 2,
};
// ---------------------------------------------------------------------------
// Helpers — readable names for bitmask flags
// ---------------------------------------------------------------------------
var _roleNames = {};
for (var _i = 0, _a = Object.entries(SemanticRole); _i < _a.length; _i++) {
    var _b = _a[_i], name_1 = _b[0], val = _b[1];
    _roleNames[val] = name_1;
}
var _stateEntries = Object.entries(SemanticState).filter(function (_a) {
    var v = _a[1];
    return v !== 0;
});
var _traitEntries = Object.entries(SemanticTrait).filter(function (_a) {
    var v = _a[1];
    return v !== 0;
});
function roleName(role) {
    var _a;
    return (_a = _roleNames[role]) !== null && _a !== void 0 ? _a : "unknown(".concat(role, ")");
}
function stateNames(flags) {
    if (flags === 0)
        return "none";
    var active = [];
    for (var _i = 0, _stateEntries_1 = _stateEntries; _i < _stateEntries_1.length; _i++) {
        var _a = _stateEntries_1[_i], name_2 = _a[0], bit = _a[1];
        if (flags & bit)
            active.push(name_2);
    }
    switch (checkStateOf(flags)) {
        case SemanticCheckState.Checked:
            active.push("Checked");
            break;
        case SemanticCheckState.Mixed:
            active.push("Mixed");
            break;
    }
    return active.join(", ") || "none";
}
function traitNames(flags) {
    if (flags === 0)
        return "none";
    var active = [];
    for (var _i = 0, _traitEntries_1 = _traitEntries; _i < _traitEntries_1.length; _i++) {
        var _a = _traitEntries_1[_i], name_3 = _a[0], bit = _a[1];
        if (flags & bit)
            active.push(name_3);
    }
    return active.join(", ") || "none";
}


/***/ }),
/* 10 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AccessibilityOverlay: () => (/* binding */ AccessibilityOverlay)
/* harmony export */ });
/* harmony import */ var _claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(11);
/* harmony import */ var _utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9);



var warnedUnpositionedWrapper = false;
/**
 * Warns once per page when no positioned element sits at or inside the canvas's
 * nearest scroll container: the overlay then can't scroll with the canvas. Reads only.
 */
function warnIfWrapperUnpositioned(canvas) {
    if (warnedUnpositionedWrapper)
        return;
    // Null when detached (or display:none / fixed); nothing to judge yet.
    var offsetParent = canvas.offsetParent;
    if (!offsetParent)
        return;
    var scrolls = function (v) { return v === "auto" || v === "scroll" || v === "overlay"; };
    var scroller = null;
    var el = canvas.parentElement;
    // Bounds pathological nesting.
    var MAX_ANCESTOR_WALK = 32;
    for (var i = 0; el && el !== document.documentElement && i < MAX_ANCESTOR_WALK; i++, el = el.parentElement) {
        var style = getComputedStyle(el);
        if (scrolls(style.overflowX) || scrolls(style.overflowY)) {
            scroller = el;
            break;
        }
    }
    // Only the viewport scrolls: any offsetParent scrolls with the page.
    if (!scroller || scroller.contains(offsetParent))
        return;
    warnedUnpositionedWrapper = true;
    console.warn('[Rive] Semantics: give the element wrapping the <canvas> "position: relative" (or another positioned value) so the semantic overlay scrolls with the canvas. Without it, screen readers may scroll to stale positions when the canvas is inside a scrolling container.');
}
/**
 * Creates and manages an invisible DOM tree overlaying a Rive canvas. This is for
 * screen readers to discover and interact with the Rive content.
 *
 * Each semantic node in the {@link SemanticTreeModel} gets a corresponding
 * DOM element with appropriate ARIA role, states, and action handlers so
 * assistive technologies (i.e. screen readers) can discover
 * and interact with the Rive content.
 *
 * Each node receives a prefixed ID (`id=rive-{instanceId}-sem-{nodeId}`) to avoid host-page ID collisions.
 * The nodeID is Rive's semantic node ID from core runtime.
 * Each node is styled with `pointer-events: none`. Interactive nodes can receive
 * programmatic focus and keydown events without entering the browser Tab order.
 */
var AccessibilityOverlay = /** @class */ (function () {
    function AccessibilityOverlay(options) {
        var _this = this;
        var _a, _b;
        this.elements = new Map();
        /** Visually-hidden description spans keyed by node ID, referenced by aria-describedby. */
        this.descElements = new Map();
        this.lastSemanticVersion = -1;
        this.lastGeometryVersion = -1;
        /** Text elements whose fit-scale needs recomputing, batched per update (see flushTextGeometry). */
        this.pendingTextGeometry = [];
        /** Last measured box-size|text key per text element, to skip redundant re-measures. */
        this.textGeometryKeys = new WeakMap();
        /** Node data last passed to applyAttributes per element; see {@link setEditingHostNode}. */
        this.appliedNodes = new WeakMap();
        this.lastCanvasPositioning = {
            width: -1, height: -1, offsetTop: -1, offsetLeft: -1,
        };
        /**
         * Set when a ResizeObserver/window-resize signals the canvas geometry may have
         * changed, cleared once the transform is re-synced. Lets {@link needsUpdate}
         * report geometry changes without a per-frame `getBoundingClientRect()` reflow.
         * Starts true so the first update computes the transform.
         */
        this._geometryDirty = true;
        /** True while reconciling the DOM (reserved for future focus-sync guards). */
        this.isUpdating = false;
        /** Node whose element the editing host stands in for, or null. */
        this.editingHostNodeId = null;
        /** Semantic version last folded into the editing host's decoration. */
        this.editingHostSemanticVersion = -1;
        /**
         * Single child div of the overlay container that carries the artboard→CSS
         * transform. All semantic node elements are children of this div and express
         * their positions in raw artboard-space coordinates. The CSS transform on
         * this container maps artboard units to CSS pixels in one GPU pass — no
         * per-node matrix multiplication required.
         */
        this.transformContainer = null;
        this._artboardBounds = { minX: 0, minY: 0, maxX: 0, maxY: 0 };
        this.repositionTimer = null;
        this.canvasResizeObserver = null;
        this.parentResizeObserver = null;
        /**
         * Detects canvas *position* drift. See {@link observePosition}.
         */
        this.positionObserver = null;
        this._onWindowResize = function () { return _this.scheduleReposition(); };
        this.instanceId = options.instanceId;
        this.fireAction = options.fireAction;
        this.requestFocus = options.requestFocus;
        this.clearFocus = options.clearFocus;
        this.canvas = options.canvas;
        this.semanticsOptions = options.semanticsOptions;
        this.allowFocusInterrupt = (_a = options.allowFocusInterrupt) !== null && _a !== void 0 ? _a : false;
        this.isEditingHostFocused = (_b = options.isEditingHostFocused) !== null && _b !== void 0 ? _b : (function () { return false; });
        this.container = this.createContainer(options.canvas);
        this.attachPositionObservers();
        warnIfWrapperUnpositioned(options.canvas);
    }
    /**
     * Hide the stood-in node's element (no duplicate textbox for AT); re-derive the previous
     * one's aria-hidden.
     */
    AccessibilityOverlay.prototype.setEditingHostNode = function (nodeId) {
        if (this.editingHostNodeId === nodeId)
            return;
        var previous = this.editingHostNodeId;
        this.editingHostNodeId = nodeId;
        if (previous !== null) {
            var previousEl = this.elements.get(previous);
            // Re-derive rather than un-hide: the node may have become Hidden mid-session.
            if (previousEl) {
                var previousNode = this.appliedNodes.get(previousEl);
                if (previousNode && this.isAriaHidden(previousNode)) {
                    setAttr(previousEl, "aria-hidden", "true");
                }
                else {
                    removeAttr(previousEl, "aria-hidden");
                }
            }
        }
        if (nodeId !== null) {
            var el = this.elements.get(nodeId);
            if (el)
                setAttr(el, "aria-hidden", "true");
        }
    };
    /**
     * Describe the focused text field on the host and hide its element; no-op unless
     * semantics changed.
     * @param force - apply even if semantics are unchanged (session start).
     */
    AccessibilityOverlay.prototype.syncEditingHost = function (tree, host, force) {
        var _a;
        if (!force && tree.semanticVersion === this.editingHostSemanticVersion)
            return;
        this.editingHostSemanticVersion = tree.semanticVersion;
        var node = tree.focusedNode();
        if (node === undefined || node.role !== _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) {
            // Nothing to describe; drop the stale description rather than misname the host.
            if (this.editingHostNodeId !== null) {
                host.resetDecoration();
                this.setEditingHostNode(null);
            }
            return;
        }
        // Every key is passed on every call, nulls included, so nothing survives from
        // the previously described field.
        host.setSecure((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured));
        host.decorate({
            "aria-label": node.label || null,
            "aria-readonly": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly) ? "true" : null,
            "aria-multiline": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Multiline) ? "true" : null,
            // Trait-gated to match applyAttributes.
            "aria-required": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Requirable) &&
                (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Required)
                ? "true"
                : null,
            // The hint span applyAttributes maintains (update() runs earlier in the frame).
            "aria-describedby": (node.hint && ((_a = this.descElements.get(node.id)) === null || _a === void 0 ? void 0 : _a.id)) || null,
        });
        this.setEditingHostNode(node.id);
    };
    /** True while the editing host stands in for a node's element. */
    AccessibilityOverlay.prototype.hasEditingHost = function () {
        return this.editingHostNodeId !== null;
    };
    /**
     * Undo the stand-in; if the host still has DOM focus, move it to the focused node's
     * element so AT announces it.
     */
    AccessibilityOverlay.prototype.releaseEditingHost = function (tree, host) {
        var _a;
        host === null || host === void 0 ? void 0 : host.resetDecoration();
        this.setEditingHostNode(null);
        this.editingHostSemanticVersion = -1;
        if (!(host === null || host === void 0 ? void 0 : host.hasDomFocus()))
            return;
        var focusedNodeId = (_a = tree === null || tree === void 0 ? void 0 : tree.focusedNode()) === null || _a === void 0 ? void 0 : _a.id;
        if (focusedNodeId !== undefined)
            this.focusNodeElement(focusedNodeId);
    };
    /** Move DOM focus onto a node's element. No-op for a node with no element. */
    AccessibilityOverlay.prototype.focusNodeElement = function (nodeId) {
        var el = this.elements.get(nodeId);
        if (!el)
            return;
        this.focusElementInPlace(el);
    };
    // The overlay is positioned outside the canvas's scroll chain, so a plain focus()
    // would scroll the root instead; scroll the canvas into view through its real ancestors.
    AccessibilityOverlay.prototype.focusElementInPlace = function (el) {
        var _a, _b;
        this.syncContainerBeforeFocus();
        el.focus({ preventScroll: true });
        (_b = (_a = this.canvas).scrollIntoView) === null || _b === void 0 ? void 0 : _b.call(_a, {
            block: "nearest",
            inline: "nearest",
            behavior: "instant",
        });
        // The scroll moved the canvas; re-align now rather than after the observer throttle.
        this.syncContainerGeometry();
        this.observePosition();
    };
    AccessibilityOverlay.prototype.getSemanticOverlayContainer = function () {
        return this.container;
    };
    // ---- Container lifecycle ----
    // Keep the a11y tree overlay matched to the canvas's position and size:
    // 1. The canvas resized           — ResizeObserver
    // 2. The canvas's parent resized   — ResizeObserver
    // 3. The window resized            — resize event
    // 4. The canvas moved/drifted      — IntersectionObserver (see observePosition)
    AccessibilityOverlay.prototype.attachPositionObservers = function () {
        var _this = this;
        this.canvasResizeObserver = new ResizeObserver(function () { return _this.scheduleReposition(); });
        this.canvasResizeObserver.observe(this.canvas);
        var parent = this.canvas.parentElement;
        if (parent) {
            this.parentResizeObserver = new ResizeObserver(function () { return _this.scheduleReposition(); });
            this.parentResizeObserver.observe(parent);
        }
        window.addEventListener("resize", this._onWindowResize);
        this.observePosition();
    };
    /**
     * Arms an IntersectionObserver whose root box is bounded to the canvas, so it
     * fires when the canvas moves relative to the viewport — position drift that
     * no ResizeObserver reports. Lets us re-sync the overlay container on a move
     * instead of recalculating the canvas bounding box every frame.
     */
    AccessibilityOverlay.prototype.observePosition = function () {
        var _this = this;
        var _a;
        if (typeof IntersectionObserver === "undefined")
            return;
        (_a = this.positionObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.positionObserver = null;
        var rect = this.canvas.getBoundingClientRect();
        // Can't frame a zero-area element; it will re-arm on the next reposition.
        if (!rect.width || !rect.height)
            return;
        // Shrink the viewport root box down to exactly the canvas: a negative inset
        // from each viewport edge to the matching canvas edge, in CSS shorthand
        // order (top, right, bottom, left). Rounded so sub-pixel jitter doesn't trip
        // the 1.0 threshold.
        var insetToPx = function (v) { return "".concat(-Math.round(v), "px"); };
        var rootMargin = [
            rect.top, // top:    viewport top → canvas top
            window.innerWidth - rect.right, // right:  viewport right → canvas right
            window.innerHeight - rect.bottom, // bottom: viewport bottom → canvas bottom
            rect.left, // left:   viewport left → canvas left
        ]
            .map(insetToPx)
            .join(" ");
        // The observer emits an initial notification for the current (contained)
        // state; ignore that and only react to a subsequent move.
        var armed = false;
        this.positionObserver = new IntersectionObserver(function () {
            if (!armed) {
                armed = true;
                return;
            }
            _this.scheduleReposition();
        }, { threshold: 1.0, rootMargin: rootMargin });
        this.positionObserver.observe(this.canvas);
    };
    AccessibilityOverlay.prototype.scheduleReposition = function () {
        var _this = this;
        // A resize/move may have changed canvas size/scale/position; force a
        // transform recompute on the next frame's update.
        this._geometryDirty = true;
        if (this.repositionTimer !== null)
            return;
        this.repositionTimer = setTimeout(function () {
            _this.repositionTimer = null;
            _this.syncContainerGeometry();
            // Re-arm the position observer at the canvas's new location.
            _this.observePosition();
        }, 500); // Throttle to avoid rapid style recalculations
    };
    /** Returns true when the container's size changed (node transforms need recomputing). */
    AccessibilityOverlay.prototype.syncContainerGeometry = function () {
        var rect = this.canvas.getBoundingClientRect();
        var _a = (0,_utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__.canvasOffset)(this.canvas), top = _a.top, left = _a.left;
        var sizeChanged = rect.width !== this.lastCanvasPositioning.width ||
            rect.height !== this.lastCanvasPositioning.height;
        if (!sizeChanged &&
            top === this.lastCanvasPositioning.offsetTop &&
            left === this.lastCanvasPositioning.offsetLeft)
            return false;
        this.container.style.top = top + "px";
        this.container.style.left = left + "px";
        this.container.style.width = rect.width + "px";
        this.container.style.height = rect.height + "px";
        this.container.tabIndex = -1;
        this.lastCanvasPositioning.width = rect.width;
        this.lastCanvasPositioning.height = rect.height;
        this.lastCanvasPositioning.offsetTop = top;
        this.lastCanvasPositioning.offsetLeft = left;
        return sizeChanged;
    };
    /**
     * Re-align the container right before focusing one of its elements. The position
     * observer re-syncs after scrolling on a throttle; focusing an element while the
     * container is stale would make the browser scroll the page to where it sits.
     */
    AccessibilityOverlay.prototype.syncContainerBeforeFocus = function () {
        if (this.syncContainerGeometry())
            this._geometryDirty = true;
    };
    AccessibilityOverlay.prototype.createContainer = function (canvas) {
        var _a, _b;
        var container = document.createElement("div");
        container.id = "rive-a11y-".concat(this.instanceId);
        container.setAttribute("role", "region");
        container.setAttribute("aria-label", (_b = (_a = this.semanticsOptions) === null || _a === void 0 ? void 0 : _a.riveCanvasLabel) !== null && _b !== void 0 ? _b : "Rive animation");
        // Size to the canvas's CSS layout box, not the parent container.
        var rect = canvas.getBoundingClientRect();
        var _c = (0,_utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__.canvasOffset)(this.canvas), top = _c.top, left = _c.left;
        container.style.cssText = [
            "position:absolute",
            "top:".concat(top, "px"),
            "left:".concat(left, "px"),
            "line-height:normal",
            "font-size:16px",
            "width:".concat(rect.width, "px"),
            "height:".concat(rect.height, "px"),
            "overflow:hidden",
            "pointer-events:none",
            // Visually hidden but still in the accessibility tree.
            // `display:none` and `visibility:hidden` would hide from AT.
            "opacity:0",
        ].join(";");
        canvas.insertAdjacentElement("afterend", container);
        return container;
    };
    /**
     * Returns what changed since the last update, or null if nothing changed.
     *
     * Callers use this to avoid recomputing the (relatively expensive)
     * artboard→canvas transform on frames where only node bounds changed in the
     * tree: the transform only needs recomputing when `layoutChanged` is true.
     */
    AccessibilityOverlay.prototype.needsUpdate = function (tree) {
        var semanticChanged = tree.semanticVersion !== this.lastSemanticVersion;
        var nodeGeometryChanged = tree.geometryVersion !== this.lastGeometryVersion;
        var layoutChanged = this._geometryDirty || !this.transformContainer;
        if (!semanticChanged && !nodeGeometryChanged && !layoutChanged)
            return null;
        return { semanticChanged: semanticChanged, nodeGeometryChanged: nodeGeometryChanged, layoutChanged: layoutChanged };
    };
    /**
     * Update the overlay DOM to reflect the current state of the semantic tree.
     * Call once per frame after `applyDiff` when {@link needsUpdate} reports a
     * change, when layout/transform inputs are dirty, or when a fresh
     * `forwardMat` is supplied (even if the tree versions are unchanged).
     *
     * @param tree           The in-memory semantic tree model
     * @param forwardMat     Artboard→canvas-pixel transform from `computeAlignment`,
     *                       or null to reuse the existing CSS transform on the
     *                       transform container
     * @param dpr            Device pixel ratio used for the canvas backing store
     * @param artboardBounds The artboard's own bounding rectangle
     */
    AccessibilityOverlay.prototype.update = function (tree, forwardMat, dpr, artboardBounds, change) {
        var overlayChange = change !== null && change !== void 0 ? change : this.needsUpdate(tree);
        if (!overlayChange && forwardMat) {
            overlayChange = {
                semanticChanged: false,
                nodeGeometryChanged: false,
                layoutChanged: true,
            };
        }
        if (!overlayChange)
            return;
        this.performUpdate(tree, forwardMat, dpr, artboardBounds, overlayChange);
    };
    AccessibilityOverlay.prototype.performUpdate = function (tree, forwardMat, dpr, artboardBounds, change) {
        var _a;
        var semanticChanged = change.semanticChanged, nodeGeometryChanged = change.nodeGeometryChanged;
        // Per-node change sets only describe the most recent applyDiff. If more
        // than one semantic version elapsed since our last update (first build,
        // or a diff we never consumed), fall back to re-applying attributes on
        // every node rather than trusting an incomplete set.
        var reapplyAllAttributes = tree.semanticVersion - this.lastSemanticVersion > 1;
        this.lastSemanticVersion = tree.semanticVersion;
        this.lastGeometryVersion = tree.geometryVersion;
        this.isUpdating = true;
        this._artboardBounds = artboardBounds;
        // Container box + artboard transform only run when a fresh forwardMat was
        // supplied (layout/transform dirty). Node-only bounds updates reuse the
        // existing CSS transform and go through updateGeometryForChangedNodes.
        // Skipping syncContainerGeometry here on semantic-only frames avoids a
        // getBoundingClientRect() reflow on every animation frame. The throttled
        // scheduleReposition() path still keeps the container aligned when the page
        // layout shifts.
        if (forwardMat) {
            this.syncContainerGeometry();
            this.syncTransformContainer(forwardMat, dpr, artboardBounds);
            // Transform is now in sync with the latest layout.
            this._geometryDirty = false;
        }
        if (semanticChanged) {
            var rootEl = (_a = this.transformContainer) !== null && _a !== void 0 ? _a : this.container;
            var activeIds_1 = new Set();
            this.rebuildChildren(rootEl, tree.roots, tree, 0, // parentLeft in artboard space (transform container origin)
            0, // parentTop  in artboard space
            activeIds_1, reapplyAllAttributes);
            var staleIds_2 = [];
            this.elements.forEach(function (_el, id) {
                if (!activeIds_1.has(id))
                    staleIds_2.push(id);
            });
            for (var _i = 0, staleIds_1 = staleIds_2; _i < staleIds_1.length; _i++) {
                var id = staleIds_1[_i];
                var el = this.elements.get(id);
                if (el && el.parentNode)
                    el.parentNode.removeChild(el);
                this.elements.delete(id);
                var desc = this.descElements.get(id);
                if (desc && desc.parentNode)
                    desc.parentNode.removeChild(desc);
                this.descElements.delete(id);
            }
        }
        else if (nodeGeometryChanged) {
            this.updateGeometryForChangedNodes(tree);
        }
        // Text scaling needs layout reads; batch them into one pass after all
        // position/attribute writes so each frame forces at most one reflow.
        this.flushTextGeometry();
        this.isUpdating = false;
    };
    /** Remove the overlay from the DOM entirely. */
    AccessibilityOverlay.prototype.destroy = function () {
        var _a, _b, _c;
        if (this.repositionTimer !== null) {
            clearTimeout(this.repositionTimer);
            this.repositionTimer = null;
        }
        window.removeEventListener("resize", this._onWindowResize);
        (_a = this.canvasResizeObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        (_b = this.parentResizeObserver) === null || _b === void 0 ? void 0 : _b.disconnect();
        (_c = this.positionObserver) === null || _c === void 0 ? void 0 : _c.disconnect();
        if (this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
        this.elements.clear();
        this.descElements.clear();
        this.pendingTextGeometry.length = 0;
    };
    // ---- Tree → DOM reconciliation ----
    /**
     * Reconcile a parent DOM element's children with an ordered list of
     * semantic node IDs. Creates, updates, and reorders elements as needed.
     *
     * Node positions are expressed in artboard-space coordinates. The CSS
     * transform on the transform container maps artboard units to CSS pixels,
     * so no per-node matrix multiplication is required here.
     *
     * @param parentArtboardLeft  Absolute artboard minX of the parent node (0 for roots)
     * @param parentArtboardTop   Absolute artboard minY of the parent node (0 for roots)
     */
    AccessibilityOverlay.prototype.rebuildChildren = function (parentEl, childIds, tree, parentArtboardLeft, parentArtboardTop, activeIds, applyAllAttributes) {
        for (var i = 0; i < childIds.length; i++) {
            var nodeId = childIds[i];
            var nodeData = tree.nodeById(nodeId);
            if (!nodeData)
                continue;
            activeIds.add(nodeId);
            var el = this.elements.get(nodeId);
            var isNew = !el;
            if (!el) {
                el = this.createElement(nodeData);
                this.elements.set(nodeId, el);
            }
            // Attributes are only applied to new elements and nodes whose semantic
            // fields changed in the latest diff. Skipping redundant setAttribute
            // calls eliminates WebKit AX notifications that knock VoiceOver off its
            // current element.
            if (isNew || applyAllAttributes || tree.semanticChangedIds.has(nodeId)) {
                this.applyAttributes(el, nodeData);
            }
            this.applyPosition(el, nodeData, parentArtboardLeft, parentArtboardTop);
            // Only touch the DOM tree if the element isn't already in the correct
            // position. Moving a focused element can blur it and knock AT off the
            // current node.
            var currentChild = parentEl.children[i];
            if (currentChild !== el) {
                if (currentChild) {
                    parentEl.insertBefore(el, currentChild);
                }
                else {
                    parentEl.appendChild(el);
                }
            }
            // Reflect the runtime Focused state into DOM focus. Runs after insertion
            // so the element is attached, and skips elements that already hold focus.
            // The cheap trait/state flag checks gate the (per-node) DOM queries below,
            // so the activeElement/closest/contains walks only run for a node that is
            // actually focusable + focused — not for every node on every frame.
            if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(nodeData.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable) &&
                (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(nodeData.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Focused)) {
                var active = document.activeElement;
                // While focus is inside one of our modal dialogs, don't pull it back
                // out to a background node.
                var focusedModal = active === null || active === void 0 ? void 0 : active.closest('[aria-modal="true"]');
                var trappedByModal = !!focusedModal &&
                    this.container.contains(focusedModal) &&
                    !focusedModal.contains(el);
                // Not while the proxy has focus (would steal the caret, drop the keyboard) nor onto
                // its aria-hidden stand-in.
                if (nodeId !== this.editingHostNodeId &&
                    active !== el &&
                    !trappedByModal &&
                    !this.isEditingHostFocused() &&
                    this.canMoveFocus()) {
                    // No scrollIntoView: this runs on semantic diffs and must not drag the page.
                    this.syncContainerBeforeFocus();
                    el.focus({ preventScroll: true });
                }
            }
            // Recurse into children with this node's absolute artboard position.
            if (nodeData.children.length > 0) {
                this.rebuildChildren(el, nodeData.children, tree, nodeData.minX, nodeData.minY, activeIds, applyAllAttributes);
            }
            // Focus a modal/alert dialog when it first appears (after children are
            // built so the focus target can be resolved from the subtree).
            if (isNew)
                this.autoFocusDialogOnAppear(el, nodeData, tree);
        }
    };
    /**
     * Reposition only the subtrees whose bounds changed in the latest diff.
     * Descendants are included because node CSS positions are parent-relative.
     */
    AccessibilityOverlay.prototype.updateGeometryForChangedNodes = function (tree) {
        var _a, _b;
        for (var _i = 0, _c = Array.from(tree.geometryChangedIds); _i < _c.length; _i++) {
            var nodeId = _c[_i];
            var nodeData = tree.nodeById(nodeId);
            if (!nodeData)
                continue;
            var parentLeft = 0;
            var parentTop = 0;
            var parentEl = (_a = this.transformContainer) !== null && _a !== void 0 ? _a : this.container;
            if (nodeData.parentId >= 0) {
                var parent_1 = tree.nodeById(nodeData.parentId);
                if (parent_1) {
                    parentLeft = parent_1.minX;
                    parentTop = parent_1.minY;
                    parentEl = (_b = this.elements.get(nodeData.parentId)) !== null && _b !== void 0 ? _b : parentEl;
                }
            }
            this.updateNodeGeometrySubtree(tree, nodeId, parentLeft, parentTop, parentEl);
        }
    };
    AccessibilityOverlay.prototype.updateNodeGeometrySubtree = function (tree, nodeId, parentArtboardLeft, parentArtboardTop, _parentEl) {
        var nodeData = tree.nodeById(nodeId);
        if (!nodeData)
            return;
        var el = this.elements.get(nodeId);
        if (!el)
            return;
        this.applyPosition(el, nodeData, parentArtboardLeft, parentArtboardTop);
        for (var _i = 0, _a = nodeData.children; _i < _a.length; _i++) {
            var childId = _a[_i];
            this.updateNodeGeometrySubtree(tree, childId, nodeData.minX, nodeData.minY, el);
        }
    };
    /**
     * Whether the overlay may move focus now. Following focus already inside this
     * instance is always allowed; pulling it in from the host page is gated behind
     * allowFocusInterrupt (from the Rive class).
     */
    AccessibilityOverlay.prototype.canMoveFocus = function () {
        var active = document.activeElement;
        var focusAlreadyInScope = active === this.canvas || this.container.contains(active);
        return focusAlreadyInScope || this.allowFocusInterrupt;
    };
    /**
     * Move focus into a newly appeared modal/alert dialog so screen readers
     * announce and read its content (web ATs don't auto-enter a freshly mounted
     * dialog). Skips when focus can't move (see canMoveFocus) or a descendant
     * already holds it. The dialog's aria-modal keeps focus trapped inside.
     */
    AccessibilityOverlay.prototype.autoFocusDialogOnAppear = function (el, node, tree) {
        var _a;
        if (!isModalDialogRole(node.role, node.stateFlags))
            return;
        if (!this.canMoveFocus())
            return;
        // A descendant already holds focus — don't override it.
        var active = document.activeElement;
        if (active && active !== el && el.contains(active))
            return;
        var target = (_a = this.routeDefaultFocusTarget(node, tree)) !== null && _a !== void 0 ? _a : el;
        if (!target.hasAttribute("tabindex"))
            target.setAttribute("tabindex", "-1");
        if (document.activeElement !== target)
            target.focus({ preventScroll: true });
    };
    /**
     * Resolve the element assistive technologies (AT) should focus on appearance. Walks the subtree
     * depth-first and returns the first focusable node's host element, else the
     * inner <span> of the first labeled leaf. Container and unlabeled nodes are
     * descended into but never focused. Returns null if nothing qualifies.
     */
    AccessibilityOverlay.prototype.routeDefaultFocusTarget = function (node, tree) {
        var _a;
        for (var _i = 0, _b = node.children; _i < _b.length; _i++) {
            var childId = _b[_i];
            var child = tree.nodeById(childId);
            if (!child)
                continue;
            var childEl = this.elements.get(childId);
            // Focusable node → its host element (even if it has children).
            if (childEl && isFocusableNode(child))
                return childEl;
            // Container or unlabeled node → descend without focusing it.
            if (child.children.length > 0 || !child.label) {
                var nested = this.routeDefaultFocusTarget(child, tree);
                if (nested)
                    return nested;
                continue;
            }
            // Labeled leaf → its inner label span.
            if (childEl) {
                return (_a = childEl.querySelector(":scope > span")) !== null && _a !== void 0 ? _a : childEl;
            }
        }
        return null;
    };
    Object.defineProperty(AccessibilityOverlay.prototype, "nodeIdPrefix", {
        // ---- Element creation ----
        /** Shared `id` prefix for all semantic node elements of this instance. */
        get: function () {
            return "rive-".concat(this.instanceId, "-sem-");
        },
        enumerable: false,
        configurable: true
    });
    /** Recover the semantic node ID from an overlay element, or null. */
    AccessibilityOverlay.prototype.nodeIdFromElement = function (el) {
        if (!el.id.startsWith(this.nodeIdPrefix))
            return null;
        var raw = el.id.slice(this.nodeIdPrefix.length);
        // Guard the empty string explicitly: Number("") is 0, not NaN.
        if (!raw)
            return null;
        var id = Number(raw);
        return Number.isNaN(id) ? null : id;
    };
    AccessibilityOverlay.prototype.createElement = function (node) {
        var tag = tagForRole(node.role);
        var el = document.createElement(tag);
        el.id = "".concat(this.nodeIdPrefix).concat(node.id);
        el.style.cssText = BASE_NODE_STYLE;
        if (node.role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            // The positioned outer div is the AX element
            // VoiceOver uses for its highlight box; an inner <span> carries the text
            // without position:absolute (which would strip the span from VoiceOver's
            // bounds calculation).
            var textSpan = document.createElement("span");
            textSpan.style.cssText = SPAN_EXP;
            el.appendChild(textSpan);
        }
        this.attachActionHandlers(el, node);
        return el;
    };
    // ---- Action handlers ----
    /**
     * Wire arrow-key roving focus for a group member (tab, radio). Arrow keys
     * move focus to the next/previous member (wrapping), optionally Home/End jump
     * to first/last, and the newly focused member receives a tap action.
     */
    AccessibilityOverlay.prototype.attachRovingNav = function (el, opts) {
        var _this = this;
        el.addEventListener("keydown", function (e) {
            var target = null;
            if (e.key === "ArrowRight" || e.key === "ArrowDown")
                target = "next";
            else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                target = "prev";
            else if (opts.includeHomeEnd && e.key === "Home")
                target = "first";
            else if (opts.includeHomeEnd && e.key === "End")
                target = "last";
            if (!target)
                return;
            (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
            var members = opts.members();
            var idx = members.indexOf(el);
            if (idx < 0)
                return;
            var n = members.length;
            var next = target === "next" ? members[(idx + 1) % n]
                : target === "prev" ? members[(idx - 1 + n) % n]
                    : target === "first" ? members[0]
                        : members[n - 1];
            if (next && next !== el) {
                _this.focusElementInPlace(next);
                var nextId = _this.nodeIdFromElement(next);
                if (nextId !== null)
                    _this.fireAction(nextId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
            }
        });
    };
    AccessibilityOverlay.prototype.attachActionHandlers = function (el, node) {
        var _this = this;
        var role = node.role;
        var nodeId = node.id;
        if (isClickableRole(role)) {
            el.addEventListener("click", function () {
                _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
            });
            // Links activate on Enter only (Space scrolls the page per browser
            // convention). All other clickable roles accept both Enter and Space.
            var activationKeys_1 = role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link ? ["Enter"] : ["Enter", " "];
            el.addEventListener("keydown", function (e) {
                if (activationKeys_1.includes(e.key)) {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
                }
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider) {
            el.addEventListener("keydown", function (e) {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.increase);
                }
                else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.decrease);
                }
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab) {
            this.attachRovingNav(el, {
                includeHomeEnd: true,
                members: function () {
                    var parent = el.parentElement;
                    if (!parent)
                        return [];
                    return Array.from(parent.children).filter(function (c) {
                        return c instanceof HTMLElement && c.getAttribute("role") === "tab";
                    });
                },
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton) {
            this.attachRovingNav(el, {
                includeHomeEnd: false,
                members: function () {
                    var _a;
                    var group = (_a = el.closest('[role="radiogroup"]')) !== null && _a !== void 0 ? _a : el.parentElement;
                    if (!group)
                        return [];
                    return Array.from(group.querySelectorAll('[role="radio"]'));
                },
            });
        }
        // Focus handler for nodes with the Focusable trait. When AT focuses an
        // element, notify the C++ runtime so it can update internal focus state
        // (visual focus rings, etc.). Gated on Focusable trait
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable)) {
            el.addEventListener("focus", function () {
                _this.requestFocus(nodeId);
            });
        }
    };
    // ---- Attribute application ----
    AccessibilityOverlay.prototype.isAriaHidden = function (node) {
        var role = node.role;
        var flags = node.stateFlags;
        // Hide from AT when explicitly hidden, or when an image has no accessible
        // name — a nameless role="img" is a WCAG 1.1.1 violation; treat it as
        // decorative instead.
        var isDecorativeImage = role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.image && !node.label;
        // The <input> proxy is the accessible element for the node it stands in for.
        var isEditingHostStandIn = node.id === this.editingHostNodeId;
        return ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Hidden) ||
            // Obscured text fields stay reachable (value withheld, like a native password input).
            ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured) && role !== _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) ||
            isDecorativeImage ||
            isEditingHostStandIn);
    };
    AccessibilityOverlay.prototype.applyAttributes = function (el, node) {
        var _a, _b, _c;
        this.appliedNodes.set(el, node);
        var role = node.role;
        var flags = node.stateFlags;
        var traits = node.traitFlags;
        // Role
        var ariaRole = ariaRoleForSemantic(role);
        if (ariaRole) {
            setAttr(el, "role", ariaRole);
        }
        else {
            removeAttr(el, "role");
        }
        // Links: a bare <a> with no href has no link semantics, so set the role
        // explicitly (ariaRoleForSemantic returns null for link → native <a>).
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link) {
            setAttr(el, "role", "link");
        }
        // Tabindex — keep the screen-reader overlay out of the browser's sequential
        // Tab order. Interactive/focusable nodes remain programmatically focusable
        // so AT/runtime focus sync can still target them when needed. List items are
        // included because Mobile Safari won't iterate them otherwise.
        if (isInteractiveRole(role) ||
            (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable) ||
            role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.listItem) {
            setAttr(el, "tabindex", "-1");
        }
        else {
            removeAttr(el, "tabindex");
        }
        // Label / value / hint
        if (node.label) {
            setAttr(el, "aria-label", node.label);
        }
        else {
            removeAttr(el, "aria-label");
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider) {
            if (node.value) {
                // aria-valuenow must be numeric; keep the display string (e.g. "75%")
                // in aria-valuetext only.
                var numericValue = parseFloat(node.value);
                if (Number.isFinite(numericValue)) {
                    setAttr(el, "aria-valuenow", String(numericValue));
                }
                else {
                    removeAttr(el, "aria-valuenow");
                }
                setAttr(el, "aria-valuetext", node.value);
            }
            else {
                removeAttr(el, "aria-valuenow");
                removeAttr(el, "aria-valuetext");
            }
            // TODO: aria-valuemin / aria-valuemax are required by ARIA.
            // Defaulting to horizontal; vertical sliders need orientation data from C++.
            setAttr(el, "aria-orientation", "horizontal");
            setBoolAttr(el, "aria-readonly", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly));
        }
        else {
            removeAttr(el, "aria-valuenow");
            removeAttr(el, "aria-valuetext");
            removeAttr(el, "aria-orientation");
            removeAttr(el, "aria-readonly");
        }
        if (node.hint) {
            var descId = "rive-".concat(this.instanceId, "-desc-").concat(node.id);
            var descEl = this.descElements.get(node.id);
            if (!descEl) {
                descEl = document.createElement("span");
                descEl.id = descId;
                descEl.style.cssText = DESC_SPAN_STYLE;
                this.container.appendChild(descEl);
                this.descElements.set(node.id, descEl);
            }
            if (descEl.textContent !== node.hint)
                descEl.textContent = node.hint;
            setAttr(el, "aria-describedby", descId);
        }
        else {
            removeAttr(el, "aria-describedby");
            var staleDesc = this.descElements.get(node.id);
            if (staleDesc) {
                if (staleDesc.parentNode)
                    staleDesc.parentNode.removeChild(staleDesc);
                this.descElements.delete(node.id);
            }
        }
        // Text nodes: use textContent rather than aria-label so screen readers
        // announce the text in virtual/browse mode (aria-label on a bare <span>
        // with no widget role is ignored by some AT in document browse mode).
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            var textSpan = (_a = el.querySelector(":scope > span")) !== null && _a !== void 0 ? _a : el;
            var text = (_b = node.label) !== null && _b !== void 0 ? _b : "";
            if (textSpan.textContent !== text)
                textSpan.textContent = text;
            removeAttr(el, "aria-label");
            if (node.headingLevel > 0) {
                setAttr(el, "role", "heading");
                setAttr(el, "aria-level", String(node.headingLevel));
            }
            else {
                // The generic role branch above already cleared role="heading";
                // aria-level must go with it when a heading reverts to plain text.
                removeAttr(el, "aria-level");
            }
        }
        // ---- Trait-gated states ----
        // Only set the ARIA property when the trait is present. When the trait
        // is absent, remove the attribute so AT sees "not applicable" rather
        // than "false".
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Expandable) && ARIA_EXPANDED_ROLES.has(role)) {
            setBoolAttr(el, "aria-expanded", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Expanded));
        }
        else {
            removeAttr(el, "aria-expanded");
        }
        // aria-selected is required on ALL tabs per ARIA spec regardless of trait;
        // for other roles it is trait-gated and guarded to ARIA_SELECTED_ROLES.
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab) {
            setBoolAttr(el, "aria-selected", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Selected));
        }
        else if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Selectable) && ARIA_SELECTED_ROLES.has(role)) {
            setBoolAttr(el, "aria-selected", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Selected));
        }
        else {
            removeAttr(el, "aria-selected");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Checkable) && ARIA_CHECKED_ROLES.has(role)) {
            // Check state is a tri-state field, but not every checkable role
            // accepts all three values — see ARIA_MIXED_ROLES.
            var checkState = (0,_types__WEBPACK_IMPORTED_MODULE_2__.checkStateOf)(flags);
            if (checkState === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState.Mixed &&
                ARIA_MIXED_ROLES.has(role)) {
                setAttr(el, "aria-checked", "mixed");
            }
            else {
                setBoolAttr(el, "aria-checked", checkState === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState.Checked);
            }
        }
        else {
            removeAttr(el, "aria-checked");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Toggleable)) {
            if (ARIA_PRESSED_ROLES.has(role)) {
                setBoolAttr(el, "aria-pressed", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Toggled));
            }
            else {
                removeAttr(el, "aria-pressed");
            }
            // switch uses aria-checked (not aria-pressed) for its on/off state.
            if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl) {
                setBoolAttr(el, "aria-checked", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Toggled));
            }
        }
        else {
            removeAttr(el, "aria-pressed");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Requirable) && ARIA_REQUIRED_ROLES.has(role)) {
            setBoolAttr(el, "aria-required", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Required));
        }
        else {
            removeAttr(el, "aria-required");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Enablable)) {
            setBoolAttr(el, "aria-disabled", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Disabled));
        }
        else {
            removeAttr(el, "aria-disabled");
        }
        // ---- Non-trait states ----
        if (this.isAriaHidden(node)) {
            setAttr(el, "aria-hidden", "true");
        }
        else {
            removeAttr(el, "aria-hidden");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.LiveRegion)) {
            setAttr(el, "aria-live", "polite");
        }
        else {
            removeAttr(el, "aria-live");
        }
        // textField-specific
        // TODO: Details here may change once we implement text inputs
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) {
            setBoolAttr(el, "aria-readonly", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly));
            setBoolAttr(el, "aria-multiline", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Multiline));
            // Surface the current field value as DOM text so screen readers can
            // announce it. Only safe when the node has no semantic children —
            // setting textContent would remove any child elements from the DOM.
            if (node.children.length === 0) {
                var value = (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured) ? "" : ((_c = node.value) !== null && _c !== void 0 ? _c : "");
                if (el.textContent !== value)
                    el.textContent = value;
            }
            else {
                // A value rendered earlier (before the node had children) must not linger,
                // least of all once the field turns Obscured.
                for (var _i = 0, _d = Array.from(el.childNodes); _i < _d.length; _i++) {
                    var child = _d[_i];
                    if (child.nodeType === Node.TEXT_NODE)
                        child.remove();
                }
            }
        }
        else {
            removeAttr(el, "aria-multiline");
        }
        // alertDialog is always modal per WAI-ARIA; a plain dialog only when the Modal state flag is set.
        if (isModalDialogRole(role, flags)) {
            setAttr(el, "aria-modal", "true");
        }
        else {
            removeAttr(el, "aria-modal");
        }
    };
    // ---- Positioning ----
    /**
     * Positions an element in artboard-space coordinates relative to its parent.
     *
     * Node bounds stay in raw artboard units — the CSS `transform: matrix(...)`
     * on the transform container maps artboard units to CSS pixels in one GPU
     * pass. No per-node forwardMat multiplication or DPR division needed here.
     *
     * Round to whole artboard units before comparing to avoid triggering AX
     * layout notifications from sub-unit floating-point animation jitter.
     */
    AccessibilityOverlay.prototype.applyPosition = function (el, node, parentArtboardLeft, parentArtboardTop) {
        // Clamp each node's rect to the artboard viewport before computing CSS.
        // Without this, nodes whose artboard bounds exceed the artboard (e.g. a
        // scroll list container whose height is the full content, not the viewport)
        // produce CSS heights that overflow the transform container. WebKit then
        // unions all descendant AX rects and extends the container's AX origin
        // above the canvas regardless of overflow:hidden on ancestors.
        var ab = this._artboardBounds;
        var clampedMinX = Math.max(node.minX, ab.minX);
        var clampedMinY = Math.max(node.minY, ab.minY);
        var clampedMaxX = Math.min(node.maxX, ab.maxX);
        var clampedMaxY = Math.min(node.maxY, ab.maxY);
        var elLeft = clampedMinX - parentArtboardLeft;
        var elTop = clampedMinY - parentArtboardTop;
        var elWidth = Math.max(0, clampedMaxX - clampedMinX);
        var elHeight = Math.max(0, clampedMaxY - clampedMinY);
        var tx = Math.round(elLeft);
        var ty = Math.round(elTop);
        var pxWidth = Math.round(elWidth) + "px";
        var pxHeight = Math.round(elHeight) + "px";
        // Use left/top layout properties for positioning. VoiceOver reliably
        // handles layout position + a single ancestor CSS transform (the transform
        // container). Chaining CSS transforms across multiple stacking contexts
        // (transform container → node identity → item translate) caused VoiceOver
        // to compute the correct SIZE but wrong POSITION. Artboard clamping above
        // guarantees tx/ty are always ≥ 0, so the negative-top overflow problem
        // that originally prompted the switch to CSS transforms no longer applies.
        var pxLeft = tx + "px";
        var pxTop = ty + "px";
        if (el.style.left !== pxLeft)
            el.style.left = pxLeft;
        if (el.style.top !== pxTop)
            el.style.top = pxTop;
        if (el.style.width !== pxWidth)
            el.style.width = pxWidth;
        if (el.style.height !== pxHeight)
            el.style.height = pxHeight;
        // Clear any CSS transform from a previous render pass.
        if (el.style.transform)
            el.style.transform = "";
        if (node.role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            this.pendingTextGeometry.push(el);
        }
    };
    /**
     * Scale each queued text span to fit its layout box, batched so a frame
     * pays at most one synchronous layout: all measurement-reset writes first,
     * then all rect reads, then all transform writes. Interleaving
     * write→read→write per node would force a reflow per text node instead.
     *
     * Nodes whose box size and text are unchanged since the last pass are
     * skipped entirely (their existing transform is still correct — the scale
     * is a ratio of two rects, so ancestor transform changes cancel out).
     */
    AccessibilityOverlay.prototype.flushTextGeometry = function () {
        var _a;
        if (this.pendingTextGeometry.length === 0)
            return;
        // Phase 1 — writes: reset spans to their natural size for measurement.
        // The previous pass's scale must be cleared, or the rect reads below
        // would measure the scaled span and compound the correction.
        var toMeasure = [];
        for (var _i = 0, _b = this.pendingTextGeometry; _i < _b.length; _i++) {
            var host = _b[_i];
            var span = (_a = host.querySelector(":scope > span")) !== null && _a !== void 0 ? _a : host;
            var key = "".concat(host.style.width, "|").concat(host.style.height, "|").concat(span.textContent);
            if (this.textGeometryKeys.get(host) === key)
                continue;
            span.style.width = "auto";
            span.style.height = "auto";
            span.style.transformOrigin = "0 0";
            span.style.transform = "";
            toMeasure.push({ host: host, span: span, key: key });
        }
        this.pendingTextGeometry.length = 0;
        // Phase 2 — reads: one layout pass covers every rect measurement.
        var transforms = toMeasure.map(function (_a) {
            var host = _a.host, span = _a.span;
            var parentRect = host.getBoundingClientRect();
            var natural = span.getBoundingClientRect();
            if (natural.width > 0 && natural.height > 0) {
                var scaleX = parentRect.width / natural.width;
                var scaleY = parentRect.height / natural.height;
                return "scale(".concat(scaleX, ", ").concat(scaleY, ")");
            }
            return "none";
        });
        // Phase 3 — writes: apply all transforms.
        for (var i = 0; i < toMeasure.length; i++) {
            var _c = toMeasure[i], host = _c.host, span = _c.span, key = _c.key;
            span.style.transform = transforms[i];
            this.textGeometryKeys.set(host, key);
        }
    };
    // ---- Transform container ----
    /**
     * Creates (on first call) and updates the artboard-space transform container.
     *
     * The container is sized to the artboard dimensions and carries a CSS
     * `transform: matrix(...)` that maps artboard coordinates to the canvas's CSS box
     * (forwardMat in backing-store pixels, scaled by CSS size / backing-store size). All semantic
     * node elements are children of this container and use raw artboard
     * coordinates as their CSS `left/top/width/height`, so the CSS compositor
     * applies the artboard→screen mapping in one pass.
     */
    AccessibilityOverlay.prototype.syncTransformContainer = function (forwardMat, dpr, artboardBounds) {
        if (!this.transformContainer) {
            var tc = document.createElement("div");
            tc.style.cssText = [
                "position:absolute",
                "top:0",
                "left:0",
                // overflow:visible — artboard viewport clamping is done per-node in
                // applyPosition
                "overflow:visible",
                "pointer-events:none",
                "transform-origin:0 0",
            ].join(";");
            this.container.appendChild(tc);
            this.transformContainer = tc;
        }
        var w = artboardBounds.maxX - artboardBounds.minX;
        var h = artboardBounds.maxY - artboardBounds.minY;
        this.transformContainer.style.width = Math.round(w) + "px";
        this.transformContainer.style.height = Math.round(h) + "px";
        // Backing-store pixels → CSS pixels. Measured rather than 1/dpr: a canvas can be
        // stretched by CSS, or have a stale backing store after a resize, and the drawn
        // content follows the CSS box either way. Equal to 1/dpr when they match.
        var cssWidth = this.lastCanvasPositioning.width;
        var cssHeight = this.lastCanvasPositioning.height;
        var fallback = 1 / (dpr || 1);
        var sx = this.canvas.width > 0 && cssWidth > 0 ? cssWidth / this.canvas.width : fallback;
        var sy = this.canvas.height > 0 && cssHeight > 0 ? cssHeight / this.canvas.height : fallback;
        var a = forwardMat.xx * sx;
        var b = forwardMat.xy * sy;
        var c = forwardMat.yx * sx;
        var d = forwardMat.yy * sy;
        var tx = forwardMat.tx * sx;
        var ty = forwardMat.ty * sy;
        this.transformContainer.style.transform =
            "matrix(".concat(a, ",").concat(b, ",").concat(c, ",").concat(d, ",").concat(tx, ",").concat(ty, ")");
    };
    return AccessibilityOverlay;
}());

// ---------------------------------------------------------------------------
// Static helpers (module-private)
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// ARIA attribute eligibility — role sets
//
// Each set lists the Rive roles for which a given ARIA attribute is valid per
// WAI-ARIA 1.2 ("Used in roles" + "Inherits into roles"). The trait-gated
// blocks in applyAttributes check these before setting an attribute so that
// C++ nodes with unexpected trait combinations never produce invalid markup.
//
// To add a new role: append it to the relevant set(s) here — no other changes
// needed in applyAttributes.
// ---------------------------------------------------------------------------
/** aria-expanded: button, link, checkbox, switch (inherits button), tab. */
var ARIA_EXPANDED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab,
]);
/**
 * aria-selected: tab is the only role in our current set that natively
 * supports it. Tab is also handled by an explicit unconditional branch in
 * applyAttributes (ARIA requires it there regardless of Selectable trait), but
 * the set still lists it so the constraint is visible in one place.
 */
var ARIA_SELECTED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab,
]);
/** aria-checked: checkbox, radio, switch. */
var ARIA_CHECKED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl,
]);
/**
 * aria-checked="mixed": checkbox only. ARIA defines checkbox as three-valued
 * (true/false/mixed) but radio and switch as two-valued (true/false), so an
 * indeterminate check state degrades to false for those roles rather than
 * emitting a value they do not support.
 */
var ARIA_MIXED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
]);
/**
 * aria-pressed: button only. switch is a button subclass in ARIA but uses
 * aria-checked (not aria-pressed) for its on/off state — it is intentionally
 * excluded here and handled separately in the Toggleable block.
 */
var ARIA_PRESSED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button,
]);
/** aria-required: checkbox, textbox, radiogroup. */
var ARIA_REQUIRED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioGroup,
]);
// ---------------------------------------------------------------------------
/** Style for visually-hidden description spans used with aria-describedby. */
var DESC_SPAN_STYLE = [
    "position:absolute",
    "width:1px",
    "height:1px",
    "overflow:hidden",
    "pointer-events:none",
    "left:-9999px",
].join(";");
var BASE_NODE_STYLE = [
    "position:absolute",
    "pointer-events:none",
    "box-sizing:border-box",
    "overflow:visible",
    "margin:0",
    "padding:0",
    "transform-origin: 0px 0px 0px",
    "border:none",
    "background:transparent",
    "color:transparent",
    // "list-style:none",
].join(";");
var SPAN_EXP = [
    "display:inline-block",
    "white-space:nowrap",
    "pointer-events:none",
].join(";");
/**
 * Attribute writers that skip same-value mutations. Even a no-op setAttribute
 * fires a mutation record, and whether AX layers dedupe those is
 * browser-specific — skipping the write is the only browser-proof guard.
 */
function setAttr(el, attr, value) {
    if (el.getAttribute(attr) !== value)
        el.setAttribute(attr, value);
}
function removeAttr(el, attr) {
    if (el.hasAttribute(attr))
        el.removeAttribute(attr);
}
function setBoolAttr(el, attr, value) {
    setAttr(el, attr, value ? "true" : "false");
}
/** Roles that receive click/Enter/Space action handlers. */
function isClickableRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
            return true;
        default:
            return false;
    }
}
/** Roles that receive tabindex="-1" for programmatic/AT focus (not Tab order). */
function isInteractiveRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField:
            return true;
        default:
            return false;
    }
}
/**
 * A modal/alert dialog: alertDialog is always modal per WAI-ARIA, a plain
 * dialog only when the Modal state flag is set.
 */
function isModalDialogRole(role, flags) {
    return (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.alertDialog ||
        (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.dialog && (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Modal)));
}
/** Whether a node can receive focus: an interactive role or the Focusable trait. */
function isFocusableNode(node) {
    return (isInteractiveRole(node.role) ||
        (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable));
}
/**
 * Choose an HTML tag for a given role. Prefer native semantic elements
 * where they exist — screen readers treat them more reliably than
 * generic elements with ARIA role overrides.
 */
function tagForRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
            return "a";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text:
            // The outer div is the positioned AX element VoiceOver measures for its
            // highlight box. The text itself lives in a child <span> (see createElement).
            return "div";
        default:
            return "div";
    }
}
/**
 * Maps a Rive SemanticRole to an ARIA `role` attribute value.
 * Returns null for roles that don't need an explicit role attribute here
 * (e.g. text nodes use an outer div + inner span with textContent; heading
 * role is applied separately when headingLevel > 0).
 */
function ariaRoleForSemantic(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.none:
            // TODO: Role "none" removes the node from the accessibility tree. For now, setting to Group, but maybe we want to switch to "none"
            // or "presentation".
            return "group";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
            return "button";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
            return null; // native <a>
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
            return "checkbox";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
            return "switch";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider:
            return "slider";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField:
            return "textbox";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.image:
            return "img";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.group:
            return "group";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.list:
            return "list";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.listItem:
            return "listitem";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
            return "tab";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tabList:
            return "tablist";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.dialog:
            return "dialog";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.alertDialog:
            return "alertdialog";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioGroup:
            return "radiogroup";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
            return "radio";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text:
            // Text nodes use <span>; heading role is applied separately
            // when headingLevel > 0.
            return null;
        default:
            return null;
    }
}


/***/ }),
/* 11 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   claimKeyEvent: () => (/* binding */ claimKeyEvent),
/* harmony export */   isKeyEventClaimed: () => (/* binding */ isKeyEventClaimed)
/* harmony export */ });
var claimed = new WeakSet();
/**
 * Marks a key event as handled by a semantic overlay widget (and prevents its
 * default), so the Rive keyboard handler leaves it alone. A plain
 * `defaultPrevented` check can't tell these apart from host-page handlers.
 */
function claimKeyEvent(event) {
    event.preventDefault();
    claimed.add(event);
}
function isKeyEventClaimed(event) {
    return claimed.has(event);
}


/***/ }),
/* 12 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   canvasOffset: () => (/* binding */ canvasOffset)
/* harmony export */ });
/**
 * Canvas offset within its offsetParent, minus the scroll of ancestors in between (they
 * move the canvas, not absolutely positioned siblings).
 */
function canvasOffset(canvas) {
    var top = canvas.offsetTop;
    var left = canvas.offsetLeft;
    var offsetParent = canvas.offsetParent;
    if (!offsetParent)
        return { top: top, left: left };
    for (var el = canvas.parentElement; el && el !== offsetParent; el = el.parentElement) {
        top -= el.scrollTop;
        left -= el.scrollLeft;
    }
    return { top: top, left: left };
}


/***/ }),
/* 13 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AudioAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.AudioAssetWrapper),
/* harmony export */   AudioWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.AudioWrapper),
/* harmony export */   BLANK_URL: () => (/* reexport safe */ _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__.BLANK_URL),
/* harmony export */   CustomFileAssetLoaderWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.CustomFileAssetLoaderWrapper),
/* harmony export */   FileAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FileAssetWrapper),
/* harmony export */   FileFinalizer: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FileFinalizer),
/* harmony export */   FocusSessionState: () => (/* reexport safe */ _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__.FocusSessionState),
/* harmony export */   FontAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FontAssetWrapper),
/* harmony export */   FontWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FontWrapper),
/* harmony export */   GamepadInteractions: () => (/* reexport safe */ _gamepadInteractions__WEBPACK_IMPORTED_MODULE_2__.GamepadInteractions),
/* harmony export */   ImageAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.ImageAssetWrapper),
/* harmony export */   ImageWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.ImageWrapper),
/* harmony export */   KeyboardInteractions: () => (/* reexport safe */ _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__.KeyboardInteractions),
/* harmony export */   RiveFont: () => (/* reexport safe */ _riveFont__WEBPACK_IMPORTED_MODULE_5__.RiveFont),
/* harmony export */   createFinalization: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.createFinalization),
/* harmony export */   finalizationRegistry: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.finalizationRegistry),
/* harmony export */   registerTouchInteractions: () => (/* reexport safe */ _registerTouchInteractions__WEBPACK_IMPORTED_MODULE_0__.registerTouchInteractions),
/* harmony export */   sanitizeUrl: () => (/* reexport safe */ _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__.sanitizeUrl)
/* harmony export */ });
/* harmony import */ var _registerTouchInteractions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(14);
/* harmony import */ var _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(16);
/* harmony import */ var _gamepadInteractions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(19);
/* harmony import */ var _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(21);
/* harmony import */ var _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(22);
/* harmony import */ var _riveFont__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(23);








/***/ }),
/* 14 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   registerTouchInteractions: () => (/* binding */ registerTouchInteractions)
/* harmony export */ });
/* harmony import */ var _wheelMomentum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
var _this = undefined;

// A detented wheel reports lines; the runtime wants pixels.
var PIXELS_PER_LINE = 16;
// ScrollPhase.update and ScrollPhase.momentum. The DOM reports no gesture
// phase, so the runtime closes the gesture once it goes quiet.
var SCROLL_PHASE_UPDATE = 1;
var SCROLL_PHASE_MOMENTUM = 3;
/**
 * Pointer state per canvas. It outlives a single registration, because Rive
 * re-registers the listeners (on play and pause) while a finger can still be
 * down, or between a right press and its context menu event.
 */
var touchStateByCanvas = new WeakMap();
/**
 * Extracts ClientCoordinates from a TouchList, respecting multi-touch vs.
 * single-touch mode. In single-touch mode, only the touch matching
 * primaryTouchId is returned (or the first touch when primaryTouchId is null).
 */
var getTouchCoordinates = function (changedTouches, enableMultiTouch, primaryTouchId) {
    var _a;
    var coordinates = [];
    if (enableMultiTouch) {
        for (var i = 0; i < changedTouches.length; i++) {
            var touch = changedTouches[i];
            coordinates.push({
                clientX: touch.clientX,
                clientY: touch.clientY,
                identifier: touch.identifier,
            });
        }
    }
    else {
        // In "single-touch mode", only track the primary finger identified at touchstart.
        // Search changedTouches for the touch matching the recorded primary touch identifier, or (on initial touchstart)
        // take the first available touch identifier.
        var primaryTouch = primaryTouchId !== null
            ? (_a = Array.from(changedTouches).find(function (t) { return t.identifier === primaryTouchId; })) !== null && _a !== void 0 ? _a : null
            : changedTouches[0];
        if (primaryTouch) {
            coordinates.push({
                clientX: primaryTouch.clientX,
                clientY: primaryTouch.clientY,
                identifier: primaryTouch.identifier,
            });
        }
    }
    return coordinates;
};
/** Rive's PointerButton values, which differ from the DOM's MouseEvent.button. */
var RivePointerButton = {
    primary: 0,
    secondary: 1,
    middle: 2,
};
/**
 * The runtime's PointerButton for each DOM MouseEvent.button (left 0,
 * middle 1, right 2), which numbers middle and right the other way round.
 */
var DOM_TO_POINTER_BUTTON = [
    RivePointerButton.primary, // DOM 0: left
    RivePointerButton.middle, // DOM 1: middle
    RivePointerButton.secondary, // DOM 2: right
];
/**
 * The pointer button a press or release is for, as the runtime numbers them.
 * Touch is always primary. Null for buttons a listener can't be bound to, such
 * as back and forward.
 */
var pointerButtonOf = function (event) {
    var _a;
    return event instanceof MouseEvent
        ? ((_a = DOM_TO_POINTER_BUTTON[event.button]) !== null && _a !== void 0 ? _a : null)
        : RivePointerButton.primary;
};
/**
 * Returns the clientX and clientY properties from touch or mouse events. Also
 * calls preventDefault() on the event if it is a touchstart or touchmove to prevent
 * scrolling the page on mobile devices
 * @param event - Either a TouchEvent or a MouseEvent
 * @param isTouchScrollEnabled - Whether touch scrolling is enabled
 * @param enableMultiTouch - Whether to process multiple simultaneous touches
 * @param primaryTouchId - When working with single touches, only process the touch
 *   with this identifier. Pass null to accept any touch (used during touchstart to
 *   capture the first finger down).
 * @returns - Coordinates of the clientX and clientY properties from the touch/mouse event
 */
var getClientCoordinates = function (event, isTouchScrollEnabled, enableMultiTouch, primaryTouchId) {
    var _a;
    var touchEvent = event;
    if ((_a = touchEvent.changedTouches) === null || _a === void 0 ? void 0 : _a.length) {
        // This flag, if false, prevents touch events on the canvas default behavior
        // which may prevent scrolling if a drag motion on the canvas is performed
        if (!isTouchScrollEnabled && ["touchstart", "touchmove"].includes(event.type)) {
            event.preventDefault();
        }
        return getTouchCoordinates(touchEvent.changedTouches, enableMultiTouch, primaryTouchId);
    }
    return [
        {
            clientX: event.clientX,
            clientY: event.clientY,
            identifier: 0,
        },
    ];
};
/**
 * Registers mouse move/up/down and wheel callback handlers on the canvas to send meaningful
 * coordinates to the state machine pointer move/up/down/scroll functions based on cursor
 * interaction
 */
var registerTouchInteractions = function (_a) {
    var _b;
    var canvas = _a.canvas, artboard = _a.artboard, _c = _a.stateMachines, stateMachines = _c === void 0 ? [] : _c, renderer = _a.renderer, rive = _a.rive, fit = _a.fit, alignment = _a.alignment, _d = _a.isTouchScrollEnabled, isTouchScrollEnabled = _d === void 0 ? false : _d, _e = _a.dispatchPointerExit, dispatchPointerExit = _e === void 0 ? true : _e, _f = _a.enableMultiTouch, enableMultiTouch = _f === void 0 ? false : _f, _g = _a.layoutScaleFactor, layoutScaleFactor = _g === void 0 ? 1.0 : _g, advanceAndDrain = _a.advanceAndDrain, wake = _a.wake, summonKeyboard = _a.summonKeyboard, isTextProxyFocused = _a.isTextProxyFocused;
    if (!canvas ||
        !stateMachines.length ||
        !renderer ||
        !rive ||
        !artboard ||
        typeof window === "undefined") {
        return null;
    }
    // A gesture latched before the previous listeners came down (a pause, say)
    // never reached its idle timeout, and would take the next wheel wherever
    // it lands. These instances are live here; at teardown they may not be.
    for (var _i = 0, stateMachines_1 = stateMachines; _i < stateMachines_1.length; _i++) {
        var stateMachine = stateMachines_1[_i];
        stateMachine.cancelScroll();
    }
    /**
     * After a touchend event, some browsers may fire synthetic mouse events
     * (mouseover, mousedown, mousemove, mouseup) if the touch interaction did not cause
     * any default action (such as scrolling).
     *
     * This is done to simulate the behavior of a mouse for applications that do not support
     * touch events.
     *
     * We're keeping track of the previous event to not send the synthetic mouse events if the
     * touch event was a click (touchstart -> touchend).
     *
     * Emulated events only occur when `isTouchScrollEnabled` is true; when false,
     * touchstart is default-prevented, which suppresses them.
     * Emulated mousedown is prevented while the proxy is focused, or it would blur it and
     * drop the keyboard.
     **/
    var _prevEventType = null;
    var _syntheticEventsActive = false;
    /**
     * primaryTouchId: when enableMultiTouch is false ("single-touch mode"),
     * we track the identifier of the first finger that touched down. All
     * subsequent touch events are filtered to this identifier so that a second
     * finger moving cannot displace the tracked pointer position. Reset to null
     * when the primary finger lifts (or touchcancel is called).
     *
     * touches: a cancel may report no position, or none at all for some
     * touches, so it ends them where they were last seen.
     */
    var _touchState = (_b = touchStateByCanvas.get(canvas)) !== null && _b !== void 0 ? _b : {
        touches: new Map(),
        primaryTouchId: null,
        secondaryPressTaken: false,
    };
    touchStateByCanvas.set(canvas, _touchState);
    var _activeTouches = _touchState.touches;
    /**
     * A finger can lift while no listeners are registered (after stop(), say),
     * so its touchend never arrives. A touchstart or touchmove lists every
     * finger still down in `touches`; forget the rest.
     */
    var forgetLiftedTouches = function (_a) {
        var _b;
        var touches = _a.touches, changedTouches = _a.changedTouches;
        if (!touches) {
            return;
        }
        var down = new Set();
        for (var i = 0; i < touches.length; i++) {
            down.add(touches[i].identifier);
        }
        for (var i = 0; i < ((_b = changedTouches === null || changedTouches === void 0 ? void 0 : changedTouches.length) !== null && _b !== void 0 ? _b : 0); i++) {
            down.add(changedTouches[i].identifier);
        }
        _activeTouches.forEach(function (_, identifier) {
            if (!down.has(identifier)) {
                _activeTouches.delete(identifier);
            }
        });
        if (_touchState.primaryTouchId !== null &&
            !down.has(_touchState.primaryTouchId)) {
            _touchState.primaryTouchId = null;
        }
    };
    /**
     * Maps client-space points into Artboard space through the fit and alignment
     * of the canvas.
     */
    var mapToArtboard = function (boundingRect, points) {
        var forwardMatrix = rive.computeAlignment(fit, alignment, {
            minX: 0,
            minY: 0,
            maxX: boundingRect.width,
            maxY: boundingRect.height,
        }, artboard.bounds, layoutScaleFactor);
        var invertedMatrix = new rive.Mat2D();
        forwardMatrix.invert(invertedMatrix);
        var mapped = points.map(function (_a) {
            var clientX = _a.clientX, clientY = _a.clientY;
            var canvasX = clientX - boundingRect.left;
            var canvasY = clientY - boundingRect.top;
            var canvasCoordinatesVector = new rive.Vec2D(canvasX, canvasY);
            var transformedVector = rive.mapXY(invertedMatrix, canvasCoordinatesVector);
            var point = { x: transformedVector.x(), y: transformedVector.y() };
            transformedVector.delete();
            canvasCoordinatesVector.delete();
            return point;
        });
        invertedMatrix.delete();
        forwardMatrix.delete();
        return mapped;
    };
    var processEventCallback = function (event) {
        var _a, _b;
        // Exit early out of all synthetic mouse events
        // https://stackoverflow.com/questions/9656990/how-to-prevent-simulated-mouse-events-in-mobile-browsers
        // https://stackoverflow.com/questions/25572070/javascript-touchend-versus-click-dilemma
        if (_syntheticEventsActive && event instanceof MouseEvent) {
            if (event.type === "mousedown" && (isTextProxyFocused === null || isTextProxyFocused === void 0 ? void 0 : isTextProxyFocused())) {
                event.preventDefault();
            }
            // Synthetic event finished
            if (event.type == "mouseup") {
                _syntheticEventsActive = false;
            }
            return;
        }
        // Test if it's a "touch click". This could cause the browser to send
        // synthetic mouse events.
        _syntheticEventsActive =
            isTouchScrollEnabled &&
                event.type === "touchend" &&
                _prevEventType === "touchstart";
        _prevEventType = event.type;
        var boundingRect = event.currentTarget.getBoundingClientRect();
        if (event.type === "touchstart" || event.type === "touchmove") {
            forgetLiftedTouches(event);
        }
        // On touchstart in single-touch mode, record the first new finger as the primary
        // touch if we aren't already tracking one.
        if (!enableMultiTouch && event.type === "touchstart" && _touchState.primaryTouchId === null) {
            var firstTouch = (_a = event.changedTouches) === null || _a === void 0 ? void 0 : _a[0];
            if (firstTouch) {
                _touchState.primaryTouchId = firstTouch.identifier;
            }
        }
        var coordinateSets = getClientCoordinates(event, isTouchScrollEnabled, enableMultiTouch, enableMultiTouch ? null : _touchState.primaryTouchId);
        var positionedSets = coordinateSets.filter(function (coordinateSet) { return coordinateSet.clientX || coordinateSet.clientY; });
        mapToArtboard(boundingRect, positionedSets).forEach(function (point, i) {
            positionedSets[i].transformedX = point.x;
            positionedSets[i].transformedY = point.y;
        });
        // Only a touchstart the scene saw starts tracking a touch, so a finger
        // that single-touch mode ignored can never be ended by a cancel. Any
        // finger that lifts stops being tracked, whether or not the scene saw it.
        if (event.type === "touchend") {
            var lifted = (_b = event.changedTouches) !== null && _b !== void 0 ? _b : [];
            for (var i = 0; i < lifted.length; i++) {
                _activeTouches.delete(lifted[i].identifier);
            }
        }
        else if (event.type === "touchstart" || event.type === "touchmove") {
            coordinateSets.forEach(function (_a) {
                var clientX = _a.clientX, clientY = _a.clientY, identifier = _a.identifier;
                var tracked = _activeTouches.has(identifier);
                if (event.type === "touchstart" && !tracked) {
                    _activeTouches.set(identifier, { clientX: clientX, clientY: clientY });
                }
                else if (tracked && (clientX || clientY)) {
                    _activeTouches.set(identifier, { clientX: clientX, clientY: clientY });
                }
            });
        }
        var button = pointerButtonOf(event);
        switch (event.type) {
            /**
             * There's a 2px buffer for a hitRadius when translating the pointer coordinates
             * down to the state machine. In cases where the hitbox is about that much away
             * from the Artboard border, we don't have exact precision on determining pointer
             * exit. We're therefore adding to the translated coordinates on mouseout of a canvas
             * to ensure that we report the mouse has truly exited the hitarea.
             * https://github.com/rive-app/rive-cpp/blob/master/src/animation/state_machine_instance.cpp#L336
             *
             */
            case "mouseout":
                var _loop_1 = function (stateMachine) {
                    if (dispatchPointerExit) {
                        coordinateSets.forEach(function (coordinateSet) {
                            stateMachine.pointerExit(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        });
                    }
                    else {
                        coordinateSets.forEach(function (coordinateSet) {
                            stateMachine.pointerMove(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        });
                    }
                };
                for (var _i = 0, stateMachines_2 = stateMachines; _i < stateMachines_2.length; _i++) {
                    var stateMachine = stateMachines_2[_i];
                    _loop_1(stateMachine);
                }
                wake === null || wake === void 0 ? void 0 : wake();
                break;
            // Pointer moving/hovering on the canvas
            case "touchmove":
            case "mouseover":
            case "mousemove": {
                var _loop_2 = function (stateMachine) {
                    coordinateSets.forEach(function (coordinateSet) {
                        stateMachine.pointerMove(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                    });
                };
                for (var _c = 0, stateMachines_3 = stateMachines; _c < stateMachines_3.length; _c++) {
                    var stateMachine = stateMachines_3[_c];
                    _loop_2(stateMachine);
                }
                wake === null || wake === void 0 ? void 0 : wake();
                break;
            }
            // Pointer click initiated but not released yet on the canvas
            case "touchstart":
            case "mousedown": {
                if (button === null) {
                    break;
                }
                _touchState.secondaryPressTaken = false;
                var _loop_3 = function (stateMachine) {
                    coordinateSets.forEach(function (_a) {
                        var transformedX = _a.transformedX, transformedY = _a.transformedY, identifier = _a.identifier;
                        // Another button's press goes only where something listens for
                        // it. Elsewhere it belongs to the browser, whose context menu
                        // can keep the release, and would hold the pointer down.
                        if (button !== RivePointerButton.primary &&
                            !stateMachine.listensToButtonAt(transformedX, transformedY, button)) {
                            return;
                        }
                        stateMachine.pointerDown(transformedX, transformedY, identifier, button);
                        _touchState.secondaryPressTaken || (_touchState.secondaryPressTaken = button === RivePointerButton.secondary);
                    });
                };
                for (var _d = 0, stateMachines_4 = stateMachines; _d < stateMachines_4.length; _d++) {
                    var stateMachine = stateMachines_4[_d];
                    _loop_3(stateMachine);
                }
                // Advance the state machine immediately so pointer down(s) takes effect synchronously
                advanceAndDrain(0, { pointerDown: true });
                break;
            }
            // Pointer click released on the canvas
            case "touchend": {
                var _loop_4 = function (stateMachine) {
                    coordinateSets.forEach(function (coordinateSet) {
                        stateMachine.pointerUp(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        stateMachine.pointerExit(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                    });
                };
                for (var _e = 0, stateMachines_5 = stateMachines; _e < stateMachines_5.length; _e++) {
                    var stateMachine = stateMachines_5[_e];
                    _loop_4(stateMachine);
                }
                // Advance the state machine immediately so pointer up(s) takes effect synchronously
                advanceAndDrain(0);
                // Still inside the touch gesture — summon the keyboard if the tap focused a
                // text input
                summonKeyboard === null || summonKeyboard === void 0 ? void 0 : summonKeyboard();
                // Release the primary touch lock once that finger lifts so the next
                // touchstart can claim a new primary finger.
                if (!enableMultiTouch &&
                    coordinateSets.some(function (c) { return c.identifier === _touchState.primaryTouchId; })) {
                    _touchState.primaryTouchId = null;
                }
                break;
            }
            case "mouseup": {
                if (button === null) {
                    break;
                }
                var _loop_5 = function (stateMachine) {
                    coordinateSets.forEach(function (coordinateSet) {
                        stateMachine.pointerUp(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier, button);
                    });
                };
                for (var _f = 0, stateMachines_6 = stateMachines; _f < stateMachines_6.length; _f++) {
                    var stateMachine = stateMachines_6[_f];
                    _loop_5(stateMachine);
                }
                // Advance the state machine immediately so pointer up(s) takes effect synchronously
                advanceAndDrain(0);
                summonKeyboard === null || summonKeyboard === void 0 ? void 0 : summonKeyboard();
                break;
            }
            default:
        }
    };
    /**
     * The browser cancels a touch when the system takes the gesture: a home
     * indicator or edge swipe, an app switch, an alert. Each cancelled touch
     * gets pointerUp then pointerExit, like a lifted finger, so anything
     * waiting for the release doesn't stay pressed. It skips the tap-only side
     * effects (keyboard, emulated mouse events). A page scroll does not cancel
     * the touch in iOS Safari or Android Chrome (it ends with a touchend), so
     * this holds with touch scrolling enabled too.
     */
    var touchCancelCallback = function (event) {
        var _a, _b;
        var cancelled = new Set();
        var changedTouches = (_a = event.changedTouches) !== null && _a !== void 0 ? _a : [];
        for (var i = 0; i < changedTouches.length; i++) {
            var _c = changedTouches[i], identifier = _c.identifier, clientX = _c.clientX, clientY = _c.clientY;
            // Touches the scene never saw (a secondary finger in single-touch
            // mode, or one that already ended) are not tracked.
            if (!_activeTouches.has(identifier)) {
                continue;
            }
            cancelled.add(identifier);
            if (clientX || clientY) {
                _activeTouches.set(identifier, { clientX: clientX, clientY: clientY });
            }
        }
        // A cancel can name only some of the touches, or none. `touches` lists
        // every finger still down, so end any tracked touch missing from it.
        var down = new Set();
        var touches = (_b = event.touches) !== null && _b !== void 0 ? _b : [];
        for (var i = 0; i < touches.length; i++) {
            down.add(touches[i].identifier);
        }
        _activeTouches.forEach(function (_, identifier) {
            if (!down.has(identifier)) {
                cancelled.add(identifier);
            }
        });
        if (_touchState.primaryTouchId === null ||
            cancelled.has(_touchState.primaryTouchId)) {
            _touchState.primaryTouchId = null;
        }
        if (!cancelled.size) {
            return;
        }
        var identifiers = Array.from(cancelled);
        var points = mapToArtboard(event.currentTarget.getBoundingClientRect(), identifiers.map(function (identifier) { return _activeTouches.get(identifier); }));
        identifiers.forEach(function (identifier) { return _activeTouches.delete(identifier); });
        var _loop_6 = function (stateMachine) {
            identifiers.forEach(function (identifier, i) {
                var _a = points[i], x = _a.x, y = _a.y;
                stateMachine.pointerUp(x, y, identifier);
                stateMachine.pointerExit(x, y, identifier);
            });
        };
        for (var _i = 0, stateMachines_7 = stateMachines; _i < stateMachines_7.length; _i++) {
            var stateMachine = stateMachines_7[_i];
            _loop_6(stateMachine);
        }
        // Advance immediately so the release takes effect synchronously
        advanceAndDrain(0);
    };
    /**
     * Keeps the browser's context menu from opening where the content listens
     * to the secondary button, so a right click there goes to Rive alone.
     * Elsewhere the menu opens as usual.
     */
    var contextMenuCallback = function (event) {
        // The press may have moved or hidden its listener before this event, so
        // a right press Rive took keeps the menu closed even with nothing there now.
        if (_touchState.secondaryPressTaken) {
            _touchState.secondaryPressTaken = false;
            event.preventDefault();
            return;
        }
        var point = mapToArtboard(event.currentTarget.getBoundingClientRect(), [event])[0];
        if (stateMachines.some(function (stateMachine) {
            return stateMachine.listensToButtonAt(point.x, point.y, RivePointerButton.secondary);
        })) {
            event.preventDefault();
        }
    };
    /**
     * Forwards wheel and trackpad scrolling to the state machines. The page keeps
     * the wheel unless a scroll view actually moves, so it still scrolls when
     * Rive has nothing to scroll or a view sits at its edge.
     */
    var wheelMomentum = new _wheelMomentum__WEBPACK_IMPORTED_MODULE_0__.WheelMomentumDetector();
    var wheelCallback = function (event) {
        // Pinch zoom arrives as a ctrl+wheel and belongs to the page. A wheel that
        // can't be cancelled is part of a sequence the page is already scrolling;
        // taking it too would move both.
        if (event.ctrlKey || !event.cancelable) {
            wheelMomentum.reset();
            return;
        }
        // Read before the deltas: Firefox reports pixels once a delta has been
        // read first.
        var deltaMode = event.deltaMode;
        var deltaX = event.deltaX;
        var deltaY = event.deltaY;
        // Shift+wheel scrolls sideways. Most browsers already report it on the x
        // axis; a vertical-only view would decline it on y.
        if (event.shiftKey && !deltaX) {
            deltaX = deltaY;
            deltaY = 0;
        }
        var boundingRect = event.currentTarget.getBoundingClientRect();
        // A page is the canvas's visible size, the nearest the host can get to the
        // scroll view's own.
        var toPixelsX = deltaMode === WheelEvent.DOM_DELTA_LINE
            ? PIXELS_PER_LINE
            : deltaMode === WheelEvent.DOM_DELTA_PAGE
                ? boundingRect.width
                : 1;
        var toPixelsY = deltaMode === WheelEvent.DOM_DELTA_LINE
            ? PIXELS_PER_LINE
            : deltaMode === WheelEvent.DOM_DELTA_PAGE
                ? boundingRect.height
                : 1;
        // The DOM reports how far to scroll; the runtime wants how far content
        // travels.
        var scrollX = -deltaX * toPixelsX;
        var scrollY = -deltaY * toPixelsY;
        if (!scrollX && !scrollY) {
            return;
        }
        // Mapping both ends of the delta keeps only the scale of the fit.
        var _a = mapToArtboard(boundingRect, [
            { clientX: event.clientX, clientY: event.clientY },
            { clientX: event.clientX + scrollX, clientY: event.clientY + scrollY },
        ]), position = _a[0], moved = _a[1];
        // The DOM never says whether a pixel delta came from a trackpad, so it
        // counts as precise either way, as it does in the browser's own scrolling.
        var precise = deltaMode === WheelEvent.DOM_DELTA_PIXEL;
        var timeStamp = event.timeStamp / 1000;
        // Momentum bounces at the end of a scroll view; the fingers stretch it.
        var phase = SCROLL_PHASE_UPDATE;
        if (!precise) {
            wheelMomentum.reset();
        }
        else if (wheelMomentum.isMomentum(event, deltaX, deltaY)) {
            phase = SCROLL_PHASE_MOMENTUM;
        }
        // A latched state machine owns the rest of its gesture, even past its edge.
        var latched = stateMachines.filter(function (sm) { return sm.hasScrollLatch(); });
        var ordered = latched.concat(stateMachines.filter(function (sm) { return latched.indexOf(sm) === -1; }));
        var consumed = ordered.some(function (stateMachine) {
            return stateMachine.pointerScroll(position.x, position.y, moved.x - position.x, moved.y - position.y, phase, precise, timeStamp, 0) !== 0;
        });
        if (!consumed) {
            return;
        }
        event.preventDefault();
        // Advance now so the scroll lands on the next frame drawn.
        advanceAndDrain(0);
    };
    var callback = processEventCallback.bind(_this);
    canvas.addEventListener("mouseover", callback);
    canvas.addEventListener("mouseout", callback);
    canvas.addEventListener("mousemove", callback);
    canvas.addEventListener("mousedown", callback);
    canvas.addEventListener("mouseup", callback);
    canvas.addEventListener("touchmove", callback, {
        passive: isTouchScrollEnabled,
    });
    canvas.addEventListener("touchstart", callback, {
        passive: isTouchScrollEnabled,
    });
    canvas.addEventListener("touchend", callback);
    canvas.addEventListener("touchcancel", touchCancelCallback);
    canvas.addEventListener("contextmenu", contextMenuCallback);
    // Not passive, or preventDefault could not keep the page from scrolling.
    canvas.addEventListener("wheel", wheelCallback, { passive: false });
    return function () {
        canvas.removeEventListener("mouseover", callback);
        canvas.removeEventListener("mouseout", callback);
        canvas.removeEventListener("mousemove", callback);
        canvas.removeEventListener("mousedown", callback);
        canvas.removeEventListener("mouseup", callback);
        canvas.removeEventListener("touchmove", callback);
        canvas.removeEventListener("touchstart", callback);
        canvas.removeEventListener("touchend", callback);
        canvas.removeEventListener("touchcancel", touchCancelCallback);
        canvas.removeEventListener("contextmenu", contextMenuCallback);
        canvas.removeEventListener("wheel", wheelCallback);
    };
};


/***/ }),
/* 15 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WheelMomentumDetector: () => (/* binding */ WheelMomentumDetector)
/* harmony export */ });
// The runtime closes a scroll gesture after this long without events.
var GESTURE_GAP_MS = 100;
// Falls, and how far below the peak, before a stream counts as momentum.
var FALLING_EVENTS = 3;
var FALL_FROM_PEAK = 0.15;
// Rises in a row that mean fingers. One alone is two merged events.
var RISING_EVENTS = 2;
// Pixel deltas arrive rounded.
var JITTER = 1;
// Assumed slowest share momentum loses a second; a delta held longer is fingers.
var SLOWEST_DECAY = 0.6;
var HOLD_MARGIN = 1.5;
var SHORTEST_HOLD_MS = 50;
/** Tells the platform's momentum from the fingers in pixel wheel events. */
var WheelMomentumDetector = /** @class */ (function () {
    function WheelMomentumDetector() {
        this.lastTime = -Infinity;
        this.lastX = 0;
        this.lastY = 0;
        // The lowest delta since the last rise, and the peak it fell from.
        this.base = 0;
        this.peak = 0;
        this.falls = 0;
        this.rises = 0;
        this.heldSince = 0;
        this.momentum = false;
    }
    WheelMomentumDetector.prototype.reset = function () {
        this.lastTime = -Infinity;
        this.momentum = false;
    };
    WheelMomentumDetector.prototype.isMomentum = function (event, deltaX, deltaY) {
        // Browsers with WheelEvent.momentum know; the rest leave it to the deltas.
        if ("momentum" in event) {
            return event.momentum === true;
        }
        // Each axis rounds on its own, so the larger one is the size.
        var size = Math.max(Math.abs(deltaX), Math.abs(deltaY));
        var time = event.timeStamp;
        var newGesture = time - this.lastTime > GESTURE_GAP_MS ||
            deltaX * this.lastX + deltaY * this.lastY < 0;
        this.lastTime = time;
        this.lastX = deltaX;
        this.lastY = deltaY;
        if (newGesture) {
            this.restart(size, time);
            return false;
        }
        if (size > this.base + JITTER) {
            if (++this.rises >= RISING_EVENTS) {
                this.restart(size, time);
            }
            return this.momentum;
        }
        this.rises = 0;
        var longestHold = (HOLD_MARGIN * 1000) / (SLOWEST_DECAY * size);
        if (size < this.base) {
            this.falls++;
            this.base = size;
            this.heldSince = time;
        }
        else if (time - this.heldSince >
            Math.max(SHORTEST_HOLD_MS, longestHold)) {
            this.restart(size, time);
        }
        if (this.falls >= FALLING_EVENTS &&
            size <= this.peak - Math.max(2 * JITTER, FALL_FROM_PEAK * this.peak)) {
            this.momentum = true;
        }
        return this.momentum;
    };
    WheelMomentumDetector.prototype.restart = function (size, time) {
        this.base = this.peak = size;
        this.falls = this.rises = 0;
        this.heldSince = time;
        this.momentum = false;
    };
    return WheelMomentumDetector;
}());



/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FocusSessionState: () => (/* binding */ FocusSessionState),
/* harmony export */   KeyboardInteractions: () => (/* binding */ KeyboardInteractions)
/* harmony export */ });
/* harmony import */ var _keyMap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(17);
/* harmony import */ var _semantics_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(11);
/* harmony import */ var _textInputProxy__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(18);



/**
 * Defaults suppressed while typing (scroll/navigate/submit). Tab is traversal's; proxy
 * Space returns earlier as a printable.
 */
var EDITING_NAV_CODES = new Set([
    "Space",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Backspace",
    "Delete",
    "Home",
    "End",
    "Enter",
    "NumpadEnter",
]);
/** A keystroke that types a character (not a Ctrl/Cmd shortcut). */
function isPrintable(event) {
    return event.key.length === 1 && !event.ctrlKey && !event.metaKey;
}
function isArrowKey(key) {
    return (key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.left || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.right || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.up || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.down);
}
/**
 * Alt/Ctrl/Meta arrows are browser/OS shortcuts (Alt+Left = back, Cmd+Arrow, etc.).
 * Shift is allowed: it is the spatial-navigation chord in Vivaldi/Opera.
 */
function hasShortcutModifier(event) {
    return event.altKey || event.ctrlKey || event.metaKey;
}
/**
 * Tracks the relationship between DOM focus inside this Rive focus domain (canvas or semantic overlay)
 * and Rive's internal focus for the current focus session.
 *
 * NotFocused   — DOM focus left the domain, Rive released focus internally, or Tab walked
 *                off the end of the tree. Keyboard input isn't ours, so Tab is ignored and
 *                reaches the next page element.
 * EntryPending — DOM focus is inside the domain but Rive holds no node yet, so the next Tab
 *                enters the focus tree. Set by pointer focus on the canvas, by assistive technology (AT) focus landing
 *                in the overlay, and by keyboard focus whose entry attempt found no eligible node.
 * RiveFocused  — a Rive node holds focus. Tab/Shift+Tab route to the Rive focus manager and stay
 *                inside the domain until either Rive reports focus ended (pollFocusState) or
 *                Tab walks off the edge of the tree (focusNext()/focusPrevious() returns false and
 *                Rive no longer holds focus).
 *
 * Keyboard focus on the canvas enters the tree immediately: onCanvasFocus infers direction from
 * where focus came from and goes straight to RiveFocused when a node accepts.
 */
var FocusSessionState;
(function (FocusSessionState) {
    FocusSessionState["NotFocused"] = "notFocused";
    FocusSessionState["EntryPending"] = "entryPending";
    FocusSessionState["RiveFocused"] = "riveFocused";
})(FocusSessionState || (FocusSessionState = {}));
/**
 * Manages keyboard and DOM focus interactions for Rive's focus domain (<canvas>, semantic
 * overlay, text input proxy). Owns the proxy and the text input session state.
 * Because keyboard events can apply on either part of the domain, we need to track what events we should
 * handle/intercept, and when to release focus back to the page outside of the domain.
 *
 * Tracks the canvas focus session state (focusSessionState) and routes
 * Tab/Shift+Tab to the Rive state machine's focus manager. Exposes shared
 * state as properties so the Rive render loop can read them directly.
 */
var KeyboardInteractions = /** @class */ (function () {
    function KeyboardInteractions(_a) {
        var canvas = _a.canvas, stateMachine = _a.stateMachine, hasFocusNodes = _a.hasFocusNodes, getOverlayElement = _a.getOverlayElement, onInput = _a.onInput;
        var _this = this;
        var _b, _c;
        this.focusSessionState = FocusSessionState.NotFocused;
        /** Whether the canvas currently has browser DOM focus. */
        this.canvasHasFocus = false;
        /** After Tab exits the last Rive node, ignore keydowns until focus re-enters the focus domain. */
        this.focusDomainReleased = false;
        /** Overlay element currently wired with focusin/keydown listeners, if any. */
        this.currentOverlayElement = null;
        /** Codes whose keydown an overlay widget took, so their keyup is skipped too. */
        this.claimedKeyCodes = new Set();
        this.textInputSessionActive = false;
        /**
         * The proxy is always empty: copy Rive's selection; always preventDefault.
         */
        this.onCopy = function (event) {
            var _a;
            event.preventDefault();
            var selected = _this.mainSm.selectedText();
            if (selected)
                (_a = event.clipboardData) === null || _a === void 0 ? void 0 : _a.setData("text/plain", selected);
        };
        /**
         * Handles the canvas gaining browser focus. The behavior differs based on how focus was gained -
         *
         * Pointer-driven focus: the canvas now has focus but Rive holds nothing yet, so we move to EntryPending — this lets the
         * next Tab enter the focus tree even when the focus is pointer-driven
         *
         * Keyboard-driven focus: we enter the Rive focus tree immediately once canvas gains focus.
         * The direction is inferred from where focus came from: an element before the canvas in DOM order
         * means a forward Tab (focusNext), one after means a Shift+Tab (focusPrevious). :focus-visible
         * gates this so a click doesn't yank Rive focus to the first node on the focus event itself.
         */
        this.onCanvasFocus = function (event) {
            _this.onInput();
            _this.syncOverlayListener();
            _this.canvasHasFocus = true;
            _this.focusDomainReleased = false;
            if (_this.isInFocusDomain(event.relatedTarget) ||
                !_this.hasFocusNodes ||
                _this.mainSm.focusState().hasFocus) {
                return;
            }
            _this.focusSessionState = FocusSessionState.EntryPending;
            // Pointer focus waits for the user's next Tab (handled in onKeyDown). Keyboard focus enters now.
            if (!_this.isKeyboardDrivenFocus())
                return;
            var forward = _this.cameFromBeforeCanvas(event.relatedTarget);
            if (forward ? _this.mainSm.focusNext() : _this.mainSm.focusPrevious()) {
                _this.focusSessionState = FocusSessionState.RiveFocused;
            }
        };
        /**
         * Marks internal state that the canvas has lost DOM focus. Do not actually clear
         * Rive focus though if:
         * 1. DOM focus is still within Rive domain (i.e., semantic overlay)
         * 2. Document just lost focus (i.e. tab switching)
         *
         * When we're not in either of those buckets, it's safe to call `clearFocus()` on the SMI.
         */
        this.onCanvasBlur = function (event) {
            _this.onInput();
            // Must stay before the state reset because beginTextInputSession sets the session state and
            // then focuses the proxy, which synchronously blurs the canvas.
            if (_this.inputProxy.owns(event.relatedTarget))
                return;
            _this.focusSessionState = FocusSessionState.NotFocused;
            _this.canvasHasFocus = false;
            if (_this.blurStaysWithRive(event.relatedTarget))
                return;
            _this.mainSm.clearFocus();
        };
        /**
         * Assistive technology (AT) focus landing inside the overlay is DOM focus inside the Rive focus domain, so open a
         * session even when no Rive node holds focus yet. shouldRiveHandleKeyEvent treats NotFocused
         * as authoritative, so without this the overlay's Tab keydowns reach onKeyDown and get dropped
         * at that gate — the browser would move focus out of Rive instead of to the next focus node.
         */
        this.onOverlayFocusIn = function (event) {
            if (!_this.isInOverlay(event.target))
                return;
            _this.onInput();
            _this.focusDomainReleased = false;
            if (!_this.hasFocusNodes)
                return;
            if (_this.focusSessionState !== FocusSessionState.NotFocused)
                return;
            _this.focusSessionState = _this.mainSm.focusState().hasFocus
                ? FocusSessionState.RiveFocused
                : FocusSessionState.EntryPending;
        };
        /** Overlay listeners attach lazily, so the first focusin only ever lands here. */
        this.onFocusDomainHostFocusIn = function (event) {
            _this.syncOverlayListener();
            _this.onOverlayFocusIn(event);
            // Focus entering the proxy re-enters the focus domain, so clear any earlier Tab-out
            // release, or onKeyDown would drop the session's keystrokes.
            if (_this.inputProxy.owns(event.target)) {
                _this.focusDomainReleased = false;
            }
        };
        /**
         * Handles keydown events in the Rive focus domain. We route certain keys to different functions, with the following
         * fallback behavior:
         * 1. Tab/Shift+Tab - check if keyInput() takes this key, if not, call focusNext/Previous traversal if there are focus nodes
         * 2. Check - if a semantic overlay element's key handler claimed the event, don't intercept the key event further
         * 3. Send key to `keyInput()` on Rive state machine if applicable.
         * 4. If the keyInput returned false, and the key is directional arrow keys, call directional focus methods on state machine
         * 5. Printables: in a session the proxy's input event supplies text; otherwise textInput().
         *    A printable fires both keyInput and textInput even if a listener claims it.
         * @param event KeyboardEvent
         * @returns void
         */
        this.onKeyDown = function (event) {
            _this.onInput();
            _this.syncOverlayListener();
            // Keys that are part of an IME composition belong to the IME (candidate
            // navigation, commit). Safari reports the first one as keyCode 229 with
            // isComposing still false.
            if (event.isComposing || event.keyCode === 229)
                return;
            // After Tab exits the last Rive node, ignore keys until focus re-enters the focus domain.
            if (_this.focusDomainReleased)
                return;
            if (!_this.shouldRiveHandleKeyEvent(event))
                return;
            if (event.key === "Tab" && _this.hasFocusNodes) {
                // Tab listeners are matched per phase (down/repeat/up), as in the editor, so
                // each event is offered on its own; one that isn't claimed traverses.
                if (_this.mainSm.focusState().hasFocus &&
                    _this.mainSm.keyInput(_keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.tab, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), true, event.repeat)) {
                    event.preventDefault();
                    return;
                }
                var forward = !event.shiftKey;
                var focusMoved = forward ? _this.mainSm.focusNext() : _this.mainSm.focusPrevious();
                var focusState = _this.mainSm.focusState();
                // focusMoved is false both at a Stop edge (focus stays put) and after walking off
                // the tree (focus cleared), so hasFocus discerns Stop edge from Rive releasing focus
                if (focusMoved || focusState.hasFocus) {
                    // A Rive node holds focus — keep trapping Tab inside Rive.
                    _this.focusSessionState = FocusSessionState.RiveFocused;
                    event.preventDefault();
                }
                else {
                    // No more traversable nodes — release Tab to the page.
                    if (document.activeElement !== _this.canvas &&
                        _this.isInFocusDomain(document.activeElement)) {
                        // The browser's default Tab starts from the focused element; from an overlay element,
                        // the nearest stop backward is the canvas itself. Start it from the
                        // canvas instead, so a Shift+Tab goes to the proper element before Rive.
                        _this.canvas.focus({ preventScroll: true });
                    }
                    _this.focusSessionState = FocusSessionState.NotFocused;
                    _this.focusDomainReleased = true;
                    _this.canvasHasFocus = false;
                }
                _this.syncOverlayListener();
                return;
            }
            // A semantic overlay widget (roving radio/tab group, slider, Enter/Space activation)
            // already acted on this key at its target, so don't act on it twice.
            if ((0,_semantics_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_1__.isKeyEventClaimed)(event)) {
                _this.claimedKeyCodes.add(event.code);
                return;
            }
            // A new unclaimed press: drop any claim whose keyup never arrived.
            _this.claimedKeyCodes.delete(event.code);
            var fromProxy = _this.textInputSessionActive && _this.inputProxy.owns(event.target);
            var expectsKeyboardInput = _this.mainSm.focusState().expectsKeyboardInput;
            // The focused node gets first refusal (a TextInput's caret, or a keyboard listener
            // on that key). Keys with no Rive equivalent map to null and aren't dispatched.
            var key = (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.keyboardEventToRiveKey)(event);
            var consumed = key !== null &&
                _this.mainSm.keyInput(key, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), true, event.repeat);
            // An arrow key with no consumed key input moves focus spatially. While a Rive node holds focus,
            // arrows never scroll the page
            if (!consumed && key !== null && isArrowKey(key) && !hasShortcutModifier(event)) {
                consumed =
                    _this.focusInDirection(key) || _this.mainSm.focusState().hasFocus;
            }
            if (isPrintable(event)) {
                // During a session the printable must reach the proxy: its input event is the
                // (IME- and dead-key-correct) text source, and C++ inserts nothing from keyInput.
                if (fromProxy)
                    return;
                // Session live but focus elsewhere in Rive: refocus the proxy so the default inserts there.
                if (_this.textInputSessionActive && _this.isInFocusDomain(event.target)) {
                    _this.inputProxy.focus();
                    return;
                }
                if (!_this.textInputSessionActive && expectsKeyboardInput) {
                    _this.mainSm.textInput(event.key);
                }
            }
            // Rive consumed it, or an unmodified editing key while typing (would scroll/submit).
            var typing = fromProxy || expectsKeyboardInput;
            if (consumed ||
                (typing && !hasShortcutModifier(event) && EDITING_NAV_CODES.has(event.code))) {
                event.preventDefault();
            }
        };
        this.onKeyUp = function (event) {
            _this.onInput();
            if (event.isComposing || event.keyCode === 229)
                return;
            if (_this.claimedKeyCodes.delete(event.code))
                return;
            if (_this.focusSessionState === FocusSessionState.NotFocused)
                return;
            var key = (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.keyboardEventToRiveKey)(event);
            if (key === null)
                return;
            _this.mainSm.keyInput(key, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), false, false);
        };
        this.canvas = canvas;
        this.onInput = onInput !== null && onInput !== void 0 ? onInput : (function () { });
        this.mainSm = stateMachine;
        this.hasFocusNodes = hasFocusNodes;
        this.getOverlayElement = getOverlayElement;
        this.focusDomainHost = (_b = canvas.parentElement) !== null && _b !== void 0 ? _b : document;
        canvas.addEventListener("focus", this.onCanvasFocus);
        canvas.addEventListener("blur", this.onCanvasBlur);
        canvas.addEventListener("keydown", this.onKeyDown);
        canvas.addEventListener("keyup", this.onKeyUp);
        this.focusDomainHost.addEventListener("focusin", this.onFocusDomainHostFocusIn);
        this.syncOverlayListener();
        this.inputProxy = new _textInputProxy__WEBPACK_IMPORTED_MODULE_2__.TextInputProxy({
            container: (_c = canvas.parentElement) !== null && _c !== void 0 ? _c : document.body,
            canvas: canvas,
            textInput: function (text) {
                _this.onInput();
                return _this.mainSm.textInput(text);
            },
            // Proxy keystrokes go through the same handlers as the canvas.
            onKeyDown: this.onKeyDown,
            onKeyUp: this.onKeyUp,
            onCopy: this.onCopy,
            onBlur: function (relatedTarget) { return _this.handleProxyBlur(relatedTarget); },
        });
    }
    KeyboardInteractions.prototype.isTextInputSessionActive = function () {
        return this.textInputSessionActive;
    };
    /** Session active and the proxy holds DOM focus. */
    KeyboardInteractions.prototype.isEditingHostFocused = function () {
        return this.textInputSessionActive && this.inputProxy.hasDomFocus();
    };
    /** @param focusProxy move DOM focus to the proxy; false leaves it where it is. */
    KeyboardInteractions.prototype.beginTextInputSession = function (focusProxy) {
        this.textInputSessionActive = true;
        this.focusSessionState = FocusSessionState.RiveFocused;
        if (focusProxy)
            this.inputProxy.focus();
    };
    /** @param fromBlur focus is already leaving; don't park it on the canvas. */
    KeyboardInteractions.prototype.endTextInputSession = function (fromBlur) {
        if (fromBlur === void 0) { fromBlur = false; }
        if (!this.textInputSessionActive)
            return;
        this.textInputSessionActive = false;
        this.inputProxy.endSession();
        if (fromBlur || !this.inputProxy.hasDomFocus())
            return;
        // Nothing took DOM focus from the proxy (e.g. semantics is off). Park it on the
        // canvas so keys keep reaching Rive; onCanvasFocus ignores focus from the input proxy.
        this.canvas.focus({ preventScroll: true });
    };
    /** Must run synchronously in the pointer gesture or mobile keyboards won't open. */
    KeyboardInteractions.prototype.summonForPointer = function () {
        if (this.textInputSessionActive)
            this.inputProxy.focus();
        else
            this.beginTextInputSession(true);
    };
    Object.defineProperty(KeyboardInteractions.prototype, "editingHost", {
        /** The text-input proxy, for the semantics layer to decorate while editing. */
        get: function () {
            return this.inputProxy;
        },
        enumerable: false,
        configurable: true
    });
    KeyboardInteractions.prototype.handleProxyBlur = function (relatedTarget) {
        this.onInput();
        // Teardown already in progress (endTextInputSession blurred the proxy).
        if (!this.textInputSessionActive)
            return;
        // Still in Rive or the document blurred: keep the session (pollFocusState tears down).
        if (this.blurStaysWithRive(relatedTarget))
            return;
        // Blurred out of Rive entirely: release C++ focus and end the session.
        this.mainSm.clearFocus();
        this.endTextInputSession(true);
        this.focusSessionState = FocusSessionState.NotFocused;
    };
    /**
     * Set the FocusSessionState. Useful for invoking a Rive "blur" without actually blurring from the <canvas>. This
     * helps put the DOM focus state on the canvas rather than the <body>, so the user doesn't lose the spot in page navigation
     *
     * @param state FocusSessionState enum
     */
    KeyboardInteractions.prototype.setFocusSessionState = function (state) {
        this.focusSessionState = state;
    };
    /**
     * Called by pollFocusState on the Rive instance when it observes hasFocus=true. Rive acquired
     * focus internally (e.g. via a listener action or state transition) without a DOM focus event,
     * so mark the session RiveFocused. This cannot resurrect a session that a DOM blur ended,
     * because onCanvasBlur clears Rive's focus alongside it.
     */
    KeyboardInteractions.prototype.notifyRiveFocused = function () {
        this.focusSessionState = FocusSessionState.RiveFocused;
    };
    /** Blur into the focus domain, or the whole document losing focus (tab/window switch). */
    KeyboardInteractions.prototype.blurStaysWithRive = function (relatedTarget) {
        return (this.isInFocusDomain(relatedTarget) ||
            (relatedTarget === null && !document.hasFocus()));
    };
    /** Arrow keys map to directional focus; anything else is not a focus move. */
    KeyboardInteractions.prototype.focusInDirection = function (key) {
        switch (key) {
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.left:
                return this.mainSm.focusLeft();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.right:
                return this.mainSm.focusRight();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.up:
                return this.mainSm.focusUp();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.down:
                return this.mainSm.focusDown();
            default:
                return false;
        }
    };
    /**
     * Determine if Rive should handle keyboard input. If session state is `NotFocused` - no.
     * DOM focus stays parked on the canvas after Rive releases focus internally, and that Tab
     * has to reach the page rather than re-enter the tree.
     *
     * Otherwise, the event still has to belong to Rive:
     * 1. If the current DOM focus is in Rive domain (canvas or semantic overlay)
     * 2. If the target for the key input is for the semantic overlay, or the canvas
     */
    KeyboardInteractions.prototype.shouldRiveHandleKeyEvent = function (event) {
        if (this.focusSessionState === FocusSessionState.NotFocused)
            return false;
        var inFocusDomain = this.isInFocusDomain(document.activeElement) ||
            this.isInOverlay(event.target);
        var eventOnCanvas = event.target === this.canvas;
        return inFocusDomain || this.canvasHasFocus || eventOnCanvas;
    };
    /** DOM that counts as inside Rive for focus: canvas, overlay subtree, text-input proxy. */
    KeyboardInteractions.prototype.isInFocusDomain = function (target) {
        if (target === this.canvas)
            return true;
        if (this.inputProxy.owns(target))
            return true;
        return this.isInOverlay(target);
    };
    /** Overlay only (excludes the canvas) — the accessibility overlay subtree. */
    KeyboardInteractions.prototype.isInOverlay = function (target) {
        var _a, _b, _c;
        if (!(target instanceof Node))
            return false;
        return (_c = (_b = (_a = this.getOverlayElement) === null || _a === void 0 ? void 0 : _a.call(this)) === null || _b === void 0 ? void 0 : _b.contains(target)) !== null && _c !== void 0 ? _c : false;
    };
    KeyboardInteractions.prototype.syncOverlayListener = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var nextOverlayElement = (_b = (_a = this.getOverlayElement) === null || _a === void 0 ? void 0 : _a.call(this)) !== null && _b !== void 0 ? _b : null;
        if (nextOverlayElement === this.currentOverlayElement)
            return;
        (_c = this.currentOverlayElement) === null || _c === void 0 ? void 0 : _c.removeEventListener("focusin", this.onOverlayFocusIn);
        (_d = this.currentOverlayElement) === null || _d === void 0 ? void 0 : _d.removeEventListener("keydown", this.onKeyDown);
        (_e = this.currentOverlayElement) === null || _e === void 0 ? void 0 : _e.removeEventListener("keyup", this.onKeyUp);
        this.currentOverlayElement = nextOverlayElement;
        (_f = this.currentOverlayElement) === null || _f === void 0 ? void 0 : _f.addEventListener("focusin", this.onOverlayFocusIn);
        // Bubble phase, so a semantic widget's own key handler runs first and can claim
        // the key via claimKeyEvent (see onKeyDown).
        (_g = this.currentOverlayElement) === null || _g === void 0 ? void 0 : _g.addEventListener("keydown", this.onKeyDown);
        (_h = this.currentOverlayElement) === null || _h === void 0 ? void 0 : _h.addEventListener("keyup", this.onKeyUp);
    };
    /**
     * Whether the canvas currently matches :focus-visible — the browser's heuristic for keyboard-
     * (vs pointer-) driven focus. For older browser versions that don't support this selector, return false
     * so that we don't incorrectly assume pointer vs keyboard focus. Next tab would enter the focus tree in those edge cases.
     */
    KeyboardInteractions.prototype.isKeyboardDrivenFocus = function () {
        try {
            return this.canvas.matches(":focus-visible");
        }
        catch (_a) {
            return false;
        }
    };
    KeyboardInteractions.prototype.cameFromBeforeCanvas = function (from) {
        if (!from)
            return true;
        var position = this.canvas.compareDocumentPosition(from);
        if (position & Node.DOCUMENT_POSITION_PRECEDING)
            return true;
        if (position & Node.DOCUMENT_POSITION_FOLLOWING)
            return false;
        return true;
    };
    KeyboardInteractions.prototype.cleanup = function () {
        var _a, _b, _c;
        this.canvas.removeEventListener("focus", this.onCanvasFocus);
        this.canvas.removeEventListener("blur", this.onCanvasBlur);
        this.canvas.removeEventListener("keydown", this.onKeyDown);
        this.canvas.removeEventListener("keyup", this.onKeyUp);
        this.claimedKeyCodes.clear();
        this.focusDomainHost.removeEventListener("focusin", this.onFocusDomainHostFocusIn);
        (_a = this.currentOverlayElement) === null || _a === void 0 ? void 0 : _a.removeEventListener("focusin", this.onOverlayFocusIn);
        (_b = this.currentOverlayElement) === null || _b === void 0 ? void 0 : _b.removeEventListener("keydown", this.onKeyDown);
        (_c = this.currentOverlayElement) === null || _c === void 0 ? void 0 : _c.removeEventListener("keyup", this.onKeyUp);
        // Removing a focused element drops focus to <body> with no blur; park on the canvas.
        if (this.inputProxy.hasDomFocus()) {
            this.canvas.focus({ preventScroll: true });
        }
        this.inputProxy.cleanup();
        this.textInputSessionActive = false;
    };
    return KeyboardInteractions;
}());



/***/ }),
/* 17 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Key: () => (/* binding */ Key),
/* harmony export */   KeyModifiers: () => (/* binding */ KeyModifiers),
/* harmony export */   keyboardEventToRiveKey: () => (/* binding */ keyboardEventToRiveKey),
/* harmony export */   modifiersFromEvent: () => (/* binding */ modifiersFromEvent)
/* harmony export */ });
/*
 * Maps DOM keyboard events to the GLFW-style key codes and modifier bitmask
 * that StateMachineInstance.keyInput() expects. Values mirror `enum class Key`
 * and `enum class KeyModifiers` in rive-runtime focusable.hpp;
 * they are stable GLFW codes, so they live here as constants instead of an
 * embind enum.
 */
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var Key = {
    space: 32,
    apostrophe: 39, // '
    comma: 44, // ,
    minus: 45, // -
    period: 46, // .
    slash: 47, // /
    key0: 48,
    key1: 49,
    key2: 50,
    key3: 51,
    key4: 52,
    key5: 53,
    key6: 54,
    key7: 55,
    key8: 56,
    key9: 57,
    semicolon: 59, // ;
    equal: 61, // =
    a: 65,
    b: 66,
    c: 67,
    d: 68,
    e: 69,
    f: 70,
    g: 71,
    h: 72,
    i: 73,
    j: 74,
    k: 75,
    l: 76,
    m: 77,
    n: 78,
    o: 79,
    p: 80,
    q: 81,
    r: 82,
    s: 83,
    t: 84,
    u: 85,
    v: 86,
    w: 87,
    x: 88,
    y: 89,
    z: 90,
    leftBracket: 91, // [
    backslash: 92, // \
    rightBracket: 93, // ]
    graveAccent: 96, // `
    world1: 161, // non-US #1
    world2: 162, // non-US #2
    escape: 256,
    enter: 257,
    tab: 258,
    backspace: 259,
    insert: 260,
    deleteKey: 261,
    right: 262,
    left: 263,
    down: 264,
    up: 265,
    pageUp: 266,
    pageDown: 267,
    home: 268,
    end: 269,
    capsLock: 280,
    scrollLock: 281,
    numLock: 282,
    printScreen: 283,
    pause: 284,
    f1: 290,
    f2: 291,
    f3: 292,
    f4: 293,
    f5: 294,
    f6: 295,
    f7: 296,
    f8: 297,
    f9: 298,
    f10: 299,
    f11: 300,
    f12: 301,
    f13: 302,
    f14: 303,
    f15: 304,
    f16: 305,
    f17: 306,
    f18: 307,
    f19: 308,
    f20: 309,
    f21: 310,
    f22: 311,
    f23: 312,
    f24: 313,
    f25: 314,
    kp0: 320,
    kp1: 321,
    kp2: 322,
    kp3: 323,
    kp4: 324,
    kp5: 325,
    kp6: 326,
    kp7: 327,
    kp8: 328,
    kp9: 329,
    kpDecimal: 330,
    kpDivide: 331,
    kpMultiply: 332,
    kpSubtract: 333,
    kpAdd: 334,
    kpEnter: 335,
    kpEqual: 336,
    leftShift: 340,
    leftControl: 341,
    leftAlt: 342,
    leftSuper: 343,
    rightShift: 344,
    rightControl: 345,
    rightAlt: 346,
    rightSuper: 347,
    menu: 348,
};
var KeyModifiers = {
    none: 0,
    shift: 1 << 0,
    ctrl: 1 << 1,
    alt: 1 << 2,
    meta: 1 << 3,
};
// Physical key (KeyboardEvent.code) to Rive key, by US-QWERTY position.
var CODE_TO_KEY = {
    // Modifiers are keys too (the editor sends them), and are also in the bitmask.
    ShiftLeft: Key.leftShift,
    ShiftRight: Key.rightShift,
    ControlLeft: Key.leftControl,
    ControlRight: Key.rightControl,
    AltLeft: Key.leftAlt,
    AltRight: Key.rightAlt,
    MetaLeft: Key.leftSuper,
    MetaRight: Key.rightSuper,
    KeyA: Key.a,
    KeyB: Key.b,
    KeyC: Key.c,
    KeyD: Key.d,
    KeyE: Key.e,
    KeyF: Key.f,
    KeyG: Key.g,
    KeyH: Key.h,
    KeyI: Key.i,
    KeyJ: Key.j,
    KeyK: Key.k,
    KeyL: Key.l,
    KeyM: Key.m,
    KeyN: Key.n,
    KeyO: Key.o,
    KeyP: Key.p,
    KeyQ: Key.q,
    KeyR: Key.r,
    KeyS: Key.s,
    KeyT: Key.t,
    KeyU: Key.u,
    KeyV: Key.v,
    KeyW: Key.w,
    KeyX: Key.x,
    KeyY: Key.y,
    KeyZ: Key.z,
    Digit0: Key.key0,
    Digit1: Key.key1,
    Digit2: Key.key2,
    Digit3: Key.key3,
    Digit4: Key.key4,
    Digit5: Key.key5,
    Digit6: Key.key6,
    Digit7: Key.key7,
    Digit8: Key.key8,
    Digit9: Key.key9,
    Numpad0: Key.kp0,
    Numpad1: Key.kp1,
    Numpad2: Key.kp2,
    Numpad3: Key.kp3,
    Numpad4: Key.kp4,
    Numpad5: Key.kp5,
    Numpad6: Key.kp6,
    Numpad7: Key.kp7,
    Numpad8: Key.kp8,
    Numpad9: Key.kp9,
    NumpadDecimal: Key.kpDecimal,
    NumpadDivide: Key.kpDivide,
    NumpadMultiply: Key.kpMultiply,
    NumpadSubtract: Key.kpSubtract,
    NumpadAdd: Key.kpAdd,
    NumpadEnter: Key.kpEnter,
    NumpadEqual: Key.kpEqual,
    Minus: Key.minus,
    Equal: Key.equal,
    BracketLeft: Key.leftBracket,
    BracketRight: Key.rightBracket,
    Backslash: Key.backslash,
    Semicolon: Key.semicolon,
    Quote: Key.apostrophe,
    Backquote: Key.graveAccent,
    Comma: Key.comma,
    Period: Key.period,
    Slash: Key.slash,
    IntlBackslash: Key.world1,
    IntlRo: Key.world2,
    Space: Key.space,
    Enter: Key.enter,
    Tab: Key.tab,
    Backspace: Key.backspace,
    Insert: Key.insert,
    Delete: Key.deleteKey,
    Escape: Key.escape,
    ArrowRight: Key.right,
    ArrowLeft: Key.left,
    ArrowDown: Key.down,
    ArrowUp: Key.up,
    PageUp: Key.pageUp,
    PageDown: Key.pageDown,
    Home: Key.home,
    End: Key.end,
    CapsLock: Key.capsLock,
    ScrollLock: Key.scrollLock,
    NumLock: Key.numLock,
    PrintScreen: Key.printScreen,
    Pause: Key.pause,
    ContextMenu: Key.menu,
    F1: Key.f1,
    F2: Key.f2,
    F3: Key.f3,
    F4: Key.f4,
    F5: Key.f5,
    F6: Key.f6,
    F7: Key.f7,
    F8: Key.f8,
    F9: Key.f9,
    F10: Key.f10,
    F11: Key.f11,
    F12: Key.f12,
    F13: Key.f13,
    F14: Key.f14,
    F15: Key.f15,
    F16: Key.f16,
    F17: Key.f17,
    F18: Key.f18,
    F19: Key.f19,
    F20: Key.f20,
    F21: Key.f21,
    F22: Key.f22,
    F23: Key.f23,
    F24: Key.f24,
    F25: Key.f25,
};
// Unshifted characters (event.key, lowercased) that name a Rive key.
var CHAR_TO_KEY = (function () {
    var map = {
        " ": Key.space,
        "'": Key.apostrophe,
        ",": Key.comma,
        "-": Key.minus,
        ".": Key.period,
        "/": Key.slash,
        ";": Key.semicolon,
        "=": Key.equal,
        "[": Key.leftBracket,
        "\\": Key.backslash,
        "]": Key.rightBracket,
        "`": Key.graveAccent,
    };
    for (var c = 0; c < 26; c++)
        map[String.fromCharCode(97 + c)] = Key.a + c;
    for (var d = 0; d <= 9; d++)
        map[String(d)] = Key.key0 + d;
    return map;
})();
// Non-printable event.key values; each shares its name with its code.
var NAMED_KEYS = new Set(__spreadArray([
    "Enter",
    "Tab",
    "Backspace",
    "Insert",
    "Delete",
    "Escape",
    "ArrowRight",
    "ArrowLeft",
    "ArrowDown",
    "ArrowUp",
    "PageUp",
    "PageDown",
    "Home",
    "End",
    "CapsLock",
    "ScrollLock",
    "NumLock",
    "PrintScreen",
    "Pause",
    "ContextMenu"
], Array.from({ length: 25 }, function (_, i) { return "F".concat(i + 1); }), true));
/**
 * Maps a KeyboardEvent to a Rive key, or null if Rive has no equivalent.
 *
 * Resolves the logical key: what the user's layout labels the key, ignoring
 * Shift, so a listener on "A" fires on AZERTY's A too. `event.key` is preferred;
 * `event.code` is the fallback when `key` isn't a plain unshifted character
 * (shifted symbols, Option/AltGr output, non-Latin letters, dead keys).
 * Digit-row and numpad keys skip the character lookup so AZERTY's digit row
 * still reports digits and numpad digits stay distinct from the digit row.
 */
function keyboardEventToRiveKey(event) {
    var _a, _b;
    var code = event.code, key = event.key;
    if (NAMED_KEYS.has(key)) {
        // NumpadEnter reports key "Enter"; keep it distinct.
        return code === "NumpadEnter" ? Key.kpEnter : (_a = CODE_TO_KEY[key]) !== null && _a !== void 0 ? _a : null;
    }
    if (!code.startsWith("Digit") && !code.startsWith("Numpad") && key) {
        var fromChar = CHAR_TO_KEY[key.toLowerCase()];
        if (fromChar !== undefined)
            return fromChar;
    }
    return (_b = CODE_TO_KEY[code]) !== null && _b !== void 0 ? _b : null;
}
function modifiersFromEvent(event) {
    var modifiers = KeyModifiers.none;
    if (event.shiftKey)
        modifiers |= KeyModifiers.shift;
    if (event.ctrlKey)
        modifiers |= KeyModifiers.ctrl;
    if (event.altKey)
        modifiers |= KeyModifiers.alt;
    if (event.metaKey)
        modifiers |= KeyModifiers.meta;
    return modifiers;
}


/***/ }),
/* 18 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextInputProxy: () => (/* binding */ TextInputProxy)
/* harmony export */ });
/* harmony import */ var _canvasOffset__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(12);

// 16px: the smallest font size at which iOS Safari doesn't zoom on focus
var FONT_SIZE_PX = 16;
/** Capture-critical attributes decorate() must not touch. */
var PROTECTED_ATTRS = new Set([
    "type",
    "value",
    "style",
    "tabindex",
    "autocapitalize",
    "autocomplete",
    "autocorrect",
    "spellcheck",
]);
/**
 * Invisible per-instance <input> capturing IME/dead-key/paste text; focusable inside a
 * gesture to raise mobile keyboards. Always empty: C++ owns value and caret. Decorated
 * for AT only while it holds DOM focus.
 */
var TextInputProxy = /** @class */ (function () {
    function TextInputProxy(params) {
        var _this = this;
        // True between compositionstart/compositionend; we never commit mid-composition.
        this.composing = false;
        // Names set by decorate(), removed by resetDecoration().
        this.decoratedKeys = new Set();
        // Last written left/top, to skip no-op style writes.
        this.lastLeft = NaN;
        this.lastTop = NaN;
        /** Re-sync before input: the canvas may have scrolled since the session began. */
        this.reposition = function () { return _this.positionOverCanvas(); };
        this.onCompositionStart = function () {
            _this.composing = true;
        };
        this.onCompositionEnd = function () {
            _this.composing = false;
            // The composed text is now committed in element.value; forward it here. A
            // trailing `input` event (order varies by browser) then sees an empty field.
            _this.commit();
        };
        this.onInput = function () {
            if (_this.composing)
                return;
            _this.commit();
        };
        // An <input type=text> strips line breaks from its value, so forward the clipboard
        // text directly. Core's single-line fields strip them themselves.
        this.onPaste = function (event) {
            var _a;
            var text = (_a = event.clipboardData) === null || _a === void 0 ? void 0 : _a.getData("text/plain");
            if (!text)
                return;
            event.preventDefault();
            _this.params.textInput(text.replace(/\r\n?/g, "\n"));
        };
        this.onBlur = function (event) {
            _this.params.onBlur(event.relatedTarget);
        };
        this.params = params;
        this.element = this.createElement();
        this.positionOverCanvas();
        // Order vs. the overlay is unspecified; fine, Tab release starts from the canvas.
        this.params.container.appendChild(this.element);
    }
    // Registered first so it runs before the key handler inserts or moves the caret.
    TextInputProxy.prototype.listeners = function () {
        return [
            ["keydown", this.reposition],
            ["beforeinput", this.reposition],
            ["keydown", this.params.onKeyDown],
            ["keyup", this.params.onKeyUp],
            ["input", this.onInput],
            ["compositionstart", this.onCompositionStart],
            ["compositionend", this.onCompositionEnd],
            ["paste", this.onPaste],
            ["copy", this.params.onCopy],
            ["blur", this.onBlur],
        ];
    };
    TextInputProxy.prototype.createElement = function () {
        var el = document.createElement("input");
        el.type = "text";
        // Focusable but never in native tab order (Rive drives traversal synthetically),
        // and invisible without display:none (which would forbid focus).
        el.tabIndex = -1;
        el.setAttribute("aria-hidden", "true");
        // Always empty, so autocapitalize/autocorrect would misfire.
        el.setAttribute("autocapitalize", "off");
        el.setAttribute("autocomplete", "off");
        el.setAttribute("autocorrect", "off");
        el.spellcheck = false;
        // Over the canvas (not display:none) so iOS doesn't scroll-jump on keyboard open.
        // font-size must stay 16px or iOS Safari zooms on focus.
        el.style.cssText =
            "position:absolute;width:1px;height:1px;padding:0;margin:0;border:0;" +
                "outline:none;opacity:0;background:transparent;color:transparent;" +
                "caret-color:transparent;overflow:hidden;resize:none;z-index:0;" +
                // Focused programmatically only; must not swallow clicks
                "pointer-events:none;" +
                "font-size:".concat(FONT_SIZE_PX, "px;line-height:1;");
        for (var _i = 0, _a = this.listeners(); _i < _a.length; _i++) {
            var _b = _a[_i], type = _b[0], listener = _b[1];
            el.addEventListener(type, listener);
        }
        return el;
    };
    TextInputProxy.prototype.positionOverCanvas = function () {
        // Track the canvas (browsers scroll to the caret); clamp on-screen, one caret line box
        // (FONT_SIZE_PX) from the far edges, or the root scrolls to reveal it.
        var _a = (0,_canvasOffset__WEBPACK_IMPORTED_MODULE_0__.canvasOffset)(this.params.canvas), top = _a.top, left = _a.left;
        if (window.innerHeight > 0) {
            var r = this.params.canvas.getBoundingClientRect();
            top += clamp(r.top, 0, window.innerHeight - FONT_SIZE_PX) - r.top;
            left += clamp(r.left, 0, window.innerWidth - FONT_SIZE_PX) - r.left;
        }
        if (left !== this.lastLeft) {
            this.element.style.left = "".concat(left, "px");
            this.lastLeft = left;
        }
        if (top !== this.lastTop) {
            this.element.style.top = "".concat(top, "px");
            this.lastTop = top;
        }
    };
    /**
     * Forward the field's text to Rive and clear it.
     *
     * TODO: iOS won't autorepeat Backspace in an empty field (needs a text mirror).
     * */
    TextInputProxy.prototype.commit = function () {
        var text = this.element.value;
        if (!text)
            return;
        this.element.value = "";
        this.params.textInput(text);
    };
    /** Clear any transient value and decoration. Does not blur the element. */
    TextInputProxy.prototype.endSession = function () {
        this.element.value = "";
        // Browsers fire compositionend on blur, but a stuck flag would drop every
        // keystroke of the next session.
        this.composing = false;
        // Also covers blur-out, which bypasses the overlay.
        this.resetDecoration();
    };
    /** Must be called synchronously inside a gesture on iOS to raise the keyboard. */
    TextInputProxy.prototype.focus = function () {
        // Reposition first: iOS scrolls the focused input into view when the keyboard opens.
        this.positionOverCanvas();
        this.element.focus({ preventScroll: true });
    };
    TextInputProxy.prototype.hasDomFocus = function () {
        return document.activeElement === this.element;
    };
    TextInputProxy.prototype.owns = function (target) {
        return target === this.element;
    };
    /** See EditingHost.decorate. */
    TextInputProxy.prototype.decorate = function (attrs) {
        // aria-hidden outranks every attribute set below, so it must come off before this
        // element can stand in as the accessible element for the focused node.
        this.element.removeAttribute("aria-hidden");
        for (var _i = 0, _a = Object.entries(attrs); _i < _a.length; _i++) {
            var _b = _a[_i], name_1 = _b[0], value = _b[1];
            // Never override capture attrs.
            if (PROTECTED_ATTRS.has(name_1.toLowerCase()))
                continue;
            if (value === null) {
                this.element.removeAttribute(name_1);
                this.decoratedKeys.delete(name_1);
            }
            else {
                // Skip no-op writes: setting an attribute to the value it already has still
                // emits a mutation, and assistive tech is focused on this element mid-edit.
                if (this.element.getAttribute(name_1) !== value) {
                    this.element.setAttribute(name_1, value);
                }
                this.decoratedKeys.add(name_1);
            }
        }
    };
    /**
     * type=password for obscured fields so AT doesn't echo keys.
     * TODO: source "type" from Core, not semantics.
     */
    TextInputProxy.prototype.setSecure = function (secure) {
        var type = secure ? "password" : "text";
        if (this.element.type !== type)
            this.element.type = type;
    };
    /** Drop all decoration and return to the AT-invisible baseline. */
    TextInputProxy.prototype.resetDecoration = function () {
        var _this = this;
        this.setSecure(false);
        this.decoratedKeys.forEach(function (name) { return _this.element.removeAttribute(name); });
        this.decoratedKeys.clear();
        this.element.setAttribute("aria-hidden", "true");
    };
    TextInputProxy.prototype.cleanup = function () {
        for (var _i = 0, _a = this.listeners(); _i < _a.length; _i++) {
            var _b = _a[_i], type = _b[0], listener = _b[1];
            this.element.removeEventListener(type, listener);
        }
        this.element.remove();
    };
    return TextInputProxy;
}());

function clamp(v, min, max) {
    return Math.min(Math.max(v, min), Math.max(min, max));
}


/***/ }),
/* 19 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GamepadInteractions: () => (/* binding */ GamepadInteractions)
/* harmony export */ });
/* harmony import */ var _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(20);

// Standard mapping: 17 buttons, 4 stick axes, plus triggers mirrored onto axes 4/5.
var STANDARD_BUTTON_COUNT = 17;
var STANDARD_STICK_AXIS_COUNT = 4;
var LEFT_TRIGGER_BUTTON = 6;
var RIGHT_TRIGGER_BUTTON = 7;
// Consecutive rejected batches before giving up on a state machine.
var MAX_SUBMIT_FAILURES = 3;
function zeros(n) {
    var out = [];
    for (var i = 0; i < n; i++) {
        out.push(0);
    }
    return out;
}
function restState(pad) {
    return {
        deviceId: pad.deviceId,
        mapping: pad.mapping,
        buttons: zeros(pad.buttons.length),
        axes: zeros(pad.axes.length),
    };
}
function readNavigatorGamepads() {
    if (typeof navigator === "undefined" || !navigator.getGamepads) {
        return [];
    }
    try {
        return Array.prototype.slice.call(navigator.getGamepads());
    }
    catch (_a) {
        // Permissions-Policy or insecure-origin SecurityError.
        return [];
    }
}
function readButtons(pad, count) {
    var buttons = [];
    for (var i = 0; i < count; i++) {
        buttons.push(pad.buttons[i] ? pad.buttons[i].value : 0);
    }
    return buttons;
}
function toPadState(deviceId, pad) {
    var _a;
    if (pad.mapping !== "standard") {
        // Unknown layout: sent as reported, up to the core's caps.
        return {
            deviceId: deviceId,
            mapping: _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadMappingKind.Unknown,
            buttons: readButtons(pad, Math.min(pad.buttons.length, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GAMEPAD_MAX_BUTTONS)),
            axes: pad.axes.slice(0, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GAMEPAD_MAX_AXES),
        };
    }
    var buttons = readButtons(pad, STANDARD_BUTTON_COUNT);
    var axes = [];
    for (var i = 0; i < STANDARD_STICK_AXIS_COUNT; i++) {
        axes.push((_a = pad.axes[i]) !== null && _a !== void 0 ? _a : 0);
    }
    axes.push(buttons[LEFT_TRIGGER_BUTTON], buttons[RIGHT_TRIGGER_BUTTON]);
    return { deviceId: deviceId, mapping: _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadMappingKind.Standard, buttons: buttons, axes: axes };
}
/**
 * Page-wide gamepad reader shared by every Rive instance: one `getGamepads()` per frame,
 * device ids allocated once (monotonic from 1, never reused), and a single window listener.
 */
var GamepadSource = /** @class */ (function () {
    function GamepadSource() {
        var _this = this;
        // One per subscribed instance; the window listener lives while any remain.
        this.connectListeners = new Set();
        this.hasPads = false;
        this.nextDeviceId = 1;
        this.slots = {};
        this.cachedTime = NaN;
        this.cached = [];
        this.onConnected = function () {
            _this.hasPads = true;
            _this.connectListeners.forEach(function (listener) { return listener(); });
        };
    }
    GamepadSource.prototype.subscribe = function (onConnected) {
        this.connectListeners.add(onConnected);
        if (this.connectListeners.size > 1 || typeof window === "undefined") {
            return;
        }
        window.addEventListener("gamepadconnected", this.onConnected);
        // The event doesn't re-fire for pads exposed before we started listening.
        this.hasPads = readNavigatorGamepads().some(function (pad) { return !!pad; });
    };
    GamepadSource.prototype.unsubscribe = function (onConnected) {
        this.connectListeners.delete(onConnected);
        if (this.connectListeners.size > 0 || typeof window === "undefined") {
            return;
        }
        window.removeEventListener("gamepadconnected", this.onConnected);
        this.hasPads = false;
        this.cachedTime = NaN;
        this.cached = [];
    };
    Object.defineProperty(GamepadSource.prototype, "hasConnectedPads", {
        /** A pad was connected at the last read, or has connected since. */
        get: function () {
            return this.hasPads;
        },
        enumerable: false,
        configurable: true
    });
    /** Current pads; cached per rAF timestamp so instances share one read. */
    GamepadSource.prototype.read = function (time) {
        if (!this.hasPads) {
            return [];
        }
        if (time === this.cachedTime) {
            return this.cached;
        }
        var pads = [];
        // Rebuilt each read so emptied slots drop out.
        var slots = {};
        var gamepads = readNavigatorGamepads();
        for (var i = 0; i < gamepads.length; i++) {
            var pad = gamepads[i];
            if (!pad || !pad.connected) {
                continue;
            }
            var prev = this.slots[pad.index];
            var slot = prev && prev.id === pad.id
                ? prev
                : { deviceId: this.nextDeviceId++, id: pad.id };
            slots[pad.index] = slot;
            pads.push(toPadState(slot.deviceId, pad));
        }
        this.slots = slots;
        this.hasPads = pads.length > 0;
        this.cachedTime = time;
        this.cached = pads;
        return pads;
    };
    return GamepadSource;
}());
var gamepadSource = new GamepadSource();
/**
 * Per-Rive-instance gamepad bridge driving a single state machine. Tracks what that state
 * machine has been sent and submits only the difference, so after a pause it catches up
 * without duplicate connected events.
 */
var GamepadInteractions = /** @class */ (function () {
    function GamepadInteractions(params) {
        this.params = params;
        this.encoder = new _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadBatchEncoder();
        // deviceId -> values last sent to `stateMachine`.
        this.lastSentPads = new Map();
        this.submitFailures = 0;
        gamepadSource.subscribe(params.onPadConnected);
    }
    Object.defineProperty(GamepadInteractions.prototype, "isPolling", {
        /** Whether pads need reading each frame: one is connected, or one still has to be disconnected. */
        get: function () {
            return (this.submitFailures < MAX_SUBMIT_FAILURES &&
                (gamepadSource.hasConnectedPads || this.lastSentPads.size > 0));
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Poll, diff and submit one batch. Call once per frame before advancing.
     * @returns true when a batch was sent to the state machine
     */
    GamepadInteractions.prototype.handleGamepadInputs = function (time, stateMachine) {
        if (!stateMachine) {
            return false;
        }
        if (stateMachine !== this.stateMachine) {
            // A new state machine knows no devices yet; resend connected records.
            this.stateMachine = stateMachine;
            this.lastSentPads.clear();
            this.submitFailures = 0;
        }
        if (!this.isPolling) {
            return false;
        }
        var pads = gamepadSource.read(time);
        if (this.params.requireFocus && !this.params.isFocusWithin()) {
            // Keep devices connected but release everything they hold.
            pads = pads.map(restState);
        }
        this.encoder.begin();
        this.encodeDiff(pads);
        if (this.encoder.isEmpty) {
            return false;
        }
        if (stateMachine.submitGamepadsFromBuffer(this.encoder.end())) {
            this.submitFailures = 0;
            return true;
        }
        // The core stops at the first bad record, so resend connected records next
        // frame rather than updates for devices it may never have seen.
        this.lastSentPads.clear();
        if (++this.submitFailures >= MAX_SUBMIT_FAILURES) {
            console.error("[Rive] Gamepad input was rejected by the state machine " +
                "".concat(MAX_SUBMIT_FAILURES, " times in a row; gamepad input is disabled for it."));
        }
        return false;
    };
    GamepadInteractions.prototype.dispose = function () {
        this.stateMachine = undefined;
        this.lastSentPads.clear();
        gamepadSource.unsubscribe(this.params.onPadConnected);
    };
    /** Writes records that bring `lastSentPads` up to `pads`, updating it as it goes. */
    GamepadInteractions.prototype.encodeDiff = function (pads) {
        var _this = this;
        var present = {};
        for (var i = 0; i < pads.length; i++) {
            var pad = pads[i];
            present[pad.deviceId] = true;
            var prev = this.lastSentPads.get(pad.deviceId);
            if (!prev) {
                // Connect at rest so inputs already held fire as updates.
                prev = restState(pad);
                this.encoder.connected(pad.deviceId, pad.mapping, prev.buttons, prev.axes);
                this.lastSentPads.set(pad.deviceId, prev);
            }
            this.encodeChanges(pad.deviceId, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadChangeKind.Button, prev.buttons, pad.buttons);
            this.encodeChanges(pad.deviceId, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadChangeKind.Axis, prev.axes, pad.axes);
        }
        this.lastSentPads.forEach(function (_, deviceId) {
            if (!present[deviceId]) {
                _this.encoder.disconnected(deviceId);
                _this.lastSentPads.delete(deviceId);
            }
        });
    };
    GamepadInteractions.prototype.encodeChanges = function (deviceId, kind, prev, next) {
        for (var i = 0; i < next.length; i++) {
            var value = next[i];
            if (value !== prev[i]) {
                this.encoder.update(deviceId, kind, i, value);
                prev[i] = value;
            }
        }
    };
    return GamepadInteractions;
}());



/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GAMEPAD_BATCH_VERSION: () => (/* binding */ GAMEPAD_BATCH_VERSION),
/* harmony export */   GAMEPAD_MAX_AXES: () => (/* binding */ GAMEPAD_MAX_AXES),
/* harmony export */   GAMEPAD_MAX_BUTTONS: () => (/* binding */ GAMEPAD_MAX_BUTTONS),
/* harmony export */   GamepadBatchEncoder: () => (/* binding */ GamepadBatchEncoder),
/* harmony export */   GamepadChangeKind: () => (/* binding */ GamepadChangeKind),
/* harmony export */   GamepadMappingKind: () => (/* binding */ GamepadMappingKind),
/* harmony export */   GamepadRecordType: () => (/* binding */ GamepadRecordType)
/* harmony export */ });
/** Must match `rive::kGamepadBatchWireVersion` (runtime/include/rive/input/gamepad_batch.hpp). */
var GAMEPAD_BATCH_VERSION = 2;
var GAMEPAD_MAX_BUTTONS = 32;
var GAMEPAD_MAX_AXES = 16;
// Byte sizes of the wire fields/records.
var VERSION_SIZE = 4; // u32
var VALUE_SIZE = 4; // f32 button/axis value
// type(1) + deviceId(4) + mapping(1) + nButtons(1) + nAxes(1) + padding(1); values follow
var CONNECTED_HEADER_SIZE = 9;
// type(1) + deviceId(4) + nChanges(1) + kind(1) + index(1) + value(4)
// Always 12B because we send one change per event, but we could revisit to send larger updates.
var UPDATE_RECORD_SIZE = 12;
// type(1) + deviceId(4)
var DISCONNECTED_RECORD_SIZE = 5;
/** C++ `rive::GamepadRecordType`. */
var GamepadRecordType;
(function (GamepadRecordType) {
    GamepadRecordType[GamepadRecordType["Connected"] = 0] = "Connected";
    GamepadRecordType[GamepadRecordType["Update"] = 1] = "Update";
    GamepadRecordType[GamepadRecordType["Disconnected"] = 2] = "Disconnected";
})(GamepadRecordType || (GamepadRecordType = {}));
/** C++ `rive::GamepadInputChangeKind`. */
var GamepadChangeKind;
(function (GamepadChangeKind) {
    GamepadChangeKind[GamepadChangeKind["Button"] = 0] = "Button";
    GamepadChangeKind[GamepadChangeKind["Axis"] = 1] = "Axis";
})(GamepadChangeKind || (GamepadChangeKind = {}));
/** C++ `rive::GamepadMappingKind`. */
var GamepadMappingKind;
(function (GamepadMappingKind) {
    GamepadMappingKind[GamepadMappingKind["Standard"] = 0] = "Standard";
    GamepadMappingKind[GamepadMappingKind["Unknown"] = 1] = "Unknown";
})(GamepadMappingKind || (GamepadMappingKind = {}));
/**
 * Builds buffer to send to the state machine for gamepad input connection/updates/disconnect.
 *
 * Each `update` record carries a single change: the core
 * applies and dispatches records in order, so N single-change records in one batch behave like
 * N separate submits.
 *
 * `end()` returns a view into a reused scratch buffer, valid until the next `begin()`.
 */
var GamepadBatchEncoder = /** @class */ (function () {
    function GamepadBatchEncoder(initialCapacity) {
        if (initialCapacity === void 0) { initialCapacity = 256; }
        this.offset = 0;
        this.buffer = new ArrayBuffer(initialCapacity);
        this.view = new DataView(this.buffer);
        this.bytes = new Uint8Array(this.buffer);
    }
    GamepadBatchEncoder.prototype.begin = function () {
        this.offset = 0;
        this.ensure(VERSION_SIZE);
        this.writeU32(GAMEPAD_BATCH_VERSION);
    };
    Object.defineProperty(GamepadBatchEncoder.prototype, "isEmpty", {
        /** True when no records were written since `begin()`. */
        get: function () {
            return this.offset <= VERSION_SIZE;
        },
        enumerable: false,
        configurable: true
    });
    /** Set up buffer size/initialized values for a connected device */
    GamepadBatchEncoder.prototype.connected = function (deviceId, mapping, buttonValues, axes) {
        var nButtons = Math.min(buttonValues.length, GAMEPAD_MAX_BUTTONS);
        var nAxes = Math.min(axes.length, GAMEPAD_MAX_AXES);
        this.ensure(CONNECTED_HEADER_SIZE + (nButtons + nAxes) * VALUE_SIZE);
        this.writeU8(GamepadRecordType.Connected);
        this.writeI32(deviceId);
        this.writeU8(mapping);
        this.writeU8(nButtons);
        this.writeU8(nAxes);
        this.writeU8(0); // padding
        for (var i = 0; i < nButtons; i++) {
            this.writeF32(buttonValues[i]);
        }
        for (var i = 0; i < nAxes; i++) {
            this.writeF32(axes[i]);
        }
    };
    /**  */
    GamepadBatchEncoder.prototype.update = function (deviceId, kind, index, value) {
        this.ensure(UPDATE_RECORD_SIZE);
        this.writeU8(GamepadRecordType.Update);
        this.writeI32(deviceId);
        this.writeU8(1); // one change per record
        this.writeU8(kind);
        this.writeU8(index);
        this.writeF32(value);
    };
    GamepadBatchEncoder.prototype.disconnected = function (deviceId) {
        this.ensure(DISCONNECTED_RECORD_SIZE);
        this.writeU8(GamepadRecordType.Disconnected);
        this.writeI32(deviceId);
    };
    GamepadBatchEncoder.prototype.end = function () {
        return this.bytes.subarray(0, this.offset);
    };
    /** ---------------- Helper/private methods ---------------- */
    // The below write* methods write a value to the buffer and increment the offset position in our central buffer
    GamepadBatchEncoder.prototype.writeU8 = function (value) {
        this.view.setUint8(this.offset, value);
        this.offset += 1;
    };
    GamepadBatchEncoder.prototype.writeU32 = function (value) {
        this.view.setUint32(this.offset, value, true);
        this.offset += 4;
    };
    GamepadBatchEncoder.prototype.writeI32 = function (value) {
        this.view.setInt32(this.offset, value, true);
        this.offset += 4;
    };
    GamepadBatchEncoder.prototype.writeF32 = function (value) {
        this.view.setFloat32(this.offset, value, true);
        this.offset += 4;
    };
    // Increase the byte buffer size if necessary
    GamepadBatchEncoder.prototype.ensure = function (additional) {
        var required = this.offset + additional;
        if (required <= this.buffer.byteLength) {
            return;
        }
        var capacity = this.buffer.byteLength * 2;
        while (capacity < required) {
            capacity *= 2;
        }
        var grown = new ArrayBuffer(capacity);
        var grownBytes = new Uint8Array(grown);
        grownBytes.set(this.bytes.subarray(0, this.offset));
        this.buffer = grown;
        this.view = new DataView(grown);
        this.bytes = grownBytes;
    };
    return GamepadBatchEncoder;
}());



/***/ }),
/* 21 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BLANK_URL: () => (/* binding */ BLANK_URL),
/* harmony export */   sanitizeUrl: () => (/* binding */ sanitizeUrl)
/* harmony export */ });
// Reference: https://github.com/braintree/sanitize-url/tree/main
var invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im;
var htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g;
var htmlCtrlEntityRegex = /&(newline|tab);/gi;
var ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim;
var urlSchemeRegex = /^.+(:|&colon;)/gim;
var relativeFirstCharacters = [".", "/"];
var BLANK_URL = "about:blank";
function isRelativeUrlWithoutProtocol(url) {
    return relativeFirstCharacters.indexOf(url[0]) > -1;
}
// adapted from https://stackoverflow.com/a/29824550/2601552
function decodeHtmlCharacters(str) {
    var removedNullByte = str.replace(ctrlCharactersRegex, "");
    return removedNullByte.replace(htmlEntitiesRegex, function (match, dec) {
        return String.fromCharCode(dec);
    });
}
function sanitizeUrl(url) {
    if (!url) {
        return BLANK_URL;
    }
    var sanitizedUrl = decodeHtmlCharacters(url)
        .replace(htmlCtrlEntityRegex, "")
        .replace(ctrlCharactersRegex, "")
        .trim();
    if (!sanitizedUrl) {
        return BLANK_URL;
    }
    if (isRelativeUrlWithoutProtocol(sanitizedUrl)) {
        return sanitizedUrl;
    }
    var urlSchemeParseResults = sanitizedUrl.match(urlSchemeRegex);
    if (!urlSchemeParseResults) {
        return sanitizedUrl;
    }
    var urlScheme = urlSchemeParseResults[0];
    if (invalidProtocolRegex.test(urlScheme)) {
        return BLANK_URL;
    }
    return sanitizedUrl;
}


/***/ }),
/* 22 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AudioAssetWrapper: () => (/* binding */ AudioAssetWrapper),
/* harmony export */   AudioWrapper: () => (/* binding */ AudioWrapper),
/* harmony export */   CustomFileAssetLoaderWrapper: () => (/* binding */ CustomFileAssetLoaderWrapper),
/* harmony export */   FileAssetWrapper: () => (/* binding */ FileAssetWrapper),
/* harmony export */   FileFinalizer: () => (/* binding */ FileFinalizer),
/* harmony export */   FontAssetWrapper: () => (/* binding */ FontAssetWrapper),
/* harmony export */   FontWrapper: () => (/* binding */ FontWrapper),
/* harmony export */   ImageAssetWrapper: () => (/* binding */ ImageAssetWrapper),
/* harmony export */   ImageWrapper: () => (/* binding */ ImageWrapper),
/* harmony export */   createFinalization: () => (/* binding */ createFinalization),
/* harmony export */   finalizationRegistry: () => (/* binding */ finalizationRegistry)
/* harmony export */ });
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var FileFinalizer = /** @class */ (function () {
    function FileFinalizer(file, session) {
        if (session === void 0) { session = null; }
        this.selfUnref = false;
        this._file = file;
        this._session = session;
    }
    FileFinalizer.prototype.unref = function () {
        if (this._file) {
            this._file.unref();
        }
        // After the file, never before: the file's resources belong to the session.
        if (this._session) {
            this._session.delete();
            this._session = null;
        }
    };
    // Disarms the GC path for a file cleanup() already released.
    FileFinalizer.prototype.release = function () {
        this._file = null;
        this._session = null;
    };
    return FileFinalizer;
}());
var ObjectFinalizer = /** @class */ (function () {
    function ObjectFinalizer(finalizableObject) {
        this._finalizableObject = finalizableObject;
    }
    ObjectFinalizer.prototype.unref = function () {
        this._finalizableObject.unref();
    };
    return ObjectFinalizer;
}());
var AssetWrapper = /** @class */ (function () {
    function AssetWrapper() {
        this.selfUnref = false;
    }
    AssetWrapper.prototype.unref = function () { };
    return AssetWrapper;
}());
var ImageWrapper = /** @class */ (function (_super) {
    __extends(ImageWrapper, _super);
    function ImageWrapper(image) {
        var _this = _super.call(this) || this;
        _this._nativeImage = image;
        return _this;
    }
    Object.defineProperty(ImageWrapper.prototype, "nativeImage", {
        get: function () {
            return this._nativeImage;
        },
        enumerable: false,
        configurable: true
    });
    ImageWrapper.prototype.unref = function () {
        if (this.selfUnref) {
            this._nativeImage.unref();
        }
    };
    return ImageWrapper;
}(AssetWrapper));
var AudioWrapper = /** @class */ (function (_super) {
    __extends(AudioWrapper, _super);
    function AudioWrapper(audio) {
        var _this = _super.call(this) || this;
        _this._nativeAudio = audio;
        return _this;
    }
    Object.defineProperty(AudioWrapper.prototype, "nativeAudio", {
        get: function () {
            return this._nativeAudio;
        },
        enumerable: false,
        configurable: true
    });
    AudioWrapper.prototype.unref = function () {
        if (this.selfUnref) {
            this._nativeAudio.unref();
        }
    };
    return AudioWrapper;
}(AssetWrapper));
var FontWrapper = /** @class */ (function (_super) {
    __extends(FontWrapper, _super);
    function FontWrapper(font) {
        var _this = _super.call(this) || this;
        _this._nativeFont = font;
        return _this;
    }
    Object.defineProperty(FontWrapper.prototype, "nativeFont", {
        get: function () {
            return this._nativeFont;
        },
        enumerable: false,
        configurable: true
    });
    FontWrapper.prototype.unref = function () {
        if (this.selfUnref) {
            this._nativeFont.unref();
        }
    };
    return FontWrapper;
}(AssetWrapper));
var CustomFileAssetLoaderWrapper = /** @class */ (function () {
    function CustomFileAssetLoaderWrapper(runtime, loaderCallback, session) {
        if (session === void 0) { session = null; }
        this._assetLoaderCallback = loaderCallback;
        this._session = session;
        this.assetLoader = new runtime.CustomFileAssetLoader({
            loadContents: this.loadContents.bind(this),
        });
    }
    CustomFileAssetLoaderWrapper.prototype.loadContents = function (asset, bytes) {
        var assetWrapper;
        if (asset.isImage) {
            assetWrapper = new ImageAssetWrapper(asset, this._session);
        }
        else if (asset.isAudio) {
            assetWrapper = new AudioAssetWrapper(asset, this._session);
        }
        else if (asset.isFont) {
            assetWrapper = new FontAssetWrapper(asset, this._session);
        }
        else {
            return false;
        }
        return this._assetLoaderCallback(assetWrapper, bytes);
    };
    return CustomFileAssetLoaderWrapper;
}());
/**
 * Rive class representing a FileAsset with relevant metadata fields to describe
 * an asset associated wtih the Rive File
 */
var FileAssetWrapper = /** @class */ (function () {
    function FileAssetWrapper(nativeAsset, session) {
        if (session === void 0) { session = null; }
        this._nativeFileAsset = nativeAsset;
        this._session = session;
    }
    FileAssetWrapper.prototype.decode = function (bytes) {
        // The session travels with the asset so a deferred file's assets are
        // session-typed without the caller needing to know the file's rendering mode.
        this._nativeFileAsset.decode(bytes, this._session);
    };
    Object.defineProperty(FileAssetWrapper.prototype, "name", {
        get: function () {
            return this._nativeFileAsset.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "fileExtension", {
        get: function () {
            return this._nativeFileAsset.fileExtension;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "uniqueFilename", {
        get: function () {
            return this._nativeFileAsset.uniqueFilename;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "isAudio", {
        get: function () {
            return this._nativeFileAsset.isAudio;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "isImage", {
        get: function () {
            return this._nativeFileAsset.isImage;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "isFont", {
        get: function () {
            return this._nativeFileAsset.isFont;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "cdnUuid", {
        get: function () {
            return this._nativeFileAsset.cdnUuid;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "nativeFileAsset", {
        get: function () {
            return this._nativeFileAsset;
        },
        enumerable: false,
        configurable: true
    });
    return FileAssetWrapper;
}());
/**
 * Rive class extending the FileAsset that exposes a `setRenderImage()` API with a
 * decoded Image (via the `decodeImage()` API) to set a new Image on the Rive FileAsset
 */
var ImageAssetWrapper = /** @class */ (function (_super) {
    __extends(ImageAssetWrapper, _super);
    function ImageAssetWrapper() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ImageAssetWrapper.prototype.setRenderImage = function (image) {
        this._nativeFileAsset.setRenderImage(image.nativeImage);
    };
    return ImageAssetWrapper;
}(FileAssetWrapper));
/**
 * Rive class extending the FileAsset that exposes a `setAudioSource()` API with a
 * decoded Audio (via the `decodeAudio()` API) to set a new Audio on the Rive FileAsset
 */
var AudioAssetWrapper = /** @class */ (function (_super) {
    __extends(AudioAssetWrapper, _super);
    function AudioAssetWrapper() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    AudioAssetWrapper.prototype.setAudioSource = function (audio) {
        this._nativeFileAsset.setAudioSource(audio.nativeAudio);
    };
    return AudioAssetWrapper;
}(FileAssetWrapper));
/**
 * Rive class extending the FileAsset that exposes a `setFont()` API with a
 * decoded Font (via the `decodeFont()` API) to set a new Font on the Rive FileAsset
 */
var FontAssetWrapper = /** @class */ (function (_super) {
    __extends(FontAssetWrapper, _super);
    function FontAssetWrapper() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FontAssetWrapper.prototype.setFont = function (font) {
        this._nativeFileAsset.setFont(font.nativeFont);
    };
    return FontAssetWrapper;
}(FileAssetWrapper));
var FakeFinalizationRegistry = /** @class */ (function () {
    function FakeFinalizationRegistry(_) {
    }
    FakeFinalizationRegistry.prototype.register = function (object) {
        object.selfUnref = true;
    };
    FakeFinalizationRegistry.prototype.unregister = function (_) { };
    return FakeFinalizationRegistry;
}());
var MyFinalizationRegistry = typeof FinalizationRegistry !== "undefined"
    ? FinalizationRegistry
    : FakeFinalizationRegistry;
var finalizationRegistry = new MyFinalizationRegistry(function (ob) {
    ob === null || ob === void 0 ? void 0 : ob.unref();
});
var createFinalization = function (target, finalizable) {
    var finalizer = new ObjectFinalizer(finalizable);
    finalizationRegistry.register(target, finalizer);
};



/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RiveFont: () => (/* binding */ RiveFont)
/* harmony export */ });
/* harmony import */ var _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);

// Class to manage fallback fonts for Rive.
var RiveFont = /** @class */ (function () {
    // Class is never instantiated
    function RiveFont() {
    }
    /**
     * Set a callback to dynamically set a list of fallback fonts based on the missing glyph and/or style of the default font.
     * Set null to clear the callback.
     * @param fontCallback Callback to set a list of fallback fonts.
     */
    RiveFont.setFallbackFontCallback = function (fontCallback) {
        RiveFont._fallbackFontCallback = fontCallback !== null && fontCallback !== void 0 ? fontCallback : null;
        RiveFont._wireFallbackProc();
    };
    /**
     * Set the preferred languages (BCP 47 tags, most preferred first) that text
     * without a `language` of its own shapes and falls back with, like
     * `navigator.languages` is for a page. Pass nothing to follow
     * `navigator.languages`, which is also what happens until this is called,
     * including when the browser's languages change.
     * @param languages The languages to use, or nothing for the browser's.
     */
    RiveFont.setSystemLanguages = function (languages) {
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__.RuntimeLoader.setSystemLanguages(languages !== null && languages !== void 0 ? languages : null);
    };
    // Get the pointer value to the Embind Font object from FontWrapper
    RiveFont._fontToPtr = function (fontWrapper) {
        var _a;
        if (fontWrapper == null)
            return null;
        var embindFont = fontWrapper.nativeFont;
        var ptr = (_a = embindFont === null || embindFont === void 0 ? void 0 : embindFont.ptr) === null || _a === void 0 ? void 0 : _a.call(embindFont);
        return ptr !== null && ptr !== void 0 ? ptr : null;
    };
    RiveFont._getFallbackPtr = function (fonts, index) {
        if (index < 0 || index >= fonts.length)
            return null;
        return RiveFont._fontToPtr(fonts[index]);
    };
    // Create the callback Rive expects to use for fallback fonts (regardless if set via a user-supplied static list, or callback)
    // 1. Ensure WASM is ready
    // 2. Bias for checking user callback over static list of fonts and pass it down to Rive to store as reference
    //    - When calling the user callback, check if we have any fonts left to check, and if not, return null to indicate there are no more fallbacks to try.
    //    - If the user callback returns an array of fonts, pass the pointer value to Rive of the font to try
    // 3. If no callback is provided, or the callback returns null, try the static list of fonts if they set any
    // 4. If no fallback method is set, return null.
    RiveFont._wireFallbackProc = function () {
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__.RuntimeLoader.getInstance(function (rive) {
            var cb = RiveFont._fallbackFontCallback;
            if (cb) {
                rive.setFallbackFontCallback((function (missingGlyph, fallbackFontIndex, weight, languages) {
                    var fontsReturned = cb(missingGlyph, weight, languages !== null && languages !== void 0 ? languages : []);
                    if (fontsReturned) {
                        if (Array.isArray(fontsReturned)) {
                            return RiveFont._getFallbackPtr(fontsReturned, fallbackFontIndex);
                        }
                        // If the user callback only returns a single font, provide it to Rive the first time, otherwise if Rive
                        // calls back a second time, return null to indicate there are no more fallbacks to try.
                        return fallbackFontIndex === 0 ? RiveFont._fontToPtr(fontsReturned) : null;
                    }
                    return null;
                }));
            }
            else {
                rive.setFallbackFontCallback(null);
            }
        });
    };
    RiveFont._fallbackFontCallback = null;
    return RiveFont;
}());



/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Alignment: () => (/* binding */ Alignment),
/* harmony export */   DataEnum: () => (/* binding */ DataEnum),
/* harmony export */   DataType: () => (/* binding */ DataType),
/* harmony export */   DeprecationKeys: () => (/* binding */ DeprecationKeys),
/* harmony export */   DrawOptimizationOptions: () => (/* binding */ DrawOptimizationOptions),
/* harmony export */   EventType: () => (/* binding */ EventType),
/* harmony export */   Fit: () => (/* binding */ Fit),
/* harmony export */   Layout: () => (/* binding */ Layout),
/* harmony export */   LoopType: () => (/* binding */ LoopType),
/* harmony export */   Rive: () => (/* binding */ Rive),
/* harmony export */   RiveEventType: () => (/* binding */ RiveEventType),
/* harmony export */   RiveFile: () => (/* binding */ RiveFile),
/* harmony export */   RiveFont: () => (/* reexport safe */ _utils__WEBPACK_IMPORTED_MODULE_3__.RiveFont),
/* harmony export */   RuntimeLoader: () => (/* reexport safe */ _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader),
/* harmony export */   SemanticMode: () => (/* reexport safe */ _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode),
/* harmony export */   StateMachineInput: () => (/* binding */ StateMachineInput),
/* harmony export */   StateMachineInputType: () => (/* binding */ StateMachineInputType),
/* harmony export */   Testing: () => (/* binding */ Testing),
/* harmony export */   ViewModel: () => (/* binding */ ViewModel),
/* harmony export */   ViewModelInstance: () => (/* binding */ ViewModelInstance),
/* harmony export */   ViewModelInstanceArtboard: () => (/* binding */ ViewModelInstanceArtboard),
/* harmony export */   ViewModelInstanceAssetFont: () => (/* binding */ ViewModelInstanceAssetFont),
/* harmony export */   ViewModelInstanceAssetImage: () => (/* binding */ ViewModelInstanceAssetImage),
/* harmony export */   ViewModelInstanceBoolean: () => (/* binding */ ViewModelInstanceBoolean),
/* harmony export */   ViewModelInstanceColor: () => (/* binding */ ViewModelInstanceColor),
/* harmony export */   ViewModelInstanceEnum: () => (/* binding */ ViewModelInstanceEnum),
/* harmony export */   ViewModelInstanceList: () => (/* binding */ ViewModelInstanceList),
/* harmony export */   ViewModelInstanceNumber: () => (/* binding */ ViewModelInstanceNumber),
/* harmony export */   ViewModelInstanceString: () => (/* binding */ ViewModelInstanceString),
/* harmony export */   ViewModelInstanceTrigger: () => (/* binding */ ViewModelInstanceTrigger),
/* harmony export */   ViewModelInstanceValue: () => (/* binding */ ViewModelInstanceValue),
/* harmony export */   decodeAudio: () => (/* binding */ decodeAudio),
/* harmony export */   decodeFont: () => (/* binding */ decodeFont),
/* harmony export */   decodeImage: () => (/* binding */ decodeImage)
/* harmony export */ });
/* harmony import */ var _animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3);
/* harmony import */ var _semantics__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(13);
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};




var RiveError = /** @class */ (function (_super) {
    __extends(RiveError, _super);
    function RiveError() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isHandledError = true;
        return _this;
    }
    return RiveError;
}(Error));


// #regions helpers
var resolveErrorMessage = function (error) {
    return error && error.isHandledError
        ? error.message
        : "Problem loading file; may be corrupt!";
};
// #region layout
// Fit options for the canvas
var Fit;
(function (Fit) {
    Fit["Cover"] = "cover";
    Fit["Contain"] = "contain";
    Fit["Fill"] = "fill";
    Fit["FitWidth"] = "fitWidth";
    Fit["FitHeight"] = "fitHeight";
    Fit["None"] = "none";
    Fit["ScaleDown"] = "scaleDown";
    Fit["Layout"] = "layout";
})(Fit || (Fit = {}));
// Alignment options for the canvas
var Alignment;
(function (Alignment) {
    Alignment["Center"] = "center";
    Alignment["TopLeft"] = "topLeft";
    Alignment["TopCenter"] = "topCenter";
    Alignment["TopRight"] = "topRight";
    Alignment["CenterLeft"] = "centerLeft";
    Alignment["CenterRight"] = "centerRight";
    Alignment["BottomLeft"] = "bottomLeft";
    Alignment["BottomCenter"] = "bottomCenter";
    Alignment["BottomRight"] = "bottomRight";
})(Alignment || (Alignment = {}));
// Drawing optimization options
var DrawOptimizationOptions;
(function (DrawOptimizationOptions) {
    DrawOptimizationOptions["AlwaysDraw"] = "alwaysDraw";
    DrawOptimizationOptions["DrawOnChanged"] = "drawOnChanged";
})(DrawOptimizationOptions || (DrawOptimizationOptions = {}));
// Alignment options for Rive animations in a HTML canvas
var Layout = /** @class */ (function () {
    function Layout(params) {
        var _a, _b, _c, _d, _e, _f, _g;
        this.fit = (_a = params === null || params === void 0 ? void 0 : params.fit) !== null && _a !== void 0 ? _a : Fit.Contain;
        this.alignment = (_b = params === null || params === void 0 ? void 0 : params.alignment) !== null && _b !== void 0 ? _b : Alignment.Center;
        this.layoutScaleFactor = (_c = params === null || params === void 0 ? void 0 : params.layoutScaleFactor) !== null && _c !== void 0 ? _c : 1;
        this.minX = (_d = params === null || params === void 0 ? void 0 : params.minX) !== null && _d !== void 0 ? _d : 0;
        this.minY = (_e = params === null || params === void 0 ? void 0 : params.minY) !== null && _e !== void 0 ? _e : 0;
        this.maxX = (_f = params === null || params === void 0 ? void 0 : params.maxX) !== null && _f !== void 0 ? _f : 0;
        this.maxY = (_g = params === null || params === void 0 ? void 0 : params.maxY) !== null && _g !== void 0 ? _g : 0;
    }
    // Alternative constructor to build a Layout from an interface/object
    Layout.new = function (_a) {
        var fit = _a.fit, alignment = _a.alignment, minX = _a.minX, minY = _a.minY, maxX = _a.maxX, maxY = _a.maxY;
        warnOnce(DeprecationKeys.legacyConstructors, "This function is deprecated: please use `new Layout({})` instead");
        return new Layout({ fit: fit, alignment: alignment, minX: minX, minY: minY, maxX: maxX, maxY: maxY });
    };
    /**
     * Makes a copy of the layout, replacing any specified parameters
     */
    Layout.prototype.copyWith = function (_a) {
        var fit = _a.fit, alignment = _a.alignment, layoutScaleFactor = _a.layoutScaleFactor, minX = _a.minX, minY = _a.minY, maxX = _a.maxX, maxY = _a.maxY;
        return new Layout({
            fit: fit !== null && fit !== void 0 ? fit : this.fit,
            alignment: alignment !== null && alignment !== void 0 ? alignment : this.alignment,
            layoutScaleFactor: layoutScaleFactor !== null && layoutScaleFactor !== void 0 ? layoutScaleFactor : this.layoutScaleFactor,
            minX: minX !== null && minX !== void 0 ? minX : this.minX,
            minY: minY !== null && minY !== void 0 ? minY : this.minY,
            maxX: maxX !== null && maxX !== void 0 ? maxX : this.maxX,
            maxY: maxY !== null && maxY !== void 0 ? maxY : this.maxY,
        });
    };
    // Returns fit for the Wasm runtime format
    Layout.prototype.runtimeFit = function (rive) {
        if (this.cachedRuntimeFit)
            return this.cachedRuntimeFit;
        var fit;
        if (this.fit === Fit.Cover)
            fit = rive.Fit.cover;
        else if (this.fit === Fit.Contain)
            fit = rive.Fit.contain;
        else if (this.fit === Fit.Fill)
            fit = rive.Fit.fill;
        else if (this.fit === Fit.FitWidth)
            fit = rive.Fit.fitWidth;
        else if (this.fit === Fit.FitHeight)
            fit = rive.Fit.fitHeight;
        else if (this.fit === Fit.ScaleDown)
            fit = rive.Fit.scaleDown;
        else if (this.fit === Fit.Layout)
            fit = rive.Fit.layout;
        else
            fit = rive.Fit.none;
        this.cachedRuntimeFit = fit;
        return fit;
    };
    // Returns alignment for the Wasm runtime format
    Layout.prototype.runtimeAlignment = function (rive) {
        if (this.cachedRuntimeAlignment)
            return this.cachedRuntimeAlignment;
        var alignment;
        if (this.alignment === Alignment.TopLeft)
            alignment = rive.Alignment.topLeft;
        else if (this.alignment === Alignment.TopCenter)
            alignment = rive.Alignment.topCenter;
        else if (this.alignment === Alignment.TopRight)
            alignment = rive.Alignment.topRight;
        else if (this.alignment === Alignment.CenterLeft)
            alignment = rive.Alignment.centerLeft;
        else if (this.alignment === Alignment.CenterRight)
            alignment = rive.Alignment.centerRight;
        else if (this.alignment === Alignment.BottomLeft)
            alignment = rive.Alignment.bottomLeft;
        else if (this.alignment === Alignment.BottomCenter)
            alignment = rive.Alignment.bottomCenter;
        else if (this.alignment === Alignment.BottomRight)
            alignment = rive.Alignment.bottomRight;
        else
            alignment = rive.Alignment.center;
        this.cachedRuntimeAlignment = alignment;
        return alignment;
    };
    return Layout;
}());

// #endregion
// #region runtime

// #endregion
// #region state machines
/**
 * @deprecated State machine inputs are deprecated and will be removed in a
 * future major version: please use data binding properties instead. See
 * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
 * for how to migrate.
 */
var StateMachineInputType;
(function (StateMachineInputType) {
    StateMachineInputType[StateMachineInputType["Number"] = 56] = "Number";
    StateMachineInputType[StateMachineInputType["Trigger"] = 58] = "Trigger";
    StateMachineInputType[StateMachineInputType["Boolean"] = 59] = "Boolean";
})(StateMachineInputType || (StateMachineInputType = {}));
/**
 * An input for a state machine
 * @deprecated State machine inputs are deprecated and will be removed in a
 * future major version: please use data binding properties instead. See
 * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
 * for how to migrate.
 */
var StateMachineInput = /** @class */ (function () {
    function StateMachineInput(type, runtimeInput, onChange) {
        this.type = type;
        this.runtimeInput = runtimeInput;
        this.onChange = onChange;
    }
    Object.defineProperty(StateMachineInput.prototype, "name", {
        /**
         * Returns the name of the input
         */
        get: function () {
            return this.runtimeInput.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(StateMachineInput.prototype, "value", {
        /**
         * Returns the current value of the input
         */
        get: function () {
            return this.runtimeInput.value;
        },
        /**
         * Sets the value of the input
         */
        set: function (value) {
            var _a;
            this.runtimeInput.value = value;
            (_a = this.onChange) === null || _a === void 0 ? void 0 : _a.call(this);
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Fires a trigger; does nothing on Number or Boolean input types
     */
    StateMachineInput.prototype.fire = function () {
        var _a;
        if (this.type === StateMachineInputType.Trigger) {
            this.runtimeInput.fire();
            (_a = this.onChange) === null || _a === void 0 ? void 0 : _a.call(this);
        }
    };
    /**
     * Deletes the input
     */
    StateMachineInput.prototype.delete = function () {
        this.runtimeInput = null;
    };
    return StateMachineInput;
}());

/**
 * @deprecated Subscribing to Rive Events at runtime is deprecated and will be removed in a future major
 * version: please use data binding instead. See
 * {@link https://rive.app/docs/runtimes/web/rive-events} for how to migrate.
 */
var RiveEventType;
(function (RiveEventType) {
    RiveEventType[RiveEventType["General"] = 128] = "General";
    RiveEventType[RiveEventType["OpenUrl"] = 131] = "OpenUrl";
})(RiveEventType || (RiveEventType = {}));
var BaseArtboard = /** @class */ (function () {
    function BaseArtboard(_isBindableArtboard) {
        this.isBindableArtboard = false;
        this.isBindableArtboard = _isBindableArtboard;
    }
    return BaseArtboard;
}());
var Artboard = /** @class */ (function (_super) {
    __extends(Artboard, _super);
    function Artboard(artboard, _file) {
        var _this = _super.call(this, false) || this;
        _this.nativeArtboard = artboard;
        _this.file = _file;
        return _this;
    }
    return Artboard;
}(BaseArtboard));
var BindableArtboard = /** @class */ (function (_super) {
    __extends(BindableArtboard, _super);
    function BindableArtboard(artboard) {
        var _this = _super.call(this, true) || this;
        _this.selfUnref = false;
        _this.nativeArtboard = artboard;
        return _this;
    }
    Object.defineProperty(BindableArtboard.prototype, "viewModel", {
        set: function (value) {
            this.nativeViewModel = value.nativeInstance;
        },
        enumerable: false,
        configurable: true
    });
    BindableArtboard.prototype.destroy = function () {
        var _a;
        if (this.selfUnref) {
            this.nativeArtboard.unref();
            (_a = this.nativeViewModel) === null || _a === void 0 ? void 0 : _a.unref();
        }
    };
    return BindableArtboard;
}(BaseArtboard));
var StateMachine = /** @class */ (function () {
    /**
     * @constructor
     * @param stateMachine runtime state machine object
     * @param instance runtime state machine instance object
     */
    function StateMachine(stateMachine, runtime, playing, artboard, onInputChange) {
        this.stateMachine = stateMachine;
        this.playing = playing;
        this.artboard = artboard;
        this.onInputChange = onInputChange;
        /**
         * Caches the inputs from the runtime
         */
        this.inputs = [];
        this.instance = new runtime.StateMachineInstance(stateMachine, artboard);
        this.initInputs(runtime);
    }
    Object.defineProperty(StateMachine.prototype, "hasFocusNodes", {
        /**
         * Whether this state machine has focus nodes
         */
        get: function () {
            return this.instance.hasFocusNodes();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(StateMachine.prototype, "name", {
        get: function () {
            return this.stateMachine.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(StateMachine.prototype, "statesChanged", {
        /**
         * Returns a list of state names that have changed on this frame
         */
        get: function () {
            var names = [];
            for (var i = 0; i < this.instance.stateChangedCount(); i++) {
                names.push(this.instance.stateChangedNameByIndex(i));
            }
            return names;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Advances the state machine instance by a given time.
     * @param time - the time to advance the animation by in seconds
     */
    StateMachine.prototype.advance = function (time) {
        this.instance.advance(time);
    };
    /**
     * Advances the state machine instance by a given time and apply changes to artboard.
     * @param time - the time to advance the animation by in seconds
     * @returns false once the state machine has nothing left to animate
     */
    StateMachine.prototype.advanceAndApply = function (time) {
        return this.instance.advanceAndApply(time);
    };
    /**
     * Enables semantic tree tracking for this state machine instance.
     */
    StateMachine.prototype.enableSemantics = function () {
        this.instance.enableSemantics();
    };
    /**
     * Returns the incremental semantic diff since the last call, or null
     * if semantics is not enabled or nothing changed.
     */
    StateMachine.prototype.drainSemanticsDiff = function () {
        return this.instance.drainSemanticsDiff();
    };
    /**
     * Fire a semantic action (tap, increase, decrease) on a node.
     * @param nodeId - The semantic node ID to target
     * @param actionType - 0 = tap, 1 = increase, 2 = decrease
     */
    StateMachine.prototype.fireSemanticAction = function (nodeId, actionType) {
        var _a;
        (_a = this.onInputChange) === null || _a === void 0 ? void 0 : _a.call(this);
        this.instance.fireSemanticAction(nodeId, actionType);
    };
    /**
     * When tools that enable accessible experiences traverse elements with focus,
     * we should call this method to focus the semantic node. It will also trigger
     * focus on any Focus listeners for this node
     * @param nodeId ID of the Semantic Node to focus
     * @returns boolean - True if focus was set, false otherwise
     */
    StateMachine.prototype.focusSemanticNode = function (nodeId) {
        var _a;
        (_a = this.onInputChange) === null || _a === void 0 ? void 0 : _a.call(this);
        return this.instance.focusSemanticNode(nodeId);
    };
    /**
     * Returns the number of events reported from the last advance call
     * @returns Number of events reported
     */
    StateMachine.prototype.reportedEventCount = function () {
        return this.instance.reportedEventCount();
    };
    /**
     * Returns a RiveEvent object emitted from the last advance call at the given index
     * of a list of potentially multiple events. If an event at the index is not found,
     * undefined is returned.
     * @param i index of the event reported in a list of potentially multiple events
     * @returns RiveEvent or extended RiveEvent object returned, or undefined
     */
    StateMachine.prototype.reportedEventAt = function (i) {
        return this.instance.reportedEventAt(i);
    };
    /**
     * Fetches references to the state machine's inputs and caches them
     * @param runtime an instance of the runtime; needed for the SMIInput types
     */
    StateMachine.prototype.initInputs = function (runtime) {
        // Fetch the inputs from the runtime if we don't have them
        for (var i = 0; i < this.instance.inputCount(); i++) {
            var input = this.instance.input(i);
            this.inputs.push(this.mapRuntimeInput(input, runtime));
        }
    };
    /**
     * Maps a runtime input to it's appropriate type
     * @param input
     */
    StateMachine.prototype.mapRuntimeInput = function (input, runtime) {
        if (input.type === runtime.SMIInput.bool) {
            return new StateMachineInput(StateMachineInputType.Boolean, input.asBool(), this.onInputChange);
        }
        else if (input.type === runtime.SMIInput.number) {
            return new StateMachineInput(StateMachineInputType.Number, input.asNumber(), this.onInputChange);
        }
        else if (input.type === runtime.SMIInput.trigger) {
            return new StateMachineInput(StateMachineInputType.Trigger, input.asTrigger(), this.onInputChange);
        }
    };
    /**
     * Deletes the backing Wasm state machine instance; once this is called, this
     * state machine is no more.
     */
    StateMachine.prototype.cleanup = function () {
        this.inputs.forEach(function (input) {
            input.delete();
        });
        this.inputs.length = 0;
        this.instance.delete();
    };
    StateMachine.prototype.bindViewModelInstance = function (viewModelInstance) {
        if (viewModelInstance.runtimeInstance != null) {
            this.instance.bindViewModelInstance(viewModelInstance.runtimeInstance);
        }
    };
    /**
     * Get metadata about the state of focus if applicable for this state machine.
     * @returns FocusState - { hasFocus: boolean, expectsKeyboardInput: boolean, expectsTextInput: boolean }
     */
    StateMachine.prototype.focusState = function () {
        return this.instance.focusState();
    };
    /**
     * Clear focus from the Rive focus node tree.
     */
    StateMachine.prototype.clearFocus = function () {
        var _a;
        (_a = this.onInputChange) === null || _a === void 0 ? void 0 : _a.call(this);
        this.instance.clearFocus();
    };
    return StateMachine;
}());
// #endregion
// #region animator
/**
 * Manages animation
 */
var Animator = /** @class */ (function () {
    /**
     * Constructs a new animator
     * @constructor
     * @param runtime Rive runtime; needed to instance animations & state machines
     * @param artboard the artboard that holds all animations and state machines
     * @param animations optional list of animations
     * @param stateMachines optional list of state machines
     */
    function Animator(runtime, artboard, eventManager, animations, stateMachines) {
        if (animations === void 0) { animations = []; }
        if (stateMachines === void 0) { stateMachines = []; }
        this.runtime = runtime;
        this.artboard = artboard;
        this.eventManager = eventManager;
        this.animations = animations;
        this.stateMachines = stateMachines;
    }
    /**
     * Adds animations and state machines by their names. If names are shared
     * between animations & state machines, then the first one found will be
     * created. Best not to use the same names for these in your Rive file.
     * @param animatable the name(s) of animations and state machines to add
     * @returns a list of names of the playing animations and state machines
     */
    Animator.prototype.add = function (animatables, playing, fireEvent, semanticsActive) {
        if (fireEvent === void 0) { fireEvent = true; }
        if (semanticsActive === void 0) { semanticsActive = false; }
        animatables = mapToStringArray(animatables);
        // If animatables is empty, play or pause everything
        if (animatables.length === 0) {
            this.animations.forEach(function (a) { return (a.playing = playing); });
            this.stateMachines.forEach(function (m) { return (m.playing = playing); });
        }
        else {
            // Play/pause already instanced items, or create new instances
            var instancedAnimationNames = this.animations.map(function (a) { return a.name; });
            var instancedMachineNames = this.stateMachines.map(function (m) { return m.name; });
            for (var i = 0; i < animatables.length; i++) {
                var aIndex = instancedAnimationNames.indexOf(animatables[i]);
                var mIndex = instancedMachineNames.indexOf(animatables[i]);
                if (aIndex >= 0 || mIndex >= 0) {
                    if (aIndex >= 0) {
                        // Animation is instanced, play/pause it
                        this.animations[aIndex].playing = playing;
                    }
                    else {
                        // State machine is instanced, play/pause it
                        this.stateMachines[mIndex].playing = playing;
                    }
                }
                else {
                    // Try to create a new animation instance
                    var anim = this.artboard.animationByName(animatables[i]);
                    if (anim) {
                        var newAnimation = new _animation__WEBPACK_IMPORTED_MODULE_0__.Animation(anim, this.artboard, this.runtime, playing);
                        // Display the first frame of the specified animation
                        newAnimation.advance(0);
                        newAnimation.apply(1.0);
                        this.animations.push(newAnimation);
                    }
                    else {
                        // Try to create a new state machine instance
                        var sm = this.artboard.stateMachineByName(animatables[i]);
                        if (sm) {
                            var newStateMachine = new StateMachine(sm, this.runtime, playing, this.artboard, this.onInputChange);
                            if (semanticsActive) {
                                newStateMachine.enableSemantics();
                            }
                            this.stateMachines.push(newStateMachine);
                        }
                    }
                }
            }
        }
        // Fire play/paused events for animations
        if (fireEvent) {
            if (playing) {
                this.eventManager.fire({
                    type: EventType.Play,
                    data: this.playing,
                });
            }
            else {
                this.eventManager.fire({
                    type: EventType.Pause,
                    data: this.paused,
                });
            }
        }
        return playing ? this.playing : this.paused;
    };
    /**
     * Adds linear animations by their names.
     * @param animatables the name(s) of animations to add
     * @param playing whether animations should play on instantiation
     */
    Animator.prototype.initLinearAnimations = function (animatables, playing, isFallingBackFromStateMachines) {
        if (isFallingBackFromStateMachines === void 0) { isFallingBackFromStateMachines = false; }
        // Play/pause already instanced items, or create new instances
        // This validation is kept to maintain compatibility with current behavior.
        // But given that it this is called during artboard initialization
        // it should probably be safe to remove.
        var instancedAnimationNames = this.animations.map(function (a) { return a.name; });
        for (var i = 0; i < animatables.length; i++) {
            var aIndex = instancedAnimationNames.indexOf(animatables[i]);
            if (aIndex >= 0) {
                this.animations[aIndex].playing = playing;
            }
            else {
                // Try to create a new animation instance
                var anim = this.artboard.animationByName(animatables[i]);
                if (anim) {
                    var newAnimation = new _animation__WEBPACK_IMPORTED_MODULE_0__.Animation(anim, this.artboard, this.runtime, playing);
                    // Display the first frame of the specified animation
                    newAnimation.advance(0);
                    newAnimation.apply(1.0);
                    this.animations.push(newAnimation);
                }
                else if (isFallingBackFromStateMachines) { // Throw LoadError if we cannot load the state machine name at all
                    var smInitializationMessage = "State Machine with name ".concat(animatables[i], " not found");
                    throw new RiveError(smInitializationMessage);
                }
                else {
                    console.error("Animation with name ".concat(animatables[i], " not found."));
                }
            }
        }
    };
    /**
     * Adds state machines by their names.
     * @param animatables the name(s) of state machines to add
     * @param playing whether state machines should play on instantiation
     */
    Animator.prototype.initStateMachines = function (animatables, playing, semanticsActive) {
        // Play/pause already instanced items, or create new instances
        // This validation is kept to maintain compatibility with current behavior.
        // But given that it this is called during artboard initialization
        // it should probably be safe to remove.
        var instancedStateMachineNames = this.stateMachines.map(function (a) { return a.name; });
        for (var i = 0; i < animatables.length; i++) {
            var aIndex = instancedStateMachineNames.indexOf(animatables[i]);
            if (aIndex >= 0) {
                this.stateMachines[aIndex].playing = playing;
            }
            else {
                // Try to create a new state machine instance
                var sm = this.artboard.stateMachineByName(animatables[i]);
                if (sm) {
                    var newStateMachine = new StateMachine(sm, this.runtime, playing, this.artboard, this.onInputChange);
                    if (semanticsActive) {
                        newStateMachine.enableSemantics();
                    }
                    this.stateMachines.push(newStateMachine);
                }
                else {
                    console.warn("State Machine with name ".concat(animatables[i], " not found. Falling back to find an animation with the same name."));
                    // TODO: Remove this fallback in next major release as it complicates initialization.
                    // In order to maintain compatibility with current behavior, if a state machine is not found
                    // we look for an animation with the same name
                    this.initLinearAnimations([animatables[i]], playing, true);
                }
            }
        }
    };
    /**
     * Play the named animations/state machines
     * @param animatables the names of the animations/machines to play; plays all if empty
     * @returns a list of the playing items
     */
    Animator.prototype.play = function (animatables) {
        return this.add(animatables, true);
    };
    /**
     * Advance state machines if they are paused after initialization
     */
    Animator.prototype.advanceIfPaused = function () {
        this.stateMachines.forEach(function (sm) {
            if (!sm.playing) {
                sm.advanceAndApply(0);
            }
        });
    };
    /**
     * Pauses named animations and state machines, or everything if nothing is
     * specified
     * @param animatables names of the animations and state machines to pause
     * @returns a list of names of the animations and state machines paused
     */
    Animator.prototype.pause = function (animatables) {
        return this.add(animatables, false);
    };
    /**
     * Set time of named animations
     * @param animations names of the animations to scrub
     * @param value time scrub value, a floating point number to which the playhead is jumped
     * @returns a list of names of the animations that were scrubbed
     */
    Animator.prototype.scrub = function (animatables, value) {
        var forScrubbing = this.animations.filter(function (a) {
            return animatables.includes(a.name);
        });
        forScrubbing.forEach(function (a) { return (a.scrubTo = value); });
        return forScrubbing.map(function (a) { return a.name; });
    };
    Object.defineProperty(Animator.prototype, "playing", {
        /**
         * Returns a list of names of all animations and state machines currently
         * playing
         */
        get: function () {
            return this.animations
                .filter(function (a) { return a.playing; })
                .map(function (a) { return a.name; })
                .concat(this.stateMachines.filter(function (m) { return m.playing; }).map(function (m) { return m.name; }));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animator.prototype, "paused", {
        /**
         * Returns a list of names of all animations and state machines currently
         * paused
         */
        get: function () {
            return this.animations
                .filter(function (a) { return !a.playing; })
                .map(function (a) { return a.name; })
                .concat(this.stateMachines.filter(function (m) { return !m.playing; }).map(function (m) { return m.name; }));
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Stops and removes all named animations and state machines
     * @param animatables animations and state machines to remove
     * @returns a list of names of removed items
     */
    Animator.prototype.stop = function (animatables) {
        var _this = this;
        animatables = mapToStringArray(animatables);
        // If nothing's specified, wipe them out, all of them
        var removedNames = [];
        // Stop everything
        if (animatables.length === 0) {
            removedNames = this.animations
                .map(function (a) { return a.name; })
                .concat(this.stateMachines.map(function (m) { return m.name; }));
            // Clean up before emptying the arrays
            this.animations.forEach(function (a) { return a.cleanup(); });
            this.stateMachines.forEach(function (m) { return m.cleanup(); });
            // Empty out the arrays
            this.animations.splice(0, this.animations.length);
            this.stateMachines.splice(0, this.stateMachines.length);
        }
        else {
            // Remove only the named animations/state machines
            var animationsToRemove = this.animations.filter(function (a) {
                return animatables.includes(a.name);
            });
            animationsToRemove.forEach(function (a) {
                a.cleanup();
                _this.animations.splice(_this.animations.indexOf(a), 1);
            });
            var machinesToRemove = this.stateMachines.filter(function (m) {
                return animatables.includes(m.name);
            });
            machinesToRemove.forEach(function (m) {
                m.cleanup();
                _this.stateMachines.splice(_this.stateMachines.indexOf(m), 1);
            });
            removedNames = animationsToRemove
                .map(function (a) { return a.name; })
                .concat(machinesToRemove.map(function (m) { return m.name; }));
        }
        this.eventManager.fire({
            type: EventType.Stop,
            data: removedNames,
        });
        // Return the list of animations removed
        return removedNames;
    };
    Object.defineProperty(Animator.prototype, "isPlaying", {
        /**
         * Returns true if at least one animation is active
         */
        get: function () {
            return (this.animations.reduce(function (acc, curr) { return acc || curr.playing; }, false) ||
                this.stateMachines.reduce(function (acc, curr) { return acc || curr.playing; }, false));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animator.prototype, "isPaused", {
        /**
         * Returns true if all animations are paused and there's at least one animation
         */
        get: function () {
            return (!this.isPlaying &&
                (this.animations.length > 0 || this.stateMachines.length > 0));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animator.prototype, "isStopped", {
        /**
         * Returns true if there are no playing or paused animations/state machines
         */
        get: function () {
            return this.animations.length === 0 && this.stateMachines.length === 0;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * If there are no animations or state machines, add the first one found
     * @returns the name of the animation or state machine instanced
     */
    Animator.prototype.atLeastOne = function (playing, fireEvent, semanticsActive) {
        if (fireEvent === void 0) { fireEvent = true; }
        if (semanticsActive === void 0) { semanticsActive = false; }
        var instancedName;
        if (this.animations.length === 0 && this.stateMachines.length === 0) {
            if (this.artboard.animationCount() > 0) {
                // Warn only when the v3 default would actually change what plays
                if (this.artboard.stateMachineCount() > 0) {
                    warnOnce(DeprecationKeys.defaultStateMachine, "No `stateMachine` was specified, so the artboard's first linear animation is playing by default. " +
                        "In the next major version, the artboard's state machine will be played by default instead when one exists. " +
                        "Pass the `stateMachine` parameter to adopt that behavior now.");
                }
                // Add the first animation
                this.add([(instancedName = this.artboard.animationByIndex(0).name)], playing, fireEvent);
            }
            else if (this.artboard.stateMachineCount() > 0) {
                // Add the first state machine
                this.add([(instancedName = this.artboard.stateMachineByIndex(0).name)], playing, fireEvent, semanticsActive);
            }
        }
        return instancedName;
    };
    /**
     * Checks if any animations have looped and if so, fire the appropriate event
     */
    Animator.prototype.handleLooping = function () {
        for (var _i = 0, _a = this.animations.filter(function (a) { return a.playing; }); _i < _a.length; _i++) {
            var animation = _a[_i];
            // Emit if the animation looped
            if (animation.loopValue === 0 && animation.loopCount) {
                animation.loopCount = 0;
                // This is a one-shot; if it has ended, delete the instance
                this.stop(animation.name);
            }
            else if (animation.loopValue === 1 && animation.loopCount) {
                this.eventManager.fire({
                    type: EventType.Loop,
                    data: { animation: animation.name, type: LoopType.Loop },
                });
                animation.loopCount = 0;
            }
            // Wasm indicates a loop at each time the animation
            // changes direction, so a full loop/lap occurs every
            // two loop counts
            else if (animation.loopValue === 2 && animation.loopCount > 1) {
                this.eventManager.fire({
                    type: EventType.Loop,
                    data: { animation: animation.name, type: LoopType.PingPong },
                });
                animation.loopCount = 0;
            }
        }
    };
    /**
     * Checks if states have changed in state machines and fires a statechange
     * event
     */
    Animator.prototype.handleStateChanges = function () {
        var statesChanged = [];
        for (var _i = 0, _a = this.stateMachines.filter(function (sm) { return sm.playing; }); _i < _a.length; _i++) {
            var stateMachine = _a[_i];
            statesChanged.push.apply(statesChanged, stateMachine.statesChanged);
        }
        if (statesChanged.length > 0) {
            this.eventManager.fire({
                type: EventType.StateChange,
                data: statesChanged,
            });
        }
    };
    Animator.prototype.handleAdvancing = function (time) {
        this.eventManager.fire({
            type: EventType.Advance,
            data: time,
        });
    };
    return Animator;
}());
// #endregion
// #region events
/**
 * Supported event types triggered in Rive
 */
var EventType;
(function (EventType) {
    EventType["Load"] = "load";
    EventType["LoadError"] = "loaderror";
    EventType["Play"] = "play";
    EventType["Pause"] = "pause";
    EventType["Stop"] = "stop";
    /**
     * @deprecated Loop events are deprecated and will be removed in a future
     * major version: they are only reported for linear animation playback, which
     * is deprecated. Use a state machine to control playback and data binding to
     * react to changes instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide} for how
     * to migrate.
     */
    EventType["Loop"] = "loop";
    EventType["Draw"] = "draw";
    EventType["Advance"] = "advance";
    /**
     * @deprecated Subscribing to state change events at runtime is deprecated
     * and will be removed in a future major version: use data binding (view model
     * property observers) or state machine actions to react to changes from your
     * graphic instead. See
     * {@link https://rive.app/docs/editor/state-machine/states#actions} for more details.
     */
    EventType["StateChange"] = "statechange";
    /**
     * @deprecated Subscribing to Rive Events at runtime is deprecated and will be removed in a future
     * major version: please use data binding instead. See
     * {@link https://rive.app/docs/runtimes/web/rive-events} for how to migrate.
     */
    EventType["RiveEvent"] = "riveevent";
    EventType["AudioStatusChange"] = "audiostatuschange";
})(EventType || (EventType = {}));
var riveEventsDeprecationWarning = "Subscribing to Rive Events at runtime is deprecated and will be removed in a future major version: " +
    "please use data binding instead. See " +
    "https://rive.app/docs/runtimes/web/rive-events for how to migrate.";
var stateMachineInputsDeprecationWarning = "State machine inputs are deprecated and will be removed in a future major version: " +
    "please use data binding properties instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs for how to migrate.";
var textRunsDeprecationWarning = "Text run APIs are deprecated and will be removed in a future major version: " +
    "please use data binding instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime for how to migrate.";
var loopEventsDeprecationWarning = "Loop events are deprecated and will be removed in a future major version: " +
    "they are only reported for linear animation playback, which is deprecated. " +
    "Use a state machine to control playback and data binding to react to changes instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide for how to migrate.";
var stateChangeEventsDeprecationWarning = "Subscribing to state change events at runtime is deprecated and will be removed in a future major version: " +
    "use data binding (view model property observers) or state machine actions to react to " +
    "changes from your graphic instead. See " +
    "https://rive.app/docs/editor/state-machine/states#actions for how to migrate.";
/**
 * The deprecations this runtime warns about. Each warning prints its own id, so
 * the value can be copied straight out of the console into
 * {@link Rive.suppressDeprecationWarnings}.
 */
var DeprecationKeys = {
    animationNames: "animation-names",
    animationsParam: "animations-param",
    defaultStateMachine: "default-state-machine",
    legacyConstructors: "legacy-constructors",
    legacyUnsubscribe: "legacy-unsubscribe",
    loopEvents: "loop-events",
    namesArray: "names-array",
    riveEvents: "rive-events",
    scrub: "scrub",
    stateChangeEvents: "state-change-events",
    stateMachineInputs: "state-machine-inputs",
    stateMachinesParam: "state-machines-param",
    textRuns: "text-runs",
};
// Derived from `DeprecationKeys`
var deprecationIds = new Set(Object.keys(DeprecationKeys).map(function (name) { return DeprecationKeys[name]; }));
// Deprecations that a consumer has opted out of. Kept at module scope so
// `warnOnce` can read it without referencing the `Rive` class
var suppressedDeprecations = new Set();
/** @internal Backing store for `Rive.suppressDeprecationWarnings`. */
var setSuppressedDeprecations = function (ids) {
    suppressedDeprecations.clear();
    if (!Array.isArray(ids)) {
        console.warn("[Rive] `suppressDeprecationWarnings` expects an array of deprecation ids, " +
            "received ".concat(typeof ids, ". Nothing was suppressed."));
        return;
    }
    for (var _i = 0, ids_1 = ids; _i < ids_1.length; _i++) {
        var id = ids_1[_i];
        if (deprecationIds.has(id)) {
            suppressedDeprecations.add(id);
        }
    }
};
// Deprecation warnings already emitted; each is logged at most once per page
// session to avoid flooding the console when many instances are created.
var emittedWarnings = new Set();
/**
 * Logs a deprecation warning at most once per page session, unless its id has
 * been passed to `Rive.suppressDeprecationWarnings`.
 */
var warnOnce = function (id, message) {
    if (suppressedDeprecations.has(id)) {
        return;
    }
    var key = "".concat(id, ":").concat(message);
    if (emittedWarnings.has(key)) {
        return;
    }
    emittedWarnings.add(key);
    console.warn("[Rive: ".concat(id, "] ").concat(message, "\n") +
        "To suppress this warning, set Rive.suppressDeprecationWarnings = [\"".concat(id, "\"]"));
};
/**
 * Warns that a playback-control method received an array of names; the next
 * major version restricts these parameters to a single string, since playing
 * multiple animations or state machines at once will not be supported.
 */
var warnIfNamesArray = function (names, methodName) {
    if (Array.isArray(names)) {
        warnOnce(DeprecationKeys.namesArray, "Passing an array of names to `".concat(methodName, "()` is deprecated: in the next major version this parameter will be a single string, and playing multiple animations or state machines at once will not be supported."));
    }
};
/**
 * Warns that a playback-control method received linear animation names;
 * name-based control remains supported for state machines only, so
 * user-specified linear animation names are going away in a future major
 * version.
 */
var warnDeprecatedAnimationNames = function (methodName) {
    warnOnce(DeprecationKeys.animationNames, "Passing linear animation names to `".concat(methodName, "()` is deprecated and will be removed in a future major version: ") +
        "Pass a single state machine name to control playback instead.");
};
/**
 * Looping types: one-shot, loop, and ping-pong
 * @deprecated Loop events are deprecated and will be removed in a future major
 * version: they are only reported for linear animation playback, which is
 * deprecated. Use a state machine to control playback and data binding to
 * react to changes instead.
 */
var LoopType;
(function (LoopType) {
    LoopType["OneShot"] = "oneshot";
    LoopType["Loop"] = "loop";
    LoopType["PingPong"] = "pingpong";
})(LoopType || (LoopType = {}));
// Manages Rive events and listeners
var EventManager = /** @class */ (function () {
    function EventManager(listeners) {
        if (listeners === void 0) { listeners = []; }
        this.listeners = listeners;
    }
    // Gets listeners of specified type
    EventManager.prototype.getListeners = function (type) {
        return this.listeners.filter(function (e) { return e.type === type; });
    };
    // Adds a listener
    EventManager.prototype.add = function (listener) {
        if (!this.listeners.includes(listener)) {
            this.listeners.push(listener);
        }
    };
    /**
     * Removes a listener
     * @param listener the listener with the callback to be removed
     */
    EventManager.prototype.remove = function (listener) {
        // We can't simply look for the listener as it'll be a different instance to
        // one originally subscribed. Find all the listeners of the right type and
        // then check their callbacks which should match.
        for (var i = 0; i < this.listeners.length; i++) {
            var currentListener = this.listeners[i];
            if (currentListener.type === listener.type) {
                if (currentListener.callback === listener.callback) {
                    this.listeners.splice(i, 1);
                    break;
                }
            }
        }
    };
    /**
     * Clears all listeners of specified type, or every listener if no type is
     * specified
     * @param type the type of listeners to clear, or all listeners if not
     * specified
     */
    EventManager.prototype.removeAll = function (type) {
        var _this = this;
        if (!type) {
            this.listeners.splice(0, this.listeners.length);
        }
        else {
            this.listeners
                .filter(function (l) { return l.type === type; })
                .forEach(function (l) { return _this.remove(l); });
        }
    };
    // Fires an event
    EventManager.prototype.fire = function (event) {
        var eventListeners = this.getListeners(event.type);
        eventListeners.forEach(function (listener) { return listener.callback(event); });
    };
    return EventManager;
}());
// Manages a queue of tasks
var TaskQueueManager = /** @class */ (function () {
    function TaskQueueManager(eventManager) {
        this.eventManager = eventManager;
        this.queue = [];
    }
    // Adds a task top the queue
    TaskQueueManager.prototype.add = function (task) {
        this.queue.push(task);
    };
    // Processes all tasks in the queue
    TaskQueueManager.prototype.process = function () {
        while (this.queue.length > 0) {
            var task = this.queue.shift();
            if (task === null || task === void 0 ? void 0 : task.action) {
                task.action();
            }
            if (task === null || task === void 0 ? void 0 : task.event) {
                this.eventManager.fire(task.event);
            }
        }
    };
    return TaskQueueManager;
}());
// #endregion
// #region Audio
var SystemAudioStatus;
(function (SystemAudioStatus) {
    SystemAudioStatus[SystemAudioStatus["AVAILABLE"] = 0] = "AVAILABLE";
    SystemAudioStatus[SystemAudioStatus["UNAVAILABLE"] = 1] = "UNAVAILABLE";
})(SystemAudioStatus || (SystemAudioStatus = {}));
// Class to handle audio context availability and status changes
var AudioManager = /** @class */ (function (_super) {
    __extends(AudioManager, _super);
    function AudioManager() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._started = false;
        _this._enabled = false;
        _this._status = SystemAudioStatus.UNAVAILABLE;
        return _this;
    }
    AudioManager.prototype.delay = function (time) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) { return setTimeout(resolve, time); })];
            });
        });
    };
    AudioManager.prototype.timeout = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (_, reject) { return setTimeout(reject, 50); })];
            });
        });
    };
    // Alerts animations on status changes and removes the listeners to avoid alerting twice.
    AudioManager.prototype.reportToListeners = function () {
        this.fire({ type: EventType.AudioStatusChange });
        this.removeAll();
    };
    /**
     * The audio context has been resolved.
     * Alert any listeners that we can now play audio.
     * Rive will now play audio at the configured volume.
     */
    AudioManager.prototype.enableAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (!this._enabled) {
                    this._enabled = true;
                    this._status = SystemAudioStatus.AVAILABLE;
                    this.reportToListeners();
                }
                return [2 /*return*/];
            });
        });
    };
    /**
     * Check if we are able to play audio.
     *
     * We currently check the audio context, when resume() returns before a timeout we know that the
     * audio context is running and we can enable audio.
     */
    AudioManager.prototype.testAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(this._status === SystemAudioStatus.UNAVAILABLE &&
                            this._audioContext !== null)) return [3 /*break*/, 4];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, Promise.race([this._audioContext.resume(), this.timeout()])];
                    case 2:
                        _b.sent();
                        this.enableAudio();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _b.sent();
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Establish audio for use with rive.
     * We both test if we can use audio intermittently and listen for user interaction.
     * The aim is to enable audio playback as soon as the browser allows this.
     */
    AudioManager.prototype._establishAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!this._started) return [3 /*break*/, 5];
                        this._started = true;
                        if (!(typeof window == "undefined")) return [3 /*break*/, 1];
                        this.enableAudio();
                        return [3 /*break*/, 5];
                    case 1:
                        this._audioContext = new AudioContext();
                        this.listenForUserAction();
                        _a.label = 2;
                    case 2:
                        if (!(this._status === SystemAudioStatus.UNAVAILABLE)) return [3 /*break*/, 5];
                        return [4 /*yield*/, this.testAudio()];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, this.delay(1000)];
                    case 4:
                        _a.sent();
                        return [3 /*break*/, 2];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    AudioManager.prototype.listenForUserAction = function () {
        var _this = this;
        // NOTE: AudioContexts are ready immediately if requested in a ui callback
        // we *could* re request one in this listener.
        var _clickListener = function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // note this has "better" results than calling `await this.testAudio()`
                // as we force audio to be enabled in the current thread, rather than chancing
                // the thread to be passed over for some other async context
                this.enableAudio();
                return [2 /*return*/];
            });
        }); };
        // NOTE: we should test this on mobile/pads
        document.addEventListener("pointerdown", _clickListener, {
            once: true,
        });
    };
    /**
     * Establish the audio context for rive, this lets rive know that we can play audio.
     */
    AudioManager.prototype.establishAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this._establishAudio();
                return [2 /*return*/];
            });
        });
    };
    Object.defineProperty(AudioManager.prototype, "systemVolume", {
        get: function () {
            if (this._status === SystemAudioStatus.UNAVAILABLE) {
                // We do an immediate test to avoid depending on the delay of the running test
                this.testAudio();
                return 0;
            }
            return 1;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AudioManager.prototype, "status", {
        get: function () {
            return this._status;
        },
        enumerable: false,
        configurable: true
    });
    return AudioManager;
}(EventManager));
var audioManager = new AudioManager();
var FakeResizeObserver = /** @class */ (function () {
    function FakeResizeObserver() {
    }
    FakeResizeObserver.prototype.observe = function () { };
    FakeResizeObserver.prototype.unobserve = function () { };
    FakeResizeObserver.prototype.disconnect = function () { };
    return FakeResizeObserver;
}());
var MyResizeObserver = globalThis.ResizeObserver || FakeResizeObserver;
/**
 * This class takes care of any observers that will be attached to an animation.
 * It should be treated as a singleton because observers are much more performant
 * when used for observing multiple elements by a single instance.
 */
var ObjectObservers = /** @class */ (function () {
    function ObjectObservers() {
        var _this = this;
        this._elementsMap = new Map();
        /**
         * Resize observers trigger both when the element changes its size and also when the
         * element is added or removed from the document.
         */
        this._onObservedEntry = function (entry) {
            var observed = _this._elementsMap.get(entry.target);
            // An entry queued before remove() can still arrive after it.
            if (observed) {
                observed.onResize(entry.target.clientWidth == 0 || entry.target.clientHeight == 0);
            }
            else {
                _this._resizeObserver.unobserve(entry.target);
            }
        };
        this._onObserved = function (entries) {
            entries.forEach(_this._onObservedEntry);
        };
        this._resizeObserver = new MyResizeObserver(this._onObserved);
    }
    // Adds an observable element
    ObjectObservers.prototype.add = function (element, onResize) {
        var observed = {
            onResize: onResize,
            element: element,
        };
        this._elementsMap.set(element, observed);
        this._resizeObserver.observe(element);
        return observed;
    };
    // Removes an observable element
    ObjectObservers.prototype.remove = function (observed) {
        this._resizeObserver.unobserve(observed.element);
        this._elementsMap.delete(observed.element);
    };
    return ObjectObservers;
}());
var observers = new ObjectObservers();
// #endregion
// #region Rive
var nextRiveInstanceId = 0;
// Instances whose requestAnimationFrame stopped because they settled.
var settledInstances = new Set();
// Live instances created with enableSettling.
var settlingEnabledInstanceCount = 0;
// Bumped by every asset change. The change has no owning instance to wake, so
// draw() compares this to its frame-start value and doesn't settle if it moved.
var assetGeneration = 0;
/**
 * Resolves which animation/state machine names playback should start with.
 * The `stateMachine` parameter takes priority; the deprecated plural
 * `animations`/`stateMachines` parameters apply only when it
 * is not provided.
 */
var resolveStartingPlayback = function (_a) {
    var stateMachine = _a.stateMachine, animations = _a.animations, stateMachines = _a.stateMachines;
    if (animations !== undefined) {
        warnOnce(DeprecationKeys.animationsParam, "The `animations` parameter is deprecated and will be removed in a future major version: please use the `stateMachine` parameter to play a state machine instead.");
    }
    if (stateMachines !== undefined) {
        warnOnce(DeprecationKeys.stateMachinesParam, "The `stateMachines` parameter is deprecated: please use `stateMachine` with a single state machine name instead.");
    }
    if (stateMachine) {
        return {
            startingAnimationNames: [],
            startingStateMachineNames: [stateMachine],
        };
    }
    return {
        startingAnimationNames: mapToStringArray(animations),
        startingStateMachineNames: mapToStringArray(stateMachines),
    };
};
var RiveFile = /** @class */ (function () {
    function RiveFile(params) {
        // Allow the runtime to automatically load assets hosted in Rive's runtime.
        this.enableRiveAssetCDN = true;
        // Decode parts of the file on first use instead of at import.
        this.deferDecoding = false;
        // When true, emits performance.mark/measure entries during RiveFile load.
        this.enablePerfMarks = false;
        this.referenceCount = 0;
        this.destroyed = false;
        this.selfUnref = false;
        this.bindableArtboards = [];
        // Deferred rendering was requested; the session may still be null if this
        // build has no deferred support.
        this.deferred = false;
        // The session this file imported through, null when immediate. Owned here:
        // it has to outlive the file, so it is deleted after the file is released.
        this.session = null;
        // Attaching is once per session: a detached session can never replay again,
        // so a claimed file re-imports for the next instance implicitly. Mirrors the native
        // latch (WebGL2DeferredSession::everBound, C2DDeferredSession::claim).
        this._sessionClaimed = false;
        // Releasing this file has to be deterministic once a session owns its
        // resources, so the finalizer is disarmed rather than left to GC.
        this.fileFinalizer = null;
        this.boundElsewhereWarned = false;
        this.src = params.src;
        this.buffer = params.buffer;
        this.deferred = !!params.enableGPUCanvas;
        if (params.assetLoader)
            this.assetLoader = params.assetLoader;
        this.enableRiveAssetCDN =
            typeof params.enableRiveAssetCDN == "boolean"
                ? params.enableRiveAssetCDN
                : true;
        this.deferDecoding = !!params.deferDecoding;
        this.cloud = params.cloud && (0,_runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.cloudOptions)(params.cloud);
        this.enablePerfMarks = !!params.enablePerfMarks;
        if (this.enablePerfMarks)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.enablePerfMarks = true;
        // New event management system
        this.eventManager = new EventManager();
        if (params.onLoad)
            this.on(EventType.Load, params.onLoad);
        if (params.onLoadError)
            this.on(EventType.LoadError, params.onLoadError);
    }
    RiveFile.prototype.releaseFile = function () {
        var _a, _b;
        // Release here rather than leaving it to the finalization registry. The
        // native file frees GL-backed resources when its last reference goes, and
        // callers reach this with the renderer's context current; a finalizer runs
        // with none, so those deletes would silently do nothing.
        (_a = this.fileFinalizer) === null || _a === void 0 ? void 0 : _a.release();
        (_b = this.file) === null || _b === void 0 ? void 0 : _b.unref();
        this.fileFinalizer = null;
        this.file = null;
    };
    RiveFile.prototype.releaseSession = function () {
        var _a;
        // Known limitation: cleanup() on a file an instance is still drawing
        // deletes the session under it. A RiveFile's creator holds no reference of
        // its own, so their cleanup() can take the count to zero.
        (_a = this.session) === null || _a === void 0 ? void 0 : _a.delete();
        this.session = null;
    };
    RiveFile.prototype.releaseBindableArtboards = function () {
        this.bindableArtboards.forEach(function (bindableArtboard) {
            return bindableArtboard.destroy();
        });
    };
    RiveFile.prototype.initData = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, error_1, loader, loaderWrapper, _b, error_2, fileFinalizer;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!(this.src && !this.buffer)) return [3 /*break*/, 4];
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 3, , 4]);
                        _a = this;
                        return [4 /*yield*/, loadRiveFile(this.src)];
                    case 2:
                        _a.buffer = _d.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _d.sent();
                        if (error_1 instanceof Error) {
                            throw error_1;
                        }
                        throw new RiveError(RiveFile.fileLoadErrorMessage);
                    case 4:
                        if (this.destroyed) {
                            return [2 /*return*/];
                        }
                        if (this.deferred && this.session === null) {
                            this.session = RiveFile.makeDeferredSession(this.runtime);
                        }
                        if (this.assetLoader) {
                            loaderWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.CustomFileAssetLoaderWrapper(this.runtime, this.assetLoader, this.session);
                            loader = loaderWrapper.assetLoader;
                        }
                        // Load the Rive file
                        if (this.enablePerfMarks)
                            performance.mark('rive:file-load:start');
                        _d.label = 5;
                    case 5:
                        _d.trys.push([5, 7, , 8]);
                        _b = this;
                        return [4 /*yield*/, this.runtime.load(new Uint8Array(this.buffer), loader, this.enableRiveAssetCDN, this.session, this.deferDecoding, _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.addFileCloud(this.runtime, (_c = this.cloud) !== null && _c !== void 0 ? _c : null))];
                    case 6:
                        _b.file = _d.sent();
                        return [3 /*break*/, 8];
                    case 7:
                        error_2 = _d.sent();
                        // The finalizer that would reclaim the session is only registered once
                        // the import succeeds, so a failed load has to release it here.
                        this.releaseSession();
                        throw error_2;
                    case 8:
                        if (this.enablePerfMarks) {
                            performance.mark('rive:file-load:end');
                            performance.measure('rive:file-load', 'rive:file-load:start', 'rive:file-load:end');
                        }
                        if (this.destroyed) {
                            this.releaseFile();
                            this.releaseSession();
                            return [2 /*return*/];
                        }
                        if (this.file === null) {
                            // A malformed file resolves to null rather than rejecting. Release the
                            // session now: a finalizer for a file that does not exist would keep it
                            // alive until GC, or for as long as the caller holds the failed RiveFile.
                            this.releaseSession();
                            this.fireLoadError(RiveFile.fileLoadErrorMessage);
                            return [2 /*return*/];
                        }
                        fileFinalizer = new _utils__WEBPACK_IMPORTED_MODULE_3__.FileFinalizer(this.file, this.session);
                        this.fileFinalizer = fileFinalizer;
                        _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(this, fileFinalizer);
                        this.eventManager.fire({
                            type: EventType.Load,
                            data: this,
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    RiveFile.prototype.loadRiveFileBytes = function () {
        return __awaiter(this, void 0, void 0, function () {
            var bufferPromise;
            return __generator(this, function (_a) {
                if (this.enablePerfMarks)
                    performance.mark('rive:fetch-riv:start');
                bufferPromise = this.src
                    ? loadRiveFile(this.src)
                    : Promise.resolve(this.buffer);
                if (this.enablePerfMarks && this.src) {
                    bufferPromise.then(function () {
                        performance.mark('rive:fetch-riv:end');
                        performance.measure('rive:fetch-riv', 'rive:fetch-riv:start', 'rive:fetch-riv:end');
                    });
                }
                return [2 /*return*/, bufferPromise];
            });
        });
    };
    RiveFile.prototype.loadRuntime = function () {
        return __awaiter(this, void 0, void 0, function () {
            var runtimePromise;
            return __generator(this, function (_a) {
                if (this.enablePerfMarks)
                    performance.mark('rive:await-wasm:start');
                runtimePromise = _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.awaitInstance();
                if (this.enablePerfMarks) {
                    runtimePromise.then(function () {
                        performance.mark('rive:await-wasm:end');
                        performance.measure('rive:await-wasm', 'rive:await-wasm:start', 'rive:await-wasm:end');
                    });
                }
                return [2 /*return*/, runtimePromise];
            });
        });
    };
    RiveFile.prototype.init = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, bufferResolved, runtimeResolved, error_3;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        // If no source file url specified, it's a bust
                        if (!this.src && !this.buffer) {
                            this.fireLoadError(RiveFile.missingErrorMessage);
                            return [2 /*return*/];
                        }
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, Promise.all([this.loadRiveFileBytes(), this.loadRuntime()])];
                    case 2:
                        _a = _b.sent(), bufferResolved = _a[0], runtimeResolved = _a[1];
                        if (this.destroyed) {
                            return [2 /*return*/];
                        }
                        // .riv file buffer and WASM runtime instance
                        this.buffer = bufferResolved;
                        this.runtime = runtimeResolved;
                        if (this.enablePerfMarks)
                            performance.mark('rive:init-data:start');
                        return [4 /*yield*/, this.initData()];
                    case 3:
                        _b.sent();
                        if (this.enablePerfMarks) {
                            performance.mark('rive:init-data:end');
                            performance.measure('rive:init-data', 'rive:init-data:start', 'rive:init-data:end');
                        }
                        return [3 /*break*/, 5];
                    case 4:
                        error_3 = _b.sent();
                        this.fireLoadError(error_3 instanceof Error ? error_3.message : RiveFile.fileLoadErrorMessage);
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    RiveFile.prototype.fireLoadError = function (message) {
        this.eventManager.fire({
            type: EventType.LoadError,
            data: message,
        });
        throw new RiveError(message);
    };
    /**
     * Subscribe to Rive-generated events
     * @param type the type of event to subscribe to
     * @param callback callback to fire when the event occurs
     */
    RiveFile.prototype.on = function (type, callback) {
        this.eventManager.add({
            type: type,
            callback: callback,
        });
    };
    /**
     * Unsubscribes from a Rive-generated event
     * @param type the type of event to unsubscribe from
     * @param callback the callback to unsubscribe
     */
    RiveFile.prototype.off = function (type, callback) {
        this.eventManager.remove({
            type: type,
            callback: callback,
        });
    };
    RiveFile.prototype.cleanup = function () {
        this.referenceCount -= 1;
        if (this.referenceCount <= 0) {
            this.removeAllRiveEventListeners();
            this.releaseFile();
            this.releaseBindableArtboards();
            // Everything imported through the session is gone; the session can go.
            this.releaseSession();
            this.destroyed = true;
        }
    };
    // Deferred is only compiled into some runtime builds, so feature detect it
    // and degrade to an immediate import rather than failing the load.
    RiveFile.makeDeferredSession = function (runtime) {
        var _a, _b;
        var session = (_b = (_a = runtime.makeDeferredSession) === null || _a === void 0 ? void 0 : _a.call(runtime)) !== null && _b !== void 0 ? _b : null;
        if (session === null && !RiveFile.deferredUnsupportedWarned) {
            RiveFile.deferredUnsupportedWarned = true;
            console.warn("Rive: `enableGPUCanvas: true` was ignored because this runtime build has no GPU Canvas support; importing in immediate mode. Use a @rive-app/webgl2 or @rive-app/canvas build with deferred rendering compiled in.");
        }
        return session;
    };
    Object.defineProperty(RiveFile.prototype, "deferredSession", {
        /**
         * @internal The deferred session this file imported through, or null if it
         * was imported in immediate mode.
         */
        get: function () {
            return this.session;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(RiveFile.prototype, "deferredRequested", {
        /**
         * @internal Whether deferred was asked for, even when this build could not
         * honor it and imported immediate.
         */
        get: function () {
            return this.deferred;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(RiveFile.prototype, "sessionClaimed", {
        /**
         * @internal Whether this file's session has ever been attached to a renderer.
         * Attaching is once per session, so a claimed file re-imports for the next
         * instance even after the renderer it was bound to is gone.
         */
        get: function () {
            return this._sessionClaimed;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * @internal Marks this file's session as spent. There is no matching release:
     * a session that has been attached can never replay for another renderer.
     */
    RiveFile.prototype.claimSession = function () {
        this._sessionClaimed = true;
    };
    /**
     * @internal One warning per file however many instances collide on it.
     */
    RiveFile.prototype.warnBoundElsewhereOnce = function () {
        if (this.boundElsewhereWarned) {
            return;
        }
        this.boundElsewhereWarned = true;
        console.warn("Rive: this deferred RiveFile is already bound to another Rive instance's canvas, and a deferred session cannot span canvases. Re-importing the file for this instance (an extra parse of the retained buffer, no extra network request).");
    };
    /**
     * @internal Re-imports this file from its retained buffer into a mode of its
     * own. The copy is owned by whoever asked for it and never joins this file's
     * reference count.
     */
    RiveFile.prototype.reimport = function (deferred) {
        return __awaiter(this, void 0, void 0, function () {
            var copy;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        copy = new RiveFile({
                            buffer: this.buffer,
                            assetLoader: this.assetLoader,
                            enableRiveAssetCDN: this.enableRiveAssetCDN,
                            deferDecoding: this.deferDecoding,
                            cloud: this.cloud,
                            enablePerfMarks: this.enablePerfMarks,
                            enableGPUCanvas: deferred,
                        });
                        return [4 /*yield*/, copy.init()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, copy];
                }
            });
        });
    };
    /**
     * Unsubscribes all Rive listeners from an event type, or everything if no type is
     * given
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    RiveFile.prototype.removeAllRiveEventListeners = function (type) {
        this.eventManager.removeAll(type);
    };
    RiveFile.prototype.getInstance = function () {
        if (this.file !== null) {
            this.referenceCount += 1;
            return this.file;
        }
    };
    RiveFile.prototype.destroyIfUnused = function () {
        if (this.referenceCount <= 0) {
            this.cleanup();
        }
    };
    RiveFile.prototype.createBindableArtboard = function (nativeBindableArtboard) {
        if (nativeBindableArtboard != null) {
            var bindableArtboard = new BindableArtboard(nativeBindableArtboard);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(bindableArtboard, bindableArtboard.nativeArtboard);
            this.bindableArtboards.push(bindableArtboard);
            return bindableArtboard;
        }
        return null;
    };
    /**
     * @deprecated This function is deprecated. For better stability and memory management
     * use `getBindableArtboard()` instead.
     * @param {string} name - The name of the artboard.
     * @returns {Artboard} The artboard to bind to.
     */
    RiveFile.prototype.getArtboard = function (name) {
        var nativeArtboard = this.file.artboardByName(name);
        if (nativeArtboard != null) {
            return new Artboard(nativeArtboard, this);
        }
    };
    RiveFile.prototype.getBindableArtboard = function (name) {
        var nativeArtboard = this.file.bindableArtboardByName(name);
        return this.createBindableArtboard(nativeArtboard);
    };
    RiveFile.prototype.getDefaultBindableArtboard = function () {
        var nativeArtboard = this.file.bindableArtboardDefault();
        return this.createBindableArtboard(nativeArtboard);
    };
    RiveFile.prototype.internalBindableArtboardFromArtboard = function (artboard) {
        var nativeBindableArtboard = this.file.internalBindableArtboardFromArtboard(artboard);
        return this.createBindableArtboard(nativeBindableArtboard);
    };
    RiveFile.prototype.viewModelByName = function (name) {
        var viewModel = this.file.viewModelByName(name);
        if (viewModel !== null) {
            return new ViewModel(viewModel);
        }
        return null;
    };
    /**
     * @returns the names of the file's global view models, in file order.
     */
    RiveFile.prototype.globalViewModelNames = function () {
        return this.file.globalViewModelNames();
    };
    // Error message for missing source or buffer
    RiveFile.missingErrorMessage = "Rive source file or data buffer required";
    // Error message for file load error
    RiveFile.fileLoadErrorMessage = "The file failed to load";
    // Deferred support is per build, so the warning is per page, not per file.
    RiveFile.deferredUnsupportedWarned = false;
    return RiveFile;
}());

var Rive = /** @class */ (function () {
    function Rive(params) {
        var _this = this;
        var _a, _b, _c, _d, _e, _f;
        // Tracks if a Rive file is loaded
        this.loaded = false;
        // Tracks if a Rive file is destroyed
        this.destroyed = false;
        // Reference of an object that handles any observers for the animation
        this._observed = null;
        /**
         * Tracks if a Rive file is loaded; we need this in addition to loaded as some
         * commands (e.g. contents) can be called as soon as the file is loaded.
         * However, playback commands need to be queued and run in order once initial
         * animations and autoplay has been sorted out. This applies to play, pause,
         * and start.
         */
        this.readyForPlaying = false;
        // Deferred rendering was requested for this instance. The file it renders
        // has the final say, since a file's mode is fixed at import.
        this.deferredRenderer = false;
        // Whether a deferred instance may hand its canvas to the replay worker.
        this.useReplayWorker = true;
        // Decides the context attributes on every init(); cleared if the renderer can't inkbleed.
        this._inkbleedCapable = false;
        this._inkbleed = false;
        // Whether this instance imported the file in `riveFile` (true) or the caller
        // supplied it (false). Only a file we imported may be released without a
        // matching getInstance(): a caller's file is theirs however this init ends.
        this.ownsRiveFile = false;
        // Runtime artboard
        this.artboard = null;
        // place to clear up pointer/touch event listeners
        this.eventCleanup = null;
        // Manages keyboard and DOM-focus interactions for the canvas.
        this._keyboardInteractions = null;
        // Polls game controllers and forwards input to the first playing state machine.
        this._gamepadInteractions = null;
        this.shouldDisableRiveListeners = false;
        this.shouldDisableGamepad = false;
        this._gamepadOptions = {
            requireFocus: false,
        };
        this.automaticallyHandleEvents = false;
        this.dispatchPointerExit = true;
        // Allow all pointers to be passed to the runtime
        this.enableMultiTouch = false;
        // Allow the runtime to automatically load assets hosted in Rive's runtime.
        this.enableRiveAssetCDN = true;
        // Forwarded to the file this instance imports itself.
        this.deferDecoding = false;
        this.semanticsMode = _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Disabled;
        this.semanticsOptions = {
            riveCanvasLabel: "Rive animation",
        };
        /** True when this instance may drain semantics and render the overlay. */
        this._semanticsActive = false;
        // Keep a local value of the set volume to update it asynchronously
        this._volume = 1;
        // Keep a local value of the set width to update it asynchronously
        this._artboardWidth = undefined;
        // Keep a local value of the set height to update it asynchronously
        this._artboardHeight = undefined;
        // Keep a local value of the device pixel ratio used in rendering and canvas/artboard resizing
        this._devicePixelRatioUsed = 1;
        // The canvas size the renderer shrank the canvas to, and by how much.
        this._sizeLimitedCanvas = null;
        // Whether the canvas element's size is 0
        this._hasZeroSize = false;
        // Whether a draw operation needs to be forced
        this._needsRedraw = false;
        // Canvas width and height. Values are lazily updated so they might
        // not be in sync with current canvas size.
        this._currentCanvasWidth = 0;
        this._currentCanvasHeight = 0;
        // Audio event listener
        this._audioEventListener = null;
        // draw method bound to the class
        this._boundDraw = null;
        // Page visibility handler — prevents state machine advancing / rAF from being invoked with large time delta
        // when the browser tab is switched back to after being hidden.
        this._pageVisibilityHandler = null;
        // True only when the page visibility handler itself cancelled an active frame.
        // Set by stopRendering(), cleared by startRendering(). Prevents the
        // visibilitychange handler from restarting a rendering loop the caller intentionally stopped.
        this._explicitlyStoppedRendering = false;
        this._enableSettling = false;
        // Bumped by every wake. draw() compares it to its frame-start value and
        // doesn't settle if a wake happened mid-frame (e.g. from a callback), since
        // that change wasn't advanced.
        this._wakeGeneration = 0;
        // Registered on bound view model instances so their writes restart this instance's loop.
        this._wakeFromViewModel = function () { return _this.wake(); };
        this._viewModelInstance = null;
        // User-provided global view model instances, keyed by their global view
        // model's name. Globals not present here are still driven by the default
        // instances the runtime seeds; the getter only surfaces instances the user
        // has explicitly set.
        this._globalViewModelInstances = new Map();
        this._dataEnums = null;
        this._tabIndex = null;
        this._prevHasFocus = false;
        this._prevWantsTextInputSession = false;
        // Pointer-down defers the proxy focus: mousedown's default would refocus the canvas and
        // touchstart isn't user activation; pointer-up focuses it.
        this._inPointerDownDrain = false;
        this._focusOptions = {
            allowFocusInterrupt: false,
        };
        // Tracks the semantic tree for the given graphic
        this._semanticTree = null;
        this._accessibilityOverlay = null;
        /**
         * True when an input to the accessibility overlay's artboard→canvas transform
         * (layout fit/alignment/bounds, devicePixelRatio, or layout scale) has changed
         * and the matrix must be recomputed on the next overlay update. Avoids calling
         * computeAlignment every frame when only the semantic tree changed.
         */
        this._overlayTransformDirty = true;
        // Module-level counter for unique instance IDs for semantic overlay containers
        this._instanceId = "".concat(nextRiveInstanceId++);
        this.drawOptimization = DrawOptimizationOptions.DrawOnChanged;
        // When true, emits performance.mark/measure entries for load and render.
        this.enablePerfMarks = false;
        // Durations to generate a frame for the last second. Used for performance profiling.
        this.durations = [];
        this.frameTimes = [];
        this.frameCount = 0;
        this.isTouchScrollEnabled = false;
        this.onCanvasResize = function (hasZeroSize) {
            var toggledDisplay = _this._hasZeroSize !== hasZeroSize;
            _this._hasZeroSize = hasZeroSize;
            if (!hasZeroSize) {
                if (toggledDisplay) {
                    _this.resizeDrawingSurfaceToCanvas();
                }
            }
            else if (!_this._layout.maxX || !_this._layout.maxY) {
                _this.resizeToCanvas();
            }
        };
        this.isEditingHostFocused = function () { var _a, _b; return (_b = (_a = _this._keyboardInteractions) === null || _a === void 0 ? void 0 : _a.isEditingHostFocused()) !== null && _b !== void 0 ? _b : false; };
        this.isFocusWithinCanvas = function () {
            var _a, _b, _c;
            if (typeof document === "undefined") {
                return false;
            }
            // Inside a shadow root, document.activeElement is the shadow host.
            var root = _this.canvas instanceof HTMLCanvasElement ? _this.canvas.getRootNode() : null;
            var active = (_a = (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot
                ? root.activeElement
                : null)) !== null && _a !== void 0 ? _a : document.activeElement;
            if (!active) {
                return false;
            }
            // Canvas, overlay and the text input proxy.
            if (_this._keyboardInteractions) {
                return _this._keyboardInteractions.isInFocusDomain(active);
            }
            if (active === _this.canvas) {
                return true;
            }
            var overlay = (_c = (_b = _this._accessibilityOverlay) === null || _b === void 0 ? void 0 : _b.getSemanticOverlayContainer()) !== null && _c !== void 0 ? _c : null;
            return !!overlay && overlay.contains(active);
        };
        // rAF time of the last frame; 0 makes the next frame start the clock.
        this.lastRenderTime = 0;
        // Tracks the current animation frame request
        this.frameRequestId = null;
        /**
         * Used be draw to track when a second of active rendering time has passed.
         * Used for debugging purposes
         */
        this.renderSecondTimer = 0;
        this._boundDraw = this.draw.bind(this);
        if (typeof document !== 'undefined') {
            this._pageVisibilityHandler = this._onPageVisibilityChange.bind(this);
            document.addEventListener('visibilitychange', this._pageVisibilityHandler);
        }
        this.canvas = params.canvas;
        if (params.canvas.constructor === HTMLCanvasElement) {
            this._observed = observers.add(this.canvas, this.onCanvasResize);
        }
        this._currentCanvasWidth = this.canvas.width;
        this._currentCanvasHeight = this.canvas.height;
        this.src = params.src;
        this.buffer = params.buffer;
        this.riveFile = params.riveFile;
        this.layout = (_a = params.layout) !== null && _a !== void 0 ? _a : new Layout();
        this.shouldDisableRiveListeners = !!params.shouldDisableRiveListeners;
        this.shouldDisableGamepad = !!params.shouldDisableGamepad;
        this._gamepadOptions = (_b = params.gamepadOptions) !== null && _b !== void 0 ? _b : this._gamepadOptions;
        this.isTouchScrollEnabled = !!params.isTouchScrollEnabled;
        if (params.automaticallyHandleEvents) {
            warnOnce(DeprecationKeys.riveEvents, "The `automaticallyHandleEvents` parameter is deprecated. " +
                riveEventsDeprecationWarning);
        }
        this.automaticallyHandleEvents = !!params.automaticallyHandleEvents;
        this.dispatchPointerExit =
            params.dispatchPointerExit === false
                ? params.dispatchPointerExit
                : this.dispatchPointerExit;
        this.enableMultiTouch = !!params.enableMultiTouch;
        this.drawOptimization = (_c = params.drawingOptions) !== null && _c !== void 0 ? _c : this.drawOptimization;
        this._enableSettling = !!params.enableSettling;
        if (this._enableSettling) {
            settlingEnabledInstanceCount++;
        }
        this.enableRiveAssetCDN =
            params.enableRiveAssetCDN === undefined
                ? true
                : params.enableRiveAssetCDN;
        this.deferDecoding = !!params.deferDecoding;
        this.cloud = params.cloud && (0,_runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.cloudOptions)(params.cloud);
        this.enablePerfMarks = !!params.enablePerfMarks;
        if (this.enablePerfMarks)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.enablePerfMarks = true;
        this._focusOptions = (_d = params.focusOptions) !== null && _d !== void 0 ? _d : this._focusOptions;
        this._tabIndex = (_e = params.tabIndex) !== null && _e !== void 0 ? _e : null;
        this.deferredRenderer = !!params.enableGPUCanvas;
        this.useReplayWorker = (_f = params.useReplayWorker) !== null && _f !== void 0 ? _f : true;
        this._inkbleedCapable = !!params.enableInkbleed;
        this._inkbleed = this._inkbleedCapable;
        // New event management system
        this.eventManager = new EventManager();
        if (params.onLoad)
            this.on(EventType.Load, params.onLoad);
        if (params.onLoadError)
            this.on(EventType.LoadError, params.onLoadError);
        if (params.onPlay)
            this.on(EventType.Play, params.onPlay);
        if (params.onPause)
            this.on(EventType.Pause, params.onPause);
        if (params.onStop)
            this.on(EventType.Stop, params.onStop);
        if (params.onLoop)
            this.on(EventType.Loop, params.onLoop);
        if (params.onStateChange)
            this.on(EventType.StateChange, params.onStateChange);
        if (params.onAdvance)
            this.on(EventType.Advance, params.onAdvance);
        /**
         * @deprecated Use camelCase'd versions instead.
         */
        if (params.onload && !params.onLoad)
            this.on(EventType.Load, params.onload);
        if (params.onloaderror && !params.onLoadError)
            this.on(EventType.LoadError, params.onloaderror);
        if (params.onplay && !params.onPlay)
            this.on(EventType.Play, params.onplay);
        if (params.onpause && !params.onPause)
            this.on(EventType.Pause, params.onpause);
        if (params.onstop && !params.onStop)
            this.on(EventType.Stop, params.onstop);
        if (params.onloop && !params.onLoop)
            this.on(EventType.Loop, params.onloop);
        if (params.onstatechange && !params.onStateChange)
            this.on(EventType.StateChange, params.onstatechange);
        /**
         * Asset loading
         */
        if (params.assetLoader)
            this.assetLoader = params.assetLoader;
        // Hook up the task queue
        this.taskQueue = new TaskQueueManager(this.eventManager);
        this.init({
            src: this.src,
            buffer: this.buffer,
            riveFile: this.riveFile,
            autoplay: params.autoplay,
            autoBind: params.autoBind,
            stateMachine: params.stateMachine,
            animations: params.animations,
            stateMachines: params.stateMachines,
            artboard: params.artboard,
            useOffscreenRenderer: params.useOffscreenRenderer,
            tabIndex: params.tabIndex,
            semanticsMode: params.semanticsMode,
            semanticsOptions: params.semanticsOptions,
            enableGPUCanvas: this.deferredRenderer,
        });
    }
    Object.defineProperty(Rive, "suppressDeprecationWarnings", {
        /**
         * Deprecation warnings to silence, by {@link DeprecationId}. Each warning
         * prints the id needed to silence it, so you can copy it out of the console.
         *
         * ```ts
         * Rive.suppressDeprecationWarnings = ["rive-events", "text-runs"];
         * ```
         *
         * Assigning replaces the whole list.
         * There is no option to silence everything
         */
        get: function () {
            return Object.freeze(Array.from(suppressedDeprecations));
        },
        set: function (ids) {
            setSuppressedDeprecations(ids);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "canvasPixelRatio", {
        // Canvas pixels per CSS pixel: the device pixel ratio, times the renderer's
        // shrink while the canvas keeps the size it was shrunk to.
        get: function () {
            var _a, _b;
            var limited = this._sizeLimitedCanvas;
            var scale = limited &&
                limited.width === ((_a = this.canvas) === null || _a === void 0 ? void 0 : _a.width) &&
                limited.height === ((_b = this.canvas) === null || _b === void 0 ? void 0 : _b.height)
                ? limited.scale
                : 1;
            return this._devicePixelRatioUsed * scale;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "viewModelCount", {
        get: function () {
            return this.file.viewModelCount();
        },
        enumerable: false,
        configurable: true
    });
    // Alternative constructor to build a Rive instance from an interface/object
    Rive.new = function (params) {
        warnOnce(DeprecationKeys.legacyConstructors, "This function is deprecated: please use `new Rive({})` instead");
        return new Rive(params);
    };
    /**
     * @experimental Turns on semantics and the accessibility overlay for this
     * instance. Idempotent; safe to call before or after load. Use this to drive
     * a consumer-controlled accessibility toggle when constructed with the
     * default {@link SemanticMode.Disabled}.
     */
    Rive.prototype.enableSemantics = function () {
        this.wake();
        this.semanticsMode = _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Enabled;
        this.activateSemantics();
    };
    Rive.prototype.activateSemantics = function () {
        if (this._semanticsActive || this.semanticsMode === _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Disabled) {
            return;
        }
        this._semanticsActive = true;
        this.syncSemanticsOnStateMachines();
    };
    Rive.prototype.syncSemanticsOnStateMachines = function () {
        if (!this._semanticsActive || !this.animator) {
            return;
        }
        for (var _i = 0, _a = this.animator.stateMachines; _i < _a.length; _i++) {
            var stateMachine = _a[_i];
            stateMachine.enableSemantics();
        }
    };
    /**
     * Tears down the semantic tree and accessibility overlay. The overlay captures the
     * active state machine in its action closures, so it must not outlive the
     * instances it points at (reset/load delete them)
     */
    Rive.prototype.cleanupSemantics = function () {
        this._semanticTree = null;
        if (this._accessibilityOverlay) {
            this._accessibilityOverlay.destroy();
            this._accessibilityOverlay = null;
        }
    };
    // Event handler for when audio context becomes available
    Rive.prototype.onSystemAudioChanged = function () {
        this.volume = this._volume;
    };
    // Initializes the Rive object either from constructor or load()
    Rive.prototype.init = function (_a) {
        var _this = this;
        var _b, _c, _d, _e, _f;
        var src = _a.src, buffer = _a.buffer, riveFile = _a.riveFile, stateMachine = _a.stateMachine, animations = _a.animations, stateMachines = _a.stateMachines, artboard = _a.artboard, _g = _a.autoplay, autoplay = _g === void 0 ? false : _g, _h = _a.useOffscreenRenderer, useOffscreenRenderer = _h === void 0 ? false : _h, _j = _a.autoBind, autoBind = _j === void 0 ? false : _j, tabIndex = _a.tabIndex, semanticsMode = _a.semanticsMode, semanticsOptions = _a.semanticsOptions, enableGPUCanvas = _a.enableGPUCanvas;
        if (this.destroyed) {
            return;
        }
        // Validated before any state changes, so a call with no source leaves a
        // running instance untouched.
        if (!src && !buffer && !riveFile) {
            throw new RiveError(Rive.missingErrorMessage);
        }
        // Reload releases the outgoing file in the same order cleanup() uses:
        // artboard, then the renderer's session, then the file. The artboard goes
        // first because it holds an rcp<File> and its resources came from the
        // session about to be released. stop() has already deleted the animation
        // and state machine instances; reload deliberately skips cleanupInstances(),
        // which would also drop the event listeners load() keeps in place.
        if (this.artboard) {
            // Free GPU-backed resources with their own context current. No-op on
            // the canvas2d build.
            (_c = (_b = this.renderer) === null || _b === void 0 ? void 0 : _b.bindContext) === null || _c === void 0 ? void 0 : _c.call(_b);
            (_d = this.animator) === null || _d === void 0 ? void 0 : _d.stop();
            this.artboard.delete();
            this.artboard = null;
        }
        // Detach before the session is deleted: the handle dies with it.
        if (this.renderer) {
            (_f = (_e = this.renderer).detachSession) === null || _f === void 0 ? void 0 : _f.call(_e);
        }
        this.releaseCurrentRiveFile(/* isTeardown */ false);
        this.src = src;
        this.buffer = buffer;
        this.riveFile = riveFile;
        // initData flips this if it ends up importing the file itself.
        this.ownsRiveFile = false;
        // Sticky across reloads so a constructor-set flag survives; an explicit
        // `false` still turns it off.
        this.deferredRenderer = enableGPUCanvas !== null && enableGPUCanvas !== void 0 ? enableGPUCanvas : this.deferredRenderer;
        this._tabIndex = tabIndex !== null && tabIndex !== void 0 ? tabIndex : null;
        this.semanticsMode = semanticsMode !== null && semanticsMode !== void 0 ? semanticsMode : _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Disabled;
        this.semanticsOptions = semanticsOptions !== null && semanticsOptions !== void 0 ? semanticsOptions : this.semanticsOptions;
        // Names of the animations and state machines that should be initialized
        var _k = resolveStartingPlayback({
            stateMachine: stateMachine,
            animations: animations,
            stateMachines: stateMachines,
        }), startingAnimationNames = _k.startingAnimationNames, startingStateMachineNames = _k.startingStateMachineNames;
        // Ensure loaded is marked as false if loading new file
        this.loaded = false;
        this.readyForPlaying = false;
        this.lastRenderTime = 0;
        // Ensure the runtime is loaded. On WebGPU, also wait for a device, which
        // is replaced asynchronously after the last one was lost; a failure
        // surfaces when the renderer is made.
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.awaitInstance()
            .then(function (runtime) {
            return runtime.initWebGPU
                ? runtime.initWebGPU().then(function () { return runtime; }, function () { return runtime; })
                : runtime;
        })
            .then(function (runtime) {
            var _a, _b;
            if (_this.destroyed) {
                return;
            }
            _this.runtime = runtime;
            runtime.onAssetChange = Rive.wakeSettledInstances;
            _this.removeRiveListeners();
            // load() reinitializes without cleanupInstances(); drop any stale overlay
            // bound to the previous file's state machines (no-op on first construct).
            _this.cleanupSemantics();
            _this.deleteRiveRenderer();
            // Read before making the renderer: a WebGPU canvas with no size comes
            // back from it 1x1.
            var unsized = !(_this.canvas.width || _this.canvas.height);
            // Get the canvas where you want to render the animation and create a renderer
            if (_this.enablePerfMarks)
                performance.mark('rive:make-renderer:start');
            try {
                // Always immediate at creation; a deferred file attaches its session
                // to this renderer once the file has loaded.
                _this.renderer = _this.runtime.makeRenderer(_this.canvas, useOffscreenRenderer, {
                    inkbleed: _this._inkbleedCapable,
                    // An immediate file would only re-import for the worker.
                    replayWorker: _this.deferredRenderer &&
                        ((_b = (_a = _this.riveFile) === null || _a === void 0 ? void 0 : _a.deferredRequested) !== null && _b !== void 0 ? _b : true) &&
                        _this.useReplayWorker,
                    onCanvasSizeLimited: function (width, height) {
                        return _this.followRendererResize(width, height);
                    },
                    // Draws notice a restored context, so one has to be scheduled.
                    onContextRestored: function () {
                        _this.removeFromSettledInstances();
                        if (!_this._explicitlyStoppedRendering) {
                            _this.scheduleRendering();
                        }
                    },
                });
                if (!_this.renderer) {
                    throw new Error("Renderer is null, cannot render Rive on the canvas.");
                }
            }
            catch (e) {
                console.error(e);
                throw new RiveError(_this.runtime.initWebGPU
                    ? "Unable to create the renderer, your environment may not support WebGPU. Try the @rive-app/webgl2 runtime as an alternative."
                    : "Unable to create the renderer, your environment may not support WebGL. Try the @rive-app/canvas runtime as an alternative.");
            }
            if (_this._inkbleedCapable) {
                _this.applyInkbleed();
            }
            if (_this.enablePerfMarks) {
                performance.mark('rive:make-renderer:end');
                performance.measure('rive:make-renderer', 'rive:make-renderer:start', 'rive:make-renderer:end');
            }
            // Initial size adjustment based on devicePixelRatio if no width/height are
            // specified explicitly
            if (unsized) {
                _this.resizeDrawingSurfaceToCanvas();
            }
            // Load Rive data from a source uri or a data buffer
            _this.initData(artboard, startingAnimationNames, startingStateMachineNames, autoplay, autoBind)
                .then(function (hasInitialized) {
                if (hasInitialized) {
                    return _this.setupRiveListeners();
                }
            })
                .catch(function (e) {
                // initData already catches RiveErrors for load issues like artboard/state machine initialization
                // failures, so just console error and catch here so we don't double-fire the LoadError event
                console.error(e);
            });
        })
            .catch(function (e) {
            _this.eventManager.fire({ type: EventType.LoadError, data: e.message });
        });
    };
    /**
     * Setup Rive Listeners on the canvas
     * @param riveListenerOptions - Enables TouchEvent events on the canvas. Set to true to allow
     * touch scrolling on the canvas element on touch-enabled devices
     * i.e. { isTouchScrollEnabled: true }
     */
    Rive.prototype.setupRiveListeners = function (riveListenerOptions) {
        var _this = this;
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        if (!this.shouldDisableRiveListeners) {
            var playingStateMachines = this.animator.stateMachines.filter(function (sm) { return sm.playing; });
            var activeStateMachines = playingStateMachines
                .filter(function (sm) { return _this.runtime.hasListeners(sm.instance); })
                .map(function (sm) { return sm.instance; });
            var touchScrollEnabledOption = this.isTouchScrollEnabled;
            var dispatchPointerExit = this.dispatchPointerExit;
            var enableMultiTouch = this.enableMultiTouch;
            if (riveListenerOptions &&
                "isTouchScrollEnabled" in riveListenerOptions) {
                touchScrollEnabledOption = riveListenerOptions.isTouchScrollEnabled;
            }
            this.eventCleanup = (0,_utils__WEBPACK_IMPORTED_MODULE_3__.registerTouchInteractions)({
                canvas: this.canvas,
                artboard: this.artboard,
                stateMachines: activeStateMachines,
                renderer: this.renderer,
                rive: this.runtime,
                fit: this._layout.runtimeFit(this.runtime),
                alignment: this._layout.runtimeAlignment(this.runtime),
                isTouchScrollEnabled: touchScrollEnabledOption,
                dispatchPointerExit: dispatchPointerExit,
                enableMultiTouch: enableMultiTouch,
                layoutScaleFactor: this._layout.layoutScaleFactor,
                advanceAndDrain: this.advanceAndDrainForPointer.bind(this),
                wake: this.wake.bind(this),
                summonKeyboard: this.summonKeyboardForGesture.bind(this),
                isTextProxyFocused: this.isEditingHostFocused,
            });
            this.ensureKeyboardInteractions();
            this.ensureGamepadInteractions();
        }
    };
    Object.defineProperty(Rive.prototype, "focusStateMachine", {
        // Assumes a single state machine drives focus.
        get: function () {
            return this.animator.stateMachines.find(function (sm) { return sm.playing && sm.hasFocusNodes; });
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Wire keyboard interactions when a playing state machine has focus nodes.
     * Called at listener setup and lazily each frame so late-bound bindable artboards work.
     */
    Rive.prototype.ensureKeyboardInteractions = function () {
        var _this = this;
        if (this._keyboardInteractions ||
            this.shouldDisableRiveListeners ||
            typeof window === "undefined" ||
            !(this.canvas instanceof HTMLCanvasElement)) {
            return;
        }
        var smWithFocusNodes = this.focusStateMachine;
        if (!smWithFocusNodes) {
            return;
        }
        var currentCanvasTabIndex = this.canvas.tabIndex;
        if (currentCanvasTabIndex === -1 || isNaN(currentCanvasTabIndex)) {
            this.canvas.tabIndex = (this._tabIndex !== null ? this._tabIndex : 0);
        }
        this._keyboardInteractions = new _utils__WEBPACK_IMPORTED_MODULE_3__.KeyboardInteractions({
            canvas: this.canvas,
            stateMachine: smWithFocusNodes.instance,
            hasFocusNodes: true,
            getOverlayElement: function () { var _a, _b; return (_b = (_a = _this._accessibilityOverlay) === null || _a === void 0 ? void 0 : _a.getSemanticOverlayContainer()) !== null && _b !== void 0 ? _b : null; },
            onInput: function () { return _this.wake(); },
        });
    };
    /** Runs inside touchend/mouseup so focusing the proxy raises the mobile keyboard. */
    Rive.prototype.summonKeyboardForGesture = function () {
        if (!this._keyboardInteractions)
            return;
        var activeSm = this.focusStateMachine;
        if (!activeSm)
            return;
        if (this.wantsTextInputSession(activeSm.focusState().expectsTextInput)) {
            this._keyboardInteractions.summonForPointer();
        }
    };
    /** expectsTextInput (not key listeners alone), and with semantics on a textField. */
    Rive.prototype.wantsTextInputSession = function (expectsTextInput) {
        var _a;
        if (!expectsTextInput)
            return false;
        var node = (_a = this._semanticTree) === null || _a === void 0 ? void 0 : _a.focusedNode();
        return node === undefined || node.role === _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField;
    };
    Rive.prototype.advanceAndDrainForPointer = function (elapsedTime, options) {
        this.wake();
        if (!(options === null || options === void 0 ? void 0 : options.pointerDown)) {
            this.advanceAndReportChanges(elapsedTime);
            return;
        }
        this._inPointerDownDrain = true;
        try {
            this.advanceAndReportChanges(elapsedTime);
        }
        finally {
            this._inPointerDownDrain = false;
        }
    };
    Rive.prototype.cleanupKeyboardInteractions = function () {
        var _a;
        if (this._keyboardInteractions) {
            this._keyboardInteractions.cleanup();
            this._keyboardInteractions = null;
        }
        this._prevWantsTextInputSession = false;
        (_a = this._accessibilityOverlay) === null || _a === void 0 ? void 0 : _a.releaseEditingHost(null, null);
    };
    // Survives play/pause/stop so the state machine only receives missed changes on resume.
    Rive.prototype.ensureGamepadInteractions = function () {
        var _this = this;
        if (this._gamepadInteractions ||
            this.shouldDisableGamepad ||
            this.shouldDisableRiveListeners) {
            return;
        }
        this._gamepadInteractions = new _utils__WEBPACK_IMPORTED_MODULE_3__.GamepadInteractions({
            requireFocus: !!this._gamepadOptions.requireFocus,
            isFocusWithin: this.isFocusWithinCanvas,
            onPadConnected: function () { return _this.wake(); },
        });
    };
    Rive.prototype.cleanupGamepadInteractions = function () {
        var _a;
        (_a = this._gamepadInteractions) === null || _a === void 0 ? void 0 : _a.dispose();
        this._gamepadInteractions = null;
    };
    /**
     * Remove Rive Listeners setup on the canvas
     */
    Rive.prototype.removeRiveListeners = function () {
        if (this.eventCleanup) {
            this.eventCleanup();
            this.eventCleanup = null;
        }
        this.cleanupKeyboardInteractions();
    };
    /**
     * If the instance has audio and the system audio is not ready
     * we hook the instance to the audio manager
     */
    Rive.prototype.initializeAudio = function () {
        var _this = this;
        var _a;
        // Initialize audio if needed
        if (audioManager.status == SystemAudioStatus.UNAVAILABLE) {
            if (this.file.hasAudio ||
                (((_a = this.artboard) === null || _a === void 0 ? void 0 : _a.hasAudio) && this._audioEventListener === null)) {
                this._audioEventListener = {
                    type: EventType.AudioStatusChange,
                    callback: function () { return _this.onSystemAudioChanged(); },
                };
                audioManager.add(this._audioEventListener);
                audioManager.establishAudio();
            }
        }
    };
    Rive.prototype.initArtboardSize = function () {
        if (!this.artboard)
            return;
        // Use preset values if they are not undefined
        this._artboardWidth = this.artboard.width =
            this._artboardWidth || this.artboard.width;
        this._artboardHeight = this.artboard.height =
            this._artboardHeight || this.artboard.height;
    };
    // Initializes runtime with Rive data and preps for playing.
    // Returns true for successful initialization.
    Rive.prototype.initData = function (artboardName, animationNames, stateMachineNames, autoplay, autoBind) {
        return __awaiter(this, void 0, void 0, function () {
            var riveFile, error_4, msg;
            var _a, _b, _c, _d, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        _g.trys.push([0, 8, , 9]);
                        // A caller-supplied riveFile is theirs to release; one we import here is
                        // ours, which matters if a deferred fallback replaces it below.
                        this.ownsRiveFile = this.riveFile == null;
                        if (!this.ownsRiveFile) return [3 /*break*/, 2];
                        riveFile = new RiveFile({
                            src: this.src,
                            buffer: this.buffer,
                            enableRiveAssetCDN: this.enableRiveAssetCDN,
                            deferDecoding: this.deferDecoding,
                            cloud: this.cloud,
                            assetLoader: this.assetLoader,
                            enablePerfMarks: this.enablePerfMarks,
                            // The instance owns this file, so its flag is the file's flag.
                            enableGPUCanvas: this.deferredRenderer,
                        });
                        this.riveFile = riveFile;
                        return [4 /*yield*/, riveFile.init()];
                    case 1:
                        _g.sent();
                        if (this.destroyed) {
                            // In the very unlikely scenario where the rive file created by this Rive is shared by
                            // another rive file, we only want to destroy it if this file is the only owner.
                            riveFile.destroyIfUnused();
                            return [2 /*return*/, false];
                        }
                        _g.label = 2;
                    case 2:
                        if (!(this.riveFile.deferredSession !== null ||
                            this.deferredRenderer ||
                            ((_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.replaysOnWorker) === null || _b === void 0 ? void 0 : _b.call(_a)) === true)) return [3 /*break*/, 7];
                        if (!(((_d = (_c = this.renderer) === null || _c === void 0 ? void 0 : _c.replaysOnWorker) === null || _d === void 0 ? void 0 : _d.call(_c)) === true)) return [3 /*break*/, 4];
                        return [4 /*yield*/, _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.awaitReplayCaps()];
                    case 3:
                        _g.sent();
                        _g.label = 4;
                    case 4:
                        if (!!this.destroyed) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.resolveDeferredRendering()];
                    case 5:
                        _g.sent();
                        _g.label = 6;
                    case 6:
                        if (this.destroyed) {
                            // cleanup() ran during a re-import. Taking a reference now would
                            // resurrect a file this instance is never going to draw. Only ours
                            // to release — a caller-supplied file stays theirs.
                            if (this.ownsRiveFile) {
                                (_e = this.riveFile) === null || _e === void 0 ? void 0 : _e.destroyIfUnused();
                            }
                            return [2 /*return*/, false];
                        }
                        _g.label = 7;
                    case 7:
                        this.file = this.riveFile.getInstance();
                        this.reportDisplayScale();
                        // Initialize and draw frame
                        this.initArtboard(artboardName, animationNames, stateMachineNames, autoplay, autoBind);
                        // Initialize the artboard size
                        this.initArtboardSize();
                        // Check for audio
                        this.initializeAudio();
                        if (this.semanticsMode === _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Enabled) {
                            this.activateSemantics();
                        }
                        else if (this._semanticsActive) {
                            this.syncSemanticsOnStateMachines();
                        }
                        // Everything's set up, emit a load event
                        try {
                            this.loaded = true;
                            this.eventManager.fire({
                                type: EventType.Load,
                                data: (_f = this.src) !== null && _f !== void 0 ? _f : "buffer",
                            });
                        }
                        catch (e) {
                            // If any synchronous errors surface from the user-supplied onLoad callback,
                            // this will console.error the error but will not invoke LoadError (onLoadError).
                            // Notably, this will not interfere with Rive rendering
                            console.error(e);
                        }
                        // Only initialize paused state machines after the load event has been fired
                        // to allow users to initialize inputs and view models before the first advance
                        this.animator.advanceIfPaused();
                        // Flag ready for playback commands and clear the task queue; this order
                        // is important or it may infinitely recurse
                        this.readyForPlaying = true;
                        this.taskQueue.process();
                        this.drawFrame();
                        return [2 /*return*/, true];
                    case 8:
                        error_4 = _g.sent();
                        msg = resolveErrorMessage(error_4);
                        this.eventManager.fire({ type: EventType.LoadError, data: msg });
                        return [2 /*return*/, Promise.reject(msg)];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Settles which rendering mode this Rive instance runs in. The file dictates: its rendering mode
     * is fixed at import, and an immediate renderer silently drops a deferred
     * file's resources. Every mismatch warns and degrades to something that
     * renders, so users shouldn't have a blank canvas. A fallback self-reimport replaces `this.riveFile`;
     * only a file this instance imported is released when that happens.
     */
    Rive.prototype.resolveDeferredRendering = function () {
        return __awaiter(this, void 0, void 0, function () {
            var file, ownsFile, renderer, session, deferredOnly, attached_1, attachSession, immediate, _a, copy, attached, fallback;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        file = this.riveFile;
                        ownsFile = this.ownsRiveFile;
                        renderer = this.renderer;
                        session = file.deferredSession;
                        deferredOnly = ((_b = renderer === null || renderer === void 0 ? void 0 : renderer.replaysOnWorker) === null || _b === void 0 ? void 0 : _b.call(renderer)) === true;
                        if (!(session === null)) return [3 /*break*/, 3];
                        if (!deferredOnly) return [3 /*break*/, 2];
                        console.warn("Rive: this canvas draws on the replay worker, which only replays GPU Canvas files. Re-importing the file with `enableGPUCanvas: true` for this instance.");
                        return [4 /*yield*/, this.attachDeferredCopy(file, renderer)];
                    case 1:
                        attached_1 = (_d.sent()).attached;
                        if (attached_1 && ownsFile) {
                            file.destroyIfUnused();
                        }
                        return [2 /*return*/];
                    case 2:
                        // No second warning when the file asked for deferred and the build
                        // could not honor it; the unsupported-build warning already fired, and
                        // telling the user to set a flag they set would mislead.
                        if (this.deferredRenderer && !file.deferredRequested) {
                            console.warn("Rive: `enableGPUCanvas: true` was ignored because this RiveFile was imported without it. The mode is fixed at import: construct the RiveFile with `enableGPUCanvas: true` to opt in.");
                        }
                        return [2 /*return*/];
                    case 3:
                        if (!this.deferredRenderer) {
                            console.warn("Rive: this RiveFile was imported with `enableGPUCanvas: true`, so this instance renders deferred even though `enableGPUCanvas` is false on the instance. An immediate renderer would drop the file's deferred resources and draw nothing.");
                        }
                        attachSession = renderer === null || renderer === void 0 ? void 0 : renderer.attachSession;
                        if (!(typeof attachSession !== "function")) return [3 /*break*/, 5];
                        // Offscreen renderers share one context across canvases, which a session
                        // cannot record for. An immediate copy of the file still renders.
                        console.warn("Rive: this renderer cannot replay a deferred session (`useOffscreenRenderer` is not supported with deferred rendering). Re-importing the file in immediate mode for this instance.");
                        return [4 /*yield*/, file.reimport(false)];
                    case 4:
                        immediate = _d.sent();
                        if (this.destroyed) {
                            // cleanup() ran while we were importing; nothing will use this copy.
                            immediate.destroyIfUnused();
                            return [2 /*return*/];
                        }
                        this.riveFile = immediate;
                        this.ownsRiveFile = true;
                        if (ownsFile) {
                            // Nothing else can reach the deferred import we just walked away from.
                            file.destroyIfUnused();
                        }
                        return [2 /*return*/];
                    case 5:
                        // Never re-offered once claimed, even if that renderer is gone: the
                        // resources the session's stream refers to died with it.
                        if (!file.sessionClaimed && attachSession.call(renderer, session)) {
                            file.claimSession();
                            return [2 /*return*/];
                        }
                        // Bound to another instance. Re-import from the retained buffer into a
                        // session of our own.
                        file.warnBoundElsewhereOnce();
                        return [4 /*yield*/, this.attachDeferredCopy(file, renderer)];
                    case 6:
                        _a = _d.sent(), copy = _a.copy, attached = _a.attached;
                        if (attached || this.destroyed) {
                            return [2 /*return*/];
                        }
                        if (deferredOnly) {
                            console.warn("Rive: could not attach the re-imported file's deferred session to this canvas, which draws on the replay worker and has no immediate fallback.");
                            return [2 /*return*/];
                        }
                        // The copy's session could not take this canvas either (this renderer
                        // already holds one). An immediate re-import still renders; a deferred file
                        // on an immediate renderer would drop its resources and draw nothing.
                        console.warn("Rive: could not attach the re-imported file's deferred session to this canvas; falling back to immediate rendering for this instance.");
                        // If a leftover session is why the attach failed, it would keep routing
                        // the immediate file's draws into its recorder, which drops them.
                        (_c = renderer.detachSession) === null || _c === void 0 ? void 0 : _c.call(renderer);
                        return [4 /*yield*/, file.reimport(false)];
                    case 7:
                        fallback = _d.sent();
                        // The deferred copy was only ever ours, so it always goes.
                        copy.destroyIfUnused();
                        if (this.destroyed) {
                            fallback.destroyIfUnused();
                            return [2 /*return*/];
                        }
                        this.riveFile = fallback;
                        this.ownsRiveFile = true;
                        if (ownsFile) {
                            file.destroyIfUnused();
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    // Reloads what this instance was playing. State the reload does not carry,
    // such as a view model instance bound by hand, starts over.
    Rive.prototype.reloadForRestoredContext = function () {
        // A copy re-imported for this instance kept no source to reload from.
        var riveFile = this.ownsRiveFile ? undefined : this.riveFile;
        if (!this.src && !this.buffer && !riveFile) {
            this.stopRendering();
            if (!Rive.replayContextLostWarned) {
                Rive.replayContextLostWarned = true;
                console.warn("Rive: the replay worker's WebGL context was restored, but this instance has no `src` or `buffer` to reload from, so its canvas stays blank.");
            }
            return;
        }
        this.load({
            src: this.src,
            buffer: this.buffer,
            riveFile: riveFile,
            artboard: this.activeArtboard,
            animations: this.playingAnimationNames.concat(this.pausedAnimationNames),
            stateMachines: this.playingStateMachineNames.concat(this.pausedStateMachineNames),
            autoplay: this.isPlaying,
            autoBind: this._viewModelInstance !== null,
            enableGPUCanvas: this.deferredRenderer,
        });
    };
    /**
     * Re-imports `file` deferred and attaches the copy's session to `renderer`.
     * The copy becomes this instance's file either way, unless the instance was
     * destroyed while it imported.
     */
    Rive.prototype.attachDeferredCopy = function (file, renderer) {
        return __awaiter(this, void 0, void 0, function () {
            var copy, copySession, attached;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, file.reimport(true)];
                    case 1:
                        copy = _b.sent();
                        if (this.destroyed) {
                            // The renderer was deleted while we imported; attaching to it would hand
                            // embind a deleted object.
                            copy.destroyIfUnused();
                            return [2 /*return*/, { copy: copy, attached: false }];
                        }
                        this.riveFile = copy;
                        this.ownsRiveFile = true;
                        copySession = copy.deferredSession;
                        attached = copySession !== null && ((_a = renderer.attachSession) === null || _a === void 0 ? void 0 : _a.call(renderer, copySession)) === true;
                        if (attached) {
                            copy.claimSession();
                        }
                        return [2 /*return*/, { copy: copy, attached: attached }];
                }
            });
        });
    };
    // Initialize for playback
    Rive.prototype.initArtboard = function (artboardName, animationNames, stateMachineNames, autoplay, autoBind) {
        var _this = this;
        if (!this.file) {
            return;
        }
        // Fetch the artboard
        var rootArtboard = artboardName
            ? this.file.artboardByName(artboardName)
            : this.file.defaultArtboard();
        // Check we have a working artboard
        if (!rootArtboard) {
            throw new RiveError("Invalid artboard name or no default artboard");
        }
        this.artboard = rootArtboard;
        rootArtboard.volume = this._volume * audioManager.systemVolume;
        // A new artboard has to be drawn, so a settled loop restarts.
        this.wake();
        // Initialize the animator
        this.animator = new Animator(this.runtime, this.artboard, this.eventManager);
        this.animator.onInputChange = function () { return _this.wake(); };
        // Initialize the animations; as loaded hasn't happened yet, we need to
        // suppress firing the play/pause events until the load event has fired. To
        // do this we tell the animator to suppress firing events, and add event
        // firing to the task queue.
        var instanceNames;
        if (animationNames.length > 0 || stateMachineNames.length > 0) {
            instanceNames = animationNames.concat(stateMachineNames);
            this.animator.initLinearAnimations(animationNames, autoplay);
            this.animator.initStateMachines(stateMachineNames, autoplay, this._semanticsActive);
        }
        else {
            instanceNames = [this.animator.atLeastOne(autoplay, false, this._semanticsActive)];
        }
        // Queue up firing the playback events
        this.taskQueue.add({
            event: {
                type: autoplay ? EventType.Play : EventType.Pause,
                data: instanceNames,
            },
        });
        if (autoBind) {
            // Set the main view model instance (if the artboard has one)...
            var viewModel = this.file.defaultArtboardViewModel(rootArtboard);
            if (viewModel !== null) {
                var runtimeInstance = viewModel.defaultInstance();
                if (runtimeInstance !== null) {
                    var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
                    (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, viewModelInstance.runtimeInstance);
                    this.setViewModelInstance(viewModelInstance);
                }
            }
            // ...and a default instance for each global view model (no longer
            // auto-created by the runtime), then apply everything in one rebind.
            for (var _i = 0, _a = this.file.globalViewModelNames(); _i < _a.length; _i++) {
                var name_1 = _a[_i];
                var globalViewModel = this.file.viewModelByName(name_1);
                if (globalViewModel !== null) {
                    var instance = new ViewModel(globalViewModel).defaultInstance();
                    if (instance !== null) {
                        this.setGlobalViewModelInstance(name_1, instance);
                    }
                }
            }
            this.bind();
        }
    };
    // Draws the current artboard frame
    Rive.prototype.drawFrame = function () {
        var _a, _b;
        // A settled instance resumes its loop from this frame, and a frame that
        // called this from a callback doesn't settle.
        this.removeFromSettledInstances();
        this._wakeGeneration++;
        if ((_a = document === null || document === void 0 ? void 0 : document.timeline) === null || _a === void 0 ? void 0 : _a.currentTime) {
            if (this.loaded && this.artboard && !this.frameRequestId) {
                this.draw(null);
                (_b = this.runtime) === null || _b === void 0 ? void 0 : _b.resolveAnimationFrame();
            }
        }
        else {
            this.scheduleRendering();
        }
    };
    // The renderer shrank the canvas from width x height because it can't draw
    // it at that size (WebGPU, past the device's texture limit). Bounds taken
    // from the canvas follow, so the artboard is laid out for the size drawn.
    Rive.prototype.followRendererResize = function (width, height) {
        // Measured against the size asked for, so repeated shrinks don't compound,
        // and along the longer side, where the fit's rounding matters least.
        this._sizeLimitedCanvas = {
            width: this.canvas.width,
            height: this.canvas.height,
            scale: Math.max(this.canvas.width, this.canvas.height) /
                Math.max(width, height),
        };
        this._overlayTransformDirty = true;
        this.reportDisplayScale();
        if (!this._layout) {
            return;
        }
        var _a = this._layout, minX = _a.minX, minY = _a.minY, maxX = _a.maxX, maxY = _a.maxY;
        if (minX === 0 && minY === 0 && maxX === width && maxY === height) {
            this.resizeToCanvas();
            this._currentCanvasWidth = this.canvas.width;
            this._currentCanvasHeight = this.canvas.height;
        }
    };
    Rive.prototype._canvasSizeChanged = function () {
        var changed = false;
        if (this.canvas) {
            if (this.canvas.width !== this._currentCanvasWidth) {
                this._currentCanvasWidth = this.canvas.width;
                changed = true;
            }
            if (this.canvas.height !== this._currentCanvasHeight) {
                this._currentCanvasHeight = this.canvas.height;
                changed = true;
            }
        }
        return changed;
    };
    // Content the artboard's change flag cannot see: ore and GPU canvas commands
    // scripts record straight into the session. Must be read before the renderer
    // clears — clearing marks the stream, so a later read is true every frame.
    Rive.prototype._deferredWorkPending = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.deferredSession) === null || _b === void 0 ? void 0 : _b.recordedThisFrame()) !== null && _c !== void 0 ? _c : false;
    };
    /** Rive can move focus on its own, so reconcile the text session and DOM focus each frame. */
    Rive.prototype.pollFocusState = function () {
        this.ensureKeyboardInteractions();
        var ki = this._keyboardInteractions;
        var activeSm = ki ? this.focusStateMachine : undefined;
        if (!ki || !activeSm || !(this.canvas instanceof HTMLCanvasElement)) {
            this._prevHasFocus = false;
            this._prevWantsTextInputSession = false;
            return;
        }
        var _a = activeSm.focusState(), hasFocus = _a.hasFocus, expectsTextInput = _a.expectsTextInput;
        this.syncTextInputSession(ki, this.wantsTextInputSession(expectsTextInput));
        this.syncRiveFocus(ki, this.canvas, hasFocus);
    };
    /** Begin/end the text session on wantsSession edges; decorate the proxy while it has DOM focus. */
    Rive.prototype.syncTextInputSession = function (ki, wantsSession) {
        var host = ki.editingHost;
        var overlay = this._accessibilityOverlay;
        if (wantsSession) {
            var began = !this._prevWantsTextInputSession;
            if (began) {
                // In-domain or opted-in only; during pointer-down, pointer-up focuses instead.
                var focusProxy = !this._inPointerDownDrain &&
                    (ki.isInFocusDomain(document.activeElement) ||
                        !!this._focusOptions.allowFocusInterrupt);
                ki.beginTextInputSession(focusProxy);
            }
            // The <input> proxy stands in for the semantic DOM field only while it holds DOM focus.
            if (overlay && this._semanticTree) {
                if (host.hasDomFocus()) {
                    overlay.syncEditingHost(this._semanticTree, host, began || !overlay.hasEditingHost());
                }
                else if (overlay.hasEditingHost()) {
                    overlay.releaseEditingHost(this._semanticTree, host);
                }
            }
        }
        else if (this._prevWantsTextInputSession) {
            // Overlay hand-off first, ahead of endTextInputSession's park-on-canvas fallback.
            overlay === null || overlay === void 0 ? void 0 : overlay.releaseEditingHost(this._semanticTree, host);
            ki.endTextInputSession();
        }
        this._prevWantsTextInputSession = wantsSession;
    };
    /** Mirror Rive's hasFocus into the keyboard session state and, on opt-in, canvas focus. */
    Rive.prototype.syncRiveFocus = function (ki, canvas, hasFocus) {
        if (hasFocus) {
            ki.notifyRiveFocused();
            // Pull focus from outside Rive only with allowFocusInterrupt.
            if (!this._prevHasFocus) {
                if (!ki.isInFocusDomain(document.activeElement) &&
                    this._focusOptions.allowFocusInterrupt) {
                    canvas.focus();
                }
                this._prevHasFocus = true;
            }
        }
        else {
            this._prevHasFocus = false;
            // Rive released focus internally (e.g. a state change): drop the Tab trap so the next
            // Tab leaves the canvas.
            if (ki.focusSessionState === _utils__WEBPACK_IMPORTED_MODULE_3__.FocusSessionState.RiveFocused) {
                ki.setFocusSessionState(_utils__WEBPACK_IMPORTED_MODULE_3__.FocusSessionState.NotFocused);
            }
        }
    };
    /**
     * Handles important sequence of reporting Rive events, advancing the state machine or animation, and invoking various callbacks
     * due to state changes, view model property changes, etc.
     *
     * @param elapsedTime time to advance the state machine by
     * @param frameTime the rAF timestamp; omitted by pointer drains, which skip gamepad polling.
     * @returns false when only state machines are playing and none has anything left to animate
     */
    Rive.prototype.advanceAndReportChanges = function (elapsedTime, frameTime) {
        var _a, _b, _c, _d;
        // - Advance non-paused animations by the elapsed number of seconds
        // - Advance any animations that require scrubbing
        // - Advance to the first frame even when autoplay is false
        var activeAnimations = this.animator.animations
            .filter(function (a) { return a.playing || a.needsScrub; })
            // The scrubbed animations must be applied first to prevent weird artifacts
            // if the playing animations conflict with the scrubbed animating attribuates.
            .sort(function (first) { return (first.needsScrub ? -1 : 1); });
        for (var _i = 0, activeAnimations_1 = activeAnimations; _i < activeAnimations_1.length; _i++) {
            var animation = activeAnimations_1[_i];
            animation.advance(elapsedTime);
            if (animation.instance.didLoop) {
                animation.loopCount += 1;
            }
            animation.apply(1.0);
        }
        // - Advance non-paused state machines by the elapsed number of seconds
        // - Advance to the first frame even when autoplay is false
        var activeStateMachines = this.animator.stateMachines.filter(function (a) { return a.playing; });
        var needsAdvance = activeAnimations.length > 0 || activeStateMachines.length === 0;
        // Gamepad input lands before this frame's advance.
        // Also, frameTime is not passed for other places this function is called (i.e. after pointer events)
        if (frameTime !== undefined) {
            (_a = this._gamepadInteractions) === null || _a === void 0 ? void 0 : _a.handleGamepadInputs(frameTime, (_b = this.gamepadStateMachine) === null || _b === void 0 ? void 0 : _b.instance);
        }
        // Instrument the first 3 frames so the Performance timeline shows precise
        // per-call latency for advance, draw, and flush without polluting the trace.
        var _perfFrame = this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;
        for (var _e = 0, activeStateMachines_1 = activeStateMachines; _e < activeStateMachines_1.length; _e++) {
            var stateMachine = activeStateMachines_1[_e];
            // Check for events before the current frame's state machine advance
            var numEventsReported = stateMachine.reportedEventCount();
            if (numEventsReported) {
                for (var i = 0; i < numEventsReported; i++) {
                    var event_1 = stateMachine.reportedEventAt(i);
                    if (event_1) {
                        if (event_1.type === RiveEventType.OpenUrl) {
                            this.eventManager.fire({
                                type: EventType.RiveEvent,
                                data: event_1,
                            });
                            // Handle the event side effect if explicitly enabled
                            if (this.automaticallyHandleEvents) {
                                var newAnchorTag = document.createElement("a");
                                var _f = event_1, url = _f.url, target = _f.target;
                                var sanitizedUrl = (0,_utils__WEBPACK_IMPORTED_MODULE_3__.sanitizeUrl)(url);
                                url && newAnchorTag.setAttribute("href", sanitizedUrl);
                                target && newAnchorTag.setAttribute("target", target);
                                if (sanitizedUrl && sanitizedUrl !== _utils__WEBPACK_IMPORTED_MODULE_3__.BLANK_URL) {
                                    newAnchorTag.click();
                                }
                            }
                        }
                        else {
                            this.eventManager.fire({
                                type: EventType.RiveEvent,
                                data: event_1,
                            });
                        }
                    }
                }
            }
            if (_perfFrame >= 0)
                performance.mark("rive:sm-advance:start:f".concat(_perfFrame));
            if (stateMachine.advanceAndApply(elapsedTime) !== false) {
                needsAdvance = true;
            }
            if (_perfFrame >= 0) {
                performance.mark("rive:sm-advance:end:f".concat(_perfFrame));
                performance.measure("rive:sm-advance:f".concat(_perfFrame), "rive:sm-advance:start:f".concat(_perfFrame), "rive:sm-advance:end:f".concat(_perfFrame));
            }
            if (this._semanticsActive) {
                var diff = stateMachine.drainSemanticsDiff();
                if (diff) {
                    if (!this._semanticTree) {
                        this._semanticTree = new _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticTreeModel();
                    }
                    this._semanticTree.applyDiff(diff);
                }
            }
        }
        // Update the accessibility overlay after all state machines have
        // been advanced and their diffs applied to the tree model.
        if (this._semanticsActive &&
            this._semanticTree &&
            activeStateMachines.length > 0 &&
            this.canvas instanceof HTMLCanvasElement) {
            if (!this._accessibilityOverlay) {
                var mainSm_1 = activeStateMachines[0];
                this._accessibilityOverlay = new _semantics__WEBPACK_IMPORTED_MODULE_2__.AccessibilityOverlay({
                    canvas: this.canvas,
                    instanceId: this._instanceId,
                    semanticsOptions: this.semanticsOptions,
                    allowFocusInterrupt: this._focusOptions.allowFocusInterrupt,
                    isEditingHostFocused: this.isEditingHostFocused,
                    fireAction: function (nodeId, actionType) {
                        mainSm_1.fireSemanticAction(nodeId, actionType);
                    },
                    requestFocus: function (nodeId) {
                        return mainSm_1.focusSemanticNode(nodeId);
                    },
                    clearFocus: function () {
                        return mainSm_1.clearFocus();
                    },
                });
            }
            var overlayChange = (_c = this._accessibilityOverlay) === null || _c === void 0 ? void 0 : _c.needsUpdate(this._semanticTree);
            if (overlayChange || this._overlayTransformDirty) {
                // Only recompute the artboard→canvas transform when something that
                // affects it changed (canvas geometry or a layout/dpr input). When only
                // the semantic tree changed we pass null and reuse the existing CSS
                // transform on the overlay container.
                var forwardMat = null;
                if ((overlayChange === null || overlayChange === void 0 ? void 0 : overlayChange.layoutChanged) || this._overlayTransformDirty) {
                    var fit_1 = this._layout.runtimeFit(this.runtime);
                    var alignment = this._layout.runtimeAlignment(this.runtime);
                    forwardMat = this.runtime.computeAlignment(fit_1, alignment, {
                        minX: this._layout.minX,
                        minY: this._layout.minY,
                        maxX: this._layout.maxX,
                        maxY: this._layout.maxY,
                    }, this.artboard.bounds, this.canvasPixelRatio * this._layout.layoutScaleFactor);
                    this._overlayTransformDirty = false;
                }
                this._accessibilityOverlay.update(this._semanticTree, forwardMat, this.canvasPixelRatio, this.artboard.bounds, overlayChange);
                forwardMat === null || forwardMat === void 0 ? void 0 : forwardMat.delete();
            }
        }
        // For linear animations that have been applied to the artboard, advance it
        // by the elapsed time.
        if (this.animator.stateMachines.length == 0) {
            this.artboard.advance(elapsedTime);
        }
        // Check for any animations that looped
        this.animator.handleLooping();
        // Check for any state machines that had a state change
        this.animator.handleStateChanges();
        // Report advanced time
        this.animator.handleAdvancing(elapsedTime);
        // Poll focus state to see whether or not to blur or pull up a virtual keyboard for any change to a text input node.
        this.pollFocusState();
        // Reattaches after reset(), which doesn't rerun setupRiveListeners. Runs after the
        // advance so a new state machine has its initial focus before input arrives.
        this.ensureGamepadInteractions();
        // Handle callbacks for main view model property changes
        (_d = this._viewModelInstance) === null || _d === void 0 ? void 0 : _d.handleCallbacks();
        // Handle callbacks for global view model property changes
        this._globalViewModelInstances.forEach(function (instance) {
            if (instance) {
                instance.handleCallbacks();
            }
        });
        return needsAdvance;
    };
    /**
     * Draw rendering loop; renders animation frames at the correct time interval.
     * @param time the rAF timestamp, or null to draw now without advancing
     */
    Rive.prototype.draw = function (time, onSecond) {
        var _a, _b, _c, _d, _e, _f;
        // Clear the frameRequestId, as we're now rendering a fresh frame
        this.frameRequestId = null;
        // load() tears the artboard down and re-inits asynchronously; a frame
        // queued before that lands here with nothing to draw.
        if (!this.artboard) {
            return;
        }
        // While settled, a timed frame only polls gamepads; pad input or an
        // out-of-frame draw wakes.
        if (this.isInSettledInstances) {
            var padInput = time !== null &&
                !!((_a = this._gamepadInteractions) === null || _a === void 0 ? void 0 : _a.handleGamepadInputs(time, (_b = this.gamepadStateMachine) === null || _b === void 0 ? void 0 : _b.instance));
            if (time !== null && !padInput) {
                if (this.needsNextFrame) {
                    this.scheduleRendering();
                }
                return;
            }
            this.removeFromSettledInstances();
        }
        // The replay worker's context came back empty, so everything it held has
        // to be recorded again through a fresh renderer and session.
        if (((_d = (_c = this.renderer) === null || _c === void 0 ? void 0 : _c.contextRestored) === null || _d === void 0 ? void 0 : _d.call(_c)) === true) {
            this.reloadForRestoredContext();
            return;
        }
        // The replay worker has yet to take the canvas or is still on earlier
        // frames. Waiting keeps its queue bounded, and the frame that follows
        // advances by the whole wait, so playback keeps time.
        if (((_f = (_e = this.renderer) === null || _e === void 0 ? void 0 : _e.acceptsFrame) === null || _f === void 0 ? void 0 : _f.call(_e)) === false) {
            this.scheduleRendering();
            return;
        }
        var before = performance.now();
        // Instrument the first 3 frames so the Performance timeline shows precise
        // per-call latency for advance, draw, and flush without polluting the trace.
        var _perfFrame = this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;
        var batch = Rive.batchStart;
        if (time !== null && batch.time !== time) {
            batch.time = time;
            batch.now = before;
        }
        // A frame queued during a long task is stamped inside it: start at now.
        if (!this.lastRenderTime && time !== null) {
            this.lastRenderTime = Math.max(time, batch.now);
        }
        else if (time !== null && time < this.lastRenderTime) {
            // The now-seed can lead the next stamp by a vsync; restart, don't freeze.
            this.lastRenderTime = time;
        }
        // Out-of-frame draws keep the clock: timeline time is frozen per task.
        var frameTime = time === null ? this.lastRenderTime : Math.max(time, this.lastRenderTime);
        // Handle the onSecond callback
        this.renderSecondTimer += frameTime - this.lastRenderTime;
        if (this.renderSecondTimer > 5000) {
            this.renderSecondTimer = 0;
            onSecond === null || onSecond === void 0 ? void 0 : onSecond();
        }
        // Calculate the elapsed time between frames in seconds
        var elapsedTime = (frameTime - this.lastRenderTime) / 1000;
        this.lastRenderTime = frameTime;
        var wakeGenerationAtFrameStart = this._wakeGeneration;
        var assetGenerationAtFrameStart = assetGeneration;
        var needsAdvance = this.advanceAndReportChanges(elapsedTime, time);
        var renderer = this.renderer;
        // Don't draw on a 0-size canvas; redraw once it has area. The observer
        // flags zero size late, so also check the surface itself.
        var hasSurface = this.canvas.width > 0 && this.canvas.height > 0;
        // A 0-second advance always reports work, so only a timed frame can settle.
        // A frame that can't draw, or that saw a wake during its callbacks, keeps going.
        // Deferred work must be read before the renderer clears below.
        var settles = this._enableSettling &&
            time !== null &&
            elapsedTime > 0 &&
            hasSurface &&
            !needsAdvance &&
            this._wakeGeneration === wakeGenerationAtFrameStart &&
            assetGeneration === assetGenerationAtFrameStart &&
            !this._deferredWorkPending();
        if (!hasSurface) {
            this._needsRedraw = true;
        }
        if (!this._hasZeroSize && hasSurface) {
            // If there was no dirt on this frame, do not clear and draw. The deferred
            // term has to be read here, before `clear()` below: clearing opens the
            // session's recording window and marks its stream, so a read taken after
            // it reports every frame as dirty and nothing is ever skipped.
            if (this.drawOptimization == DrawOptimizationOptions.AlwaysDraw ||
                this.artboard.didChange() ||
                this._deferredWorkPending() ||
                this._needsRedraw ||
                this._canvasSizeChanged()) {
                // Canvas must be wiped to prevent artifacts
                renderer.clear();
                renderer.save();
                // Update the renderer alignment if necessary
                if (_perfFrame >= 0)
                    performance.mark("rive:align-renderer:start:f".concat(_perfFrame));
                this.alignRenderer();
                if (_perfFrame >= 0) {
                    performance.mark("rive:align-renderer:end:f".concat(_perfFrame));
                    performance.measure("rive:align-renderer:f".concat(_perfFrame), "rive:align-renderer:start:f".concat(_perfFrame), "rive:align-renderer:end:f".concat(_perfFrame));
                }
                if (_perfFrame >= 0)
                    performance.mark("rive:artboard-draw:start:f".concat(_perfFrame));
                this.artboard.draw(renderer);
                if (_perfFrame >= 0) {
                    performance.mark("rive:artboard-draw:end:f".concat(_perfFrame));
                    performance.measure("rive:artboard-draw:f".concat(_perfFrame), "rive:artboard-draw:start:f".concat(_perfFrame), "rive:artboard-draw:end:f".concat(_perfFrame));
                }
                renderer.restore();
                if (_perfFrame >= 0)
                    performance.mark("rive:renderer-flush:start:f".concat(_perfFrame));
                renderer.flush();
                if (_perfFrame >= 0) {
                    performance.mark("rive:renderer-flush:end:f".concat(_perfFrame));
                    performance.measure("rive:renderer-flush:f".concat(_perfFrame), "rive:renderer-flush:start:f".concat(_perfFrame), "rive:renderer-flush:end:f".concat(_perfFrame));
                }
                this._needsRedraw = false;
            }
        }
        // Add duration to create frame to durations array
        this.frameCount++;
        var after = performance.now();
        this.frameTimes.push(after);
        this.durations.push(after - before);
        while (this.frameTimes[0] <= after - 1000) {
            this.frameTimes.shift();
            this.durations.shift();
        }
        // Calling requestAnimationFrame will rerun draw() at the correct rate:
        // https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Basic_animations
        if (this.animator.isPlaying) {
            if (settles) {
                this.addToSettledInstances();
                // A wake restarts from elapsedTime 0 instead of the time spent settled.
                this.lastRenderTime = 0;
            }
            if (this.needsNextFrame) {
                // Request a new rendering frame
                this.scheduleRendering();
            }
        }
        else if (this.animator.isPaused) {
            // Reset the end time so on playback it starts at the correct frame
            this.lastRenderTime = 0;
        }
        else if (this.animator.isStopped) {
            // Reset animation instances, artboard and time
            // TODO: implement this properly when we have instancing
            // this.initArtboard();
            // this.drawFrame();
            this.lastRenderTime = 0;
        }
    };
    /**
     * Align the renderer
     */
    Rive.prototype.alignRenderer = function () {
        var _a = this, renderer = _a.renderer, runtime = _a.runtime, _layout = _a._layout, artboard = _a.artboard;
        // Align things up safe in the knowledge we can restore if changed
        renderer.align(_layout.runtimeFit(runtime), _layout.runtimeAlignment(runtime), {
            minX: _layout.minX,
            minY: _layout.minY,
            maxX: _layout.maxX,
            maxY: _layout.maxY,
        }, artboard.bounds, this.canvasPixelRatio * _layout.layoutScaleFactor);
    };
    Object.defineProperty(Rive.prototype, "fps", {
        get: function () {
            return this.durations.length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "frameTime", {
        get: function () {
            if (this.durations.length === 0) {
                return 0;
            }
            return (this.durations.reduce(function (a, b) { return a + b; }, 0) / this.durations.length).toFixed(4);
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Cleans up all Wasm-generated objects that need to be manually destroyed:
     * artboard instances, animation instances, state machine instances,
     * renderer instance, file and runtime.
     *
     * Once this is called, you will need to initialise a new instance of the
     * Rive class
     */
    Rive.prototype.cleanup = function () {
        var _this = this;
        var _a, _b, _c, _d;
        if (this._enableSettling && !this.destroyed) {
            settlingEnabledInstanceCount--;
        }
        this.destroyed = true;
        this.removeFromSettledInstances();
        // Stop the renderer if it hasn't already been stopped.
        this.stopRendering();
        // Make the GL context backing this renderer current before any WASM teardown
        // that frees GPU resources. Binding here covers the artboard/file deletes;
        // deleteRiveRenderer() re-binds for the renderer's own delete. No-op on the
        // canvas2d build
        (_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.bindContext) === null || _b === void 0 ? void 0 : _b.call(_a);
        // Clean up any artboard, animation or state machine instances.
        this.cleanupInstances();
        // Remove from observer
        if (this._observed !== null) {
            observers.remove(this._observed);
        }
        this.removeRiveListeners();
        // The file and its session go before the renderer: the session's replay
        // state lives in the renderer's context. But the renderer must let go of
        // the session first — its detach handle dies with session.delete(), and a
        // later detach would pass embind a deleted object.
        if (this.renderer) {
            (_d = (_c = this.renderer).detachSession) === null || _d === void 0 ? void 0 : _d.call(_c);
        }
        this.releaseCurrentRiveFile(/* isTeardown */ true);
        this.riveFile = null;
        this.deleteRiveRenderer();
        if (this._audioEventListener !== null) {
            audioManager.remove(this._audioEventListener);
            this._audioEventListener = null;
        }
        if (this._pageVisibilityHandler) {
            document.removeEventListener('visibilitychange', this._pageVisibilityHandler);
            this._pageVisibilityHandler = null;
        }
        this.releaseViewModelInstance(this._viewModelInstance);
        this._viewModelInstance = null;
        this._globalViewModelInstances.forEach(function (instance) {
            return _this.releaseViewModelInstance(instance);
        });
        this._globalViewModelInstances.clear();
        this._dataEnums = null;
    };
    /**
     * Drops this instance's hold on `this.riveFile`. A reference taken through
     * getInstance() is given back; a file we imported but never referenced is
     * released outright so its session goes with it. A caller-supplied file we
     * never referenced is left alone.
     *
     * `isTeardown` distinguishes cleanup() from a reload. Teardown always hands
     * the reference back, as it always has. A reload must not do that for a
     * caller-supplied file: a RiveFile carries no reference for its creator, so
     * releasing here would take the last one and destroy a file the caller still
     * holds.
     */
    Rive.prototype.releaseCurrentRiveFile = function (isTeardown) {
        var _a, _b;
        if (this.file) {
            if (isTeardown || this.ownsRiveFile) {
                (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.cleanup();
            }
            this.file = null;
        }
        else if (this.ownsRiveFile) {
            (_b = this.riveFile) === null || _b === void 0 ? void 0 : _b.destroyIfUnused();
        }
    };
    /**
     * Cleans up the Renderer object. Only call this API if you no longer
     * need to render Rive content in your session.
     */
    Rive.prototype.deleteRiveRenderer = function () {
        var _a, _b;
        if (this.renderer) {
            // A session outliving this renderer has to stop pointing at it, and its
            // replay state has to drop while this context is still alive. No-op when
            // nothing was ever attached.
            (_b = (_a = this.renderer).detachSession) === null || _b === void 0 ? void 0 : _b.call(_a);
            this.renderer.delete();
        }
        this.renderer = null;
    };
    Object.defineProperty(Rive.prototype, "deferredRendererActive", {
        /**
         * @experimental This API is early and may encounter breaking behavior change without a major version bump
         *
         * Whether this instance is rendering through a deferred session. False whenever
         * a fallback ran, whatever was requested.
         */
        get: function () {
            var _a, _b, _c;
            return (_c = (_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.deferredActive) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : false;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Cleans up any Wasm-generated objects that need to be manually destroyed:
     * artboard instances, animation instances, state machine instances.
     *
     * Once this is called, things will need to be reinitialized or bad things
     * might happen.
     */
    Rive.prototype.cleanupInstances = function () {
        var _a;
        if (this.eventCleanup !== null) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.cleanupGamepadInteractions();
        // Tear down semantics before deleting state machines — the overlay's action
        // closures point at instances that stop() is about to free.
        this.cleanupSemantics();
        // Delete all animation and state machine instances synchronously via the
        // animator
        (_a = this.animator) === null || _a === void 0 ? void 0 : _a.stop();
        if (this.artboard) {
            this.artboard.delete();
            this.artboard = null;
        }
    };
    /**
     * Tries to query the setup Artboard for a text run node with the given name.
     *
     * @param textRunName - Name of the text run node associated with a text object
     * @returns - TextValueRun node or undefined if the text run cannot be queried
     */
    Rive.prototype.retrieveTextRun = function (textRunName) {
        var _a;
        if (!textRunName) {
            console.warn("No text run name provided");
            return;
        }
        if (!this.artboard) {
            console.warn("Tried to access text run, but the Artboard is null");
            return;
        }
        var textRun = this.artboard.textRun(textRunName);
        if (!textRun) {
            console.warn("Could not access a text run with name '".concat(textRunName, "' in the '").concat((_a = this.artboard) === null || _a === void 0 ? void 0 : _a.name, "' Artboard. Note that you must rename a text run node in the Rive editor to make it queryable at runtime."));
            return;
        }
        return textRun;
    };
    /**
     * Returns a string from a given text run node name, or undefined if the text run
     * cannot be queried.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     * @param textRunName - Name of the text run node associated with a text object
     * @returns - String value of the text run node or undefined
     */
    Rive.prototype.getTextRunValue = function (textRunName) {
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var textRun = this.retrieveTextRun(textRunName);
        return textRun ? textRun.text : undefined;
    };
    /**
     * Sets a text value for a given text run node name if possible
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     * @param textRunName - Name of the text run node associated with a text object
     * @param textRunValue - String value to set on the text run node
     */
    Rive.prototype.setTextRunValue = function (textRunName, textRunValue) {
        this.wake();
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var textRun = this.retrieveTextRun(textRunName);
        if (textRun) {
            textRun.text = textRunValue;
        }
    };
    /**
     * Warns when playback-control names match linear animations in the
     * Animator's instanced context; state machine playback remain supported.
     *
     * Remove for v3 release
     */
    Rive.prototype.warnIfLinearAnimationNames = function (names, methodName) {
        if (this.animator &&
            this.animator.animations.some(function (a) { return names.includes(a.name); })) {
            warnDeprecatedAnimationNames(methodName);
        }
    };
    /**
     * Plays specified animations or state machines; if none specified, it
     * unpauses everything.
     * @param animationNames Animation or state machine name(s) to play.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    Rive.prototype.play = function (animationNames, autoplay) {
        var _this = this;
        warnIfNamesArray(animationNames, "play");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, queue up the play
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.play(animationNames, autoplay); },
            });
            return;
        }
        this.animator.play(names);
        this.warnIfLinearAnimationNames(names, "play");
        this.syncSemanticsOnStateMachines();
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.setupRiveListeners();
        this.startRendering();
    };
    /**
     * Pauses specified animations or state machines; if none specified, pauses
     * all.
     * @param animationNames Animation or state machine name(s) to pause.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    Rive.prototype.pause = function (animationNames) {
        var _this = this;
        warnIfNamesArray(animationNames, "pause");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.pause(animationNames); },
            });
            return;
        }
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.animator.pause(names);
        this.removeFromSettledInstancesIfNotPlaying();
        this.warnIfLinearAnimationNames(names, "pause");
    };
    /**
     * Scrubs specified animations to the given time; if none specified, scrubs
     * all of them.
     * @deprecated `scrub()` will be removed in a future major version: use a
     * state machine to control playback instead
     */
    Rive.prototype.scrub = function (animationNames, value) {
        var _this = this;
        warnOnce(DeprecationKeys.scrub, "`scrub()` is deprecated and will be removed in a future major version: " +
            "use a state machine to control playback instead.");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.scrub(animationNames, value); },
            });
            return;
        }
        // Scrub the animation time; we draw a single frame here so that if
        // nothing's currently playing, the scrubbed animation is still rendered/
        this.animator.scrub(names, value || 0);
        this.drawFrame();
    };
    /**
     * Stops specified animations or state machines; if none specified, stops
     * them all.
     * @param animationNames Animation or state machine name(s) to stop.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    Rive.prototype.stop = function (animationNames) {
        var _this = this;
        warnIfNamesArray(animationNames, "stop");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.stop(animationNames); },
            });
            return;
        }
        this.warnIfLinearAnimationNames(names, "stop");
        // If there is no artboard, this.animator will be undefined
        if (this.animator) {
            this.animator.stop(names);
        }
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.cleanupSemantics();
        this.removeFromSettledInstancesIfNotPlaying();
    };
    /**
     * Resets the animation
     * @param artboard the name of the artboard, or default if none given
     * @param stateMachine the name of the state machine for playback
     * @param autoplay whether to autoplay when reset, defaults to false
     *
     */
    Rive.prototype.reset = function (params) {
        var _a, _b;
        // Get the current artboard, animations, state machines, and playback states
        var artBoardName = params === null || params === void 0 ? void 0 : params.artboard;
        var _c = resolveStartingPlayback({
            stateMachine: params === null || params === void 0 ? void 0 : params.stateMachine,
            animations: params === null || params === void 0 ? void 0 : params.animations,
            stateMachines: params === null || params === void 0 ? void 0 : params.stateMachines,
        }), animationNames = _c.startingAnimationNames, stateMachineNames = _c.startingStateMachineNames;
        var autoplay = (_a = params === null || params === void 0 ? void 0 : params.autoplay) !== null && _a !== void 0 ? _a : false;
        var autoBind = (_b = params === null || params === void 0 ? void 0 : params.autoBind) !== null && _b !== void 0 ? _b : false;
        // Stop everything and clean up
        this.cleanupInstances();
        // Reinitialize an artboard instance with the state
        this.initArtboard(artBoardName, animationNames, stateMachineNames, autoplay, autoBind);
        // Only drain the task queue once playback commands can execute; tasks
        // queued before then re-add themselves in a loop.
        if (this.readyForPlaying) {
            this.taskQueue.process();
        }
    };
    // Loads a new Rive file, keeping listeners in place
    Rive.prototype.load = function (params) {
        // Before stop(), so a call with no source leaves playback running.
        if (!params.src && !params.buffer && !params.riveFile) {
            throw new RiveError(Rive.missingErrorMessage);
        }
        // Stop all animations
        this.stop();
        // Reinitialize
        this.init(params);
    };
    Object.defineProperty(Rive.prototype, "layout", {
        /**
         * Returns the current layout. Note that layout should be treated as
         * immutable. If you want to change the layout, create a new one use the
         * layout setter
         */
        get: function () {
            return this._layout;
        },
        // Sets a new layout
        set: function (layout) {
            this.wake();
            this._layout = layout;
            this.reportDisplayScale();
            // Fit/alignment/bounds feed the overlay transform.
            this._overlayTransformDirty = true;
            // If the maxX or maxY are 0, then set them to the canvas width and height
            if (!layout.maxX || !layout.maxY) {
                this.resizeToCanvas();
            }
            if (this.loaded && !this.animator.isPlaying) {
                this.drawFrame();
            }
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Sets the layout bounds to the current canvas size; this is typically called
     * when the canvas is resized
     */
    Rive.prototype.resizeToCanvas = function () {
        this.wake();
        this._layout = this.layout.copyWith({
            minX: 0,
            minY: 0,
            maxX: this.canvas.width,
            maxY: this.canvas.height,
        });
        // Layout bounds feed the overlay transform.
        this._overlayTransformDirty = true;
    };
    /**
     * Accounts for devicePixelRatio as a multiplier to render the size of the canvas drawing surface.
     * Uses the size of the backing canvas to set new width/height attributes. Need to re-render
     * and resize the layout to match the new drawing surface afterwards.
     * Useful function for consumers to include in a window resize listener.
     *
     * This method will set the {@link devicePixelRatioUsed} property.
     *
     * Optionally, you can provide a {@link customDevicePixelRatio} to provide a
     * custom value.
     */
    Rive.prototype.resizeDrawingSurfaceToCanvas = function (customDevicePixelRatio) {
        if (this.canvas instanceof HTMLCanvasElement && !!window) {
            var _a = this.canvas.getBoundingClientRect(), width = _a.width, height = _a.height;
            var dpr = customDevicePixelRatio || window.devicePixelRatio || 1;
            this.canvas.width = dpr * width;
            this.canvas.height = dpr * height;
            // After sizing, so the scale it reports reads the canvas's new size.
            this.devicePixelRatioUsed = dpr;
            this._needsRedraw = true;
            this.resizeToCanvas();
            if (this.layout.fit === Fit.Layout && this.artboard) {
                var scaleFactor = this._layout.layoutScaleFactor;
                this.artboard.width = width / scaleFactor;
                this.artboard.height = height / scaleFactor;
            }
            this.drawFrame();
        }
    };
    Object.defineProperty(Rive.prototype, "source", {
        // Returns the animation source, which may be undefined
        get: function () {
            return this.src;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "activeArtboard", {
        /**
         * Returns the name of the active artboard
         */
        get: function () {
            return this.artboard ? this.artboard.name : "";
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "semanticTree", {
        /**
         * Returns the semantic tree model when semantics are enabled, or null.
         * The overlay and external consumers use this to inspect the
         * current state of the semantic tree.
         */
        get: function () {
            return this._semanticTree;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "accessibilityOverlay", {
        /**
         * Returns the accessibility overlay when semantics are enabled, or null.
         * External consumers can use this to inspect the
         * current state of the accessibility overlay for this instance.
         */
        get: function () {
            return this._accessibilityOverlay;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "animationNames", {
        // Returns a list of animation names on the chosen artboard
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded || !this.artboard) {
                return [];
            }
            var animationNames = [];
            for (var i = 0; i < this.artboard.animationCount(); i++) {
                animationNames.push(this.artboard.animationByIndex(i).name);
            }
            return animationNames;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "stateMachineNames", {
        /**
         * Returns a list of state machine names from the current artboard
         */
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded || !this.artboard) {
                return [];
            }
            var stateMachineNames = [];
            for (var i = 0; i < this.artboard.stateMachineCount(); i++) {
                stateMachineNames.push(this.artboard.stateMachineByIndex(i).name);
            }
            return stateMachineNames;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Returns the inputs for the specified instanced state machine, or an empty
     * list if the name is invalid or the state machine is not instanced. Returns
     * undefined if the file is not loaded yet.
     *
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param name the state machine name
     * @returns the inputs for the named state machine or undefined
     */
    Rive.prototype.stateMachineInputs = function (name) {
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        // If the file's not loaded, early out, nothing to pause
        if (!this.loaded) {
            return;
        }
        var stateMachine = this.animator.stateMachines.find(function (m) { return m.name === name; });
        return stateMachine === null || stateMachine === void 0 ? void 0 : stateMachine.inputs;
    };
    // Returns the input with the provided name at the given path
    Rive.prototype.retrieveInputAtPath = function (name, path) {
        if (!name) {
            console.warn("No input name provided for path '".concat(path, "'"));
            return;
        }
        if (!this.artboard) {
            console.warn("Tried to access input: '".concat(name, "', at path: '").concat(path, "', but the Artboard is null"));
            return;
        }
        var input = this.artboard.inputByPath(name, path);
        if (!input) {
            console.warn("Could not access an input with name: '".concat(name, "', at path:'").concat(path, "'"));
            return;
        }
        return input;
    };
    /**
     * Set the boolean input with the provided name at the given path with value
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param value the value to set the input to
     * @param path the path the input is located at an artboard level
     */
    Rive.prototype.setBooleanStateAtPath = function (inputName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        var input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Boolean) {
            input.asBool().value = value;
        }
        else {
            console.warn("Input with name: '".concat(inputName, "', at path:'").concat(path, "' is not a boolean"));
        }
    };
    /**
     * Set the number input with the provided name at the given path with value
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param value the value to set the input to
     * @param path the path the input is located at an artboard level
     */
    Rive.prototype.setNumberStateAtPath = function (inputName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        var input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Number) {
            input.asNumber().value = value;
        }
        else {
            console.warn("Input with name: '".concat(inputName, "', at path:'").concat(path, "' is not a number"));
        }
    };
    /**
     * Fire the trigger with the provided name at the given path
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param path the path the input is located at an artboard level
     */
    Rive.prototype.fireStateAtPath = function (inputName, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        var input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Trigger) {
            input.asTrigger().fire();
        }
        else {
            console.warn("Input with name: '".concat(inputName, "', at path:'").concat(path, "' is not a trigger"));
        }
    };
    // Returns the TextValueRun object for the provided name at the given path
    Rive.prototype.retrieveTextAtPath = function (name, path) {
        if (!name) {
            console.warn("No text name provided for path '".concat(path, "'"));
            return;
        }
        if (!path) {
            console.warn("No path provided for text '".concat(name, "'"));
            return;
        }
        if (!this.artboard) {
            console.warn("Tried to access text: '".concat(name, "', at path: '").concat(path, "', but the Artboard is null"));
            return;
        }
        var text = this.artboard.textByPath(name, path);
        if (!text) {
            console.warn("Could not access text with name: '".concat(name, "', at path:'").concat(path, "'"));
            return;
        }
        return text;
    };
    /**
     * Retrieves the text value for a specified text run at a given path
     * @param textName The name of the text run
     * @param path The path to the text run within the artboard
     * @returns The text value of the text run, or undefined if not found
     *
     * @example
     * // Get the text value for a text run named "title" at one nested artboard deep
     * const titleText = riveInstance.getTextRunValueAtPath("title", "artboard1");
     *
     * @example
     * // Get the text value for a text run named "subtitle" within a nested group two artboards deep
     * const subtitleText = riveInstance.getTextRunValueAtPath("subtitle", "group/nestedGroup");
     *
     * @remarks
     * If the text run cannot be found at the specified path, a warning will be logged to the console.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     */
    Rive.prototype.getTextRunValueAtPath = function (textName, path) {
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var run = this.retrieveTextAtPath(textName, path);
        if (!run) {
            console.warn("Could not get text with name: '".concat(textName, "', at path:'").concat(path, "'"));
            return;
        }
        return run.text;
    };
    /**
     * Sets the text value for a specified text run at a given path
     * @param textName The name of the text run
     * @param value The new text value to set
     * @param path The path to the text run within the artboard
     * @returns void
     *
     * @example
     * // Set the text value for a text run named "title" at one nested artboard deep
     * riveInstance.setTextRunValueAtPath("title", "New Title", "artboard1");
     *
     * @example
     * // Set the text value for a text run named "subtitle" within a nested group two artboards deep
     * riveInstance.setTextRunValueAtPath("subtitle", "New Subtitle", "group/nestedGroup");
     *
     * @remarks
     * If the text run cannot be found at the specified path, a warning will be logged to the console.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     */
    Rive.prototype.setTextRunValueAtPath = function (textName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var run = this.retrieveTextAtPath(textName, path);
        if (!run) {
            console.warn("Could not set text with name: '".concat(textName, "', at path:'").concat(path, "'"));
            return;
        }
        run.text = value;
    };
    Object.defineProperty(Rive.prototype, "playingStateMachineNames", {
        // Returns a list of playing machine names
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.stateMachines
                .filter(function (m) { return m.playing; })
                .map(function (m) { return m.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "playingAnimationNames", {
        // Returns a list of playing animation names
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.animations.filter(function (a) { return a.playing; }).map(function (a) { return a.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "pausedAnimationNames", {
        // Returns a list of paused animation names
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.animations
                .filter(function (a) { return !a.playing; })
                .map(function (a) { return a.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "pausedStateMachineNames", {
        /**
         *  Returns a list of paused machine names
         * @returns a list of state machine names that are paused
         */
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.stateMachines
                .filter(function (m) { return !m.playing; })
                .map(function (m) { return m.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isPlaying", {
        /**
         * @returns true if any animation is playing
         */
        get: function () {
            return this.animator.isPlaying;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isPaused", {
        /**
         * @returns true if all instanced animations are paused
         */
        get: function () {
            return this.animator.isPaused;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isStopped", {
        /**
         * @returns true if no animations are playing or paused
         */
        get: function () {
            var _a, _b;
            return (_b = (_a = this.animator) === null || _a === void 0 ? void 0 : _a.isStopped) !== null && _b !== void 0 ? _b : true;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "bounds", {
        /**
         * @returns the bounds of the current artboard, or undefined if the artboard
         * isn't loaded yet.
         */
        get: function () {
            return this.artboard ? this.artboard.bounds : undefined;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Subscribe to Rive-generated events
     *
     * Note: subscribing to {@link EventType.RiveEvent},
     * {@link EventType.StateChange}, or {@link EventType.Loop} is deprecated;
     * use data binding instead. See
     * {@link https://rive.app/docs/runtimes/web/rive-events} (Rive Events) and
     * {@link https://rive.app/docs/editor/data-binding/migration-guide} for how
     * to migrate Rive graphics to a data binding workflow instead.
     * @param type the type of event to subscribe to
     * @param callback callback to fire when the event occurs
     */
    Rive.prototype.on = function (type, callback) {
        if (type === EventType.RiveEvent) {
            warnOnce(DeprecationKeys.riveEvents, riveEventsDeprecationWarning);
        }
        else if (type === EventType.StateChange) {
            warnOnce(DeprecationKeys.stateChangeEvents, stateChangeEventsDeprecationWarning);
        }
        else if (type === EventType.Loop) {
            warnOnce(DeprecationKeys.loopEvents, loopEventsDeprecationWarning);
        }
        this.eventManager.add({
            type: type,
            callback: callback,
        });
    };
    /**
     * Unsubscribes from a Rive-generated event
     * @param type the type of event to unsubscribe from
     * @param callback the callback to unsubscribe
     */
    Rive.prototype.off = function (type, callback) {
        this.eventManager.remove({
            type: type,
            callback: callback,
        });
    };
    /**
     * Unsubscribes from a Rive-generated event
     * @deprecated
     * @param callback the callback to unsubscribe from
     */
    Rive.prototype.unsubscribe = function (type, callback) {
        warnOnce(DeprecationKeys.legacyUnsubscribe, "This function is deprecated: please use `off()` instead.");
        this.off(type, callback);
    };
    /**
     * Unsubscribes all Rive listeners from an event type, or everything if no type is
     * given
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    Rive.prototype.removeAllRiveEventListeners = function (type) {
        this.eventManager.removeAll(type);
    };
    /**
     * Unsubscribes all listeners from an event type, or everything if no type is
     * given
     * @deprecated
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    Rive.prototype.unsubscribeAll = function (type) {
        warnOnce(DeprecationKeys.legacyUnsubscribe, "This function is deprecated: please use `removeAllRiveEventListeners()` instead.");
        this.removeAllRiveEventListeners(type);
    };
    /**
     * Stops the rendering loop; this is different from pausing in that it doesn't
     * change the state of any animation. It stops rendering from occurring. This
     * is designed for situations such as when Rive isn't visible.
     *
     * The only way to start rendering again is to call `startRendering`.
     * Animations that are marked as playing will start from the position that
     * they would have been at if rendering had not been stopped.
     */
    Rive.prototype.stopRendering = function () {
        this._explicitlyStoppedRendering = true;
        if (this.loaded && this.frameRequestId) {
            if (this.runtime.cancelAnimationFrame) {
                this.runtime.cancelAnimationFrame(this.frameRequestId);
            }
            else {
                cancelAnimationFrame(this.frameRequestId);
            }
            this.frameRequestId = null;
        }
    };
    /**
     * Starts the rendering loop if it has been previously stopped. If the
     * renderer is already active, then this will have zero effect.
     */
    Rive.prototype.startRendering = function () {
        this._explicitlyStoppedRendering = false;
        this.drawFrame();
    };
    Object.defineProperty(Rive.prototype, "isSettled", {
        /**
         * True while `enableSettling` has stopped the render loop because every
         * playing state machine has nothing left to animate. Not set by `pause()`
         * or `stopRendering()`.
         */
        get: function () {
            var _a;
            return this.isInSettledInstances && !!((_a = this.animator) === null || _a === void 0 ? void 0 : _a.isPlaying);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isInSettledInstances", {
        get: function () {
            return settledInstances.has(this);
        },
        enumerable: false,
        configurable: true
    });
    Rive.prototype.addToSettledInstances = function () {
        settledInstances.add(this);
    };
    Rive.prototype.removeFromSettledInstances = function () {
        settledInstances.delete(this);
    };
    // A paused or stopped loop isn't settled: wakes leave it alone until play()
    // starts rendering again, as they do when settling is off.
    Rive.prototype.removeFromSettledInstancesIfNotPlaying = function () {
        var _a;
        if (!((_a = this.animator) === null || _a === void 0 ? void 0 : _a.isPlaying)) {
            this.removeFromSettledInstances();
        }
    };
    Object.defineProperty(Rive.prototype, "needsNextFrame", {
        /** Whether the loop needs another frame: always, unless settled with no gamepad to poll. */
        get: function () {
            var _a, _b;
            return (!this.isInSettledInstances ||
                (!!((_a = this.animator) === null || _a === void 0 ? void 0 : _a.isPlaying) && !!((_b = this._gamepadInteractions) === null || _b === void 0 ? void 0 : _b.isPolling)));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "gamepadStateMachine", {
        /** The state machine that receives gamepad input. */
        get: function () {
            return this.animator.stateMachines.find(function (sm) { return sm.playing; });
        },
        enumerable: false,
        configurable: true
    });
    /** Records a change, and restarts the loop if it stopped because it settled. */
    Rive.prototype.wake = function () {
        this._wakeGeneration++;
        if (!this.isInSettledInstances) {
            return;
        }
        this.removeFromSettledInstances();
        if (!this._explicitlyStoppedRendering) {
            this.scheduleRendering();
        }
    };
    Rive.prototype.scheduleRendering = function () {
        var _a, _b;
        if (this.loaded && this.artboard && !this.frameRequestId) {
            if (this.runtime.requestAnimationFrame) {
                this.frameRequestId = this.runtime.requestAnimationFrame(this._boundDraw, ((_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.replaysOnWorker) === null || _b === void 0 ? void 0 : _b.call(_a)) === true);
            }
            else {
                this.frameRequestId = requestAnimationFrame(this._boundDraw);
            }
        }
    };
    /**
     * Called when document.visibilitychange fires (tab change, window minimize, etc.).
     * Cancels the rAF loop on hide and resets the time reference so that no accumulated time is
     * applied to state machines when the tab becomes visible again. This prevents state machine
     * advances with large time deltas when rAF starts up again.
     */
    Rive.prototype._onPageVisibilityChange = function () {
        var _a, _b;
        if (document.hidden) {
            if (this.frameRequestId !== null) {
                if ((_a = this.runtime) === null || _a === void 0 ? void 0 : _a.cancelAnimationFrame) {
                    this.runtime.cancelAnimationFrame(this.frameRequestId);
                }
                else {
                    cancelAnimationFrame(this.frameRequestId);
                }
                this.frameRequestId = null;
            }
            // Reset so the first resumed frame starts with elapsedTime === 0.
            this.lastRenderTime = 0;
        }
        else if (((_b = this.animator) === null || _b === void 0 ? void 0 : _b.isPlaying) &&
            !this._explicitlyStoppedRendering &&
            this.needsNextFrame) {
            this.scheduleRendering();
        }
    };
    /**
     * Enables frames-per-second (FPS) reporting for the runtime
     * If no callback is provided, Rive will append a fixed-position div at the top-right corner of
     * the page with the FPS reading
     * @param fpsCallback - Callback from the runtime during the RAF loop that supplies the FPS value
     */
    Rive.prototype.enableFPSCounter = function (fpsCallback) {
        this.runtime.enableFPSCounter(fpsCallback);
    };
    /**
     * Disables frames-per-second (FPS) reporting for the runtime
     */
    Rive.prototype.disableFPSCounter = function () {
        this.runtime.disableFPSCounter();
    };
    Object.defineProperty(Rive.prototype, "contents", {
        /**
         * Returns the contents of a Rive file: the artboards, animations, and state machines
         */
        get: function () {
            if (!this.loaded) {
                return undefined;
            }
            var riveContents = {
                artboards: [],
            };
            for (var i = 0; i < this.file.artboardCount(); i++) {
                var artboard = this.file.artboardByIndex(i);
                var artboardContents = {
                    name: artboard.name,
                    animations: [],
                    stateMachines: [],
                };
                for (var j = 0; j < artboard.animationCount(); j++) {
                    var animation = artboard.animationByIndex(j);
                    artboardContents.animations.push(animation.name);
                }
                for (var k = 0; k < artboard.stateMachineCount(); k++) {
                    var stateMachine = artboard.stateMachineByIndex(k);
                    var name_2 = stateMachine.name;
                    var instance = new this.runtime.StateMachineInstance(stateMachine, artboard);
                    var inputContents = [];
                    for (var l = 0; l < instance.inputCount(); l++) {
                        var input = instance.input(l);
                        inputContents.push({ name: input.name, type: input.type });
                    }
                    artboardContents.stateMachines.push({
                        name: name_2,
                        inputs: inputContents,
                    });
                }
                riveContents.artboards.push(artboardContents);
            }
            return riveContents;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "volume", {
        /**
         * Getter / Setter for the volume of the artboard
         */
        get: function () {
            if (this.artboard && this.artboard.volume !== this._volume) {
                this._volume = this.artboard.volume;
            }
            return this._volume;
        },
        set: function (value) {
            this._volume = value;
            if (this.artboard) {
                this.artboard.volume = value * audioManager.systemVolume;
            }
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "artboardWidth", {
        /**
         * The width of the artboard.
         *
         * This will return 0 if the artboard is not loaded yet and a custom
         * width has not been set.
         *
         * Do not set this value manually when using {@link resizeDrawingSurfaceToCanvas}
         * with a {@link Layout.fit} of {@link Fit.Layout}, as the artboard width is
         * automatically set.
         */
        get: function () {
            var _a;
            if (this.artboard) {
                return this.artboard.width;
            }
            return (_a = this._artboardWidth) !== null && _a !== void 0 ? _a : 0;
        },
        set: function (value) {
            this.wake();
            this._artboardWidth = value;
            if (this.artboard) {
                this.artboard.width = value;
            }
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "artboardHeight", {
        /**
         * The height of the artboard.
         *
         * This will return 0 if the artboard is not loaded yet and a custom
         * height has not been set.
         *
         * Do not set this value manually when using {@link resizeDrawingSurfaceToCanvas}
         * with a {@link Layout.fit} of {@link Fit.Layout}, as the artboard height is
         * automatically set.
         */
        get: function () {
            var _a;
            if (this.artboard) {
                return this.artboard.height;
            }
            return (_a = this._artboardHeight) !== null && _a !== void 0 ? _a : 0;
        },
        set: function (value) {
            this.wake();
            this._artboardHeight = value;
            if (this.artboard) {
                this.artboard.height = value;
            }
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Reset the artboard size to its original values.
     */
    Rive.prototype.resetArtboardSize = function () {
        this.wake();
        if (this.artboard) {
            this.artboard.resetArtboardSize();
            this._artboardWidth = this.artboard.width;
            this._artboardHeight = this.artboard.height;
        }
        else {
            // If the artboard isn't loaded, we need to reset the custom width and height
            this._artboardWidth = undefined;
            this._artboardHeight = undefined;
        }
    };
    Object.defineProperty(Rive.prototype, "devicePixelRatioUsed", {
        /**
         * The device pixel ratio used in rendering and canvas/artboard resizing.
         *
         * This value will be overidden by the device pixel ratio used in
         * {@link resizeDrawingSurfaceToCanvas}. If you use that method, do not set this value.
         */
        get: function () {
            return this._devicePixelRatioUsed;
        },
        set: function (value) {
            this.wake();
            if (value !== this._devicePixelRatioUsed) {
                this._overlayTransformDirty = true;
            }
            this._devicePixelRatioUsed = value;
            this.reportDisplayScale();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "inkbleed", {
        /**
         * @experimental (WebGL2 and WebGPU) Whether inkbleed antialiasing is in effect. Can only be
         * turned on if `enableInkbleed: true` was passed at construction.
         */
        get: function () {
            return this._inkbleedCapable && this._inkbleed;
        },
        set: function (value) {
            if (!this._inkbleedCapable) {
                if (value && !Rive.inkbleedNotCapableWarned) {
                    Rive.inkbleedNotCapableWarned = true;
                    console.warn("Rive: `inkbleed` can't be enabled on this instance. It needs `enableInkbleed: true` at construction, on @rive-app/webgl2 without `useOffscreenRenderer`.");
                }
                return;
            }
            this._inkbleed = value;
            if (this.renderer) {
                this.applyInkbleed();
            }
            this._needsRedraw = true;
            this.drawFrame();
        },
        enumerable: false,
        configurable: true
    });
    Rive.prototype.applyInkbleed = function () {
        var enabled = this._inkbleed;
        var setInkbleed = this.renderer.setInkbleed;
        var supported = typeof setInkbleed === "function"
            ? setInkbleed.call(this.renderer, enabled)
            : !enabled;
        if (!supported) {
            this._inkbleedCapable = false;
            if (!Rive.inkbleedUnsupportedWarned) {
                Rive.inkbleedUnsupportedWarned = true;
                console.warn("Rive: `inkbleed` is not supported by this renderer (it needs @rive-app/webgl2 without `useOffscreenRenderer`, and a canvas context with depth and stencil). Rendering without it.");
            }
        }
    };
    // Not per frame: the scale is per file, and instances sharing one would trade
    // it every frame.
    Rive.prototype.reportDisplayScale = function () {
        var _a;
        (_a = this.file) === null || _a === void 0 ? void 0 : _a.displayScale(this.canvasPixelRatio * this._layout.layoutScaleFactor);
    };
    /**
     * Sets the main view model instance and applies it (rebinds). Equivalent to
     * `setViewModelInstance(vmi)` followed by `bind()`.
     */
    Rive.prototype.bindViewModelInstance = function (viewModelInstance) {
        this.wake();
        if (!viewModelInstance) {
            return;
        }
        this.setViewModelInstance(viewModelInstance);
        this.bind();
    };
    /**
     * Sets the main view model instance in the data context WITHOUT rebinding.
     * Call {@link bind} to apply. Use this with {@link setGlobalViewModelInstance}
     * to batch multiple changes into a single rebind.
     */
    Rive.prototype.setViewModelInstance = function (viewModelInstance) {
        this.wake();
        var runtimeInstance = viewModelInstance === null || viewModelInstance === void 0 ? void 0 : viewModelInstance.runtimeInstance;
        if (!this.artboard ||
            this.destroyed ||
            !viewModelInstance ||
            !runtimeInstance) {
            return;
        }
        this.holdViewModelInstance(viewModelInstance, this._viewModelInstance);
        this._viewModelInstance = viewModelInstance;
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach(function (stateMachine) {
                return stateMachine.instance.setViewModelInstance(runtimeInstance);
            });
        }
        else {
            this.artboard.setViewModelInstance(runtimeInstance);
        }
    };
    /** Takes a reference to `next` in place of `previous`; with settling on, writes to `next` wake this instance. */
    Rive.prototype.holdViewModelInstance = function (next, previous) {
        next.internalIncrementReferenceCount();
        this.releaseViewModelInstance(previous);
        if (this._enableSettling) {
            next.internalAddWakeCallback(this._wakeFromViewModel);
        }
    };
    Rive.prototype.releaseViewModelInstance = function (instance) {
        instance === null || instance === void 0 ? void 0 : instance.internalRemoveWakeCallback(this._wakeFromViewModel);
        instance === null || instance === void 0 ? void 0 : instance.cleanup();
    };
    /**
     * Applies any pending `set*` view model instance changes by rebinding the
     * data binds once.
     * Implicitly creates and binds any view models that have not been set.
     */
    Rive.prototype.bind = function () {
        this.wake();
        if (!this.artboard || this.destroyed) {
            return;
        }
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach(function (stateMachine) {
                return stateMachine.instance.bind();
            });
        }
        else {
            this.artboard.bind();
        }
    };
    Object.defineProperty(Rive.prototype, "viewModelInstance", {
        get: function () {
            return this._viewModelInstance;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Sets (or replaces) the global view model instance for the given global view
     * model name in the data context WITHOUT rebinding. The main instance and any
     * other globals keep their order. Call {@link bind} to apply — batch several
     * `set*` calls then a single `bind()` to avoid rebinding per set.
     * @param name - the name of the global view model
     * @param viewModelInstance - the instance to set for that global
     * @returns whether the instance was set (false if `name` does not match a
     * global view model in the file)
     */
    Rive.prototype.setGlobalViewModelInstance = function (name, viewModelInstance) {
        this.wake();
        var runtimeInstance = viewModelInstance === null || viewModelInstance === void 0 ? void 0 : viewModelInstance.runtimeInstance;
        if (!this.artboard || this.destroyed || !runtimeInstance) {
            return false;
        }
        var bound = false;
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach(function (stateMachine) {
                if (stateMachine.instance.setGlobalViewModelInstance(name, runtimeInstance)) {
                    bound = true;
                }
            });
        }
        else {
            bound = this.artboard.setGlobalViewModelInstance(name, runtimeInstance);
        }
        if (bound) {
            this.holdViewModelInstance(viewModelInstance, this._globalViewModelInstances.get(name));
            this._globalViewModelInstances.set(name, viewModelInstance);
        }
        return bound;
    };
    /**
     * @param name - the name of the global view model
     * @returns the global view model instance bound under the given name — the
     * instance set via {@link setGlobalViewModelInstance} or one created by
     * auto-bind — or null if none has been set/created for that name (globals are
     * not auto-created; the getter never creates one).
     */
    Rive.prototype.globalViewModelInstance = function (name) {
        var cached = this._globalViewModelInstances.get(name);
        if (cached) {
            return cached;
        }
        if (!this.artboard || this.destroyed) {
            return null;
        }
        // State machines share the artboard's data context; query the first one
        // when present (mirroring how the setter routes), otherwise the artboard.
        // This is a pure read — it returns null unless an instance was set/bound.
        var runtimeInstance = this.animator.stateMachines.length > 0
            ? this.animator.stateMachines[0].instance.globalViewModelInstance(name)
            : this.artboard.globalViewModelInstance(name);
        if (runtimeInstance === null) {
            return null;
        }
        var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
        (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
        this.holdViewModelInstance(viewModelInstance, undefined);
        this._globalViewModelInstances.set(name, viewModelInstance);
        return viewModelInstance;
    };
    /**
     * @returns the names of the file's global view models, in file order. Use
     * these with {@link setGlobalViewModelInstance} / {@link globalViewModelInstance}.
     */
    Rive.prototype.globalViewModelNames = function () {
        var _a, _b;
        return (_b = (_a = this.file) === null || _a === void 0 ? void 0 : _a.globalViewModelNames()) !== null && _b !== void 0 ? _b : [];
    };
    Rive.prototype.viewModelByIndex = function (index) {
        var viewModel = this.file.viewModelByIndex(index);
        if (viewModel !== null) {
            return new ViewModel(viewModel);
        }
        return null;
    };
    Rive.prototype.viewModelByName = function (name) {
        var _a;
        return (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.viewModelByName(name);
    };
    Rive.prototype.enums = function () {
        if (this._dataEnums === null) {
            var dataEnums = this.file.enums();
            this._dataEnums = dataEnums.map(function (dataEnum) {
                return new DataEnum(dataEnum);
            });
        }
        return this._dataEnums;
    };
    Rive.prototype.defaultViewModel = function () {
        if (this.artboard) {
            var viewModel = this.file.defaultArtboardViewModel(this.artboard);
            if (viewModel) {
                return new ViewModel(viewModel);
            }
        }
        return null;
    };
    /**
     * @deprecated This function is deprecated. For better stability and memory management
     * use `getBindableArtboard()` instead.
     * @param {string} name - The name of the artboard.
     * @returns {Artboard} The artboard to bind to.
     */
    Rive.prototype.getArtboard = function (name) {
        var _a, _b;
        return (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.getArtboard(name)) !== null && _b !== void 0 ? _b : null;
    };
    Rive.prototype.getBindableArtboard = function (name) {
        var _a, _b;
        return (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.getBindableArtboard(name)) !== null && _b !== void 0 ? _b : null;
    };
    Rive.prototype.getDefaultBindableArtboard = function () {
        var _a, _b;
        return (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.getDefaultBindableArtboard()) !== null && _b !== void 0 ? _b : null;
    };
    /**
     * Clear focus applicable to active state machines with focus nodes. Useful if users want to
     * reset focus state and behavior within the Rive graphic at any point (i.e. blurring off the canvas)
     */
    Rive.prototype.clearFocus = function () {
        var playingStateMachines = this.animator.stateMachines.filter(function (sm) { return sm.playing && sm.hasFocusNodes; });
        playingStateMachines.forEach(function (sm) { return sm.clearFocus(); });
    };
    Rive.inkbleedUnsupportedWarned = false;
    Rive.replayContextLostWarned = false;
    Rive.inkbleedNotCapableWarned = false;
    // Error message for missing source or buffer
    Rive.missingErrorMessage = "Rive source file or data buffer required";
    // Error message for removed rive file
    Rive.cleanupErrorMessage = "Attempt to use file after calling cleanup.";
    // Asset changes have no owning instance, so they wake every settled one;
    // a frame running now sees assetGeneration move.
    Rive.wakeSettledInstances = function () {
        assetGeneration++;
        // Waking removes the instance from the set.
        Array.from(settledInstances).forEach(function (rive) { return rive.wake(); });
    };
    // performance.now() at the current rAF batch's start; first frames seed from it.
    Rive.batchStart = { time: -1, now: 0 };
    return Rive;
}());

var DataType;
(function (DataType) {
    DataType["none"] = "none";
    DataType["string"] = "string";
    DataType["number"] = "number";
    DataType["boolean"] = "boolean";
    DataType["color"] = "color";
    DataType["list"] = "list";
    DataType["enumType"] = "enumType";
    DataType["trigger"] = "trigger";
    DataType["viewModel"] = "viewModel";
    DataType["integer"] = "integer";
    DataType["listIndex"] = "listIndex";
    DataType["image"] = "image";
    DataType["artboard"] = "artboard";
})(DataType || (DataType = {}));
var ViewModel = /** @class */ (function () {
    function ViewModel(viewModel) {
        this._viewModel = viewModel;
    }
    Object.defineProperty(ViewModel.prototype, "instanceCount", {
        get: function () {
            return this._viewModel.instanceCount;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModel.prototype, "name", {
        get: function () {
            return this._viewModel.name;
        },
        enumerable: false,
        configurable: true
    });
    ViewModel.prototype.instanceByIndex = function (index) {
        var instance = this._viewModel.instanceByIndex(index);
        if (instance !== null) {
            var viewModelInstance = new ViewModelInstance(instance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, instance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModel.prototype.instanceByName = function (name) {
        var instance = this._viewModel.instanceByName(name);
        if (instance !== null) {
            var viewModelInstance = new ViewModelInstance(instance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, instance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModel.prototype.defaultInstance = function () {
        var runtimeInstance = this._viewModel.defaultInstance();
        if (runtimeInstance !== null) {
            var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModel.prototype.instance = function () {
        var runtimeInstance = this._viewModel.instance();
        if (runtimeInstance !== null) {
            var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    };
    Object.defineProperty(ViewModel.prototype, "properties", {
        get: function () {
            return this._viewModel.getProperties();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModel.prototype, "instanceNames", {
        get: function () {
            return this._viewModel.getInstanceNames();
        },
        enumerable: false,
        configurable: true
    });
    return ViewModel;
}());

var DataEnum = /** @class */ (function () {
    function DataEnum(dataEnum) {
        this._dataEnum = dataEnum;
    }
    Object.defineProperty(DataEnum.prototype, "name", {
        get: function () {
            return this._dataEnum.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DataEnum.prototype, "values", {
        get: function () {
            return this._dataEnum.values;
        },
        enumerable: false,
        configurable: true
    });
    return DataEnum;
}());

var PropertyType;
(function (PropertyType) {
    PropertyType["Number"] = "number";
    PropertyType["String"] = "string";
    PropertyType["Boolean"] = "boolean";
    PropertyType["Color"] = "color";
    PropertyType["Trigger"] = "trigger";
    PropertyType["Enum"] = "enum";
    PropertyType["List"] = "list";
    PropertyType["Image"] = "image";
    PropertyType["Font"] = "font";
    PropertyType["Artboard"] = "artboard";
})(PropertyType || (PropertyType = {}));
var ViewModelInstance = /** @class */ (function () {
    function ViewModelInstance(runtimeInstance, parent) {
        this._parents = [];
        this._children = [];
        this._viewModelInstances = new Map();
        this._propertiesWithCallbacks = [];
        this._referenceCount = 0;
        // One per Rive instance this is bound to as its main or a global instance,
        // with how many of that instance's slots hold this.
        this._wakeCallbacks = null;
        this.selfUnref = false;
        this._runtimeInstance = runtimeInstance;
        if (parent !== null) {
            this._parents.push(parent);
        }
    }
    Object.defineProperty(ViewModelInstance.prototype, "runtimeInstance", {
        get: function () {
            return this._runtimeInstance;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstance.prototype, "nativeInstance", {
        get: function () {
            return this._runtimeInstance;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstance.prototype.handleCallbacks = function () {
        if (this._propertiesWithCallbacks.length !== 0) {
            this._propertiesWithCallbacks.forEach(function (property) {
                property.handleCallbacks();
            });
            this._propertiesWithCallbacks.forEach(function (property) {
                property.clearChanges();
            });
        }
        this._children.forEach(function (child) { return child.handleCallbacks(); });
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.internalAddWakeCallback = function (callback) {
        var _a;
        if (!this._wakeCallbacks) {
            this._wakeCallbacks = new Map();
        }
        this._wakeCallbacks.set(callback, ((_a = this._wakeCallbacks.get(callback)) !== null && _a !== void 0 ? _a : 0) + 1);
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.internalRemoveWakeCallback = function (callback) {
        var _a;
        var count = (_a = this._wakeCallbacks) === null || _a === void 0 ? void 0 : _a.get(callback);
        if (count === undefined) {
            return;
        }
        if (count > 1) {
            this._wakeCallbacks.set(callback, count - 1);
        }
        else {
            this._wakeCallbacks.delete(callback);
        }
    };
    /*
     * method for internal use, it shouldn't be called externally.
     * Wakes every Rive instance this is bound to, directly or through any parent.
     */
    ViewModelInstance.prototype.internalWake = function () {
        // Only an instance with settling on has anything to wake, including one
        // mid-frame that hasn't settled yet.
        if (settlingEnabledInstanceCount > 0) {
            this.wakeOwners(new Set());
        }
    };
    ViewModelInstance.prototype.wakeOwners = function (visited) {
        var _a;
        if (visited.has(this)) {
            return;
        }
        visited.add(this);
        (_a = this._wakeCallbacks) === null || _a === void 0 ? void 0 : _a.forEach(function (_count, callback) { return callback(); });
        // Walks the parent chain and wakes all Rive instance owners of that instance
        this._parents.forEach(function (parent) { return parent.wakeOwners(visited); });
    };
    ViewModelInstance.prototype.addParent = function (parent) {
        if (!this._parents.includes(parent)) {
            this._parents.push(parent);
            if (this._propertiesWithCallbacks.length > 0 ||
                this._children.length > 0) {
                parent.addToViewModelCallbacks(this);
            }
        }
    };
    ViewModelInstance.prototype.removeParent = function (parent) {
        var index = this._parents.indexOf(parent);
        if (index !== -1) {
            var parent_1 = this._parents[index];
            parent_1.removeFromViewModelCallbacks(this);
            this._parents.splice(index, 1);
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.addToPropertyCallbacks = function (property) {
        var _this = this;
        if (!this._propertiesWithCallbacks.includes(property)) {
            this._propertiesWithCallbacks.push(property);
            if (this._propertiesWithCallbacks.length > 0) {
                this._parents.forEach(function (parent) {
                    parent.addToViewModelCallbacks(_this);
                });
            }
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.removeFromPropertyCallbacks = function (property) {
        var _this = this;
        if (this._propertiesWithCallbacks.includes(property)) {
            this._propertiesWithCallbacks = this._propertiesWithCallbacks.filter(function (prop) { return prop !== property; });
            if (this._children.length === 0 &&
                this._propertiesWithCallbacks.length === 0) {
                this._parents.forEach(function (parent) {
                    parent.removeFromViewModelCallbacks(_this);
                });
            }
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.addToViewModelCallbacks = function (instance) {
        var _this = this;
        if (!this._children.includes(instance)) {
            this._children.push(instance);
            this._parents.forEach(function (parent) {
                parent.addToViewModelCallbacks(_this);
            });
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.removeFromViewModelCallbacks = function (instance) {
        var _this = this;
        if (this._children.includes(instance)) {
            this._children = this._children.filter(function (child) { return child !== instance; });
            if (this._children.length === 0 &&
                this._propertiesWithCallbacks.length === 0) {
                this._parents.forEach(function (parent) {
                    parent.removeFromViewModelCallbacks(_this);
                });
            }
        }
    };
    ViewModelInstance.prototype.clearCallbacks = function () {
        this._propertiesWithCallbacks.forEach(function (property) {
            property.clearCallbacks();
        });
    };
    ViewModelInstance.prototype.propertyFromPath = function (path, type) {
        var pathSegments = path.split("/");
        return this.propertyFromPathSegments(pathSegments, 0, type);
    };
    ViewModelInstance.prototype.viewModelFromPathSegments = function (pathSegments, index) {
        var viewModelInstance = this.internalViewModelInstance(pathSegments[index]);
        if (viewModelInstance !== null) {
            if (index == pathSegments.length - 1) {
                return viewModelInstance;
            }
            else {
                return viewModelInstance.viewModelFromPathSegments(pathSegments, index++);
            }
        }
        return null;
    };
    ViewModelInstance.prototype.propertyFromPathSegments = function (pathSegments, index, type) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
        if (index < pathSegments.length - 1) {
            var viewModelInstance = this.internalViewModelInstance(pathSegments[index]);
            if (viewModelInstance !== null) {
                return viewModelInstance.propertyFromPathSegments(pathSegments, index + 1, type);
            }
            else {
                return null;
            }
        }
        var instance = null;
        switch (type) {
            case PropertyType.Number:
                instance = (_b = (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.number(pathSegments[index])) !== null && _b !== void 0 ? _b : null;
                if (instance !== null) {
                    return new ViewModelInstanceNumber(instance, this);
                }
                break;
            case PropertyType.String:
                instance = (_d = (_c = this._runtimeInstance) === null || _c === void 0 ? void 0 : _c.string(pathSegments[index])) !== null && _d !== void 0 ? _d : null;
                if (instance !== null) {
                    return new ViewModelInstanceString(instance, this);
                }
                break;
            case PropertyType.Boolean:
                instance = (_f = (_e = this._runtimeInstance) === null || _e === void 0 ? void 0 : _e.boolean(pathSegments[index])) !== null && _f !== void 0 ? _f : null;
                if (instance !== null) {
                    return new ViewModelInstanceBoolean(instance, this);
                }
                break;
            case PropertyType.Color:
                instance = (_h = (_g = this._runtimeInstance) === null || _g === void 0 ? void 0 : _g.color(pathSegments[index])) !== null && _h !== void 0 ? _h : null;
                if (instance !== null) {
                    return new ViewModelInstanceColor(instance, this);
                }
                break;
            case PropertyType.Trigger:
                instance = (_k = (_j = this._runtimeInstance) === null || _j === void 0 ? void 0 : _j.trigger(pathSegments[index])) !== null && _k !== void 0 ? _k : null;
                if (instance !== null) {
                    return new ViewModelInstanceTrigger(instance, this);
                }
                break;
            case PropertyType.Enum:
                instance = (_m = (_l = this._runtimeInstance) === null || _l === void 0 ? void 0 : _l.enum(pathSegments[index])) !== null && _m !== void 0 ? _m : null;
                if (instance !== null) {
                    return new ViewModelInstanceEnum(instance, this);
                }
                break;
            case PropertyType.List:
                instance = (_p = (_o = this._runtimeInstance) === null || _o === void 0 ? void 0 : _o.list(pathSegments[index])) !== null && _p !== void 0 ? _p : null;
                if (instance !== null) {
                    return new ViewModelInstanceList(instance, this);
                }
                break;
            case PropertyType.Image:
                instance = (_r = (_q = this._runtimeInstance) === null || _q === void 0 ? void 0 : _q.image(pathSegments[index])) !== null && _r !== void 0 ? _r : null;
                if (instance !== null) {
                    return new ViewModelInstanceAssetImage(instance, this);
                }
                break;
            case PropertyType.Font:
                instance = (_t = (_s = this._runtimeInstance) === null || _s === void 0 ? void 0 : _s.font(pathSegments[index])) !== null && _t !== void 0 ? _t : null;
                if (instance !== null) {
                    return new ViewModelInstanceAssetFont(instance, this);
                }
                break;
            case PropertyType.Artboard:
                instance = (_v = (_u = this._runtimeInstance) === null || _u === void 0 ? void 0 : _u.artboard(pathSegments[index])) !== null && _v !== void 0 ? _v : null;
                if (instance !== null) {
                    return new ViewModelInstanceArtboard(instance, this);
                }
                break;
        }
        return null;
    };
    ViewModelInstance.prototype.internalViewModelInstance = function (name) {
        var _a;
        if (this._viewModelInstances.has(name)) {
            return this._viewModelInstances.get(name);
        }
        var viewModelRuntimeInstance = (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.viewModel(name);
        if (viewModelRuntimeInstance !== null) {
            var viewModelInstance = new ViewModelInstance(viewModelRuntimeInstance, this);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, viewModelRuntimeInstance);
            viewModelInstance.internalIncrementReferenceCount();
            this._viewModelInstances.set(name, viewModelInstance);
            return viewModelInstance;
        }
        return null;
    };
    /**
     * method to access a property instance of type number belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the number property
     */
    ViewModelInstance.prototype.number = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Number);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type string belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the string property
     */
    ViewModelInstance.prototype.string = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.String);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type boolean belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the boolean property
     */
    ViewModelInstance.prototype.boolean = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Boolean);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type color belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the ttrigger property
     */
    ViewModelInstance.prototype.color = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Color);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type trigger belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the trigger property
     */
    ViewModelInstance.prototype.trigger = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Trigger);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type enum belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the enum property
     */
    ViewModelInstance.prototype.enum = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Enum);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type list belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the list property
     */
    ViewModelInstance.prototype.list = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.List);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the image property
     */
    ViewModelInstance.prototype.image = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Image);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the font property
     */
    ViewModelInstance.prototype.font = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Font);
        return viewmodelInstanceValue;
    };
    /**
     * method to access an artboard property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the image property
     */
    ViewModelInstance.prototype.artboard = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Artboard);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the view model property
     */
    ViewModelInstance.prototype.viewModel = function (path) {
        var pathSegments = path.split("/");
        var parentViewModelInstance = pathSegments.length > 1
            ? this.viewModelFromPathSegments(pathSegments.slice(0, pathSegments.length - 1), 0)
            : this;
        if (parentViewModelInstance != null) {
            return parentViewModelInstance.internalViewModelInstance(pathSegments[pathSegments.length - 1]);
        }
        return null;
    };
    ViewModelInstance.prototype.internalReplaceViewModel = function (name, value) {
        var _a;
        if (value.runtimeInstance !== null) {
            var result = ((_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.replaceViewModel(name, value.runtimeInstance)) ||
                false;
            if (result) {
                value.internalIncrementReferenceCount();
                var oldInstance_1 = this.internalViewModelInstance(name);
                if (oldInstance_1 !== null) {
                    oldInstance_1.removeParent(this);
                    if (this._children.includes(oldInstance_1)) {
                        this._children = this._children.filter(function (child) { return child !== oldInstance_1; });
                    }
                    oldInstance_1.cleanup();
                }
                this._viewModelInstances.set(name, value);
                value.addParent(this);
            }
            return result;
        }
        return false;
    };
    /**
     * method to replace a view model property with another view model value
     * @param path - path to the view model property
     * @param value - view model that will replace the original
     */
    ViewModelInstance.prototype.replaceViewModel = function (path, value) {
        var _a;
        this.internalWake();
        var pathSegments = path.split("/");
        var viewModelInstance = pathSegments.length > 1
            ? this.viewModelFromPathSegments(pathSegments.slice(0, pathSegments.length - 1), 0)
            : this;
        return ((_a = viewModelInstance === null || viewModelInstance === void 0 ? void 0 : viewModelInstance.internalReplaceViewModel(pathSegments[pathSegments.length - 1], value)) !== null && _a !== void 0 ? _a : false);
    };
    /*
     * method to add one to the reference counter of the instance.
     * Use if the file owning the reference is destroyed but the instance needs to stay around
     */
    ViewModelInstance.prototype.incrementReferenceCount = function () {
        var _a;
        this._referenceCount++;
        (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.incrementReferenceCount();
    };
    /*
     * method to subtract one to the reference counter of the instance.
     * Use if incrementReferenceCount has been called
     */
    ViewModelInstance.prototype.decrementReferenceCount = function () {
        var _a;
        this._referenceCount--;
        (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.decrementReferenceCount();
    };
    Object.defineProperty(ViewModelInstance.prototype, "properties", {
        get: function () {
            var _a;
            return (((_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.getProperties().map(function (prop) { return (__assign({}, prop)); })) || []);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstance.prototype, "viewModelName", {
        /**
         * Get the name of the ViewModel definition this instance was created from.
         */
        get: function () {
            var _a, _b;
            return (_b = (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.getViewModelName()) !== null && _b !== void 0 ? _b : "";
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstance.prototype.internalIncrementReferenceCount = function () {
        this._referenceCount++;
    };
    ViewModelInstance.prototype.cleanup = function () {
        var _this = this;
        var _a;
        this._referenceCount--;
        if (this._referenceCount <= 0) {
            if (this.selfUnref) {
                (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.unref();
            }
            this._runtimeInstance = null;
            this.clearCallbacks();
            this._propertiesWithCallbacks = [];
            this._viewModelInstances.forEach(function (value) {
                value.cleanup();
            });
            this._viewModelInstances.clear();
            var children = __spreadArray([], this._children, true);
            this._children.length = 0;
            var parents = __spreadArray([], this._parents, true);
            this._parents.length = 0;
            children.forEach(function (child) {
                child.removeParent(_this);
            });
            parents.forEach(function (parent) {
                parent.removeFromViewModelCallbacks(_this);
            });
        }
    };
    return ViewModelInstance;
}());

var ViewModelInstanceValue = /** @class */ (function () {
    function ViewModelInstanceValue(instance, parent) {
        this.callbacks = [];
        this._viewModelInstanceValue = instance;
        this._parentViewModel = parent;
    }
    ViewModelInstanceValue.prototype.on = function (callback) {
        // Since we don't clean the changed flag for properties that don't have listeners,
        // we clean it the first time we add a listener to it
        if (this.callbacks.length === 0) {
            this._viewModelInstanceValue.clearChanges();
        }
        if (!this.callbacks.includes(callback)) {
            this.callbacks.push(callback);
            this._parentViewModel.addToPropertyCallbacks(this);
        }
    };
    ViewModelInstanceValue.prototype.off = function (callback) {
        if (!callback) {
            this.callbacks.length = 0;
        }
        else {
            this.callbacks = this.callbacks.filter(function (cb) { return cb !== callback; });
        }
        if (this.callbacks.length === 0) {
            this._parentViewModel.removeFromPropertyCallbacks(this);
        }
    };
    ViewModelInstanceValue.prototype.internalHandleCallback = function (callback) { };
    /** Wakes every Rive instance the owning view model instance is bound to. */
    ViewModelInstanceValue.prototype.wakeOwners = function () {
        this._parentViewModel.internalWake();
    };
    ViewModelInstanceValue.prototype.handleCallbacks = function () {
        var _this = this;
        if (this._viewModelInstanceValue.hasChanged) {
            this.callbacks.forEach(function (callback) {
                _this.internalHandleCallback(callback);
            });
        }
    };
    ViewModelInstanceValue.prototype.clearChanges = function () {
        this._viewModelInstanceValue.clearChanges();
    };
    ViewModelInstanceValue.prototype.clearCallbacks = function () {
        this.callbacks.length = 0;
    };
    Object.defineProperty(ViewModelInstanceValue.prototype, "name", {
        get: function () {
            return this._viewModelInstanceValue.name;
        },
        enumerable: false,
        configurable: true
    });
    return ViewModelInstanceValue;
}());

var ViewModelInstanceString = /** @class */ (function (_super) {
    __extends(ViewModelInstanceString, _super);
    function ViewModelInstanceString(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceString.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceString.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceString;
}(ViewModelInstanceValue));

var ViewModelInstanceNumber = /** @class */ (function (_super) {
    __extends(ViewModelInstanceNumber, _super);
    function ViewModelInstanceNumber(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceNumber.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceNumber.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceNumber;
}(ViewModelInstanceValue));

var ViewModelInstanceBoolean = /** @class */ (function (_super) {
    __extends(ViewModelInstanceBoolean, _super);
    function ViewModelInstanceBoolean(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceBoolean.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceBoolean.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceBoolean;
}(ViewModelInstanceValue));

var ViewModelInstanceTrigger = /** @class */ (function (_super) {
    __extends(ViewModelInstanceTrigger, _super);
    function ViewModelInstanceTrigger(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    ViewModelInstanceTrigger.prototype.trigger = function () {
        this.wakeOwners();
        return this._viewModelInstanceValue.trigger();
    };
    ViewModelInstanceTrigger.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceTrigger;
}(ViewModelInstanceValue));

var ViewModelInstanceEnum = /** @class */ (function (_super) {
    __extends(ViewModelInstanceEnum, _super);
    function ViewModelInstanceEnum(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceEnum.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstanceEnum.prototype, "valueIndex", {
        get: function () {
            return this._viewModelInstanceValue
                .valueIndex;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.valueIndex = val;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstanceEnum.prototype, "values", {
        get: function () {
            return this._viewModelInstanceValue.values;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceEnum.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceEnum;
}(ViewModelInstanceValue));

var ViewModelInstanceList = /** @class */ (function (_super) {
    __extends(ViewModelInstanceList, _super);
    function ViewModelInstanceList(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceList.prototype, "length", {
        get: function () {
            return this._viewModelInstanceValue.size;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceList.prototype.addInstance = function (instance) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            this._viewModelInstanceValue.addInstance(instance.runtimeInstance);
            instance.addParent(this._parentViewModel);
        }
    };
    ViewModelInstanceList.prototype.addInstanceAt = function (instance, index) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            if (this._viewModelInstanceValue.addInstanceAt(instance.runtimeInstance, index)) {
                instance.addParent(this._parentViewModel);
                return true;
            }
        }
        return false;
    };
    ViewModelInstanceList.prototype.removeInstance = function (instance) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            this._viewModelInstanceValue.removeInstance(instance.runtimeInstance);
            instance.removeParent(this._parentViewModel);
        }
    };
    ViewModelInstanceList.prototype.removeInstanceAt = function (index) {
        this.wakeOwners();
        this._viewModelInstanceValue.removeInstanceAt(index);
    };
    ViewModelInstanceList.prototype.instanceAt = function (index) {
        var runtimeInstance = this._viewModelInstanceValue.instanceAt(index);
        if (runtimeInstance != null) {
            var viewModelInstance = new ViewModelInstance(runtimeInstance, this._parentViewModel);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModelInstanceList.prototype.swap = function (a, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.swap(a, b);
    };
    ViewModelInstanceList.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceList;
}(ViewModelInstanceValue));

var ViewModelInstanceColor = /** @class */ (function (_super) {
    __extends(ViewModelInstanceColor, _super);
    function ViewModelInstanceColor(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceColor.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceColor.prototype.rgb = function (r, g, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.rgb(r, g, b);
    };
    ViewModelInstanceColor.prototype.rgba = function (r, g, b, a) {
        this.wakeOwners();
        this._viewModelInstanceValue.argb(a, r, g, b);
    };
    ViewModelInstanceColor.prototype.argb = function (a, r, g, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.argb(a, r, g, b);
    };
    // Value 0 to 255
    ViewModelInstanceColor.prototype.alpha = function (a) {
        this.wakeOwners();
        this._viewModelInstanceValue.alpha(a);
    };
    // Value 0 to 1
    ViewModelInstanceColor.prototype.opacity = function (o) {
        this.wakeOwners();
        this._viewModelInstanceValue.alpha(Math.round(Math.max(0, Math.min(1, o)) * 255));
    };
    ViewModelInstanceColor.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceColor;
}(ViewModelInstanceValue));

var ViewModelInstanceAssetImage = /** @class */ (function (_super) {
    __extends(ViewModelInstanceAssetImage, _super);
    function ViewModelInstanceAssetImage(instance, root) {
        return _super.call(this, instance, root) || this;
    }
    Object.defineProperty(ViewModelInstanceAssetImage.prototype, "value", {
        set: function (image) {
            var _a;
            this.wakeOwners();
            this._viewModelInstanceValue.value((_a = image === null || image === void 0 ? void 0 : image.nativeImage) !== null && _a !== void 0 ? _a : null);
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceAssetImage.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceAssetImage;
}(ViewModelInstanceValue));

var ViewModelInstanceAssetFont = /** @class */ (function (_super) {
    __extends(ViewModelInstanceAssetFont, _super);
    function ViewModelInstanceAssetFont(instance, root) {
        return _super.call(this, instance, root) || this;
    }
    Object.defineProperty(ViewModelInstanceAssetFont.prototype, "value", {
        set: function (font) {
            var _a;
            this.wakeOwners();
            this._viewModelInstanceValue.value((_a = font === null || font === void 0 ? void 0 : font.nativeFont) !== null && _a !== void 0 ? _a : null);
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceAssetFont.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceAssetFont;
}(ViewModelInstanceValue));

var ViewModelInstanceArtboard = /** @class */ (function (_super) {
    __extends(ViewModelInstanceArtboard, _super);
    function ViewModelInstanceArtboard(instance, root) {
        return _super.call(this, instance, root) || this;
    }
    Object.defineProperty(ViewModelInstanceArtboard.prototype, "value", {
        set: function (artboard) {
            var _a, _b;
            this.wakeOwners();
            var bindableArtboard;
            if (artboard.isBindableArtboard) {
                bindableArtboard = artboard;
            }
            else {
                bindableArtboard = artboard.file.internalBindableArtboardFromArtboard(artboard.nativeArtboard);
            }
            this._viewModelInstanceValue.value((_a = bindableArtboard === null || bindableArtboard === void 0 ? void 0 : bindableArtboard.nativeArtboard) !== null && _a !== void 0 ? _a : null);
            if (bindableArtboard === null || bindableArtboard === void 0 ? void 0 : bindableArtboard.nativeViewModel) {
                this._viewModelInstanceValue.viewModelInstance((_b = bindableArtboard === null || bindableArtboard === void 0 ? void 0 : bindableArtboard.nativeViewModel) !== null && _b !== void 0 ? _b : null);
            }
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceArtboard.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceArtboard;
}(ViewModelInstanceValue));

// Loads Rive data from a URI via fetch.
var loadRiveFile = function (src) { return __awaiter(void 0, void 0, void 0, function () {
    var req, res, buffer;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                req = new Request(src);
                return [4 /*yield*/, fetch(req)];
            case 1:
                res = _a.sent();
                if (!res.ok) {
                    throw new Error("Failed to fetch the Rive file: HTTP ".concat(res.status));
                }
                return [4 /*yield*/, res.arrayBuffer()];
            case 2:
                buffer = _a.sent();
                return [2 /*return*/, buffer];
        }
    });
}); };
// #endregion
// #region utility functions
/*
 * Utility function to ensure an object is a string array
 */
var mapToStringArray = function (obj) {
    if (typeof obj === "string") {
        return [obj];
    }
    else if (obj instanceof Array) {
        return obj;
    }
    // If obj is undefined, return empty array
    return [];
};
// #endregion
// #region testing utilities
// Exports to only be used for tests
var Testing = {
    EventManager: EventManager,
    TaskQueueManager: TaskQueueManager,
};
// #endregion
// #region asset loaders
/**
 * Decodes bytes into an audio asset.
 *
 * Be sure to call `.unref()` on the audio once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
var decodeAudio = function (bytes) { return __awaiter(void 0, void 0, void 0, function () {
    var decodedPromise, audio, audioWrapper;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                decodedPromise = new Promise(function (resolve) {
                    return _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.getInstance(function (rive) {
                        rive.decodeAudio(bytes, resolve, null);
                    });
                });
                return [4 /*yield*/, decodedPromise];
            case 1:
                audio = _a.sent();
                audioWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.AudioWrapper(audio);
                _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(audioWrapper, audio);
                return [2 /*return*/, audioWrapper];
        }
    });
}); };
/**
 * Decodes bytes into an image.
 *
 * Be sure to call `.unref()` on the image once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
var decodeImage = function (bytes) { return __awaiter(void 0, void 0, void 0, function () {
    var decodedPromise, image, imageWrapper;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                decodedPromise = new Promise(function (resolve) {
                    return _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.getInstance(function (rive) {
                        rive.decodeImage(bytes, resolve, null);
                    });
                });
                return [4 /*yield*/, decodedPromise];
            case 1:
                image = _a.sent();
                imageWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.ImageWrapper(image);
                _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(imageWrapper, image);
                return [2 /*return*/, imageWrapper];
        }
    });
}); };
/**
 * Decodes bytes into a font.
 *
 * Be sure to call `.unref()` on the font once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
var decodeFont = function (bytes) { return __awaiter(void 0, void 0, void 0, function () {
    var decodedPromise, font, fontWrapper;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                decodedPromise = new Promise(function (resolve) {
                    return _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.getInstance(function (rive) {
                        rive.decodeFont(bytes, resolve, null);
                    });
                });
                return [4 /*yield*/, decodedPromise];
            case 1:
                font = _a.sent();
                fontWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.FontWrapper(font);
                _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(fontWrapper, font);
                return [2 /*return*/, fontWrapper];
        }
    });
}); };
// #endregion

})();

/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=rive.js.map