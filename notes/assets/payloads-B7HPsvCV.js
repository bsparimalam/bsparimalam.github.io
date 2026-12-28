import{t as e}from"./ids-B-P6uDtS.js";var t=`$-- The Title Block, what a Note's metadata shows above its text, then the contents where Pandoc was
$-- asked for them, and the place of the lists of figures and tables. Nothing else of the page is here.
$-- Pandoc's templates have no "or", so "any of these makes a block" is a chain of else-ifs, written twice.
$-- Each branch ends in its own line break, so that a Note with no metadata gets no blank lines before its text.
$if(title)$<header class="title-block">
$elseif(subtitle)$<header class="title-block">
$elseif(author)$<header class="title-block">
$elseif(authors)$<header class="title-block">
$elseif(date)$<header class="title-block">
$elseif(abstract)$<header class="title-block">
$endif$$if(title)$<h1 class="title">$title$</h1>
$endif$$if(subtitle)$<p class="subtitle">$subtitle$</p>
$endif$$if(author)$<p class="authors">$for(author)$$author$$sep$, $endfor$</p>
$elseif(authors)$<p class="authors">$for(authors)$$authors$$sep$, $endfor$</p>
$endif$$if(date)$<p class="date">$date$</p>
$endif$$if(abstract)$<div class="abstract"><p class="abstract-label">Abstract</p>
$abstract$
</div>
$endif$$if(title)$</header>
$elseif(subtitle)$</header>
$elseif(author)$</header>
$elseif(authors)$</header>
$elseif(date)$</header>
$elseif(abstract)$</header>
$endif$$if(table-of-contents)$<nav class="toc" role="doc-toc" aria-labelledby="user-content-app-contents">
<h2 id="user-content-app-contents">$if(toc-title)$$toc-title$$else$Contents$endif$</h2>
$table-of-contents$
</nav>
$endif$$if(app-lists)$<!--app:body-->
$endif$$body$
`,n=`markdown+mark+alerts`,r=`template.html`,i={[r]:new TextEncoder().encode(t)},a={options:{from:n,to:`html5`,standalone:!0,template:r,"html-math-method":`katex`,wrap:`none`,"identifier-prefix":e,sandbox:!0},files:i},o={options:{from:n,to:`json`,sandbox:!0}},s=RegExp(`(data:image/[a-z0-9.+-]+;base64,)([A-Za-z0-9+/=]{512,})`,`gi`);function c(e){let t=`NOTESPAYLOAD`;for(;e.includes(t);)t+=`Z`;let n=new Map,r=[],i=e.replace(s,(e,i,a)=>{let o=n.get(a);return o===void 0&&(o=r.length,n.set(a,o),r.push(a)),`${i}${t}${o}X`}),a=RegExp(`${t}(\\d+)X`,`g`);return{text:i,count:r.length,restore:e=>r.length===0?e:e.replace(a,(e,t)=>r[Number(t)]??e)}}export{n as i,a as n,o as r,c as t};