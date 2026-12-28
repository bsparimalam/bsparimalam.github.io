import{n as e}from"./rolldown-runtime-9C0vUP4u.js";var t=e({findSection:()=>r,sectionOf:()=>i,withoutSection:()=>a});function n(e,t){let n=e.indexOf(`## ${t}`);if(n<0)return;let r=e.findIndex((e,t)=>t>n&&/^##? /.test(e));return[n,r<0?e.length:r]}function r(e,t){let r=e.split(`
`),i=n(r,t);return i&&r.slice(i[0]+1,i[1]).join(`
`).trim()}function i(e,t){return r(e,t)??e.trim()}function a(e,t){let r=e.split(`
`),i=n(r,t);return i?(r.splice(i[0],i[1]-i[0]),r.join(`
`)):e}export{a as i,i as n,t as r,r as t};