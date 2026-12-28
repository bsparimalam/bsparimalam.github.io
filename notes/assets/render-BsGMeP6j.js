import{convert as e,pandocState as t,resetPandoc as n,subscribePandoc as r}from"./instance-CEfDayVg.js";import{a as i,c as a,i as o,l as s,n as c,o as l,r as u,t as d,u as f}from"./sanitize-CMhWM7pY.js";import{Ar as p,Dr as m,Ht as h,Or as g,Pr as _,Ut as v,jr as ee,kr as te,n as ne,t as re}from"./index-yvvbrDid.js";import{i as y,n as b,r as ie,t as x}from"./payloads-B7HPsvCV.js";import{a as ae,c as oe,i as se,o as ce,r as le,s as S,t as ue}from"./wordCount-BcUXVaz2.js";import{a as de,c as C,d as fe,i as pe,l as me,o as w,r as T,s as E,t as D,u as O}from"./options-DyWFr3hR.js";import{t as k}from"./ids-B-P6uDtS.js";async function A(e,t,n){let r=S(x(t).text),{stdout:i}=await e({...ie,input:r,...n===void 0?{}:{purpose:n,priority:`later`}});return ce(i)}var j=`<!--app:body-->`,M=/<!--[\s\S]*?-->|<(figcaption|caption)(\s[^<>]*)?>([\s\S]*?)<\/\1>/g,N=e=>e.replace(/<a\s[^<>]*class="footnote-ref"[^<>]*>[\s\S]*?<\/a>/g,``).replace(/<\/?a(\s[^<>]*)?>/g,``).replace(/\sid="[^"]*"/g,``).trim();function P(e,t,n){if(n.length===0)return``;let r=`user-content-app-${e}`;return`<nav class="list-of" aria-labelledby="${r}">\n<h2 id="${r}">${t}</h2>\n<ul>\n${n.map((t,n)=>`<li><a href="#app:${e}:${n+1}">${t}</a></li>`).join(`
`)}\n</ul>\n</nav>\n`}function F(e,t){if(!e.includes(`<!--app:body-->`))return e;let n={figures:[],tables:[]};return e.replace(M,(e,r,i,a)=>{if(r===void 0)return e;let o=r===`figcaption`?`figures`:`tables`,s=t[o]?N(a):``;if(s===``)return e;let c=`app:${o}:${n[o].push(s)}`;return`<${r}${i??``}><span id="${c}"></span>${a}</${r}>`}).replace(j,()=>P(`figures`,`Figures`,n.figures)+P(`tables`,`Tables`,n.tables))}var I=/(<!--L\d+-->)(\s*(?:(?:<\/section>|<aside\b[^<>]*\bclass="footnotes\b[\s\S]*?<\/aside>)\s*)+)/g,L=/(?:<!--L\d+-->\s*)*<!--L(\d+)-->\s*(<([a-zA-Z][\w:-]*)([^<>]*)>)?/g;function R(e){return e.includes(`<!--L`)?e.replace(I,(e,t,n)=>`${n.trimStart()}${t}\n`).replace(L,(e,t,n,r,i)=>n===void 0?``:/\sdata-source-line=/i.test(i)?n:`<${r} data-source-line="${t}"${i}>`):e}var z=e=>({figures:e[`list-of-figures`]===!0||e.lof===!0,tables:e[`list-of-tables`]===!0||e.lot===!0});function B(e,t){let n={...b.options,...e.options};return`math-method`in e.options&&!(`html-math-method`in e.options)&&delete n[`html-math-method`],(t.figures||t.tables)&&(n.variables={...e.options.variables,"app-lists":!0}),n}async function V(e,t,n={}){let{sourceLines:r,firstLine:i,after:a,purpose:o,priority:s,signal:c}=n,l=n.file??D,u=x(t+(a??``)),d=a===void 0?void 0:t.split(`
`).length,f=r===!0?S(u.text,i,d):u.text,p={...o===void 0?{}:{purpose:o},...s===void 0?{}:{priority:s},...c===void 0?{}:{signal:c}},m=z(l.options),h=B(l,m);if(l.dropMeta.length>0){let{reader:t,writer:n}=O(l.options),r=await e({input:f,options:{...t,from:y,to:`json`,sandbox:!0},...p}),i=JSON.parse(r.stdout);fe(i.meta,[...l.dropMeta,`options`]),f=JSON.stringify(i),h={...B({...l,options:n},m),from:`json`}}let{stdout:g}=await e({...b,options:h,input:f,...p}),_=u.restore(g);return n.sourceLines===!0&&(_=R(_)),l.options[`table-caption-position`]===`below`&&(_=_.replace(/<table(?=[\s>])/g,`<table data-caption="below"`)),m.figures||m.tables?F(_,m):_}async function H(e,t,n={}){let r=n.file??D;try{return{html:await V(e,t,n),leftOut:r.leftOut}}catch(i){let a=Object.keys(r.options);if(!T(i)||a.length===0)throw i;let o=await V(e,t,{...n,file:D}),s=me(i.message);return{html:o,leftOut:[...r.leftOut,...a.map(e=>({name:e,reason:s}))]}}}function he(e){let t=[],n=0,r=e=>{for(let i of e){let e=ae(i);if(e!==void 0)n=e;else if(i.t===`Header`){let[e,[r],a]=i.c;e>=1&&e<=6&&t.push({level:e,id:`${k}${r}`,text:se(a),line:n})}else r(le(i))}};return r(e.blocks),t}function ge(e){let t=[],n=[];for(let r of e){for(;n.length>0&&n[n.length-1].entry.level>=r.level;)n.pop();let e={entry:r,children:[]};(n.length>0?n[n.length-1].children:t).push(e),n.push(e)}return t}function _e(e,t){let n=-1;for(let[r,i]of e.entries()){if(i.line>t)break;n=r}return n}async function ve(e,t){for(let n of e.querySelectorAll(`span.math`)){let e=n.getAttribute(`class`);(e===`math inline`||e===`math display`)&&n.attributes.length===1&&[...n.childNodes].every(e=>e.nodeType===Node.TEXT_NODE)&&(n.outerHTML=m(n.textContent??``,e===`math display`),await t.breathe())}}var ye=64,U=()=>document.implementation.createHTMLDocument(``).createElement(`div`);async function be(e,t,n){let r=new DOMParser().parseFromString(t,`text/html`).body,i=U(),a=0;for(let t=r.firstChild;t!==null;t=r.firstChild)++a%ye===0&&(i=U()),i.append(t),t.nodeType!==Node.TEXT_NODE&&(await ve(i,n),c(i)),e.append(...i.childNodes),await n.breathe()}var xe=`/*
 * Design tokens. Every colour is a CSS custom property defined once with light-dark(), so Theme
 * (System / Light / Dark) only has to set \`color-scheme\`:
 *   - System: \`color-scheme: light dark\` follows prefers-color-scheme live, no JavaScript needed.
 *   - Light / Dark: \`<html data-theme="light|dark">\` pins it.
 * CodeMirror, \`highlight.css\` (Pandoc's code) and Read Mode all read these same variables.
 * test/theme-contrast.test.ts checks every text/background pair against WCAG AA.
 */
:root {
  color-scheme: light dark;

  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-mono:
    ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;

  --radius-sm: 4px;
  --radius: 6px;
  --radius-lg: 10px;
  --topbar-h: 48px;
  --statusbar-h: 28px;
  /* The width of the Note's text column, with its padding, in Edit Mode and in Read Mode: one
     value, so that switching modes never moves the text sideways. */
  --note-column: 54rem;
  /* The docked Outline. */
  --outline-width: 16rem;

  /* Surfaces */
  --bg: light-dark(#ffffff, #0d1117);
  --bg-subtle: light-dark(#f6f8fa, #151b23);
  --bg-muted: light-dark(#eaeef2, #212830);
  --bg-inset: light-dark(#f6f8fa, #161b22);
  --bg-overlay: light-dark(#ffffff, #1c2128);
  --scrim: light-dark(rgb(27 31 36 / 0.4), rgb(1 4 9 / 0.7));
  --shadow-color: light-dark(rgb(31 35 40 / 0.18), rgb(1 4 9 / 0.6));

  /* Lines. --border is decorative; --border-strong outlines controls (>= 3:1). */
  --border: light-dark(#d1d9e0, #3d444d);
  --border-strong: light-dark(#818b98, #7d8590);

  /* Text */
  --fg: light-dark(#1f2328, #e6edf3);
  --fg-muted: light-dark(#59636e, #9198a1);

  /* Accent: --accent for text, links and focus; --accent-bg + --accent-fg for filled controls */
  --accent: light-dark(#0969da, #4493f8);
  --accent-bg: light-dark(#0969da, #1f6feb);
  --accent-fg: #ffffff;
  --accent-subtle: light-dark(#ddf4ff, #10243f);

  /* Status */
  --danger: light-dark(#cf222e, #ff7b72);
  --danger-subtle: light-dark(#ffebe9, #2d1418);
  --success: light-dark(#1a7f37, #3fb950);
  --warning: light-dark(#9a6700, #d29922);

  /* Alert types (the title text says the type too, so colour is never the only signal) */
  --alert-note: light-dark(#0969da, #4493f8);
  --alert-tip: light-dark(#1a7f37, #3fb950);
  --alert-important: light-dark(#8250df, #ab7df8);
  --alert-warning: light-dark(#9a6700, #d29922);
  --alert-caution: light-dark(#cf222e, #ff7b72);

  /* Assistance */
  --ghost: light-dark(#6e7781, #7d8590);
  --correction: light-dark(#bc4c00, #ffa657);
  --correction-syntax: light-dark(#8250df, #d2a8ff);
  --correction-markdown: light-dark(#0969da, #79c0ff);
  --selection: light-dark(rgb(9 105 218 / 0.2), rgb(68 147 248 / 0.35));
  /* Light enough that link-coloured text on it keeps 4.5:1 (found by the Find & Replace a11y scene). */
  --match: light-dark(rgb(255 223 93 / 0.4), rgb(210 153 34 / 0.25));

  /* Suggestions and Comments in Edit Mode */
  --critic-add: light-dark(#116329, #7ee787);
  --critic-del: light-dark(#a40e26, #ffa198);
  --critic-comment-bg: light-dark(#eaeef2, #212830);
  /* A link on that background: --hl-link is a shade too light there. */
  --critic-comment-link: light-dark(#0550ae, #58a6ff);
  --critic-comment-fg: light-dark(#424a53, #b1bac4);
  --critic-passage-bg: light-dark(#f3ebff, #271c40);
  --critic-passage: light-dark(#8250df, #ab7df8);

  /* Word diff (the preview of a proposed change) */
  --diff-add-bg: light-dark(#dafbe1, #12261e);
  --diff-add-fg: light-dark(#116329, #7ee787);
  --diff-del-bg: light-dark(#ffebe9, #2d1418);
  --diff-del-fg: light-dark(#a40e26, #ffa198);

  /* Syntax highlighting (CodeMirror, and the code in Read Mode and Export: Pandoc's token classes) */
  --hl-comment: light-dark(#59636e, #8b949e);
  --hl-keyword: light-dark(#cf222e, #ff7b72);
  --hl-string: light-dark(#0a3069, #a5d6ff);
  --hl-number: light-dark(#0550ae, #79c0ff);
  --hl-function: light-dark(#6639ba, #d2a8ff);
  --hl-type: light-dark(#953800, #ffa657);
  --hl-tag: light-dark(#116329, #7ee787);
  --hl-attr: light-dark(#0550ae, #79c0ff);
  --hl-heading: light-dark(#0550ae, #79c0ff);
  --hl-link: light-dark(#0969da, #58a6ff);
  --hl-punct: light-dark(#59636e, #9198a1);
  --hl-addition: light-dark(#116329, #7ee787);
  --hl-deletion: light-dark(#a40e26, #ffa198);
}

:root[data-theme="light"] {
  color-scheme: light;
}

:root[data-theme="dark"] {
  color-scheme: dark;
}
`,W=`/*
 * Code colours. Pandoc's own highlighter marks each token with a short class, and
 * these rules give the classes the shared syntax colours. The colours are tokens with a value for each Theme, so
 * one set serves both Themes, and Export carries the same rules in its file.
 *
 * \`al\` alert, \`an\` annotation, \`at\` attribute, \`bn\` base-N number, \`bu\` built-in, \`cf\` control flow,
 * \`ch\` character, \`cn\` constant, \`co\` comment, \`cv\` comment variable, \`do\` documentation, \`dt\` data
 * type, \`dv\` decimal, \`er\` error, \`ex\` extension, \`fl\` float, \`fu\` function, \`im\` import,
 * \`in\` information, \`kw\` keyword, \`op\` operator, \`ot\` other, \`pp\` preprocessor, \`sc\` special
 * character, \`ss\` special string, \`st\` string, \`va\` variable, \`vs\` verbatim string, \`wa\` warning.
 */
.markdown-body code span.co,
.markdown-body code span.do,
.markdown-body code span.an,
.markdown-body code span.cv,
.markdown-body code span.in {
  color: var(--hl-comment);
  font-style: italic;
}
.markdown-body code span.kw,
.markdown-body code span.cf,
.markdown-body code span.im,
.markdown-body code span.pp,
.markdown-body code span.ex {
  color: var(--hl-keyword);
}
.markdown-body code span.st,
.markdown-body code span.ss,
.markdown-body code span.vs,
.markdown-body code span.ch,
.markdown-body code span.sc {
  color: var(--hl-string);
}
.markdown-body code span.dv,
.markdown-body code span.bn,
.markdown-body code span.fl,
.markdown-body code span.cn,
.markdown-body code span.va {
  color: var(--hl-number);
}
.markdown-body code span.fu {
  color: var(--hl-function);
}
.markdown-body code span.dt,
.markdown-body code span.bu {
  color: var(--hl-type);
}
.markdown-body code span.at {
  color: var(--hl-attr);
}
.markdown-body code span.op,
.markdown-body code span.ot {
  color: var(--hl-punct);
}
/* Not colour alone: an error or a warning in code is also bold. */
.markdown-body code span.al,
.markdown-body code span.er,
.markdown-body code span.wa {
  color: var(--hl-deletion);
  font-weight: 700;
}

/* The line anchors Pandoc puts in front of each line take no room and aren't read out. */
.markdown-body pre > code > span > a:first-child {
  display: inline-block;
  width: 0;
  height: 0;
}
`,G=`/* The page around the content of an exported .html file. */
html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}
body {
  margin: 0;
  background: var(--bg);
}
.markdown-body {
  box-sizing: border-box;
  max-width: 820px;
  margin: 0 auto;
  padding: 48px 24px 96px;
}
@media (max-width: 600px) {
  .markdown-body {
    padding: 24px 16px 64px;
  }
}
@media print {
  .markdown-body {
    max-width: none;
    padding: 0;
  }
  .markdown-body pre,
  .markdown-body table {
    break-inside: avoid;
  }
}

/* A diagram is an image, and an image can't follow prefers-color-scheme: it is drawn in the light
   colours, on a white card, whichever theme the page is in. */
.markdown-body .mermaid-diagram {
  padding: 12px;
  border-radius: var(--radius);
  background: #ffffff;
}
`,K=`/*
 * How rendered Markdown looks. Used by Read Mode and, inlined, by Export .html, so it only
 * relies on the design tokens (var(--fg), var(--hl-keyword), ...) and a \`.markdown-body\`
 * container. Where that container sits and how wide it is belongs to its host.
 */
.markdown-body {
  color: var(--fg);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.65;
  overflow-wrap: break-word;
  word-wrap: break-word;
}

.markdown-body > :first-child {
  margin-top: 0;
}
.markdown-body > :last-child {
  margin-bottom: 0;
}

.markdown-body h1,
.markdown-body h2,
.markdown-body h3,
.markdown-body h4,
.markdown-body h5,
.markdown-body h6 {
  margin: 1.6em 0 0.6em;
  font-weight: 600;
  line-height: 1.25;
}
.markdown-body h1 {
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--border);
  font-size: 2em;
}
.markdown-body h2 {
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--border);
  font-size: 1.5em;
}
.markdown-body h3 {
  font-size: 1.25em;
}
.markdown-body h4 {
  font-size: 1em;
}
.markdown-body h5 {
  font-size: 0.875em;
}
.markdown-body h6 {
  color: var(--fg-muted);
  font-size: 0.85em;
}

.markdown-body p,
.markdown-body ul,
.markdown-body ol,
.markdown-body blockquote,
.markdown-body table,
.markdown-body pre,
.markdown-body details,
.markdown-body dl {
  margin: 0 0 1em;
}

.markdown-body a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.markdown-body ul,
.markdown-body ol {
  padding-left: 2em;
}
.markdown-body li + li {
  margin-top: 0.25em;
}
.markdown-body li > ul,
.markdown-body li > ol {
  margin: 0.25em 0 0;
}

.markdown-body ul.task-list {
  padding-left: 1.5em;
  list-style: none;
}
.markdown-body ul.task-list input[type="checkbox"] {
  margin: 0 0.5em 0 -1.4em;
  vertical-align: middle;
}
.markdown-body ul.task-list label {
  cursor: default;
}

.markdown-body blockquote {
  padding: 0 1em;
  border-left: 0.25em solid var(--border-strong);
  color: var(--fg-muted);
}
.markdown-body blockquote > :last-child {
  margin-bottom: 0;
}

.markdown-body hr {
  height: 0;
  margin: 1.5em 0;
  border: 0;
  border-top: 1px solid var(--border);
}

.markdown-body img {
  max-width: 100%;
  height: auto;
}

.markdown-body code,
.markdown-body kbd,
.markdown-body samp {
  font-family: var(--font-mono);
  font-size: 0.875em;
}
.markdown-body :not(pre) > code {
  padding: 0.15em 0.4em;
  border-radius: var(--radius-sm);
  background: var(--bg-muted);
}
.markdown-body kbd {
  padding: 0.1em 0.4em;
  border: 1px solid var(--border-strong);
  border-bottom-width: 2px;
  border-radius: var(--radius-sm);
  background: var(--bg-subtle);
  color: var(--fg);
}

.markdown-body pre {
  padding: 1em;
  overflow: auto;
  border-radius: var(--radius);
  background: var(--bg-inset);
  line-height: 1.5;
  tab-size: 4;
}
.markdown-body pre code {
  padding: 0;
  background: transparent;
  font-size: 0.85em;
  white-space: pre;
}

.markdown-body table {
  display: block;
  width: max-content;
  max-width: 100%;
  overflow: auto;
  border-collapse: collapse;
}
.markdown-body th,
.markdown-body td {
  padding: 0.4em 0.9em;
  border: 1px solid var(--border);
}
.markdown-body th {
  background: var(--bg-subtle);
  font-weight: 600;
}

.markdown-body summary {
  cursor: pointer;
}
.markdown-body mark {
  background: var(--match);
  color: inherit;
}

/* Alerts: Pandoc writes \`<div class="note alert"><div class="title"><p>Note</p></div>…\`.
   The title names the type, so the colour is never the only signal. */
.markdown-body .alert {
  --alert-color: var(--border-strong);
  margin: 0 0 1em;
  padding: 0.5em 1em;
  border-left: 4px solid var(--alert-color);
  border-radius: 0 var(--radius) var(--radius) 0;
  background: var(--bg-subtle);
}
.markdown-body .alert > :last-child {
  margin-bottom: 0;
}
.markdown-body .alert > .title {
  margin: 0 0 0.4em;
  color: var(--alert-color);
  font-weight: 600;
}
.markdown-body .alert > .title > p {
  margin: 0;
}
.markdown-body .alert.note {
  --alert-color: var(--alert-note);
}
.markdown-body .alert.tip {
  --alert-color: var(--alert-tip);
}
.markdown-body .alert.important {
  --alert-color: var(--alert-important);
}
.markdown-body .alert.warning {
  --alert-color: var(--alert-warning);
}
.markdown-body .alert.caution {
  --alert-color: var(--alert-caution);
}

/* The Title Block: the metadata's title, subtitle, authors, date and abstract. */
.markdown-body header.title-block {
  margin: 0 0 2em;
  padding: 0 0 1em;
  border-bottom: 1px solid var(--border);
  text-align: center;
}
.markdown-body header.title-block > h1.title {
  margin: 0 0 0.25em;
  padding: 0;
  border: 0;
  font-size: 2em;
  line-height: 1.25;
}
.markdown-body header.title-block > .subtitle {
  margin: 0 0 0.5em;
  color: var(--fg-muted);
  font-size: 1.2em;
}
.markdown-body header.title-block > .authors,
.markdown-body header.title-block > .date {
  margin: 0;
  color: var(--fg-muted);
}
.markdown-body header.title-block > .authors {
  color: var(--fg);
  font-size: 1.1em;
}
.markdown-body header.title-block > .abstract {
  max-width: 40em;
  margin: 1.25em auto 0;
  text-align: left;
}
.markdown-body header.title-block > .abstract > :last-child {
  margin-bottom: 0;
}
.markdown-body header.title-block .abstract-label {
  margin: 0 0 0.25em;
  color: var(--fg-muted);
  font-size: 0.75em;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* Captions: a figure's and a table's. */
.markdown-body figure {
  margin: 0 0 1em;
  text-align: center;
}
.markdown-body figure > img {
  max-width: 100%;
}
.markdown-body figcaption,
.markdown-body table > caption {
  color: var(--fg-muted);
  font-size: 0.875em;
}
.markdown-body figcaption {
  margin-top: 0.5em;
}
.markdown-body table > caption {
  padding: 0 0 0.5em;
  text-align: left;
  caption-side: top;
}

.markdown-body table[data-caption="below"] > caption {
  padding: 0.5em 0 0;
  caption-side: bottom;
}

/* The contents and the lists of figures and tables that a file's options ask for. */
.markdown-body nav.toc,
.markdown-body nav.list-of {
  margin: 0 0 2em;
  padding: 0 0 1em;
  border-bottom: 1px solid var(--border);
}
.markdown-body nav.toc > h2,
.markdown-body nav.list-of > h2 {
  margin: 0 0 0.5em;
  padding: 0;
  border: 0;
  font-size: 1.2em;
}
.markdown-body nav.toc ul,
.markdown-body nav.list-of ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.markdown-body nav.toc ul ul {
  padding-left: 1.5em;
}

/* Footnotes */
.markdown-body .footnote-ref {
  font-size: 0.75em;
}
.markdown-body .footnotes {
  margin-top: 2em;
  border-top: 1px solid var(--border);
  color: var(--fg-muted);
  font-size: 0.875em;
}
.markdown-body .footnotes > hr {
  display: none;
}
.markdown-body .footnote-back {
  margin-left: 0.25em;
}

/* Math (KaTeX's own CSS comes with it, when the Note has any) */
.markdown-body .math-block {
  display: block;
  margin: 1em 0;
  overflow-x: auto;
  overflow-y: hidden;
  text-align: center;
}
.markdown-body .math-block .katex-display {
  margin: 0;
}
.markdown-body .math-pending {
  color: var(--fg-muted);
  font-family: var(--font-mono);
  white-space: pre-wrap;
}
.markdown-body code.math-error {
  color: var(--danger);
}

/* Diagrams: an image, so nothing in it can run or load anything. */
.markdown-body .mermaid-block {
  margin: 0 0 1em;
  overflow-x: auto;
  text-align: center;
}
.markdown-body .mermaid-block .mermaid-diagram {
  max-width: 100%;
  height: auto;
}
.markdown-body .mermaid-block pre {
  text-align: left;
}
.markdown-body .mermaid-error {
  margin: 0 0 0.5em;
  color: var(--danger);
  text-align: left;
  white-space: pre-wrap;
}
.markdown-body .mermaid-note {
  margin: 0 0 0.5em;
  color: var(--fg-muted);
  text-align: left;
}
`;function Se(e){let t=[],n=0,r=0;for(let[i,a]of[...e].entries())a===`(`?n++:a===`)`?n--:a===`,`&&n===0&&(t.push(e.slice(r,i).trim()),r=i+1);return t.push(e.slice(r).trim()),t}function Ce(e){let t=new Map,n=e.replace(/\/\*[\s\S]*?\*\//g,``);for(let[,e,r]of n.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)){if(!e||!r)continue;let n=r.trim().replace(/\s+/g,` `),i=/^light-dark\(([\s\S]*)\)$/.exec(n),[a,o]=i?.[1]?Se(i[1]):[n,n];a&&o&&t.set(e,{light:a,dark:o})}return t}function we(e,t){let n=new Set,r=e=>{for(let[,i]of e.matchAll(/var\(\s*(--[\w-]+)/g))if(i&&!n.has(i)&&t.has(i)){n.add(i);let e=t.get(i);e&&r(`${e.light} ${e.dark}`)}};return r(e),n}function Te(e,t){let n=[],r=[];for(let[i,a]of e)(!t||t.has(i))&&(n.push(`${i}:${a.light}`),a.dark!==a.light&&r.push(`${i}:${a.dark}`));return[`:root{color-scheme:light dark;${n.join(`;`)}}`,`@media (prefers-color-scheme:dark){:root{${r.join(`;`)}}}`].join(`
`)}var Ee=`script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; img-src data: https: http:; font-src data:`,De=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),Oe;function q(){return Oe??=(()=>{let e=Ce(xe);return`${Te(e,we(`${K}\n${W}\n${G}`,e))}\n${G}\n${K}\n${W}`})()}function ke({title:e,body:t,extraCss:n}){return`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${Ee}">
<meta name="referrer" content="no-referrer">
<title>${De(e)}</title>
<style>
${q()}${n?`\n${n}`:``}
</style>
</head>
<body>
<article class="markdown-body">
${t}
</article>
</body>
</html>
`}var J=150,Ae=.009,je=1e4,Y=.9;function Me(){let e=Ae,t=!1;return{fraction(t,n){let r=J+t*e;return n<=r?Y*Math.max(n,0)/r:Y+.08999999999999997*(1-r/n)},record(n,r){if(n<je)return;let i=Math.max(r-J,0)/n;e=t?(e+i)/2:i,t=!0}}}var Ne=1e5,X=3e4,Pe=/^ {0,3}\[(?!\^)[^\]\n]+\]:[ \t]*\S/;function Fe(e,t){let n=x(e).text;if(n.length<=1e5)return;let r=[0];for(let e of n.split(`
`))r.push(r[r.length-1]+e.length+1);let i=r.length-1,a=Math.min(Math.max(t,1),i),o=r[a-1],s=oe(n).filter(e=>e.top).map(e=>e.line),c=1;for(let e of s){if(r[e-1]>o-7500)break;c=e}let l=Math.max(r[c-1]+X,o+X/2),u=s.find(e=>e>a&&r[e-1]>=l)??i+1;if(r[u-1]-r[c-1]>n.length/2)return;let d=e.split(`
`),f=d.slice(c-1,u-1).join(`
`),p=[...d.slice(0,c-1),...d.slice(u-1)].filter(e=>Pe.test(e));return{text:c===1?f:`\n${f}`,firstLine:c===1?1:c-1,after:p.length===0?``:`\n\n${p.join(`
`)}\n`}}async function Z(e){return g(e)&&await o(),d(_(e))}async function Ie(t,n={}){return Z(await V(n.convert??e,t,{sourceLines:n.sourceLines===!0,...n.purpose===void 0?{}:{purpose:n.purpose}}))}function Le(t,n=e){return C(n,t)}function Re(t,n={},r=e){return H(r,t,{...n,sourceLines:!0})}async function Q(e,t,n){let r=!g(t)||await o();return await be(e,t,n),r}async function ze(t,n={}){let r=n.convert??e,i=await H(r,t,{file:w(await C(r,t)),...n.purpose===void 0?{}:{purpose:n.purpose}}),a=await Z(i.html),o=/class="math math-(?:inline|block)/.test(a);if(l(a)){let e=document.createElement(`template`);e.innerHTML=a,await s(e.content,n.theme??`light`),a=e.innerHTML}return{html:a,hasMath:o,leftOut:i.leftOut}}var $;function Be(t,n={}){let r=n.convert??e;if($?.convert===r&&$.markdown===t)return $.analysis;let i=A(r,t,n.purpose).then(e=>({outline:he(e),count:ue(e)})),a={convert:r,markdown:t,analysis:i};return $=a,i.catch(()=>{$===a&&($=void 0)}),i}function Ve(t,n={}){return V(n.convert??e,t,{...n.purpose===void 0?{}:{purpose:n.purpose}})}export{Ne as LARGE_NOTE_CHARS,Be as analyseNote,Q as buildPage,ke as buildStandaloneHtml,Re as convertForPage,Me as createRenderEstimate,f as createSlicer,_e as currentEntry,h as diagramAlt,v as diagramInfo,i as drawCachedDiagrams,o as ensureMath,q as exportCss,Le as fileOptions,Fe as firstPart,l as hasDiagrams,te as isMathReady,pe as leftOutLine,de as leftOutParts,p as maskMath,ee as mathParses,ge as nestOutline,w as pageOptions,t as pandocState,E as partOptions,re as readingTime,ze as renderComplete,a as renderDiagram,s as renderDiagrams,Ve as renderForComparison,Ie as renderHtml,n as resetPandoc,d as sanitizeHtml,u as sanitizeSearchSuggestions,r as subscribePandoc,x as swapPayloads,ne as wordsLabel};