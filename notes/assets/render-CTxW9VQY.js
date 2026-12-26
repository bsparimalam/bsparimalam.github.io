const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./mermaid.core-DgUUN46H.js","./rolldown-runtime-9C0vUP4u.js","./index-N6mR_gKA.js","./index-BancB2bu.css","./katex-D7-2Z0rE.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-9C0vUP4u.js";import{convert as t,pandocState as n,resetPandoc as r,subscribePandoc as i}from"./instance-CEfDayVg.js";import{Ft as a,It as o,Pt as s,_r as c,br as l,fr as u,gr as d,hr as f,mr as p,n as ee,pr as te,t as ne,yr as m}from"./index-N6mR_gKA.js";import{a as h,n as re,r as ie,t as g}from"./payloads-I6as2PrP.js";import{a as ae,c as oe,i as _,o as v,r as se,s as ce,t as le}from"./wordCount-BcUXVaz2.js";function y(e,t){this.v=e,this.k=t}function b(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function ue(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function de(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function fe(e,t){return ue(e,t)||pe(e,t)||de()}function pe(e,t){if(e){if(typeof e==`string`)return b(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?b(e,t):void 0}}function x(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof y;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}x.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},x.prototype.next=function(e){return this._invoke(`next`,e)},x.prototype.throw=function(e){return this._invoke(`throw`,e)},x.prototype.return=function(e){return this._invoke(`return`,e)};var me=Object.entries,he=Object.keys,ge=Object.setPrototypeOf,_e=Object.isFrozen,ve=Object.getPrototypeOf,ye=Object.getOwnPropertyDescriptor,S=Object.freeze,C=Object.seal,w=Object.create,be=typeof Reflect<`u`&&Reflect,xe=be.apply,Se=be.construct;S||=function(e){return e},C||=function(e){return e},xe||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},Se||=function(e){return new e(...[...arguments].slice(1))};var T=j(Array.prototype.forEach),Ce=j(Array.prototype.lastIndexOf),we=j(Array.prototype.pop),Te=j(Array.prototype.push),Ee=j(Array.prototype.slice),De=j(Array.prototype.splice),Oe=Array.isArray,ke=Ke(Set),Ae=j(Set.prototype.add),je=j(Set.prototype.has),Me=j(Set.prototype.delete),Ne=Ke(Map),Pe=j(Map.prototype.get),Fe=j(Map.prototype.set),E=j(String.prototype.toLowerCase),Ie=j(String.prototype.toString),Le=j(String.prototype.match),Re=j(String.prototype.replace),ze=j(String.prototype.indexOf),Be=j(String.prototype.trim),Ve=j(Number.prototype.toString),D=j(Boolean.prototype.toString),He=typeof BigInt>`u`?null:j(BigInt.prototype.toString),Ue=typeof Symbol>`u`?null:j(Symbol.prototype.toString),O=j(Object.prototype.hasOwnProperty),We=j(Object.prototype.toString),Ge=RegExp.prototype.test,k=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),xe(Ge,e,[t])},A=Ke(TypeError);function j(e){return function(t){var n=[...arguments].slice(1);return xe(e,t,n)}}function Ke(e){return function(){return Se(e,[...arguments])}}function M(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:E;if(ge&&ge(e,null),!Oe(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(_e(t)||(t[r]=e),i=e)}e[i]=!0}return e}function qe(e){for(let t=0;t<e.length;t++)O(e,t)||(e[t]=null);return e}function Je(e){let t=w(null);for(let r of me(e)){var n=fe(r,2);let i=n[0],a=n[1];O(e,i)&&(t[i]=Oe(a)?qe(a):a&&typeof a==`object`&&a.constructor===Object?Je(a):a)}return t}function Ye(e){let t=w(null),n=he(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function Xe(e){switch(typeof e){case`string`:return e;case`number`:return Ve(e);case`boolean`:return D(e);case`bigint`:return He?He(e):`0`;case`symbol`:return Ue?Ue(e):`Symbol()`;case`undefined`:return We(e);case`function`:case`object`:{if(e===null)return We(e);let t=e,n=N(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:We(e)}return We(e)}default:return We(e)}}function N(e,t){for(;e!==null;){let n=ye(e,t);if(n){if(n.get)return j(n.get);if(typeof n.value==`function`)return j(n.value)}e=ve(e)}function n(){return null}return n}function Ze(e,t){for(;e!==null;){let n=ye(e,t);if(n)return n.get?j(n.get):null;e=ve(e)}return null}function Qe(e){if(!e)return!1;try{return k(e,``),!0}catch{return!1}}var $e=S(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),et=S(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),tt=S([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),nt=S([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),rt=S(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),it=S([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),at=S([`#text`]),ot=S(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),st=S(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),ct=S(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),lt=S([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),ut=C(/{{[\w\W]*|^[\w\W]*}}/g),dt=C(/<%[\w\W]*|^[\w\W]*%>/g),ft=C(/\${[\w\W]*/g),pt=C(/{{|}}|\${|<%|%>/),mt=C(/[^\t\n\f\r ]/),ht=C(/\u0000/g),gt=C(/^data-[\-\w.\u00B7-\uFFFF]+$/),_t=C(/^aria-[\-\w]+$/),vt=C(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),yt=C(/^(?:\w+script|data):/i),bt=C(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),xt=C(/^html$/i),St=C(/^[a-z][.\w]*(-[.\w]+)+$/i),Ct=C(/<[/\w!]/g),wt=C(/<[/\w]/g),Tt=C(/<[/\w]|^-?>|--!?>|<!-$/g),Et=C(/<\/no(script|embed|frames)/i),Dt=C(/\/>/i),Ot=C(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),kt=C(/^[\r\n\t ]+/),P={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},At=S(M({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),jt=S(M({},[`textarea`,`title`])),Mt=S(M({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),Nt=function(){return typeof window>`u`?null:window},Pt=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},Ft=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},F=function(e,t,n,r){return O(e,t)&&Oe(e[t])?M(r.base?Ye(r.base):{},e[t],r.transform):n},It=function(e,t,n){let r=O(e,t)?e[t]:void 0;return r&&typeof r==`object`?Je(r):n};function Lt(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Nt(),t=e=>Lt(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==P.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=N(f,`remove`),ee=N(f,`removeChild`),te=N(f,`removeAttributeNode`),ne=N(f,`nextSibling`),m=N(f,`childNodes`),h=N(f,`parentNode`),re=N(f,`shadowRoot`),ie=N(f,`attributes`),g=o&&o.prototype?N(o.prototype,`nodeType`):null,ae=o&&o.prototype?N(o.prototype,`nodeName`):null,oe=o&&o.prototype?N(o.prototype,`ownerDocument`):null,_=function(e){return g?g(e):e.nodeType},v=function(e){return ae?ae(e):e.nodeName},se=Ze(f,`namespaceURI`),ce=function(e){return se?se(e):e.namespaceURI},le=function(e){return _(e)===P.element?ie(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let y,b=``,ue,de=!1,fe=0,pe=function(){if(fe>0)throw A(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},x=function(e){pe(),fe++;try{return y.createHTML(e)}finally{fe--}},he=function(e){return y&&Zt?x(e):e},ge=function(e){pe(),fe++;try{return y.createScriptURL(e)}finally{fe--}},_e=function(){return de||=(ue=Pt(d,i),!0),ue},ve=n,ye=ve.implementation,be=ve.createNodeIterator,xe=ve.createDocumentFragment,Se=ve.getElementsByTagName,Ve=r.importNode,D=Ft();t.isSupported=typeof me==`function`&&typeof h==`function`&&ye&&ye.createHTMLDocument!==void 0;let He=ut,Ue=dt,We=ft,Ge=gt,j=_t,Ke=yt,qe=bt,Rt=St,zt=vt,I=null,Bt=M({},[...$e,...et,...tt,...rt,...at]),L=null,Vt=M({},[...ot,...st,...ct,...lt]),R=null,z=null,Ht=null,B=Object.seal(w(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Ut=!0,Wt=!0,Gt=!1,Kt=!0,V=!1,H=!0,U=!1,qt=!1,W=null,Jt=null,Yt=!1,G=!1,Xt=!1,Zt=!1,Qt=!0,$t=!1,en=`user-content-`,tn=!0,nn=!1,K=null,q=null,rn=!1,J=null,an=M({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),on=null,sn=M({},[`audio`,`video`,`img`,`source`,`image`,`track`]),cn=null,ln=M({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),un=`http://www.w3.org/1998/Math/MathML`,dn=`http://www.w3.org/2000/svg`,Y=`http://www.w3.org/1999/xhtml`,fn=Y,pn=!1,mn=null,hn=M({},[un,dn,Y],Ie),gn=S(M({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),_n=null,vn=S(M({},[`annotation-xml`])),yn=null,bn=S(w(null)),xn=M({},[`title`,`style`,`font`,`a`,`script`]),Sn=null,Cn=[`application/xhtml+xml`,`text/html`],X=null,wn=null,Tn=null,En=n.createElement(`form`),Dn=function(e){return e instanceof RegExp||e instanceof Function},On=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Je(e),Sn=Cn.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,X=Sn===`application/xhtml+xml`?Ie:E,I=F(e,`ALLOWED_TAGS`,Bt,{transform:X}),L=F(e,`ALLOWED_ATTR`,Vt,{transform:X}),mn=F(e,`ALLOWED_NAMESPACES`,hn,{transform:Ie}),cn=F(e,`ADD_URI_SAFE_ATTR`,ln,{transform:X,base:ln}),on=F(e,`ADD_DATA_URI_TAGS`,sn,{transform:X,base:sn}),J=F(e,`FORBID_CONTENTS`,an,{transform:X}),z=F(e,`FORBID_TAGS`,w(null),{transform:X}),Ht=F(e,`FORBID_ATTR`,w(null),{transform:X}),rn=O(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Je(e.USE_PROFILES):e.USE_PROFILES:!1,Ut=e.ALLOW_ARIA_ATTR!==!1,Wt=e.ALLOW_DATA_ATTR!==!1,Gt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Kt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,V=e.SAFE_FOR_TEMPLATES||!1,H=e.SAFE_FOR_XML!==!1,U=e.WHOLE_DOCUMENT||!1,G=e.RETURN_DOM||!1,Xt=e.RETURN_DOM_FRAGMENT||!1,Zt=e.RETURN_TRUSTED_TYPE||!1,Yt=e.FORCE_BODY||!1,Qt=e.SANITIZE_DOM!==!1,$t=e.SANITIZE_NAMED_PROPS||!1,tn=e.KEEP_CONTENT!==!1,nn=e.IN_PLACE||!1,zt=Qe(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:vt,fn=typeof e.NAMESPACE==`string`?e.NAMESPACE:Y,_n=It(e,`MATHML_TEXT_INTEGRATION_POINTS`,gn),yn=It(e,`HTML_INTEGRATION_POINTS`,vn);let t=It(e,`CUSTOM_ELEMENT_HANDLING`,bn);if(R=w(null),O(t,`tagNameCheck`)&&Dn(t.tagNameCheck)&&(R.tagNameCheck=t.tagNameCheck),O(t,`attributeNameCheck`)&&Dn(t.attributeNameCheck)&&(R.attributeNameCheck=t.attributeNameCheck),O(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(R.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),C(R),V&&(Wt=!1),Xt&&(G=!0),rn&&((O(e,`ALLOWED_TAGS`)||O(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),I=M({},at),L=w(null),rn.html===!0&&(M(I,$e),M(L,ot)),rn.svg===!0&&(M(I,et),M(L,st),M(L,lt)),rn.svgFilters===!0&&(M(I,tt),M(L,st),M(L,lt)),rn.mathMl===!0&&(M(I,rt),M(L,ct),M(L,lt))),B.tagCheck=null,B.attributeCheck=null,O(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?B.tagCheck=e.ADD_TAGS:Oe(e.ADD_TAGS)&&(I===Bt&&(I=Ye(I)),M(I,e.ADD_TAGS,X))),O(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?B.attributeCheck=e.ADD_ATTR:Oe(e.ADD_ATTR)&&(L===Vt&&(L=Ye(L)),M(L,e.ADD_ATTR,X))),O(e,`ADD_FORBID_CONTENTS`)&&Oe(e.ADD_FORBID_CONTENTS)&&(J===an&&(J=Ye(J)),M(J,e.ADD_FORBID_CONTENTS,X)),tn&&(I[`#text`]=!0),U&&M(I,[`html`,`head`,`body`]),I.table&&(I.tbody=!0,delete z.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw A(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw A(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=y;y=e.TRUSTED_TYPES_POLICY;try{b=x(``)}catch(e){throw y=t,e}}else e.TRUSTED_TYPES_POLICY===null?(y=void 0,b=``):(y===void 0&&(y=_e()),y&&typeof b==`string`&&(b=x(``)));wn=S(e)},kn=M({},[...et,...tt,...nt]),An=M({},[...rt,...it]),jn=function(e,t,n){return t===Y?e===`svg`:t===un?e===`svg`&&(n===`annotation-xml`||_n[n]):!!kn[e]},Mn=function(e,t,n){return t===Y?e===`math`:t===dn?e===`math`&&yn[n]:!!An[e]},Nn=function(e,t,n){return t===dn&&!yn[n]||t===un&&!_n[n]?!1:!An[e]&&(xn[e]||!kn[e])},Pn=function(e){let t=ce(e),n=E(v(e)),r=h(e),i=fn,a=`template`;return r&&_(r)===P.element&&(i=ce(r),a=E(v(r))),mn[t]?t===dn?jn(n,i,a):t===un?Mn(n,i,a):t===Y?Nn(n,i,a):Sn===`application/xhtml+xml`:!1},Z=function(e){Te(t.removed,{element:e}),Xn(e);try{h(e).removeChild(e)}catch{if(p(e),!h(e))throw A(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Fn=function(e,t,n){try{te(e,t)}catch{try{e.removeAttribute(n)}catch{}}},In=function(e){Bn(e);let t=m(e);t&&T(Ee(t),t=>{try{ee(e,t)}catch{}}),_(e)===P.element&&Rn(e,!1)},Ln=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(Te(t.removed,{attribute:r||null,from:n}),r)Fn(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(G||Xt)try{Z(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Rn=function(e,t){let n=ie(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&L[X(a)])&&Fn(e,i,a)}},zn=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&_(e)===P.element){let t=re(e);sr(t)&&r.push(t)}let i=m(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},Bn=function(e){zn(e,e=>{_(e)===P.element&&Rn(e,!0)})},Vn=function(e){let t=[];return zn(e,e=>{t.push(e)},!0),t},Hn=function(e){let t=null;return u&&T(e,e=>{_(e)===P.element&&X(v(e))===`selectedcontent`&&(t||=new u(()=>void 0),t.observe(e,{childList:!0}))}),t},Un=function(e){T(e.takeRecords(),e=>{T(e.addedNodes,Bn),T(e.removedNodes,Bn)}),e.disconnect()},Wn=function(e,t){let n=ke();T(Vn(e),e=>{_(e)===P.element&&Ae(n,e)}),T(t,e=>{_(e)===P.element&&!je(n,e)&&Rn(e,!0)})},Gn=function(e,n){let r=!1;return T(t.removed,t=>{t.element&&(r||=t.element===e,Bn(t.element))}),Wn(e,n),r},Kn=function(e,t){In(e),Gn(e,t)},qn=function(e,t){let n=K,r=null,i=()=>(r||(r=ke(),T(t,e=>{Ae(r,e)})),r);for(let t=0;;t++){let r=Vn(e),a=[e],o=!1;if(T(r,e=>{_(e)===P.documentFragment?Te(a,e):!o&&!je(n,e)&&(o=je(i(),e))}),!o)return;if(t>=8)throw A(`the tree kept changing during in-place sanitization; refusing to return it`);T(a,(t,n)=>{Jn(t,n>0,e,i())})}},Jn=function(e,t,n,r){let i=Q(e),a;for(;a=i.nextNode();)je(r,a)&&!je(K,a)&&(t&&$(D.uponSanitizeShadowNode,a,null),Cr(a,n))},Yn=function(e){if(!K)return;Ae(K,e);let t=Pe(q,e);if(t!==void 0){if(t>=8)throw A(`the tree kept changing during in-place sanitization; refusing to return it`);Fe(q,e,t+1)}},Xn=function(e){K&&(Me(K,e),Pe(q,e)===void 0&&Fe(q,e,0))},Zn=function(e,t){return H?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Qn=function(e){H&&zn(e,e=>{let t=_(e);if(t===P.processingInstruction||t===P.comment&&k(wt,e.data)){try{p(e)}catch{}return!1}if(t===P.element){let t=e,n=X(v(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&Zn(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},$n=function(e){let t=null,r=null;if(Yt)e=`<remove></remove>`+e;else{let t=Le(e,kt);r=t&&t[0]}Sn===`application/xhtml+xml`&&fn===Y&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=y?x(e):e;if(fn===Y)try{t=new l().parseFromString(i,Sn)}catch{}if(!t||!t.documentElement){t=ye.createDocument(fn,`template`,null);try{t.documentElement.innerHTML=pn?b:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),fn===Y?Se.call(t,U?`html`:`body`)[0]:U?t.documentElement:a},Q=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=oe?oe(e):e.ownerDocument;return be.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},er=function(e){return e=Re(e,He,` `),e=Re(e,Ue,` `),e=Re(e,We,` `)},tr=function(e){ir(e);let t=e.querySelectorAll?.call(e,`template`);t&&T(t,e=>{sr(e.content)&&tr(e.content)})},nr=M({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),rr=function(e){if(Sn===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&T(t,t=>{T(Ee(m(t)),n=>{let r=_(n);if(!(r===P.text?k(mt,n.data):r===P.element&&!nr[E(v(n))]))return;let i=t;for(;i&&E(v(i))!==`table`;)i=i===e?null:h(i);let a=i&&i!==e?h(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},ir=function(e){rr(e),e.normalize();let t=Q(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(k(ht,e)&&(e=Re(e,ht,``),r.data=e),k(pt,e)&&(e=er(e),r.data=e),e&&_(r)===P.text){if(n){let t=n.data;k(pt,t[t.length-1]+e[0])&&(n.data=er(t+e[0]))}n=r}r=t.nextNode()}},ar=function(e){let t=ae?ae(e):null;return typeof t!=`string`||X(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==ie(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==g(e)||e.childNodes!==m(e)},or=function(e){if(!g||typeof e!=`object`||!e)return null;try{let t=g(e);return typeof t==`number`?t:null}catch{return null}},sr=function(e){return or(e)===P.documentFragment},cr=function(e){return or(e)!==null};function $(e,n,r){e.length!==0&&T(e,e=>{e.call(t,n,r,wn)})}let lr=function(e,t){let n=!!Mt[t],r=!!At[t];return!n&&!r&&!jt[t]||ce(e)!==Y?!1:n?e.hasChildNodes():cr(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&k(Ct,e.textContent)},ur=function(e,t,n,r){return!!(H&&n===P.element&&(t!==`body`||h(e)!==r)&&e.hasChildNodes()&&!cr(e.firstElementChild)&&k(Ct,e.textContent)&&k(Ct,e.innerHTML)||H&&n===P.element&&lr(e,t)||n===P.processingInstruction||H&&n===P.comment&&k(Tt,e.data))},dr=function(e,t){return e instanceof RegExp?k(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},fr=function(e,t,n){if(!z[t]&&vr(t)&&dr(R.tagNameCheck,t))return!1;if(tn&&!J[t]&&!J[E(t)]){let t=h(e),r=m(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],ne(e))}}return Z(e),!0},pr=function(e,t,n,r){return e.length===0?t:t===n||t===r?Ye(t):t},mr=function(e,t){return e===t||h(e)!==null?!1:(nn&&Bn(e),Xn(e),!0)},hr=function(e,n){if(Yn(e),$(D.beforeSanitizeElements,e,null),mr(e,n))return!0;if(ar(e))return Z(e),!0;let r=X(v(e)),i=_(e);if(I=pr(D.uponSanitizeElement,I,Bt,W),$(D.uponSanitizeElement,e,{tagName:r,allowedTags:I}),mr(e,n))return!0;if(ur(e,r,i,n))return Z(e),!0;if((z[r]||!(B.tagCheck instanceof Function&&B.tagCheck(r))&&!I[r])&&fr(e,r,n))return!0;if(i===P.element&&!Pn(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&k(Et,e.innerHTML))return Z(e),!0;if(V&&i===P.text){let n=e.textContent,r=er(n);n!==r&&(Te(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(D.afterSanitizeElements,e,null),mr(e,n)},gr=function(e,t,r){if(Ht[t]||Zn(t,e)||Qt&&(t===`id`||t===`name`)&&(r in n||r in En))return!1;let i=L[t]||B.attributeCheck instanceof Function&&B.attributeCheck(t,e);if(Wt&&k(Ge,t)||Ut&&k(j,t))return!0;if(!i)return vr(e)&&dr(R.tagNameCheck,e)&&dr(R.attributeNameCheck,t,e)||t===`is`&&R.allowCustomizedBuiltInElements&&dr(R.tagNameCheck,r);if(cn[t])return!0;let a=Re(r,qe,``);return k(zt,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&ze(r,`data:`)===0&&on[e]||Gt&&!k(Ke,a)?!0:!r},_r=M({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),vr=function(e){return!_r[E(e)]&&k(Rt,e)},yr=function(e,t,n,r){if(y&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return x(r);case`TrustedScriptURL`:return ge(r)}return r},br=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!ar(e)||(Z(e),!1)}catch{return Ln(t,e),!1}},xr=function(e,t){return H&&k(Ot,t)?!0:E(e)===`attributename`&&ze(t,`href`)!==-1},Sr=function(e,n){if($(D.beforeSanitizeAttributes,e,null),mr(e,n))return;let r=le(e);if(!r||ar(e))return;L=pr(D.uponSanitizeAttribute,L,Vt,Jt);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:L,forceKeepAttr:void 0},a=r.length,o=X(v(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=X(s),d=l,f=s===`value`?d:Be(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(D.uponSanitizeAttribute,e,i),f=i.attrValue,$t&&(u===`id`||u===`name`)&&ze(f,en)!==0&&(Ln(s,e,n),f=en+f,p=!0),xr(s,f)?Ln(s,e,n):i.forceKeepAttr||(i.keepAttr?!Kt&&k(Dt,f)?Ln(s,e,n):(V&&(f=er(f)),gr(o,u,f)?(f=yr(o,u,c,f),f!==d&&br(e,s,c,f)&&p&&we(t.removed)):Ln(s,e,n)):Ln(s,e,n))}$(D.afterSanitizeAttributes,e,null),mr(e,n)},Cr=function(e,t){hr(e,t),Sr(e,t),sr(e.content)&&wr(e.content)},wr=function(e){let t=null,n=Q(e);for($(D.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(D.uponSanitizeShadowNode,t,null),Cr(t,e),_(t)===P.element){let e=re(t);sr(e)&&(Tr(e),wr(e))}V&&ir(e),$(D.afterSanitizeShadowDOM,e,null)},Tr=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){wr(e.shadow);continue}let n=e.node,r=_(n)===P.element,i=m(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=ae?ae(n):null;if(typeof e==`string`&&X(e)===`template`){let e=n.content;sr(e)&&t.push({node:e,shadow:null})}}if(r){let e=re(n);sr(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},Er=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(pn=!e,pn&&(e=`<!-->`),typeof e!=`string`&&!cr(e)&&(e=Xe(e),typeof e!=`string`))throw A(`dirty is not a string, aborting`);if(!t.isSupported)return e;qt?(I=W,L=Jt):On(n),Tn=wn,t.removed=[];let c=nn&&typeof e!=`string`&&cr(e),l=[],u=K,d=q;if(c){Qn(e),l=Vn(e);let t=v(e);if(typeof t==`string`){let n=X(t);if(!I[n]||z[n])throw Kn(e,l),A(`root node is forbidden and cannot be sanitized in-place`)}if(ar(e))throw Kn(e,l),A(`root node is clobbered and cannot be sanitized in-place`);K=ke(),q=Ne()}else if(cr(e)){i=$n(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===P.element&&ce(a)===Y;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),Tr(i)}else{if(!G&&!V&&!U&&e.indexOf(`<`)===-1)return he(e);if(i=$n(e),!i)return G?null:Zt?b:``}i&&Yt&&Z(i.firstChild);let f=c?e:i,p=null;try{c&&(p=Hn(l),Tr(e));let t=Q(f);for(;o=t.nextNode();)Cr(o,f);c&&qn(e,l)}catch(t){throw c&&Kn(e,l),t}finally{p&&Un(p),K=u,q=d}if(c){if(Gn(e,l))throw A(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return V&&tr(e),e}if(G){if(V&&tr(i),Xt)for(s=xe.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(L.shadowroot||L.shadowrootmode)&&(s=Ve.call(r,s,!0)),s}V&&ir(i);let ee=U?i.outerHTML:i.innerHTML;return U&&I[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&k(xt,i.ownerDocument.doctype.name)&&(ee=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+ee),he(ee)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=Tn,i=I,a=L,o=t.removed;Tn=null;try{return Er(e,n)}finally{Tn=r,r&&(qt||On(r),I=i,L=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};On(e),qt=!0,W=I,Jt=L},t.clearConfig=function(){wn=null,qt=!1,W=null,Jt=null,y=ue,b=``},t.isValidAttribute=function(e,t,n){wn||On({});let r=X(e),i=X(t);return typeof n==`string`&&(xr(t,n)||!Kt&&k(Dt,n))?!1:gr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&O(D,e)&&Te(D[e],t)},t.removeHook=function(e,t){if(O(D,e)){if(t!==void 0){let n=Ce(D[e],t);return n===-1?void 0:De(D[e],n,1)[0]}return we(D[e])}},t.removeHooks=function(e){O(D,e)&&(D[e]=[])},t.removeAllHooks=function(){D=Ft()},t}var Rt=Lt(),zt=30;function I(){let{scheduler:e}=globalThis;return e?.yield?e.yield():new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(null)})}function Bt({now:e=()=>performance.now(),pause:t=I,budgetMs:n=zt,settle:r,signal:i}={}){let a=e();return{async breathe(){i?.throwIfAborted(),e()-a<n||(r?.(),await t(),i?.throwIfAborted(),a=e())}}}var L=[`secure`,`securityLevel`,`startOnLoad`,`maxTextSize`,`suppressErrorRendering`,`maxEdges`,`themeCSS`,`fontFamily`,`layout`,`htmlLabels`,`theme`,`themeVariables`],Vt=`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;function R(e){return{startOnLoad:!1,securityLevel:`strict`,htmlLabels:!1,layout:`dagre`,deterministicIds:!0,suppressErrorRendering:!0,fontFamily:Vt,theme:e===`dark`?`dark`:`default`,secure:L}}var z;function Ht(){return z??=u(()=>import(`./mermaid.core-DgUUN46H.js`).then(e=>e.default),__vite__mapDeps([0,1,2,3]),import.meta.url).catch(e=>{throw z=void 0,e})}var B=Promise.resolve();function Ut(e){let t=B.then(e,e);return B=t.catch(()=>void 0),t}var Wt=0;function Gt(e){let t=new TextEncoder().encode(e),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}function Kt(e){let t=/<svg\b[^>]*>/.exec(e);if(!t)return;let n=/viewBox="\s*(-?[\d.]+)[\s,]+(-?[\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/.exec(t[0]),r=Number(n?.[3]),i=Number(n?.[4]);if(!n||!(r>0)||!(i>0))return;let a=t[0].replace(/\s(?:width|height|style)="[^"]*"/g,``).replace(/<svg\b/,`<svg width="${Math.ceil(r)}" height="${Math.ceil(i)}"`);return{svg:e.replace(t[0],a),width:Math.ceil(r),height:Math.ceil(i)}}async function V(e,t){let n=o(e);if(n&&s.has(n.keyword))return{kind:`unsupported`};let r=`mermaid-${++Wt}`;return Ut(async()=>{try{let n=await Ht();n.initialize(R(t));let{svg:i}=await n.render(r,e);if(/<foreignObject\b/i.test(i))return{kind:`unsupported`};let o=Kt(i);return o?{kind:`image`,src:`data:image/svg+xml;base64,${Gt(o.svg)}`,width:o.width,height:o.height,alt:a(e)}:{kind:`error`,message:`The diagram has no size.`}}catch(e){return{kind:`error`,message:H(e)}}finally{document.getElementById(r)?.remove(),document.getElementById(`d${r}`)?.remove()}})}function H(e){return(e instanceof Error?e.message:String(e)).trim().split(`
`).slice(0,6).join(`
`)}var U=new Map,qt=60,W=(e,t)=>`${t}\u0000${e}`;async function Jt(e,t){let n=W(e,t),r=U.get(n);if(r)return r;let i=await V(e,t);return i.kind!==`error`&&(U.size>=qt&&U.delete(U.keys().next().value),U.set(n,i)),i}function Yt(e){let t=e.dataset.mermaidSource;if(t!==void 0)return t;let n=e.querySelector(`code`)?.textContent??``;return e.dataset.mermaidSource=n,n}function G(e,t,n,r){let i=document.createElement(`p`);i.className=r,i.textContent=n;let a=document.createElement(`pre`),o=document.createElement(`code`);o.className=`language-mermaid`,o.textContent=t,a.append(o),e.replaceChildren(i,a)}function Xt(e,t,n){if(e.classList.toggle(`mermaid-failed`,n.kind!==`image`),n.kind===`image`){let t=document.createElement(`img`);t.className=`mermaid-diagram`,t.src=n.src,t.width=n.width,t.height=n.height,t.alt=n.alt,e.replaceChildren(t)}else n.kind===`unsupported`?G(e,t,`This diagram type isn't supported`,`mermaid-note`):G(e,t,`Diagram error: ${n.message}`,`mermaid-error`)}function Zt(e){return new Set([...e.querySelectorAll(`pre.mermaid`)].map(en).concat([...e.querySelectorAll(`.mermaid-block`)]))}async function Qt(e,t,n=()=>!0,r=I){for(let i of Zt(e)){if(!n())return;let e=Yt(i);if(e.trim()===``)continue;let a=U.has(W(e,t)),o=await Jt(e,t);if(!n())return;Xt(i,e,o),a||await r()}}function $t(e,t){for(let n of Zt(e)){let e=Yt(n),r=U.get(W(e,t));r&&Xt(n,e,r)}}function en(e){let t=e.parentElement,n=t?.classList.contains(`sourceCode`)?t:e;return n.classList.add(`mermaid-block`),n}function tn(e){return/<pre class="[^"]*\bmermaid\b/.test(e)}var nn;function K(e){l({render(t,n){try{return{html:e.renderToString(t,{displayMode:n,trust:!1,throwOnError:!0,strict:`ignore`,output:`htmlAndMathml`})}}catch(e){return{error:e instanceof Error?e.message:String(e)}}}})}async function q(){if(f())return!0;nn??=(async()=>{try{let[{default:e}]=await Promise.all([u(()=>import(`./katex-xete5n8n.js`),[],import.meta.url),u(()=>Promise.resolve({}),__vite__mapDeps([4]),import.meta.url)]);return e}catch{nn=void 0;return}})();let e=await nn;return e?(K(e),!0):!1}async function rn(e,t,n){let r=ce(g(t).text),{stdout:i}=await e({...ie,input:r,...n===void 0?{}:{purpose:n,priority:`later`}});return v(i)}var J=/(?:<!--L\d+-->\s*)*<!--L(\d+)-->\s*(<([a-zA-Z][\w:-]*)([^<>]*)>)?/g;function an(e){return e.includes(`<!--L`)?e.replace(J,(e,t,n,r,i)=>n===void 0?``:/\sdata-source-line=/i.test(i)?n:`<${r} data-source-line="${t}"${i}>`):e}async function on(e,t,n={}){let{sourceLines:r,firstLine:i,after:a,purpose:o,priority:s,signal:c}=n,l=g(t+(a??``)),u=a===void 0?void 0:t.split(`
`).length,d=r===!0?ce(l.text,i,u):l.text,{stdout:f}=await e({...re,input:d,...o===void 0?{}:{purpose:o},...s===void 0?{}:{priority:s},...c===void 0?{}:{signal:c}}),p=l.restore(f);return n.sourceLines===!0?an(p):p}function sn(e){let t=[],n=0,r=e=>{for(let i of e){let e=ae(i);if(e!==void 0)n=e;else if(i.t===`Header`){let[e,[r],a]=i.c;e>=1&&e<=6&&t.push({level:e,id:`${h}${r}`,text:_(a),line:n})}else r(se(i))}};return r(e.blocks),t}function cn(e){let t=[],n=[];for(let r of e){for(;n.length>0&&n[n.length-1].entry.level>=r.level;)n.pop();let e={entry:r,children:[]};(n.length>0?n[n.length-1].children:t).push(e),n.push(e)}return t}function ln(e,t){let n=-1;for(let[r,i]of e.entries()){if(i.line>t)break;n=r}return n}var un={ADD_ATTR:[`target`],ADD_TAGS:[`semantics`,`annotation`],FORBID_TAGS:[`style`,`form`,`iframe`,`object`,`embed`]},dn=Rt(window);function Y(e){return e.replace(/[\u0000-\u0020\u007f-\u009f]/g,``).toLowerCase()}function fn(e){return e.tagName.toLowerCase()===`img`&&Y(e.getAttribute(`src`)??``).startsWith(`data:image/svg`)}var pn=[`href`,`xlink:href`,`src`,`poster`,`action`,`formaction`,`data`];function mn(e){let t=e.tagName.toLowerCase();for(let n of pn){let r=e.getAttribute(n);if(r===null)continue;let i=Y(r),a=/^(?:javascript|vbscript|file):/.test(i),o=t===`img`&&n===`src`&&i.startsWith(`data:image/`);(a||i.startsWith(`data:`)&&!o)&&e.removeAttribute(n)}}function hn(e){let t=e.getAttribute(`id`);t!==null&&!t.startsWith(`user-content-`)?e.setAttribute(`id`,`${h}${t}`):t===null&&e.tagName.toLowerCase()===`a`&&e.hasAttribute(`name`)&&e.setAttribute(`id`,`${h}${e.getAttribute(`name`)}`)}function gn(e){let t=e.getAttribute(`href`);if(t===null)e.removeAttribute(`target`),e.removeAttribute(`rel`);else if(t.startsWith(`#`)){let n=t.slice(1);try{n=decodeURIComponent(n)}catch{}n=n.toLowerCase(),n&&!n.startsWith(`user-content-`)&&e.setAttribute(`href`,`#${h}${n}`),e.removeAttribute(`target`),e.removeAttribute(`rel`)}else e.setAttribute(`target`,`_blank`),e.setAttribute(`rel`,`noopener noreferrer`)}function _n(e){if(e.getAttribute(`type`)?.toLowerCase()!==`checkbox`)e.remove();else{for(let t of e.getAttributeNames())t!==`type`&&t!==`checked`&&t!==`class`&&e.removeAttribute(t);e.setAttribute(`disabled`,``)}}function vn(e){if(fn(e))e.remove();else switch(mn(e),hn(e),e.tagName.toLowerCase()){case`a`:gn(e);break;case`input`:_n(e)}}var yn=!1;function bn(e){return yn||(yn=!0,dn.addHook(`afterSanitizeAttributes`,vn)),dn.sanitize(e,un)}var xn;function Sn(e){xn||(xn=Rt(window),xn.addHook(`afterSanitizeAttributes`,vn),xn.setConfig({...un,IN_PLACE:!0})),xn.sanitize(e)}var Cn;function X(e){return Cn||(Cn=Rt(window),Cn.addHook(`afterSanitizeAttributes`,e=>{mn(e),e.tagName.toLowerCase()===`a`&&gn(e)})),Cn.sanitize(e,{ADD_ATTR:[`target`],FORBID_TAGS:[`form`,`input`,`iframe`,`object`,`embed`],FORCE_BODY:!0})}async function wn(e,t){for(let n of e.querySelectorAll(`span.math`)){let e=n.getAttribute(`class`);(e===`math inline`||e===`math display`)&&n.attributes.length===1&&[...n.childNodes].every(e=>e.nodeType===Node.TEXT_NODE)&&(n.outerHTML=te(n.textContent??``,e===`math display`),await t.breathe())}}var Tn=64,En=()=>document.implementation.createHTMLDocument(``).createElement(`div`);async function Dn(e,t,n){let r=new DOMParser().parseFromString(t,`text/html`).body,i=En(),a=0;for(let t=r.firstChild;t!==null;t=r.firstChild)++a%Tn===0&&(i=En()),i.append(t),t.nodeType!==Node.TEXT_NODE&&(await wn(i,n),Sn(i)),e.append(...i.childNodes),await n.breathe()}var On=`/*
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
`,kn=`/*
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
`,An=`/* The page around the content of an exported .html file. */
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
`,jn=`/*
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
`;function Mn(e){let t=[],n=0,r=0;for(let[i,a]of[...e].entries())a===`(`?n++:a===`)`?n--:a===`,`&&n===0&&(t.push(e.slice(r,i).trim()),r=i+1);return t.push(e.slice(r).trim()),t}function Nn(e){let t=new Map,n=e.replace(/\/\*[\s\S]*?\*\//g,``);for(let[,e,r]of n.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)){if(!e||!r)continue;let n=r.trim().replace(/\s+/g,` `),i=/^light-dark\(([\s\S]*)\)$/.exec(n),[a,o]=i?.[1]?Mn(i[1]):[n,n];a&&o&&t.set(e,{light:a,dark:o})}return t}function Pn(e,t){let n=new Set,r=e=>{for(let[,i]of e.matchAll(/var\(\s*(--[\w-]+)/g))if(i&&!n.has(i)&&t.has(i)){n.add(i);let e=t.get(i);e&&r(`${e.light} ${e.dark}`)}};return r(e),n}function Z(e,t){let n=[],r=[];for(let[i,a]of e)(!t||t.has(i))&&(n.push(`${i}:${a.light}`),a.dark!==a.light&&r.push(`${i}:${a.dark}`));return[`:root{color-scheme:light dark;${n.join(`;`)}}`,`@media (prefers-color-scheme:dark){:root{${r.join(`;`)}}}`].join(`
`)}var Fn=`script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; img-src data: https: http:; font-src data:`,In=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),Ln;function Rn(){return Ln??=(()=>{let e=Nn(On);return`${Z(e,Pn(`${jn}\n${kn}\n${An}`,e))}\n${An}\n${jn}\n${kn}`})()}function zn({title:e,body:t,extraCss:n}){return`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${Fn}">
<meta name="referrer" content="no-referrer">
<title>${In(e)}</title>
<style>
${Rn()}${n?`\n${n}`:``}
</style>
</head>
<body>
<article class="markdown-body">
${t}
</article>
</body>
</html>
`}var Bn=150,Vn=.009,Hn=1e4,Un=.9;function Wn(){let e=Vn,t=!1;return{fraction(t,n){let r=Bn+t*e;return n<=r?Un*Math.max(n,0)/r:Un+.08999999999999997*(1-r/n)},record(n,r){if(n<Hn)return;let i=Math.max(r-Bn,0)/n;e=t?(e+i)/2:i,t=!0}}}var Gn=1e5,Kn=3e4,qn=/^ {0,3}\[(?!\^)[^\]\n]+\]:[ \t]*\S/;function Jn(e,t){let n=g(e).text;if(n.length<=1e5)return;let r=[0];for(let e of n.split(`
`))r.push(r[r.length-1]+e.length+1);let i=r.length-1,a=Math.min(Math.max(t,1),i),o=r[a-1],s=oe(n).filter(e=>e.top).map(e=>e.line),c=1;for(let e of s){if(r[e-1]>o-7500)break;c=e}let l=Math.max(r[c-1]+Kn,o+Kn/2),u=s.find(e=>e>a&&r[e-1]>=l)??i+1;if(r[u-1]-r[c-1]>n.length/2)return;let d=e.split(`
`),f=d.slice(c-1,u-1).join(`
`),p=[...d.slice(0,c-1),...d.slice(u-1)].filter(e=>qn.test(e));return{text:c===1?f:`\n${f}`,firstLine:c===1?1:c-1,after:p.length===0?``:`\n\n${p.join(`
`)}\n`}}var Yn=e({LARGE_NOTE_CHARS:()=>Gn,analyseNote:()=>er,buildPage:()=>Qn,buildStandaloneHtml:()=>zn,convertForPage:()=>Zn,createRenderEstimate:()=>Wn,createSlicer:()=>Bt,currentEntry:()=>ln,diagramAlt:()=>a,diagramInfo:()=>o,drawCachedDiagrams:()=>$t,ensureMath:()=>q,exportCss:()=>Rn,firstPart:()=>Jn,hasDiagrams:()=>tn,isMathReady:()=>f,maskMath:()=>d,mathParses:()=>c,nestOutline:()=>cn,pandocState:()=>n,readingTime:()=>ne,renderComplete:()=>$n,renderDiagram:()=>V,renderDiagrams:()=>Qt,renderForComparison:()=>tr,renderHtml:()=>Xn,resetPandoc:()=>r,sanitizeHtml:()=>bn,sanitizeSearchSuggestions:()=>X,subscribePandoc:()=>i,swapPayloads:()=>g,wordsLabel:()=>ee});async function Xn(e,n={}){let r=await on(n.convert??t,e,{sourceLines:n.sourceLines===!0,...n.purpose===void 0?{}:{purpose:n.purpose}});return p(r)&&await q(),bn(m(r))}function Zn(e,n={},r=t){return on(r,e,{...n,sourceLines:!0})}async function Qn(e,t,n){let r=!p(t)||await q();return await Dn(e,t,n),r}async function $n(e,t={}){let n=await Xn(e,t),r=/class="math math-(?:inline|block)/.test(n);if(tn(n)){let e=document.createElement(`template`);e.innerHTML=n,await Qt(e.content,t.theme??`light`),n=e.innerHTML}return{html:n,hasMath:r}}var Q;function er(e,n={}){let r=n.convert??t;if(Q?.convert===r&&Q.markdown===e)return Q.analysis;let i=rn(r,e,n.purpose).then(e=>({outline:sn(e),count:le(e)})),a={convert:r,markdown:e,analysis:i};return Q=a,i.catch(()=>{Q===a&&(Q=void 0)}),i}function tr(e,n={}){return on(n.convert??t,e,{...n.purpose===void 0?{}:{purpose:n.purpose}})}export{Gn as LARGE_NOTE_CHARS,er as analyseNote,Qn as buildPage,zn as buildStandaloneHtml,Zn as convertForPage,Wn as createRenderEstimate,Bt as createSlicer,ln as currentEntry,a as diagramAlt,o as diagramInfo,$t as drawCachedDiagrams,q as ensureMath,Rn as exportCss,Jn as firstPart,tn as hasDiagrams,f as isMathReady,d as maskMath,c as mathParses,Rt as n,cn as nestOutline,n as pandocState,ne as readingTime,$n as renderComplete,V as renderDiagram,Qt as renderDiagrams,tr as renderForComparison,Xn as renderHtml,r as resetPandoc,bn as sanitizeHtml,X as sanitizeSearchSuggestions,i as subscribePandoc,g as swapPayloads,Yn as t,ee as wordsLabel};