var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));function l(e){return e.replace(/_([a-z0-9])/g,(e,t)=>t.toUpperCase())}function u(e){return e===void 0?null:JSON.parse(JSON.stringify(e))}function d(e,t){if(e===t)return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((e,n)=>d(e,t[n]));if(e&&t&&typeof e==`object`&&typeof t==`object`&&!Array.isArray(e)&&!Array.isArray(t)){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>n in t&&d(e[n],t[n]))}return!1}function f(e,t){return{cases:e.map((e,n)=>{let r=t.results[n];return r?`error`in r?{...e,error:r.error,ok:!1}:{...e,got:r.got,ok:d(r.got,e.expected)}:{...e,ok:!1}}),logs:t.logs,error:t.error}}function p(e){return e instanceof Error?`${e.name}: ${e.message}`:String(e)}function m(e){return Object.keys(e).sort((e,t)=>Number(e.startsWith(`main.`))-Number(t.startsWith(`main.`))).map(t=>e[t].replace(/^\s*import\s+(type\s+)?\{[^}]*\}\s*from\s*["']\.\/[^"']+["'];?/gm,``).replace(/^(\s*)export\s+(default\s+)?/gm,`$1`)).join(`
`)}async function h(e,t){if(e===`javascript`)return t;let{transform:n}=await import(`./esm-d0OlUrCR.js`);return n(t,{transforms:[`typescript`]}).code}function g(e,t=!1){if(typeof e==`string`)return t?JSON.stringify(e):e;if(Array.isArray(e))return`[${e.map(e=>g(e,!0)).join(`, `)}]`;if(e instanceof Map)return`Map(${e.size}) {${[...e].map(([e,t])=>` ${g(e,!0)} => ${g(t,!0)}`).join(`,`)}${e.size?` `:``}}`;if(e instanceof Set)return`Set(${e.size}) {${[...e].map(e=>` ${g(e,!0)}`).join(`,`)}${e.size?` `:``}}`;if(e instanceof Error)return`${e.name}: ${e.message}`;if(e instanceof Date)return Number.isNaN(e.getTime())?`Invalid Date`:e.toISOString();if(e&&typeof e==`object`){let t=Object.entries(e).map(([e,t])=>`${e}: ${g(t,!0)}`);return t.length?`{ ${t.join(`, `)} }`:`{}`}return String(e)}function _(e){return e.map(e=>g(e)).join(` `)}async function v(e,t,n,r){let i=[],a={log:console.log,warn:console.warn,error:console.error};console.log=console.warn=console.error=(...e)=>i.push(_(e));try{let a=r?l(r):``,o=await h(e,m(t)),s=a?`\nreturn typeof ${a} === "function" ? ${a} : undefined;`:``,c=Function(`"use strict";\n${o}${s}`)();return a&&!c?{results:[],logs:i.join(`
`),error:`No function named ${a} was found.`}:{results:c?n.map(e=>{try{return{got:u(c(...structuredClone(e.args)))}}catch(e){return{error:p(e)}}}):[],logs:i.join(`
`)}}catch(e){return{results:[],logs:i.join(`
`),error:p(e)}}finally{Object.assign(console,a)}}const y=/* @__PURE__ */ new WeakSet;function b(e,t,n,r){y.has(e)||(e.runPython(`
import contextlib, importlib, io, json, math, os, shutil, sys, traceback

_DIR = "/tmp/crl"

def _where(e):
    frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename.startswith(_DIR)]
    if not frames:
        return ""
    f = frames[-1]
    return f" ({os.path.basename(f.filename)}, line {f.lineno})"

def _error(e):
    return f"{type(e).__name__}: {e}{_where(e)}"

def _finite(value):
    # JSON has no inf or nan, and the page cannot read them, so they travel as their repr.
    if isinstance(value, float) and not math.isfinite(value):
        return repr(value)
    if isinstance(value, list):
        return [_finite(v) for v in value]
    if isinstance(value, dict):
        return {k: _finite(v) for k, v in value.items()}
    return value

def _json(value):
    return _finite(json.loads(json.dumps(value, default=repr)))

def crl_run(files_json, fn, tests_json):
    files = json.loads(files_json)
    shutil.rmtree(_DIR, ignore_errors=True)
    os.makedirs(_DIR)
    for name, code in files.items():
        with open(os.path.join(_DIR, name), "w") as f:
            f.write(code)
        sys.modules.pop(name.rsplit(".", 1)[0], None)
    if _DIR not in sys.path:
        sys.path.insert(0, _DIR)
    importlib.invalidate_caches()
    out = io.StringIO()
    report = {"results": []}
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        try:
            main = importlib.import_module("main")
            if fn:
                target = getattr(main, fn, None)
                if not callable(target):
                    raise NameError(f"No function named {fn} was found.")
                for test in json.loads(tests_json):
                    try:
                        report["results"].append({"got": _json(target(*test["args"]))})
                    except BaseException as e:
                        report["results"].append({"error": _error(e)})
        except BaseException as e:
            report["error"] = _error(e)
    report["logs"] = out.getvalue().rstrip("\\n")
    return json.dumps(report)
`),y.add(e));let i=e.globals.get(`crl_run`);try{return JSON.parse(i(JSON.stringify(t),r??null,JSON.stringify(n)))}finally{i.destroy()}}function x(e,t){let n=new e.Database;try{n.exec(t[`setup.sql`]??``);let e=n.exec(t[`main.sql`]);return{results:[{got:u(e.length?e[e.length-1].values:[])}],logs:``}}catch(e){return{results:[],logs:``,error:e instanceof Error?e.message:String(e)}}finally{n.close()}}const S=`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`;let C,w;function T(){return C??=import(
/* @vite-ignore */
`${S}pyodide.mjs`).then(e=>e.loadPyodide({indexURL:S})),C}function E(){return w??=Promise.all([import(`./sql-wasm-browser-B5N2G1VQ.js`).then(e=>/* @__PURE__ */ c(e.default,1)),import(`./sql-wasm-Cf67NAY5.js`)]).then(([e,t])=>e.default({locateFile:()=>t.default})),w}async function D(e){switch(e.lang){case`python`:return b(await T(),e.files,e.tests,e.fn);case`sql`:return x(await E(),e.files);default:return v(e.lang,e.files,e.tests,e.fn)}}self.onmessage=async e=>{try{`warm`in e.data?(e.data.warm===`python`&&await T(),e.data.warm===`sql`&&await E(),e.data.warm===`typescript`&&await import(`./esm-d0OlUrCR.js`),self.postMessage(`ready`)):self.postMessage(f(e.data.tests,await D(e.data)))}catch(e){self.postMessage({crash:e instanceof Error?e.message:String(e)})}};export{c as n,o as t};