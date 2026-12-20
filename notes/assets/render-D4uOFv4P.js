const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./mermaid.core-0PVzdlmt.js","./rolldown-runtime-9C0vUP4u.js","./index-CK2qJhNx.js","./index-COnR8JJ7.css","./katex-D7-2Z0rE.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-9C0vUP4u.js";import{At as t,Dt as n,Et as r,H as i,Ot as a,Tt as o,U as s,V as c,Y as l,jt as u,n as d,t as f}from"./index-CK2qJhNx.js";import{a as p,i as ee,o as te,r as ne,s as m,t as h}from"./wordCount-BXUuwKnC.js";function re(e,t){this.v=e,this.k=t}function ie(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function ae(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function oe(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,t){return ae(e,t)||g(e,t)||oe()}function g(e,t){if(e){if(typeof e==`string`)return ie(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?ie(e,t):void 0}}function _(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof re;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}_.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},_.prototype.next=function(e){return this._invoke(`next`,e)},_.prototype.throw=function(e){return this._invoke(`throw`,e)},_.prototype.return=function(e){return this._invoke(`return`,e)};var ce=Object.entries,le=Object.keys,ue=Object.setPrototypeOf,de=Object.isFrozen,v=Object.getPrototypeOf,y=Object.getOwnPropertyDescriptor,b=Object.freeze,x=Object.seal,S=Object.create,fe=typeof Reflect<`u`&&Reflect,pe=fe.apply,C=fe.construct;b||=function(e){return e},x||=function(e){return e},pe||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},C||=function(e){return new e(...[...arguments].slice(1))};var w=k(Array.prototype.forEach),me=k(Array.prototype.lastIndexOf),he=k(Array.prototype.pop),ge=k(Array.prototype.push),_e=k(Array.prototype.slice),ve=k(Array.prototype.splice),ye=Array.isArray,be=Re(Set),xe=k(Set.prototype.add),Se=k(Set.prototype.has),Ce=k(Set.prototype.delete),we=Re(Map),Te=k(Map.prototype.get),Ee=k(Map.prototype.set),T=k(String.prototype.toLowerCase),De=k(String.prototype.toString),Oe=k(String.prototype.match),ke=k(String.prototype.replace),Ae=k(String.prototype.indexOf),je=k(String.prototype.trim),Me=k(Number.prototype.toString),Ne=k(Boolean.prototype.toString),Pe=typeof BigInt>`u`?null:k(BigInt.prototype.toString),Fe=typeof Symbol>`u`?null:k(Symbol.prototype.toString),E=k(Object.prototype.hasOwnProperty),Ie=k(Object.prototype.toString),Le=RegExp.prototype.test,D=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),pe(Le,e,[t])},O=Re(TypeError);function k(e){return function(t){var n=[...arguments].slice(1);return pe(e,t,n)}}function Re(e){return function(){return C(e,[...arguments])}}function A(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:T;if(ue&&ue(e,null),!ye(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(de(t)||(t[r]=e),i=e)}e[i]=!0}return e}function ze(e){for(let t=0;t<e.length;t++)E(e,t)||(e[t]=null);return e}function Be(e){let t=S(null);for(let r of ce(e)){var n=se(r,2);let i=n[0],a=n[1];E(e,i)&&(t[i]=ye(a)?ze(a):a&&typeof a==`object`&&a.constructor===Object?Be(a):a)}return t}function Ve(e){let t=S(null),n=le(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function He(e){switch(typeof e){case`string`:return e;case`number`:return Me(e);case`boolean`:return Ne(e);case`bigint`:return Pe?Pe(e):`0`;case`symbol`:return Fe?Fe(e):`Symbol()`;case`undefined`:return Ie(e);case`function`:case`object`:{if(e===null)return Ie(e);let t=e,n=j(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:Ie(e)}return Ie(e)}default:return Ie(e)}}function j(e,t){for(;e!==null;){let n=y(e,t);if(n){if(n.get)return k(n.get);if(typeof n.value==`function`)return k(n.value)}e=v(e)}function n(){return null}return n}function Ue(e,t){for(;e!==null;){let n=y(e,t);if(n)return n.get?k(n.get):null;e=v(e)}return null}function We(e){if(!e)return!1;try{return D(e,``),!0}catch{return!1}}var Ge=b(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),Ke=b(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),qe=b([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Je=b([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Ye=b(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Xe=b([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),Ze=b([`#text`]),Qe=b(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),$e=b(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),et=b(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),tt=b([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),nt=x(/{{[\w\W]*|^[\w\W]*}}/g),rt=x(/<%[\w\W]*|^[\w\W]*%>/g),it=x(/\${[\w\W]*/g),at=x(/{{|}}|\${|<%|%>/),ot=x(/[^\t\n\f\r ]/),st=x(/\u0000/g),ct=x(/^data-[\-\w.\u00B7-\uFFFF]+$/),lt=x(/^aria-[\-\w]+$/),ut=x(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),dt=x(/^(?:\w+script|data):/i),ft=x(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),pt=x(/^html$/i),mt=x(/^[a-z][.\w]*(-[.\w]+)+$/i),ht=x(/<[/\w!]/g),gt=x(/<[/\w]/g),_t=x(/<[/\w]|^-?>|--!?>|<!-$/g),vt=x(/<\/no(script|embed|frames)/i),yt=x(/\/>/i),bt=x(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),xt=x(/^[\r\n\t ]+/),M={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},St=b(A({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),Ct=b(A({},[`textarea`,`title`])),wt=b(A({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),Tt=function(){return typeof window>`u`?null:window},Et=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},Dt=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},N=function(e,t,n,r){return E(e,t)&&ye(e[t])?A(r.base?Ve(r.base):{},e[t],r.transform):n},Ot=function(e,t,n){let r=E(e,t)?e[t]:void 0;return r&&typeof r==`object`?Be(r):n};function kt(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Tt(),t=e=>kt(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==M.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=j(f,`remove`),ee=j(f,`removeChild`),te=j(f,`removeAttributeNode`),ne=j(f,`nextSibling`),m=j(f,`childNodes`),h=j(f,`parentNode`),re=j(f,`shadowRoot`),ie=j(f,`attributes`),ae=o&&o.prototype?j(o.prototype,`nodeType`):null,oe=o&&o.prototype?j(o.prototype,`nodeName`):null,se=o&&o.prototype?j(o.prototype,`ownerDocument`):null,g=function(e){return ae?ae(e):e.nodeType},_=function(e){return oe?oe(e):e.nodeName},le=Ue(f,`namespaceURI`),ue=function(e){return le?le(e):e.namespaceURI},de=function(e){return g(e)===M.element?ie(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let v,y=``,fe,pe=!1,C=0,Me=function(){if(C>0)throw O(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},Ne=function(e){Me(),C++;try{return v.createHTML(e)}finally{C--}},Pe=function(e){return v&&en?Ne(e):e},Fe=function(e){Me(),C++;try{return v.createScriptURL(e)}finally{C--}},Ie=function(){return pe||=(fe=Et(d,i),!0),fe},Le=n,k=Le.implementation,Re=Le.createNodeIterator,ze=Le.createDocumentFragment,At=Le.getElementsByTagName,jt=r.importNode,P=Dt();t.isSupported=typeof ce==`function`&&typeof h==`function`&&k&&k.createHTMLDocument!==void 0;let Mt=nt,Nt=rt,Pt=it,Ft=ct,It=lt,Lt=dt,Rt=ft,zt=mt,Bt=ut,F=null,Vt=A({},[...Ge,...Ke,...qe,...Ye,...Ze]),I=null,Ht=A({},[...Qe,...$e,...et,...tt]),L=null,Ut=null,Wt=null,R=Object.seal(S(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Gt=!0,Kt=!0,qt=!1,Jt=!0,z=!1,B=!0,V=!1,Yt=!1,Xt=null,Zt=null,Qt=!1,H=!1,$t=!1,en=!1,tn=!0,nn=!1,rn=`user-content-`,an=!0,U=!1,W=null,G=null,on=!1,K=null,sn=A({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),cn=null,ln=A({},[`audio`,`video`,`img`,`source`,`image`,`track`]),un=null,dn=A({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),fn=`http://www.w3.org/1998/Math/MathML`,pn=`http://www.w3.org/2000/svg`,q=`http://www.w3.org/1999/xhtml`,J=q,mn=!1,hn=null,gn=A({},[fn,pn,q],De),_n=b(A({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),vn=null,yn=b(A({},[`annotation-xml`])),bn=null,xn=b(S(null)),Sn=A({},[`title`,`style`,`font`,`a`,`script`]),Cn=null,wn=[`application/xhtml+xml`,`text/html`],Y=null,X=null,Tn=null,En=n.createElement(`form`),Dn=function(e){return e instanceof RegExp||e instanceof Function},On=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Be(e),Cn=wn.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,Y=Cn===`application/xhtml+xml`?De:T,F=N(e,`ALLOWED_TAGS`,Vt,{transform:Y}),I=N(e,`ALLOWED_ATTR`,Ht,{transform:Y}),hn=N(e,`ALLOWED_NAMESPACES`,gn,{transform:De}),un=N(e,`ADD_URI_SAFE_ATTR`,dn,{transform:Y,base:dn}),cn=N(e,`ADD_DATA_URI_TAGS`,ln,{transform:Y,base:ln}),K=N(e,`FORBID_CONTENTS`,sn,{transform:Y}),Ut=N(e,`FORBID_TAGS`,S(null),{transform:Y}),Wt=N(e,`FORBID_ATTR`,S(null),{transform:Y}),on=E(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Be(e.USE_PROFILES):e.USE_PROFILES:!1,Gt=e.ALLOW_ARIA_ATTR!==!1,Kt=e.ALLOW_DATA_ATTR!==!1,qt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Jt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,z=e.SAFE_FOR_TEMPLATES||!1,B=e.SAFE_FOR_XML!==!1,V=e.WHOLE_DOCUMENT||!1,H=e.RETURN_DOM||!1,$t=e.RETURN_DOM_FRAGMENT||!1,en=e.RETURN_TRUSTED_TYPE||!1,Qt=e.FORCE_BODY||!1,tn=e.SANITIZE_DOM!==!1,nn=e.SANITIZE_NAMED_PROPS||!1,an=e.KEEP_CONTENT!==!1,U=e.IN_PLACE||!1,Bt=We(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:ut,J=typeof e.NAMESPACE==`string`?e.NAMESPACE:q,vn=Ot(e,`MATHML_TEXT_INTEGRATION_POINTS`,_n),bn=Ot(e,`HTML_INTEGRATION_POINTS`,yn);let t=Ot(e,`CUSTOM_ELEMENT_HANDLING`,xn);if(L=S(null),E(t,`tagNameCheck`)&&Dn(t.tagNameCheck)&&(L.tagNameCheck=t.tagNameCheck),E(t,`attributeNameCheck`)&&Dn(t.attributeNameCheck)&&(L.attributeNameCheck=t.attributeNameCheck),E(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(L.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),x(L),z&&(Kt=!1),$t&&(H=!0),on&&((E(e,`ALLOWED_TAGS`)||E(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),F=A({},Ze),I=S(null),on.html===!0&&(A(F,Ge),A(I,Qe)),on.svg===!0&&(A(F,Ke),A(I,$e),A(I,tt)),on.svgFilters===!0&&(A(F,qe),A(I,$e),A(I,tt)),on.mathMl===!0&&(A(F,Ye),A(I,et),A(I,tt))),R.tagCheck=null,R.attributeCheck=null,E(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?R.tagCheck=e.ADD_TAGS:ye(e.ADD_TAGS)&&(F===Vt&&(F=Ve(F)),A(F,e.ADD_TAGS,Y))),E(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?R.attributeCheck=e.ADD_ATTR:ye(e.ADD_ATTR)&&(I===Ht&&(I=Ve(I)),A(I,e.ADD_ATTR,Y))),E(e,`ADD_FORBID_CONTENTS`)&&ye(e.ADD_FORBID_CONTENTS)&&(K===sn&&(K=Ve(K)),A(K,e.ADD_FORBID_CONTENTS,Y)),an&&(F[`#text`]=!0),V&&A(F,[`html`,`head`,`body`]),F.table&&(F.tbody=!0,delete Ut.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw O(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw O(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=v;v=e.TRUSTED_TYPES_POLICY;try{y=Ne(``)}catch(e){throw v=t,e}}else e.TRUSTED_TYPES_POLICY===null?(v=void 0,y=``):(v===void 0&&(v=Ie()),v&&typeof y==`string`&&(y=Ne(``)));X=b(e)},kn=A({},[...Ke,...qe,...Je]),An=A({},[...Ye,...Xe]),jn=function(e,t,n){return t===q?e===`svg`:t===fn?e===`svg`&&(n===`annotation-xml`||vn[n]):!!kn[e]},Mn=function(e,t,n){return t===q?e===`math`:t===pn?e===`math`&&bn[n]:!!An[e]},Nn=function(e,t,n){return t===pn&&!bn[n]||t===fn&&!vn[n]?!1:!An[e]&&(Sn[e]||!kn[e])},Pn=function(e){let t=ue(e),n=T(_(e)),r=h(e),i=J,a=`template`;return r&&g(r)===M.element&&(i=ue(r),a=T(_(r))),hn[t]?t===pn?jn(n,i,a):t===fn?Mn(n,i,a):t===q?Nn(n,i,a):Cn===`application/xhtml+xml`:!1},Z=function(e){ge(t.removed,{element:e}),Yn(e);try{h(e).removeChild(e)}catch{if(p(e),!h(e))throw O(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Fn=function(e,t,n){try{te(e,t)}catch{try{e.removeAttribute(n)}catch{}}},In=function(e){Q(e);let t=m(e);t&&w(_e(t),t=>{try{ee(e,t)}catch{}}),g(e)===M.element&&Rn(e,!1)},Ln=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(ge(t.removed,{attribute:r||null,from:n}),r)Fn(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(H||$t)try{Z(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Rn=function(e,t){let n=ie(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&I[Y(a)])&&Fn(e,i,a)}},zn=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&g(e)===M.element){let t=re(e);sr(t)&&r.push(t)}let i=m(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},Q=function(e){zn(e,e=>{g(e)===M.element&&Rn(e,!0)})},Bn=function(e){let t=[];return zn(e,e=>{t.push(e)},!0),t},Vn=function(e){let t=null;return u&&w(e,e=>{g(e)===M.element&&Y(_(e))===`selectedcontent`&&(t||=new u(()=>void 0),t.observe(e,{childList:!0}))}),t},Hn=function(e){w(e.takeRecords(),e=>{w(e.addedNodes,Q),w(e.removedNodes,Q)}),e.disconnect()},Un=function(e,t){let n=be();w(Bn(e),e=>{g(e)===M.element&&xe(n,e)}),w(t,e=>{g(e)===M.element&&!Se(n,e)&&Rn(e,!0)})},Wn=function(e,n){let r=!1;return w(t.removed,t=>{t.element&&(r||=t.element===e,Q(t.element))}),Un(e,n),r},Gn=function(e,t){In(e),Wn(e,t)},Kn=function(e,t){let n=W,r=null,i=()=>(r||(r=be(),w(t,e=>{xe(r,e)})),r);for(let t=0;;t++){let r=Bn(e),a=[e],o=!1;if(w(r,e=>{g(e)===M.documentFragment?ge(a,e):!o&&!Se(n,e)&&(o=Se(i(),e))}),!o)return;if(t>=8)throw O(`the tree kept changing during in-place sanitization; refusing to return it`);w(a,(t,n)=>{qn(t,n>0,e,i())})}},qn=function(e,t,n,r){let i=$n(e),a;for(;a=i.nextNode();)Se(r,a)&&!Se(W,a)&&(t&&$(P.uponSanitizeShadowNode,a,null),Cr(a,n))},Jn=function(e){if(!W)return;xe(W,e);let t=Te(G,e);if(t!==void 0){if(t>=8)throw O(`the tree kept changing during in-place sanitization; refusing to return it`);Ee(G,e,t+1)}},Yn=function(e){W&&(Ce(W,e),Te(G,e)===void 0&&Ee(G,e,0))},Xn=function(e,t){return B?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Zn=function(e){B&&zn(e,e=>{let t=g(e);if(t===M.processingInstruction||t===M.comment&&D(gt,e.data)){try{p(e)}catch{}return!1}if(t===M.element){let t=e,n=Y(_(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&Xn(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},Qn=function(e){let t=null,r=null;if(Qt)e=`<remove></remove>`+e;else{let t=Oe(e,xt);r=t&&t[0]}Cn===`application/xhtml+xml`&&J===q&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=v?Ne(e):e;if(J===q)try{t=new l().parseFromString(i,Cn)}catch{}if(!t||!t.documentElement){t=k.createDocument(J,`template`,null);try{t.documentElement.innerHTML=mn?y:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),J===q?At.call(t,V?`html`:`body`)[0]:V?t.documentElement:a},$n=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=se?se(e):e.ownerDocument;return Re.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},er=function(e){return e=ke(e,Mt,` `),e=ke(e,Nt,` `),e=ke(e,Pt,` `)},tr=function(e){ir(e);let t=e.querySelectorAll?.call(e,`template`);t&&w(t,e=>{sr(e.content)&&tr(e.content)})},nr=A({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),rr=function(e){if(Cn===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&w(t,t=>{w(_e(m(t)),n=>{let r=g(n);if(!(r===M.text?D(ot,n.data):r===M.element&&!nr[T(_(n))]))return;let i=t;for(;i&&T(_(i))!==`table`;)i=i===e?null:h(i);let a=i&&i!==e?h(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},ir=function(e){rr(e),e.normalize();let t=$n(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(D(st,e)&&(e=ke(e,st,``),r.data=e),D(at,e)&&(e=er(e),r.data=e),e&&g(r)===M.text){if(n){let t=n.data;D(at,t[t.length-1]+e[0])&&(n.data=er(t+e[0]))}n=r}r=t.nextNode()}},ar=function(e){let t=oe?oe(e):null;return typeof t!=`string`||Y(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==ie(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==ae(e)||e.childNodes!==m(e)},or=function(e){if(!ae||typeof e!=`object`||!e)return null;try{let t=ae(e);return typeof t==`number`?t:null}catch{return null}},sr=function(e){return or(e)===M.documentFragment},cr=function(e){return or(e)!==null};function $(e,n,r){e.length!==0&&w(e,e=>{e.call(t,n,r,X)})}let lr=function(e,t){let n=!!wt[t],r=!!St[t];return!n&&!r&&!Ct[t]||ue(e)!==q?!1:n?e.hasChildNodes():cr(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&D(ht,e.textContent)},ur=function(e,t,n,r){return!!(B&&n===M.element&&(t!==`body`||h(e)!==r)&&e.hasChildNodes()&&!cr(e.firstElementChild)&&D(ht,e.textContent)&&D(ht,e.innerHTML)||B&&n===M.element&&lr(e,t)||n===M.processingInstruction||B&&n===M.comment&&D(_t,e.data))},dr=function(e,t){return e instanceof RegExp?D(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},fr=function(e,t,n){if(!Ut[t]&&vr(t)&&dr(L.tagNameCheck,t))return!1;if(an&&!K[t]&&!K[T(t)]){let t=h(e),r=m(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],ne(e))}}return Z(e),!0},pr=function(e,t,n,r){return e.length===0?t:t===n||t===r?Ve(t):t},mr=function(e,t){return e===t||h(e)!==null?!1:(U&&Q(e),Yn(e),!0)},hr=function(e,n){if(Jn(e),$(P.beforeSanitizeElements,e,null),mr(e,n))return!0;if(ar(e))return Z(e),!0;let r=Y(_(e)),i=g(e);if(F=pr(P.uponSanitizeElement,F,Vt,Xt),$(P.uponSanitizeElement,e,{tagName:r,allowedTags:F}),mr(e,n))return!0;if(ur(e,r,i,n))return Z(e),!0;if((Ut[r]||!(R.tagCheck instanceof Function&&R.tagCheck(r))&&!F[r])&&fr(e,r,n))return!0;if(i===M.element&&!Pn(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&D(vt,e.innerHTML))return Z(e),!0;if(z&&i===M.text){let n=e.textContent,r=er(n);n!==r&&(ge(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(P.afterSanitizeElements,e,null),mr(e,n)},gr=function(e,t,r){if(Wt[t]||Xn(t,e)||tn&&(t===`id`||t===`name`)&&(r in n||r in En))return!1;let i=I[t]||R.attributeCheck instanceof Function&&R.attributeCheck(t,e);if(Kt&&D(Ft,t)||Gt&&D(It,t))return!0;if(!i)return vr(e)&&dr(L.tagNameCheck,e)&&dr(L.attributeNameCheck,t,e)||t===`is`&&L.allowCustomizedBuiltInElements&&dr(L.tagNameCheck,r);if(un[t])return!0;let a=ke(r,Rt,``);return D(Bt,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&Ae(r,`data:`)===0&&cn[e]||qt&&!D(Lt,a)?!0:!r},_r=A({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),vr=function(e){return!_r[T(e)]&&D(zt,e)},yr=function(e,t,n,r){if(v&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return Ne(r);case`TrustedScriptURL`:return Fe(r)}return r},br=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!ar(e)||(Z(e),!1)}catch{return Ln(t,e),!1}},xr=function(e,t){return B&&D(bt,t)?!0:T(e)===`attributename`&&Ae(t,`href`)!==-1},Sr=function(e,n){if($(P.beforeSanitizeAttributes,e,null),mr(e,n))return;let r=de(e);if(!r||ar(e))return;I=pr(P.uponSanitizeAttribute,I,Ht,Zt);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:I,forceKeepAttr:void 0},a=r.length,o=Y(_(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=Y(s),d=l,f=s===`value`?d:je(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(P.uponSanitizeAttribute,e,i),f=i.attrValue,nn&&(u===`id`||u===`name`)&&Ae(f,rn)!==0&&(Ln(s,e,n),f=rn+f,p=!0),xr(s,f)?Ln(s,e,n):i.forceKeepAttr||(i.keepAttr?!Jt&&D(yt,f)?Ln(s,e,n):(z&&(f=er(f)),gr(o,u,f)?(f=yr(o,u,c,f),f!==d&&br(e,s,c,f)&&p&&he(t.removed)):Ln(s,e,n)):Ln(s,e,n))}$(P.afterSanitizeAttributes,e,null),mr(e,n)},Cr=function(e,t){hr(e,t),Sr(e,t),sr(e.content)&&wr(e.content)},wr=function(e){let t=null,n=$n(e);for($(P.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(P.uponSanitizeShadowNode,t,null),Cr(t,e),g(t)===M.element){let e=re(t);sr(e)&&(Tr(e),wr(e))}z&&ir(e),$(P.afterSanitizeShadowDOM,e,null)},Tr=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){wr(e.shadow);continue}let n=e.node,r=g(n)===M.element,i=m(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=oe?oe(n):null;if(typeof e==`string`&&Y(e)===`template`){let e=n.content;sr(e)&&t.push({node:e,shadow:null})}}if(r){let e=re(n);sr(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},Er=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(mn=!e,mn&&(e=`<!-->`),typeof e!=`string`&&!cr(e)&&(e=He(e),typeof e!=`string`))throw O(`dirty is not a string, aborting`);if(!t.isSupported)return e;Yt?(F=Xt,I=Zt):On(n),Tn=X,t.removed=[];let c=U&&typeof e!=`string`&&cr(e),l=[],u=W,d=G;if(c){Zn(e),l=Bn(e);let t=_(e);if(typeof t==`string`){let n=Y(t);if(!F[n]||Ut[n])throw Gn(e,l),O(`root node is forbidden and cannot be sanitized in-place`)}if(ar(e))throw Gn(e,l),O(`root node is clobbered and cannot be sanitized in-place`);W=be(),G=we()}else if(cr(e)){i=Qn(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===M.element&&ue(a)===q;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),Tr(i)}else{if(!H&&!z&&!V&&e.indexOf(`<`)===-1)return Pe(e);if(i=Qn(e),!i)return H?null:en?y:``}i&&Qt&&Z(i.firstChild);let f=c?e:i,p=null;try{c&&(p=Vn(l),Tr(e));let t=$n(f);for(;o=t.nextNode();)Cr(o,f);c&&Kn(e,l)}catch(t){throw c&&Gn(e,l),t}finally{p&&Hn(p),W=u,G=d}if(c){if(Wn(e,l))throw O(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return z&&tr(e),e}if(H){if(z&&tr(i),$t)for(s=ze.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(I.shadowroot||I.shadowrootmode)&&(s=jt.call(r,s,!0)),s}z&&ir(i);let ee=V?i.outerHTML:i.innerHTML;return V&&F[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&D(pt,i.ownerDocument.doctype.name)&&(ee=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+ee),Pe(ee)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=Tn,i=F,a=I,o=t.removed;Tn=null;try{return Er(e,n)}finally{Tn=r,r&&(Yt||On(r),F=i,I=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};On(e),Yt=!0,Xt=F,Zt=I},t.clearConfig=function(){X=null,Yt=!1,Xt=null,Zt=null,v=fe,y=``},t.isValidAttribute=function(e,t,n){X||On({});let r=Y(e),i=Y(t);return typeof n==`string`&&(xr(t,n)||!Jt&&D(yt,n))?!1:gr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&E(P,e)&&ge(P[e],t)},t.removeHook=function(e,t){if(E(P,e)){if(t!==void 0){let n=me(P[e],t);return n===-1?void 0:ve(P[e],n,1)[0]}return he(P[e])}},t.removeHooks=function(e){E(P,e)&&(P[e]=[])},t.removeAllHooks=function(){P=Dt()},t}var At=kt(),jt=class extends Error{fatal;constructor(e,t=!1){super(e),this.fatal=t,this.name=`PandocError`}},P=class extends Error{constructor(){super(`Replaced by a newer request.`),this.name=`SupersededError`}};function Mt(e){let t=e.timeoutMs??2e4,n=e.createWorker??(()=>new Worker(new URL(new URL(`worker-_jjGV6_m.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`pandoc`})),r,i=!1,a,o,s=[],c=1,l={phase:`idle`,loaded:0,total:0},u=new Set,d=e=>{l={...l,...e};for(let e of[...u])e(l)},f=e=>{clearTimeout(o),r?.terminate(),r=void 0,i=!1;let t=[...a?[a]:[],...s.splice(0)];a=void 0,d({phase:`idle`,loaded:0,total:0});for(let n of t)n.reject(e)},p=()=>{if(!r||!i||a)return;let e=s.shift();e&&(a=e,o=setTimeout(()=>f(new jt(`Pandoc took longer than ${t/1e3} seconds.`,!0)),t),r.postMessage(e.message))},ee=(e,t)=>{if(!a||a.message.id!==e)return;let n=a;a=void 0,clearTimeout(o),t(n),p()},te=()=>{if(r)return r;let t=n();return r=t,i=!1,d({phase:`loading`,loaded:0,total:0}),t.onmessage=({data:e})=>{if(r===t)switch(e.kind){case`progress`:d({loaded:e.loaded,total:e.total});break;case`ready`:i=!0,d({phase:`ready`}),p();break;case`result`:ee(e.id,t=>t.resolve(e.value));break;case`error`:e.id===void 0||e.fatal?f(new jt(e.message,!0)):ee(e.id,t=>t.reject(new jt(e.message,!1)))}},t.onerror=e=>{r===t&&f(new jt(`Pandoc's Worker failed: ${e.message??`unknown error`}`,!0))},t.postMessage({kind:`init`,url:e.url}),t},ne=(e,t)=>(te(),new Promise((n,r)=>{let i={message:e(c++),...t===void 0?{}:{purpose:t},resolve:n,reject:r};if(t!==void 0){let e=s.findIndex(e=>e.purpose===t);e>=0&&s.splice(e,1)[0].reject(new P)}s.push(i),p()}));return{convert({purpose:e,...t}){return ne(e=>({kind:`convert`,id:e,request:t}),e)},query(e){return ne(t=>({kind:`query`,id:t,query:e}))},state:()=>l,subscribe(e){return u.add(e),()=>u.delete(e)},dispose(){f(new jt(`Pandoc was shut down.`,!0))}}}var Nt=`pandoc/pandoc-3.15.wasm.gz`,Pt;function Ft(){return new URL(`./${Nt}`,document.baseURI).href}function It(){return Pt??=Mt({url:Ft()})}var Lt=e=>It().convert(e),Rt={phase:`idle`,loaded:0,total:0};function zt(){return Pt?.state()??Rt}function Bt(e){return It().subscribe(e)}function F(){Pt?.dispose(),Pt=void 0}var Vt=[`secure`,`securityLevel`,`startOnLoad`,`maxTextSize`,`suppressErrorRendering`,`maxEdges`,`themeCSS`,`fontFamily`,`layout`,`htmlLabels`,`theme`,`themeVariables`],I=`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;function Ht(e){return{startOnLoad:!1,securityLevel:`strict`,htmlLabels:!1,layout:`dagre`,deterministicIds:!0,suppressErrorRendering:!0,fontFamily:I,theme:e===`dark`?`dark`:`default`,secure:Vt}}var L;function Ut(){return L??=l(()=>import(`./mermaid.core-0PVzdlmt.js`).then(e=>e.default),__vite__mapDeps([0,1,2,3]),import.meta.url).catch(e=>{throw L=void 0,e})}var Wt=Promise.resolve();function R(e){let t=Wt.then(e,e);return Wt=t.catch(()=>void 0),t}var Gt=0;function Kt(e){let t=new TextEncoder().encode(e),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}function qt(e){let t=/<svg\b[^>]*>/.exec(e);if(!t)return;let n=/viewBox="\s*(-?[\d.]+)[\s,]+(-?[\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/.exec(t[0]),r=Number(n?.[3]),i=Number(n?.[4]);if(!n||!(r>0)||!(i>0))return;let a=t[0].replace(/\s(?:width|height|style)="[^"]*"/g,``).replace(/<svg\b/,`<svg width="${Math.ceil(r)}" height="${Math.ceil(i)}"`);return{svg:e.replace(t[0],a),width:Math.ceil(r),height:Math.ceil(i)}}async function Jt(e,t){let n=s(e);if(n&&c.has(n.keyword))return{kind:`unsupported`};let r=`mermaid-${++Gt}`;return R(async()=>{try{let n=await Ut();n.initialize(Ht(t));let{svg:a}=await n.render(r,e);if(/<foreignObject\b/i.test(a))return{kind:`unsupported`};let o=qt(a);return o?{kind:`image`,src:`data:image/svg+xml;base64,${Kt(o.svg)}`,width:o.width,height:o.height,alt:i(e)}:{kind:`error`,message:`The diagram has no size.`}}catch(e){return{kind:`error`,message:z(e)}}finally{document.getElementById(r)?.remove(),document.getElementById(`d${r}`)?.remove()}})}function z(e){return(e instanceof Error?e.message:String(e)).trim().split(`
`).slice(0,6).join(`
`)}var B=new Map,V=60;async function Yt(e,t){let n=`${t}\u0000${e}`,r=B.get(n);if(r)return r;let i=await Jt(e,t);return i.kind!==`error`&&(B.size>=V&&B.delete(B.keys().next().value),B.set(n,i)),i}function Xt(e){let t=e.dataset.mermaidSource;if(t!==void 0)return t;let n=e.querySelector(`code`)?.textContent??``;return e.dataset.mermaidSource=n,n}function Zt(e,t,n,r){let i=document.createElement(`p`);i.className=r,i.textContent=n;let a=document.createElement(`pre`),o=document.createElement(`code`);o.className=`language-mermaid`,o.textContent=t,a.append(o),e.replaceChildren(i,a)}function Qt(e,t,n){if(e.classList.toggle(`mermaid-failed`,n.kind!==`image`),n.kind===`image`){let t=document.createElement(`img`);t.className=`mermaid-diagram`,t.src=n.src,t.width=n.width,t.height=n.height,t.alt=n.alt,e.replaceChildren(t)}else n.kind===`unsupported`?Zt(e,t,`This diagram type isn't supported`,`mermaid-note`):Zt(e,t,`Diagram error: ${n.message}`,`mermaid-error`)}async function H(e,t,n=()=>!0){let r=new Set([...e.querySelectorAll(`pre.mermaid`)].map($t).concat([...e.querySelectorAll(`.mermaid-block`)]));for(let e of r){if(!n())return;let r=Xt(e);if(r.trim()===``)continue;let i=await Yt(r,t);if(!n())return;Qt(e,r,i)}}function $t(e){let t=e.parentElement,n=t?.classList.contains(`sourceCode`)?t:e;return n.classList.add(`mermaid-block`),n}function en(e){return/<pre class="[^"]*\bmermaid\b/.test(e)}var tn;function nn(e){u({render(t,n){try{return{html:e.renderToString(t,{displayMode:n,trust:!1,throwOnError:!0,strict:`ignore`,output:`htmlAndMathml`})}}catch(e){return{error:e instanceof Error?e.message:String(e)}}}})}async function rn(){if(r())return!0;tn??=(async()=>{try{let[{default:e}]=await Promise.all([l(()=>import(`./katex-xete5n8n.js`),[],import.meta.url),l(()=>Promise.resolve({}),__vite__mapDeps([4]),import.meta.url)]);return e}catch{tn=void 0;return}})();let e=await tn;return e?(nn(e),!0):!1}var an=`$-- The Title Block (SPEC §19.5.7): what a Note's metadata shows above its text. Nothing else of the page is here.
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
$endif$$body$
`,U=`user-content-`,W=`markdown+mark+alerts`,G=`template.html`,on={[G]:new TextEncoder().encode(an)},K={options:{from:W,to:`html5`,standalone:!0,template:G,"html-math-method":`katex`,wrap:`none`,"identifier-prefix":U,sandbox:!0},files:on},sn={options:{from:W,to:`json`,sandbox:!0}},cn=RegExp(`(data:image/[a-z0-9.+-]+;base64,)([A-Za-z0-9+/=]{512,})`,`gi`);function ln(e){let t=`NOTESPAYLOAD`;for(;e.includes(t);)t+=`Z`;let n=new Map,r=[],i=e.replace(cn,(e,i,a)=>{let o=n.get(a);return o===void 0&&(o=r.length,n.set(a,o),r.push(a)),`${i}${t}${o}X`}),a=RegExp(`${t}(\\d+)X`,`g`);return{text:i,count:r.length,restore:e=>r.length===0?e:e.replace(a,(e,t)=>r[Number(t)]??e)}}async function un(e,t,n){let r=m(ln(t).text),{stdout:i}=await e({...sn,input:r,...n===void 0?{}:{purpose:n}});return te(i)}var dn=/(?:<!--L\d+-->\s*)*<!--L(\d+)-->\s*(<([a-zA-Z][\w:-]*)([^<>]*)>)?/g;function fn(e){return e.includes(`<!--L`)?e.replace(dn,(e,t,n,r,i)=>n===void 0?``:/\sdata-source-line=/i.test(i)?n:`<${r} data-source-line="${t}"${i}>`):e}async function pn(e,t,n={}){let r=ln(t),i=n.sourceLines===!0?m(r.text):r.text,{stdout:a}=await e({...K,input:i,...n.purpose===void 0?{}:{purpose:n.purpose}}),o=r.restore(a);return n.sourceLines===!0?fn(o):o}function q(e){let t=[],n=0,r=e=>{for(let i of e){let e=p(i);if(e!==void 0)n=e;else if(i.t===`Header`){let[e,[r],a]=i.c;e>=1&&e<=6&&t.push({level:e,id:`${U}${r}`,text:ee(a),line:n})}else r(ne(i))}};return r(e.blocks),t}function J(e){let t=[],n=[];for(let r of e){for(;n.length>0&&n[n.length-1].entry.level>=r.level;)n.pop();let e={entry:r,children:[]};(n.length>0?n[n.length-1].children:t).push(e),n.push(e)}return t}function mn(e,t){let n=-1;for(let[r,i]of e.entries()){if(i.line>t)break;n=r}return n}var hn={ADD_ATTR:[`target`],ADD_TAGS:[`semantics`,`annotation`],FORBID_TAGS:[`style`,`form`,`iframe`,`object`,`embed`]},gn=At(window);function _n(e){return e.replace(/[\u0000-\u0020\u007f-\u009f]/g,``).toLowerCase()}function vn(e){return e.tagName.toLowerCase()===`img`&&_n(e.getAttribute(`src`)??``).startsWith(`data:image/svg`)}var yn=[`href`,`xlink:href`,`src`,`poster`,`action`,`formaction`,`data`];function bn(e){let t=e.tagName.toLowerCase();for(let n of yn){let r=e.getAttribute(n);if(r===null)continue;let i=_n(r),a=/^(?:javascript|vbscript|file):/.test(i),o=t===`img`&&n===`src`&&i.startsWith(`data:image/`);(a||i.startsWith(`data:`)&&!o)&&e.removeAttribute(n)}}function xn(e){let t=e.getAttribute(`id`);t!==null&&!t.startsWith(`user-content-`)?e.setAttribute(`id`,`${U}${t}`):t===null&&e.tagName.toLowerCase()===`a`&&e.hasAttribute(`name`)&&e.setAttribute(`id`,`${U}${e.getAttribute(`name`)}`)}function Sn(e){let t=e.getAttribute(`href`);if(t===null)e.removeAttribute(`target`),e.removeAttribute(`rel`);else if(t.startsWith(`#`)){let n=t.slice(1);try{n=decodeURIComponent(n)}catch{}n=n.toLowerCase(),n&&!n.startsWith(`user-content-`)&&e.setAttribute(`href`,`#${U}${n}`),e.removeAttribute(`target`),e.removeAttribute(`rel`)}else e.setAttribute(`target`,`_blank`),e.setAttribute(`rel`,`noopener noreferrer`)}function Cn(e){if(e.getAttribute(`type`)?.toLowerCase()!==`checkbox`)e.remove();else{for(let t of e.getAttributeNames())t!==`type`&&t!==`checked`&&t!==`class`&&e.removeAttribute(t);e.setAttribute(`disabled`,``)}}var wn=!1;function Y(){wn||(wn=!0,gn.addHook(`afterSanitizeAttributes`,e=>{if(vn(e))e.remove();else switch(bn(e),xn(e),e.tagName.toLowerCase()){case`a`:Sn(e);break;case`input`:Cn(e)}}))}function X(e){return Y(),gn.sanitize(e,hn)}var Tn=`/*
 * Design tokens. Every colour is a CSS custom property defined once with light-dark(), so Theme
 * (System / Light / Dark) only has to set \`color-scheme\` (SPEC §6.3):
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
     value, so that switching modes never moves the text sideways (SPEC §18.2). */
  --note-column: 54rem;
  /* The docked Outline (SPEC §18.2). */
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

  /* Suggestions and Comments in Edit Mode (SPEC §19.7.3) */
  --critic-add: light-dark(#116329, #7ee787);
  --critic-del: light-dark(#a40e26, #ffa198);
  --critic-comment-bg: light-dark(#eaeef2, #212830);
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
`,En=`/*
 * Code colours (SPEC §19.5.4). Pandoc's own highlighter marks each token with a short class, and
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
`,Dn=`/* The page around the content of an exported .html file. */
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
   colours, on a white card, whichever theme the page is in (SPEC §5.4). */
.markdown-body .mermaid-diagram {
  padding: 12px;
  border-radius: var(--radius);
  background: #ffffff;
}
`,On=`/*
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

/* Alerts (SPEC §6.4, §19.5.4): Pandoc writes \`<div class="note alert"><div class="title"><p>Note</p></div>…\`.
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

/* The Title Block (SPEC §19.5.7): the metadata's title, subtitle, authors, date and abstract. */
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

/* Captions (SPEC §19.5.8): a figure's and a table's. */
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
`;function kn(e){let t=[],n=0,r=0;for(let[i,a]of[...e].entries())a===`(`?n++:a===`)`?n--:a===`,`&&n===0&&(t.push(e.slice(r,i).trim()),r=i+1);return t.push(e.slice(r).trim()),t}function An(e){let t=new Map,n=e.replace(/\/\*[\s\S]*?\*\//g,``);for(let[,e,r]of n.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)){if(!e||!r)continue;let n=r.trim().replace(/\s+/g,` `),i=/^light-dark\(([\s\S]*)\)$/.exec(n),[a,o]=i?.[1]?kn(i[1]):[n,n];a&&o&&t.set(e,{light:a,dark:o})}return t}function jn(e,t){let n=new Set,r=e=>{for(let[,i]of e.matchAll(/var\(\s*(--[\w-]+)/g))if(i&&!n.has(i)&&t.has(i)){n.add(i);let e=t.get(i);e&&r(`${e.light} ${e.dark}`)}};return r(e),n}function Mn(e,t){let n=[],r=[];for(let[i,a]of e)(!t||t.has(i))&&(n.push(`${i}:${a.light}`),a.dark!==a.light&&r.push(`${i}:${a.dark}`));return[`:root{color-scheme:light dark;${n.join(`;`)}}`,`@media (prefers-color-scheme:dark){:root{${r.join(`;`)}}}`].join(`
`)}var Nn=`script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; img-src data: https: http:; font-src data:`,Pn=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),Z;function Fn(){return Z??=(()=>{let e=An(Tn);return`${Mn(e,jn(`${On}\n${En}\n${Dn}`,e))}\n${Dn}\n${On}\n${En}`})()}function In({title:e,body:t,extraCss:n}){return`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${Nn}">
<meta name="referrer" content="no-referrer">
<title>${Pn(e)}</title>
<style>
${Fn()}${n?`\n${n}`:``}
</style>
</head>
<body>
<article class="markdown-body">
${t}
</article>
</body>
</html>
`}var Ln=e({analyseNote:()=>Bn,buildStandaloneHtml:()=>In,currentEntry:()=>mn,diagramAlt:()=>i,diagramInfo:()=>s,ensureMath:()=>rn,exportCss:()=>Fn,hasDiagrams:()=>en,isMathReady:()=>r,maskMath:()=>n,mathParses:()=>a,nestOutline:()=>J,pandocState:()=>zt,readingTime:()=>f,renderComplete:()=>zn,renderDiagrams:()=>H,renderForComparison:()=>Vn,renderHtml:()=>Rn,resetPandoc:()=>F,sanitizeHtml:()=>X,subscribePandoc:()=>Bt,wordsLabel:()=>d});async function Rn(e,n={}){let r=await pn(n.convert??Lt,e,{sourceLines:n.sourceLines===!0,...n.purpose===void 0?{}:{purpose:n.purpose}});return o(r)&&await rn(),X(t(r))}async function zn(e,t={}){let n=await Rn(e,t),r=/class="math math-(?:inline|block)/.test(n);if(en(n)){let e=document.createElement(`template`);e.innerHTML=n,await H(e.content,t.theme??`light`),n=e.innerHTML}return{html:n,hasMath:r}}var Q;function Bn(e,t={}){let n=t.convert??Lt;if(Q?.convert===n&&Q.markdown===e)return Q.analysis;let r=un(n,e,t.purpose).then(e=>({outline:q(e),count:h(e)})),i={convert:n,markdown:e,analysis:r};return Q=i,r.catch(()=>{Q===i&&(Q=void 0)}),r}function Vn(e,t={}){return pn(t.convert??Lt,e,{...t.purpose===void 0?{}:{purpose:t.purpose}})}export{Bn as analyseNote,In as buildStandaloneHtml,mn as currentEntry,i as diagramAlt,s as diagramInfo,rn as ensureMath,Fn as exportCss,en as hasDiagrams,r as isMathReady,n as maskMath,a as mathParses,At as n,J as nestOutline,zt as pandocState,f as readingTime,zn as renderComplete,H as renderDiagrams,Vn as renderForComparison,Rn as renderHtml,F as resetPandoc,X as sanitizeHtml,Bt as subscribePandoc,Ln as t,d as wordsLabel};