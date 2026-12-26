import{t as e}from"./tokens-Dbi031pQ.js";var t=6e3,n=/^[ \t]{0,3}(`{3,}|~{3,})/;function r(e){let t=[],r=[],i=null,a=()=>{r.length>0&&t.push(r.join(`
`)),r=[]};for(let t of e.split(`
`)){let e=n.exec(t)?.[1];i===null&&e?i=e:i!==null&&e&&e[0]===i[0]&&e.length>=i.length&&(i=null),i===null&&t.trim()===``&&!e?a():r.push(t)}return a(),t}function i(t,n,r){if(e(t)<=n)return[t];let o=[],s=``,c=t.split(r);for(let t of c){if(e(t)>n){s!==``&&o.push(s),s=``,o.push(...r===`
`?i(t,n,` `):a(t,n));continue}let c=s===``?t:s+r+t;s!==``&&e(c)>n?(o.push(s),s=t):s=c}return s!==``&&o.push(s),o}function a(e,t){let n=Math.max(1,t*4),r=[];for(let t=0;t<e.length;t+=n)r.push(e.slice(t,t+n));return r}function o(n,a=t){let o=r(n.replace(/\r\n?/g,`
`)).flatMap(e=>i(e,a,`
`)),s=[],c=``;for(let t of o){let n=c===``?t:`${c}\n\n${t}`;c!==``&&e(n)>a?(s.push(c),c=t):c=n}return c!==``&&s.push(c),s}function s(e){let t=[],r=null;for(let i of e.split(`
`)){let e=n.exec(i)?.[1];e?r===null?r=e:e[0]===r[0]&&e.length>=r.length&&(r=null):r===null&&/^ {0,3}#{1,6}[ \t]+\S/.test(i)&&t.push(i.trim())}return t}export{s as n,o as r,t};