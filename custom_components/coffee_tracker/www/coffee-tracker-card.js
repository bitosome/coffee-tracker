/* Coffee Tracker 0.6.0 | MIT | Space Hub design tokens: see THIRD_PARTY_NOTICES.md */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let o=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=a.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&a.set(i,e))}return e}toString(){return this.cssText}};const r=e=>new o("string"==typeof e?e:e+"",void 0,i),n=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,i,a)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[a+1],e[0]);return new o(a,e,i)},s=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return r(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:f}=Object,m=globalThis,u=m.trustedTypes,g=u?u.emptyScript:"",y=m.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},x=(e,t)=>!l(e,t),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(e,i,t);void 0!==a&&c(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){const{get:a,set:o}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:a,set(t){const r=a?.call(this);o?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=f(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(s(e))}else void 0!==e&&t.push(s(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(t)i.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of a){const a=document.createElement("style"),o=e.litNonce;void 0!==o&&a.setAttribute("nonce",o),a.textContent=t.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(void 0!==a&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(a):this.setAttribute(a,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,a=i._$Eh.get(e);if(void 0!==a&&this._$Em!==a){const e=i.getPropertyOptions(a),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=a;const r=o.fromAttribute(t,e.type);this[a]=r??this._$Ej?.get(a)??r,this._$Em=null}}requestUpdate(e,t,i,a=!1,o){if(void 0!==e){const r=this.constructor;if(!1===a&&(o=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??x)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:o},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==o||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===a&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,a=this[t];!0!==e||this._$AL.has(t)||void 0===a||this.C(t,void 0,i,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[v("elementProperties")]=new Map,$[v("finalized")]=new Map,y?.({ReactiveElement:$}),(m.reactiveElementVersions??=[]).push("2.1.2");const _=globalThis,k=e=>e,A=_.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+S,T=`<${z}>`,R=document,N=()=>R.createComment(""),U=e=>null===e||"object"!=typeof e&&"function"!=typeof e,P=Array.isArray,M="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,q=/>/g,L=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,B=/"/g,D=/^(?:script|style|textarea|title)$/i,F=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),I=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),W=new WeakMap,Y=R.createTreeWalker(R,129);function V(e,t){if(!P(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const X=(e,t)=>{const i=e.length-1,a=[];let o,r=2===t?"<svg>":3===t?"<math>":"",n=H;for(let t=0;t<i;t++){const i=e[t];let s,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===H?"!--"===l[1]?n=O:void 0!==l[1]?n=q:void 0!==l[2]?(D.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=L):void 0!==l[3]&&(n=L):n===L?">"===l[0]?(n=o??H,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,s=l[1],n=void 0===l[3]?L:'"'===l[3]?B:j):n===B||n===j?n=L:n===O||n===q?n=H:(n=L,o=void 0);const h=n===L&&e[t+1].startsWith("/>")?" ":"";r+=n===H?i+T:c>=0?(a.push(s),i.slice(0,c)+E+i.slice(c)+S+h):i+S+(-2===c?t:h)}return[V(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),a]};class Z{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let o=0,r=0;const n=e.length-1,s=this.parts,[l,c]=X(e,t);if(this.el=Z.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(a=Y.nextNode())&&s.length<n;){if(1===a.nodeType){if(a.hasAttributes())for(const e of a.getAttributeNames())if(e.endsWith(E)){const t=c[r++],i=a.getAttribute(e).split(S),n=/([.?@])?(.*)/.exec(t);s.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?te:"?"===n[1]?ie:"@"===n[1]?ae:ee}),a.removeAttribute(e)}else e.startsWith(S)&&(s.push({type:6,index:o}),a.removeAttribute(e));if(D.test(a.tagName)){const e=a.textContent.split(S),t=e.length-1;if(t>0){a.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)a.append(e[i],N()),Y.nextNode(),s.push({type:2,index:++o});a.append(e[t],N())}}}else if(8===a.nodeType)if(a.data===z)s.push({type:2,index:o});else{let e=-1;for(;-1!==(e=a.data.indexOf(S,e+1));)s.push({type:7,index:o}),e+=S.length-1}o++}}static createElement(e,t){const i=R.createElement("template");return i.innerHTML=e,i}}function K(e,t,i=e,a){if(t===I)return t;let o=void 0!==a?i._$Co?.[a]:i._$Cl;const r=U(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(e),o._$AT(e,i,a)),void 0!==a?(i._$Co??=[])[a]=o:i._$Cl=o),void 0!==o&&(t=K(e,o._$AS(e,t.values),o,a)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??R).importNode(t,!0);Y.currentNode=a;let o=Y.nextNode(),r=0,n=0,s=i[0];for(;void 0!==s;){if(r===s.index){let t;2===s.type?t=new Q(o,o.nextSibling,this,e):1===s.type?t=new s.ctor(o,s.name,s.strings,this,e):6===s.type&&(t=new oe(o,this,e)),this._$AV.push(t),s=i[++n]}r!==s?.index&&(o=Y.nextNode(),r++)}return Y.currentNode=R,a}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=K(this,e,t),U(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==I&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>P(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&U(this._$AH)?this._$AA.nextSibling.data=e:this.T(R.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,a="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{const e=new J(a,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=W.get(e.strings);return void 0===t&&W.set(e.strings,t=new Z(e)),t}k(e){P(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,a=0;for(const o of e)a===t.length?t.push(i=new Q(this.O(N()),this.O(N()),this,this.options)):i=t[a],i._$AI(o),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,o){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(e,t=this,i,a){const o=this.strings;let r=!1;if(void 0===o)e=K(this,e,t,0),r=!U(e)||e!==this._$AH&&e!==I,r&&(this._$AH=e);else{const a=e;let n,s;for(e=o[0],n=0;n<o.length-1;n++)s=K(this,a[i+n],t,n),s===I&&(s=this._$AH[n]),r||=!U(s)||s!==this._$AH[n],s===G?e=G:e!==G&&(e+=(s??"")+o[n+1]),this._$AH[n]=s}r&&!a&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class ae extends ee{constructor(e,t,i,a,o){super(e,t,i,a,o),this.type=5}_$AI(e,t=this){if((e=K(this,e,t,0)??G)===I)return;const i=this._$AH,a=e===G&&i!==G||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==G&&(i===G||a);a&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){K(this,e)}}const re=_.litHtmlPolyfillSupport;re?.(Z,Q),(_.litHtmlVersions??=[]).push("3.3.3");const ne=globalThis;let se=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const a=i?.renderBefore??t;let o=a._$litPart$;if(void 0===o){const e=i?.renderBefore??null;a._$litPart$=o=new Q(t.insertBefore(N(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};se._$litElement$=!0,se.finalized=!0,ne.litElementHydrateSupport?.({LitElement:se});const le=ne.litElementPolyfillSupport;le?.({LitElement:se}),(ne.litElementVersions??=[]).push("4.2.2");const ce=n`
  ${r("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,de={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo",search:"mdi:magnify"};function he(e){return F`<ha-icon .icon=${de[e]} aria-hidden="true"></ha-icon>`}const pe=n`
  :host {
    --family-gap: 12px;
    --family-grid-gap: 8px;
    --family-surface: var(
      --ha-card-background,
      var(--card-background-color, #fff)
    );
    /* The Space Hub tile faces. Opaque, so a glow shows around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --family-tile: var(--tile-face);
    /* Secondary text on the brighter active face, where the plain secondary colour is too faint. */
    --family-muted-active: color-mix(in srgb, var(--secondary-text-color) 50%, var(--primary-text-color));
    /* Icon discs and status chips at rest, and a dark icon on the amber, green and blue
       fills: white is unreadable there in every theme. */
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    --icon-on-fill: rgba(0, 0, 0, 0.82);
    --family-muted: var(--secondary-text-color);
    --family-radius: var(--ha-card-border-radius, 24px);
    --family-font: var(
      --ha-font-family-body,
      var(--paper-font-body1_-_font-family, inherit)
    );
    font-family: var(--family-font);
    /* Semantic aliases: one resolution order for every card. The HA theme's
       --success/--warning/--error-color win, so user themes keep working; the
       family --status-* palette is the fallback. Card CSS uses these aliases. */
    --family-success: var(--success-color, var(--status-success-color, #66bb6a));
    --family-caution: var(--status-caution-color, #ffca28);
    --family-warning: var(--warning-color, var(--status-warn-color, #ff9800));
    --family-error: var(--error-color, var(--status-alert-color, #e53935));
    /* The same tones as words: at least 4.5:1 on a resting tile face in the owner's theme and in
       Home Assistant's own dark and light themes. */
    --family-accent-text: color-mix(in srgb, var(--primary-color) 55%, var(--primary-text-color));
    --family-active-text: color-mix(in srgb, var(--family-active) 55%, var(--primary-text-color));
    --family-heat-text: color-mix(in srgb, var(--status-heat-color, #ff7043) 45%, var(--primary-text-color));
    --family-success-text: color-mix(in srgb, var(--family-success) 60%, var(--primary-text-color));
    --family-caution-text: color-mix(in srgb, var(--family-caution) 45%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 50%, var(--primary-text-color));
    --family-error-text: color-mix(in srgb, var(--family-error) 55%, var(--primary-text-color));
    --family-active: var(--status-active-color, #42a5f5);
    /* Readable text colour for missing data; always paired with a text label. */
    --family-unavailable: var(--secondary-text-color);
  }
  .family-icon-button {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    cursor: pointer;
    flex: 0 0 44px;
    touch-action: manipulation;
  }
  .family-icon-button ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-icon-button:focus-visible,
  .family-action:focus-visible,
  .family-chip:is(button):focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-icon-button:disabled,
  .family-action:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .family-action[aria-busy="true"] {
    opacity: 1;
    cursor: progress;
  }
  .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .family-action {
    min-width: 44px;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 0;
    border-radius: var(--chip-border-radius, 999px);
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-action ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-action.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, var(--primary-background-color));
  }
  .family-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 4px 8px;
    border-radius: var(--chip-border-radius, 999px);
    background: var(--chip-background-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  button.family-chip {
    min-height: 44px;
    cursor: pointer;
  }
  .family-surface {
    position: relative;
    z-index: 1;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    box-shadow: var(--tile-shadow-default);
  }
  @media (hover: hover) {
    .family-icon-button:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-action,
    .family-icon-button {
      transition: none !important;
      animation: none !important;
    }
  }
`,fe=n`
  .family-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 4px 4px;
  }
  /* The disc of a room in Space Hub, in its size and place. */
  .family-brand {
    width: 56px;
    height: 56px;
    flex: 0 0 56px;
    border-radius: 31%;
    display: grid;
    place-items: center;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-brand ha-icon {
    width: 36px;
    height: 36px;
    --mdc-icon-size: 36px;
  }
  /* The device is at work: the disc lights up, as a room's does with its light. */
  .family-brand.on {
    background: var(--family-brand-fill, var(--family-active));
    color: var(--icon-on-fill);
  }
  .family-identity {
    min-width: 0;
    flex: 1;
  }
  .family-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0;
    overflow-wrap: anywhere;
  }
  .family-subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-brand { transition: none; }
  }
`;n`
  .family-telemetry {
    display: grid;
    grid-template-columns: repeat(
      var(--family-telemetry-columns, 3),
      minmax(0, 1fr)
    );
    padding: 8px 0;
  }
  .family-telemetry-cell {
    min-width: 0;
    min-height: 48px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 5px;
    padding: 4px 12px;
    border: 0;
    border-inline-end: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font: inherit;
  }
  .family-telemetry-cell:last-child {
    border-inline-end: 0;
  }
  .family-telemetry-label {
    font-size: 12px;
    color: var(--secondary-text-color);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-telemetry-value {
    max-width: 100%;
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  /* Small readings inside a tile, as in Space Hub's weather: the icon on the left of both lines,
   * and a fainter face of its own instead of a line between them. */
  .family-telemetry.icons {
    gap: 6px;
    padding: 0;
  }
  .family-telemetry.icons .family-telemetry-cell {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-auto-rows: auto;
    align-content: center;
    align-items: center;
    justify-items: start;
    gap: 1px 7px;
    min-height: 44px;
    padding: 5px 8px;
    border: 0;
    border-radius: calc(var(--tile-border-radius, 12px) - 4px);
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  .family-telemetry.icons ha-icon {
    grid-row: 1 / span 2;
    display: flex;
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
  }
  .family-telemetry.icons .on ha-icon {
    color: var(--family-telemetry-on, var(--family-active-text));
  }
  .family-telemetry.icons .family-telemetry-label {
    font-size: 11px;
    line-height: 1.3;
  }
  .family-telemetry.icons .family-telemetry-value {
    line-height: 1.3;
  }
  button.family-telemetry-cell {
    cursor: pointer;
  }
  button.family-telemetry-cell:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
    .family-telemetry.icons {
      gap: 4px;
    }
    .family-telemetry.icons .family-telemetry-cell {
      column-gap: 5px;
      padding-inline: 5px;
    }
  }
`;const me=n`
  .family-dialog {
    --family-safe-top: var(
      --safe-area-inset-top,
      env(safe-area-inset-top, 0px)
    );
    --family-safe-bottom: var(
      --safe-area-inset-bottom,
      env(safe-area-inset-bottom, 0px)
    );
    --family-safe-left: var(
      --safe-area-inset-left,
      env(safe-area-inset-left, 0px)
    );
    --family-safe-right: var(
      --safe-area-inset-right,
      env(safe-area-inset-right, 0px)
    );
    --family-available-height: calc(
      100vh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
    );
    position: fixed;
    inset: calc(12px + var(--family-safe-top))
      calc(12px + var(--family-safe-right))
      calc(12px + var(--family-safe-bottom))
      calc(12px + var(--family-safe-left));
    margin: auto;
    padding: 0;
    box-sizing: border-box;
    width: calc(
      100vw - 24px - var(--family-safe-left) - var(--family-safe-right)
    );
    max-width: var(--family-dialog-width, 480px);
    max-height: var(--family-available-height);
    border: 1px solid var(--divider-color, #8883);
    border-radius: var(--family-radius, 24px);
    color: var(--primary-text-color);
    background: var(--family-surface);
    box-shadow: 0 24px 90px #0005;
    overflow: hidden;
    font-family: var(--family-font);
  }
  .family-dialog[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .family-dialog.long {
    height: min(760px, var(--family-available-height));
  }
  .family-dialog::backdrop {
    background: #070a1480;
    backdrop-filter: blur(4px);
  }
  .family-dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-header h2,
  .family-dialog-header h3 {
    min-width: 0;
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-dialog-body {
    min-width: 0;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .family-dialog-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-footer.equal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
  }
  .family-dialog-footer.equal > .family-action {
    min-width: 0;
    width: 100%;
    min-height: 48px;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .family-dialog button:focus-visible,
  .family-dialog input:focus-visible,
  .family-dialog select:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-dialog input,
  .family-dialog select {
    font-size: 16px;
  }
  @supports (height: 100dvh) {
    .family-dialog {
      --family-available-height: calc(
        100dvh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
      );
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-dialog,
    .family-dialog * {
      animation: none !important;
      transition: none !important;
    }
  }
`,ue=new WeakMap;function ge(e,t={}){if(e.open)return;ue.get(e)?.cleanup();const i=t.opener||function(e){let t=e.activeElement;for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0}(e.ownerDocument);let a=!1;const o=t=>{const i=e.getBoundingClientRect();return t.target===e&&(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)},r=e=>{a=o(e)},n=e=>{const i=a&&o(e);a=!1,i&&t.onBackdrop?.()},s=()=>{a=!1},l=()=>{e.removeEventListener("close",c),e.removeEventListener("pointerdown",r),e.removeEventListener("pointerup",n),e.removeEventListener("pointercancel",s),ue.delete(e)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};e.addEventListener("close",c),e.addEventListener("pointerdown",r),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",s),ue.set(e,{opener:i,cleanup:l});try{e.showModal()}catch(e){throw l(),e}t.initialFocus?.focus({preventScroll:!0})}function ye(e){e&&(ue.get(e)?.cleanup(),e.open&&e.close())}const ve=2;class be{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const xe=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),xe(e,t);return!0},we=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},$e=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Ae(t)}};function _e(e){void 0!==this._$AN?(we(this),this._$AM=e,$e(this)):this._$AM=e}function ke(e,t=!1,i=0){const a=this._$AH,o=this._$AN;if(void 0!==o&&0!==o.size)if(t)if(Array.isArray(a))for(let e=i;e<a.length;e++)xe(a[e],!1),we(a[e]);else null!=a&&(xe(a,!1),we(a));else xe(this,e)}const Ae=e=>{e.type==ve&&(e._$AP??=ke,e._$AQ??=_e)};class Ce extends be{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),$e(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(xe(this,e),we(this))}setValue(e){if((e=>void 0===e.strings)(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const Ee=new WeakMap,Se=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends Ce{render(e){return G}update(e,[t]){const i=t!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),G}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){const t=this.ht??globalThis;let i=Ee.get(t);void 0===i&&(i=new WeakMap,Ee.set(t,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?Ee.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class ze{constructor(e,t={}){this.host=e,this.options=t,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const e=this.current;this.routes.pop(),this.update(e)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=e=>{e.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=e=>{const t=e;this.dialog&&t!==this.dialog&&ye(this.dialog),this.dialog=t},e.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(e){return this.active&&e===this.revision}configure(e){this.options=e}update(e){e&&this.dialog&&this.scrollPositions.set(e,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,e),this.host.requestUpdate()}open(e,t){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=t),this.scrollPositions.clear(),this.routes=[e],this.update(i)})}push(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.push(e),this.update(t)})}replace(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,e),this.update(t)})}forceClose(e=!0){if(!this.active)return;const t=this.current;var i;e?(i=this.dialog,i?.open&&i.close()):ye(this.dialog),this.routes=[],this.update(t),this.options.onClose?.()}handoff(e){return this.attempt("close",()=>{this.forceClose(!1),e()})}attempt(e,t){const i=this.active?this.options.guard?.(e,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const e=this.dialog?.getRootNode();this.confirmationFocus=e?.activeElement instanceof HTMLElement?e.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(e,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),t()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return t(),!0}hostUpdated(){if(this.dialog&&this.active&&(ge(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const e=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,e&&(e.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});e&&!this.confirmation&&this.current&&(e.scrollTop=this.scrollPositions.get(this.current)||0);const t=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):t||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){ye(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Te(e,t){return e.active?F`<dialog
    class="family-dialog ${t.long?"long":""} ${t.className||""}"
    id=${t.id||G}
    style=${t.wide?"--family-dialog-width:720px":""}
    aria-label=${t.title}
    aria-describedby=${t.ariaDescribedBy||G}
    @cancel=${e.onCancel}
    ${Se(e.dialogRef)}
  >
    <header class="family-dialog-header">
      ${e.canBack&&!e.confirmation?F`<button
            type="button"
            class="family-icon-button"
            title="Back"
            aria-label="Back"
            @click=${e.back}
          >
            ${he("back")}
          </button>`:G}
      <h2 tabindex="-1" data-family-heading>${t.title}</h2>
      ${i=`Close ${t.title}`,a=e.close,F`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${a}
  >
    ${he("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${t.bodyClass||""}">
      ${e.notice?F`<p class="family-notice" role="status">${e.notice}</p>`:G}
      ${e.confirmation?F`<section aria-label="Unsaved changes">
            <p>${e.confirmation}</p>
            <div class="family-actions">
              <button
                class="family-action"
                type="button"
                data-family-keep
                @click=${e.keepEditing}
              >
                Keep editing
              </button>
              <button
                class="family-action destructive"
                type="button"
                @click=${e.discardAndContinue}
              >
                Discard changes
              </button>
            </div>
          </section>`:G}
      <div ?hidden=${!!e.confirmation}>${t.content}</div>
    </div>
    ${null==t.footer||t.footer===G||!1===t.footer||e.confirmation?G:F`<footer class="family-dialog-footer ${"equal"===t.footerLayout?"equal":""}">${t.footer}</footer>`}
  </dialog>`:G;var i,a}const Re=e=>e??G,Ne=n`
  .family-level-meter {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    overflow: hidden;
  }
  /* Behind the fill: a level already above the range's start covers that part. */
  .family-level-range {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--primary-text-color) 38%, transparent) 0 1.5px,
      transparent 1.5px 4.5px
    );
  }
  .family-level-fill {
    position: relative;
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--family-level-color, var(--family-tone, var(--primary-color)));
    transition: width 0.3s;
  }
  .family-level-target {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-1px);
    background: var(--primary-text-color);
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-level-fill {
      transition: none;
    }
  }
`,Ue={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"};function Pe(){return F`<span class="family-pending-indicator" aria-hidden="true"></span>`}function Me(e){return F`<button
    type="button"
    class="family-action ${function(e){return e.emphasis&&"secondary"!==e.emphasis?e.emphasis:[e.primary?"primary":"",e.destructive?"destructive":""].filter(Boolean).join(" ")}(e)} ${e.className||""}"
    title=${e.title||e.label}
    aria-label=${Re(e.ariaLabel)}
    aria-haspopup=${Re(e.hasPopup)}
    ?data-family-initial-focus=${!!e.initialFocus}
    ?disabled=${!!e.disabled&&!e.pending}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.pending?G:e.onClick}
  >
    ${e.pending?Pe():(t=e.icon,t?F`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`:G)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`;var t}function He(e){const t=e.tone||"neutral",i=!1===e.icon?void 0:e.icon||Ue[t],a=[...e.action?[e.action]:[],...e.actions||[]];return F`<div
    class="family-notice ${e.className||""}"
    data-tone=${t}
    role=${e.role||("error"===t?"alert":"status")}
  >
    ${i?F`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:G}<div class="family-notice-content">
      ${e.title?F`<strong class="family-notice-title">${e.title}</strong>`:G}<span class="family-notice-message">${e.message}</span>${e.body?F`<div class="family-notice-body">${e.body}</div>`:G}
    </div>${a.length?F`<div class="family-notice-actions">${a.map(e=>Me(e))}</div>`:G}
  </div>`}function Oe(e){return"loading"===e.state?F`<div class="family-async-state" role="status">
      ${Pe()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?F`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:He({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}const qe=n`
  ${Ne}
  .family-pending-indicator {
    display: inline-block;
    width: 22px;
    height: 22px;
    flex: 0 0 22px;
    box-sizing: border-box;
    border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: family-pending-spin 800ms linear infinite;
  }
  @keyframes family-pending-spin {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-pending-indicator {
      animation: none;
    }
  }

  .family-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .family-action.destructive {
    color: var(--family-error-text, var(--error-color, var(--status-alert-color, #e53935)));
    background: color-mix(in srgb, var(--family-error, var(--error-color, var(--status-alert-color, #e53935))) 10%, transparent);
  }
  .family-action.quiet {
    background: transparent;
    color: var(--family-accent-text, var(--primary-color));
  }
  @media (hover: hover) {
    .family-action.quiet:not([aria-disabled="true"]):not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-color) 40%, transparent);
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--primary-color);
  }
  /*
   * Unpressed, the check keeps its slot (so selecting never changes the pill's width,
   * whatever padding a card sets) and the label is shifted by half that slot
   * (22px icon + 8px gap) so it reads centred. translate does not affect layout.
   * Low specificity: a left-aligned option list can reset it with "translate: none".
   */
  .family-toggle[aria-pressed="false"] .family-toggle-check {
    visibility: hidden;
  }
  .family-toggle:where([aria-pressed="false"]:has(> .family-toggle-check)) > :where(:not(.family-toggle-check)) {
    translate: 15px 0;
  }
  .family-chip .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .family-chip-text {
    display: inline-flex;
    flex-direction: column;
    min-width: 0;
  }
  .family-chip-secondary {
    color: color-mix(in srgb, var(--secondary-text-color) 70%, var(--primary-text-color));
    font-size: 12px;
    font-weight: 400;
  }
  .family-unavailable {
    color: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip {
    border: 0;
    color: var(--primary-text-color);
  }
  .family-chip ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
  }
  /* One resolution order for every tone: the family --family-* aliases from familyStyles. */
  [data-tone="accent"] {
    --family-tone: var(--primary-color);
  }
  [data-tone="success"] {
    --family-tone: var(--family-success, var(--success-color, var(--status-success-color, #66bb6a)));
  }
  [data-tone="caution"] {
    --family-tone: var(--family-caution, var(--status-caution-color, #ffca28));
  }
  [data-tone="warning"] {
    --family-tone: var(--family-warning, var(--warning-color, var(--status-warn-color, #ff9800)));
  }
  [data-tone="error"] {
    --family-tone: var(--family-error, var(--error-color, var(--status-alert-color, #e53935)));
  }
  [data-tone="unavailable"] {
    --family-tone: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip[data-tone]:not([data-tone="neutral"]):not([data-tone="unavailable"]) {
    color: var(--primary-text-color);
    /* Over whatever is under the chip: the card surface in a header, a lighter face in a tile. */
    background: color-mix(in srgb, var(--family-tone) 14%, transparent);
  }
  .family-chip[data-tone="unavailable"] {
    color: var(--family-unavailable, var(--secondary-text-color));
    background: transparent;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--secondary-text-color) 40%, transparent);
  }
  .family-notice {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 12px);
    font-size: 13px;
    line-height: 1.5;
    background: color-mix(
      in srgb,
      var(--family-tone, var(--primary-text-color)) 8%,
      var(--family-surface)
    );
  }
  .family-notice-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
    align-self: flex-start;
    color: var(--family-tone, var(--secondary-text-color));
  }
  .family-notice-content {
    display: grid;
    gap: 2px;
    flex: 1 1 180px;
    min-width: 0;
  }
  .family-notice-title {
    font-weight: 600;
  }
  .family-notice-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .family-async-state {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.5;
  }
  .family-disclosure-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    width: 100%;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: start;
    font: inherit;
    cursor: pointer;
  }
  .family-disclosure-label {
    flex: 1;
    font-size: 14px;
    font-weight: 600;
  }
  .family-disclosure-toggle > ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function Le(e){return F`<button
    type="button"
    class="family-row family-navigation-row ${!1===e.surface?"":"family-surface"} ${e.className||""}"
    aria-label=${Re(e.ariaLabel)}
    aria-haspopup=${Re(!1===e.hasPopup?void 0:"dialog")}
    ?disabled=${!!e.disabled}
    @click=${e.onClick}
  >
    ${((e,t="neutral")=>e?F`<span class="family-row-disc" data-tone=${t}><ha-icon .icon=${e} aria-hidden="true"></ha-icon></span>`:G)(e.icon,e.tone)}${t=e.label,i=e.secondary,F`<span class="family-control-copy"
  ><strong>${t}</strong>${i?F`<small>${i}</small>`:G}</span
>`}${e.trailing?F`<span class="family-row-trailing">${e.trailing}</span>`:G}<ha-icon class="family-row-next" .icon=${de.next} aria-hidden="true"></ha-icon>
  </button>`;var t,i}const je=n`
  .family-stepper {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    gap: 3px;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-stepper button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: inherit;
    background: var(--family-surface);
    cursor: pointer;
  }
  .family-stepper button:disabled {
    cursor: default;
    opacity: 0.45;
  }
  .family-stepper output,
  .family-stepper-field {
    display: inline-flex;
    align-items: baseline;
    justify-content: center;
    min-width: 49px;
    gap: 2px;
    font-size: 14px;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }
  .family-stepper output small,
  .family-stepper-field span {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
  }
  .family-stepper-field input {
    box-sizing: border-box;
    width: 4ch;
    min-width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: inherit;
    background: transparent;
    font: inherit;
    /* 16px keeps iOS from zooming the page when the field takes focus. */
    font-size: 16px;
    text-align: end;
    appearance: textfield;
    -moz-appearance: textfield;
  }
  .family-stepper-field input::-webkit-inner-spin-button,
  .family-stepper-field input::-webkit-outer-spin-button {
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
  }
  .family-stepper button:focus-visible,
  .family-stepper-field input:focus-visible,
  .family-range input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-range {
    display: grid;
    min-width: 0;
    font-size: 13px;
  }
  .family-range-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 24px;
  }
  .family-range-value {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-variant-numeric: tabular-nums;
  }
  .family-range input {
    width: 100%;
    height: 44px;
    margin: 0;
    accent-color: var(--primary-color);
    cursor: pointer;
    /* Vertical page scrolling still starts on the slider. */
    touch-action: pan-y;
  }
  .family-range input[aria-disabled="true"] {
    cursor: default;
    opacity: 0.45;
  }
  .family-control-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    min-height: 44px;
  }
  .family-control-copy {
    display: grid;
    flex: 1 1 120px;
    gap: 2px;
    min-width: 0;
  }
  .family-control-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-control-copy small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .family-control-end {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-inline-start: auto;
  }

  .family-segmented {
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  /* Equal columns. One whose longest word does not fit takes what it needs from the others, and
     only a row of words that cannot fit at all scrolls. */
  .family-segmented-track {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(min-content, 1fr);
    overflow-x: auto;
    scrollbar-width: none;
    gap: 4px;
    box-sizing: border-box;
    min-width: 0;
    padding: 3px;
    border-radius: var(--family-segmented-radius, var(--tile-border-radius, 12px));
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-segment {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 44px;
    min-height: 44px;
    margin: 0;
    padding: 4px 8px;
    border: 0;
    border-radius: calc(var(--family-segmented-radius, var(--tile-border-radius, 12px)) - 3px);
    color: var(--secondary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.15;
    text-align: center;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-segment[aria-checked="true"] {
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-segmented-ring, var(--family-accent-text));
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-segmented[aria-busy="true"] .family-segment {
    cursor: progress;
  }
  .family-segment:disabled {
    cursor: default;
    opacity: 0.45;
  }
  /* A narrow segment wraps its label onto a second line before it is cut; the title has it all.
     The clip needs the line height: 1.15 cuts the tail of a "g". */
  .family-segment-label {
    line-height: 1.25;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    min-width: 0;
    overflow: hidden;
  }
  /* In the corner, so neither takes width from the label. */
  .family-segment-warning,
  .family-segment .family-pending-indicator {
    position: absolute;
    top: 4px;
    inset-inline-end: 4px;
  }
  .family-segment-warning {
    top: 6px;
    inset-inline-end: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--family-warning);
  }
  .family-segment .family-pending-indicator {
    width: 10px;
    height: 10px;
  }
  .family-segmented-reason {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .family-segment:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }

  .family-row {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    text-align: start;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-row.family-surface {
    min-height: 48px;
    padding: 10px 12px;
    border-radius: var(--tile-border-radius, 12px);
    background: var(--family-tile);
  }
  .family-row:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-row[aria-busy="true"] {
    cursor: progress;
  }
  /* Only the contents fade, also where the card dims its disabled buttons: a see-through tile
     would show a neighbour's glow, and the second line may say why the row is disabled. */
  .family-row:disabled {
    cursor: default;
    opacity: 1;
  }
  .family-row:disabled > :not(.family-control-copy),
  .family-row:disabled strong {
    opacity: 0.45;
  }
  .family-row-disc {
    display: grid;
    flex: none;
    place-items: center;
    width: var(--family-row-disc-size, 36px);
    height: var(--family-row-disc-size, 36px);
    border-radius: 50%;
    color: var(--secondary-text-color);
    background: var(--disc-rest);
  }
  .family-row-disc:not([data-tone="neutral"]) {
    color: var(--family-tone);
    background: color-mix(in srgb, var(--family-tone) 16%, transparent);
  }
  .family-row-disc ha-icon,
  .family-row-next {
    display: flex;
    flex: none;
    width: var(--family-row-icon-size, 20px);
    height: var(--family-row-icon-size, 20px);
    --mdc-icon-size: var(--family-row-icon-size, 20px);
  }
  .family-row-trailing {
    flex: 0 1 auto;
    min-width: 0;
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    text-align: end;
  }
  .family-row-next {
    color: var(--secondary-text-color);
    /* Home Assistant sets -1 for right-to-left languages. */
    transform: scaleX(var(--scale-direction, 1));
  }

  .family-switch {
    --switch-w: var(--family-switch-width, 44px);
    --switch-h: var(--family-switch-height, 26px);
    --thumb: calc(var(--switch-h) - 6px);
    position: relative;
    flex: none;
    width: var(--switch-w);
    height: var(--switch-h);
    border-radius: 999px;
    background: color-mix(in srgb, var(--secondary-text-color) 34%, transparent);
    transition: background-color 0.15s ease;
    forced-color-adjust: none;
  }
  .family-switch::before,
  .family-switch .family-pending-indicator {
    position: absolute;
    top: 3px;
    inset-inline-start: 3px;
    width: var(--thumb);
    height: var(--thumb);
  }
  .family-switch::before {
    content: "";
    border-radius: 50%;
    background: var(--text-primary-color, #fff);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
    transition: inset-inline-start 0.15s ease;
  }
  .family-switch .family-pending-indicator {
    color: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch {
    background: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch::before,
  [aria-checked="true"] > .family-switch .family-pending-indicator {
    inset-inline-start: calc(var(--switch-w) - var(--thumb) - 3px);
  }

  @media (hover: hover) {
    .family-segment:not(:disabled):not([aria-checked="true"]):hover {
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-switch,
    .family-switch::before {
      transition: none;
    }
  }
`,Be=n`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E")`,De=n`
  /* A label above its field, with an optional <small> under it. */
  .family-field {
    display: grid;
    gap: 6px;
    min-width: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-field small,
  .family-check small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
  }
  .family-input {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 10px 12px;
    border: 1px solid var(--family-field-border, var(--divider-color, #8883));
    border-radius: var(--family-field-radius, 12px);
    color: var(--primary-text-color);
    /* Translucent: reads the same on the card and on a tile. */
    background: var(--family-field-background, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
    font: inherit;
    /* 16px keeps iOS from zooming the page when the field takes focus. */
    font-size: 16px;
    font-weight: 400;
    line-height: 1.25;
  }
  input.family-input {
    -webkit-appearance: none;
    appearance: none;
  }
  .family-input::placeholder {
    color: var(--secondary-text-color);
    opacity: 1;
  }
  .family-input:disabled {
    opacity: 0.45;
  }
  .family-input:focus-visible,
  .family-check input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An icon inside the start of the field. */
  .family-search {
    position: relative;
    min-width: 0;
  }
  .family-search > ha-icon {
    position: absolute;
    top: 50%;
    inset-inline-start: 12px;
    display: flex;
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
    translate: 0 -50%;
    pointer-events: none;
  }
  .family-search > .family-input {
    padding-inline-start: 38px;
  }
  /* The browser's own clear button is blue and small. */
  .family-search > .family-input::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
    width: 44px;
    height: 44px;
    margin: -12px;
    margin-inline-start: 0;
    background: var(--secondary-text-color);
    -webkit-mask: ${Be} center / 20px no-repeat;
    mask: ${Be} center / 20px no-repeat;
    cursor: pointer;
  }
  /* A <label> around a checkbox and its text: the whole row is the target. */
  .family-check {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
  }
  .family-check input {
    flex: none;
    width: 20px;
    height: 20px;
    margin: 0;
    accent-color: var(--primary-color);
    cursor: inherit;
  }
  .family-check small {
    display: block;
  }
  .family-check:has(input:disabled) {
    cursor: default;
  }
`;const Fe=n`
  .family-tile-group {
    isolation: isolate;
  }
  .tile-wrap,
  .family-tile-wrap {
    position: relative;
  }
  .tile-wrap .glow-under,
  .family-tile-wrap .glow-under {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    display: block;
    border-radius: var(--tile-border-radius, 12px);
  }
  .glow-under .glow-overlay {
    position: absolute;
    inset: -10px -14px -18px -14px;
    border-radius: inherit;
    pointer-events: none;
    mix-blend-mode: screen;
    opacity: 0.9;
    -webkit-mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  .family-tile-face {
    position: relative;
    z-index: 1;
  }
  @keyframes glowPulse {
    0%,
    100% {
      box-shadow: 0 10px 20px var(--pulse-weak);
    }
    50% {
      box-shadow: 0 28px 56px var(--pulse-strong);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .glow-under,
    .glow-overlay {
      animation: none !important;
      transition: none !important;
    }
  }
`,Ie="Unavailable",Ge=e=>e?.locale?.language||e?.language||"en";const We=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function Ye(e){try{return e()}catch{return Ie}}const Ve=e=>"none"!==e?.locale?.number_format;function Xe(e,t,i={}){const a=function(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!We.test(e.trim()))return;const t=Number(e.trim());return Number.isFinite(t)?t:void 0}(t),o=i.currency||e?.config?.currency;return void 0!==a&&o?Ye(()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Ge(e)}}(e),{style:"currency",currency:o.trim(),minimumFractionDigits:i.digits,maximumFractionDigits:i.digits,useGrouping:Ve(e)}).format(a)):Ie}function Ze(e,t,i){const a=function(e){if(null==e||""===e)return;const t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0}(t);if(!a)return Ie;const o="hour"in i||"minute"in i?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,r=void 0===o?{}:{hourCycle:o?"h12":"h23"},n=t=>new Intl.DateTimeFormat(Ge(e),{...i,...r,timeZone:t}).format(a);return Ye(()=>{try{return n(function(e){const t=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!t||"UTC"===t)return e?.config?.time_zone||void 0}(e))}catch{return n(void 0)}})}function Ke(e){const t=!1===e.available,i=F`${function(e){const t=e.unavailable?"mdi:alert-circle-outline":e.icon,i=e.controlUnavailable&&!e.unavailable,a=e.controlUnavailableLabel||"Control unavailable",o=e.unavailable?Ie:e.state,r=(e.readings||[]).filter(Boolean).slice(0,2),n=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" "),s=void 0!==e.value,l=!e.status||"neutral"===e.status||e.on||e.unavailable?void 0:e.status;return F`<div
    class=${`family-device-tile ${s?"reading":""} ${e.className||""}`.replace(/\s+/g," ").trim()}
    style=${e.style||G}
  >
    <div class="family-device-layout">
      ${t||e.pending?F`<span class=${n} data-device-tone=${e.tone||"on"} data-tone=${Re(l)}
            >${e.pending?Pe():F`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span
          >`:G}
      <span class="family-device-text">
        ${e.name?e.shortName?F`<span class="family-device-name full">${e.name}</span
                ><span class="family-device-name short" aria-hidden="true">${e.shortName}</span>`:F`<span class="family-device-name">${e.name}</span>`:G}
        ${s&&!e.unavailable?F`<span class="family-device-value"
              >${e.value}${e.unit?F`<small>${e.unit}</small>`:G}</span
            >`:G}
        ${e.body??G}
        ${o||i?F`<span class="family-device-state"
              >${i?F`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${a}
                    aria-hidden=${o?G:"true"}
                    role=${o?"img":G}
                    aria-label=${o?a:G}
                  ></ha-icon>`:G}<span>${o||a}</span></span
            >`:G}
      </span>
      ${r.length?F`<span class="family-device-readings"
            >${r.map(e=>F`<span>${e}</span>`)}</span
          >`:G}
    </div>
  </div>`}({name:e.label,shortName:e.shortLabel,icon:e.icon,value:e.value,unit:e.unit,state:e.note,status:e.tone,on:e.on,tone:e.activeTone,unavailable:t})}${!e.status||t||e.ariaLabel?G:F`<span class="family-visually-hidden">${e.status}</span>`}`,a=`family-device-face ${e.on&&!t?"on":""} ${e.className||""}`.replace(/\s+/g," ").trim();return e.onClick?F`<button
        type="button"
        class=${a}
        title=${Re(e.status)}
        aria-label=${Re(e.ariaLabel)}
        aria-haspopup=${Re(e.hasPopup)}
        @click=${e.onClick}
      >${i}</button>`:F`<div class=${a} title=${Re(e.status)}>${i}</div>`}const Je=n`
  /* Every tile of a card stands in this grid, so their edges line up. Three share a row; one or
   * two left over share theirs in halves, and four are two rows of two. Only a single tile takes
   * the whole width. */
  .family-tile-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--tile-gap, 8px);
    min-width: 0;
  }
  .family-tile-grid > * { grid-column: span 2; min-width: 0; }
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(4),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(3),
  .family-tile-grid > :nth-child(3n + 3):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(1),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(1) { grid-column: span 3; }
  .family-tile-grid > :first-child:last-child:only-child { grid-column: 1 / -1; }

  /* Face for a card's own <button>; the wrapper around it needs a definite width. */
  .family-device-face {
    position: relative;
    z-index: 1;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: var(--tile-h, 60px);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: var(--tile-face);
    color: var(--primary-text-color);
    font: inherit;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color 0.16s ease;
  }
  div.family-device-face { cursor: default; }
  .family-device-face.on { background: var(--tile-face-active); }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
  .family-device-face:disabled { cursor: default; }
  /* A command on its way stays fully readable, also where the card dims its disabled buttons. */
  .family-device-face[aria-busy="true"]:disabled { opacity: 1; cursor: progress; }
  .family-device-face:focus-visible { outline: 3px solid var(--primary-color); outline-offset: -3px; }

  /* The container is inside the tile face, never on the tile wrapper: a container is a stacking
   * context in Safari, and a wrapper with its own would lift its glow above the next tile. */
  .family-device-tile {
    container: family-device-tile / inline-size;
    width: 100%;
    height: 100%;
  }
  .family-device-layout {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(min-content, 1fr) fit-content(65%);
    align-items: center;
    align-content: center;
    gap: 2px 10px;
    padding: 6px 12px;
    box-sizing: border-box;
    text-align: start;
  }

  .family-device-disc {
    --disc: min(max(36px, calc(var(--family-device-icon-size, 20px) * 1.5)), calc(var(--tile-h, 60px) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-device-disc ha-icon {
    --glyph: min(var(--family-device-icon-size, 20px), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  .family-device-disc.on { background: var(--switch-on-color, #ffc107); color: var(--icon-on-fill); }
  .family-device-disc.on[data-device-tone="power"] { background: var(--switch-smart-on-color, #00c853); }
  .family-device-disc.on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  .family-device-disc.on[data-device-tone="heat"] { background: var(--status-heat-color, #ff7043); }
  .family-device-disc.on[data-device-tone="active"] { background: var(--family-active); }
  .family-device-disc[data-tone] {
    background: color-mix(in srgb, var(--family-tone) 18%, transparent);
    color: color-mix(in srgb, var(--family-tone) 70%, var(--primary-text-color));
  }
  .family-device-disc.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }
  .family-device-disc .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  .family-device-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .family-device-name {
    font-size: var(--family-device-name-size, 14px);
    line-height: 1.25;
    font-weight: var(--family-device-name-weight, 600);
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .family-device-name.short { display: none; }
  /* A reading: its name is the label, and the value is what one looks for. */
  .reading .family-device-name {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-value {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 3px;
    font-size: var(--family-device-value-size, 18px);
    line-height: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }
  .family-device-value small {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state ha-icon {
    flex: none;
    display: flex;
    width: 14px;
    height: 14px;
    --mdc-icon-size: 14px;
    color: var(--family-error);
  }

  .family-device-readings {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
  }
  .family-device-readings span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Half a phone: readings go under the state. */
  @container family-device-tile (max-width: 210px) {
    .family-device-layout { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .family-device-disc { grid-row: 1 / span 2; }
    .family-device-text:last-child { grid-row: 1 / span 2; }
    /* The disc is taller than both lines: keep them together instead of spreading them. */
    .family-device-text:not(:last-child) { align-self: end; }
    .family-device-readings { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .family-device-readings span:first-child { font-size: 12px; }
    /* No icon: the name and the readings share the whole width. */
    .family-device-text:first-child,
    .family-device-text:first-child + .family-device-readings { grid-column: 1 / -1; }
    .family-device-text:first-child:last-child { grid-row: auto; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container family-device-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .family-device-layout { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .family-device-disc { --disc: 28px; }
    .family-device-name { font-size: var(--family-device-name-size, 12px); }
    .family-device-name.short { display: -webkit-box; }
    .family-device-name.full:not(:last-child) { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
    .family-device-value { justify-content: center; }
    .family-device-text { align-items: center; text-align: center; }
    .family-device-readings { justify-content: center; text-align: center; }
  }
  @container family-device-tile (max-width: 104px) {
    .family-device-layout { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .family-device-disc { --disc: 24px; }
    .family-device-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`,Qe=n`
  :host {
    display: block;
    color: var(--primary-text-color, #26352f);
    font-family: var(--paper-font-body1_-_font-family, inherit);
    --coffee-accent: var(--primary-color, #967956);
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    display: block;
    background: var(--family-surface);
    border: 1px solid var(--divider-color, #0001);
    border-radius: var(--ha-card-border-radius, 24px);
    padding: var(--tile-padding-large);
    /* Bound the halo to this dashboard card; inner tile gaps remain open. */
    overflow: clip;
  }
  .container {
    container-type: inline-size;
  }
  .root {
    isolation: isolate;
    display: grid;
    gap: var(--tile-gap);
  }
  button,
  input {
    font: inherit;
  }
  button {
    color: inherit;
    border: 0;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled {
    opacity: 0.48;
    cursor: default;
  }
  button[aria-busy="true"]:disabled {
    opacity: 1;
    cursor: progress;
  }
  button:focus-visible,
  input:focus-visible,
  summary:focus-visible {
    outline: 3px solid var(--coffee-accent);
    outline-offset: 3px;
  }
  .purchase ha-icon {
    display: block;
    width: 22px;
    height: 22px;
    flex: 0 0 22px;
    --mdc-icon-size: 22px;
  }
  .family-icon-button[aria-expanded="true"] {
    color: var(--coffee-accent);
    background: color-mix(in srgb, var(--coffee-accent) 10%, transparent);
  }
  .tile-wrap {
    position: relative;
    min-width: 0;
  }
  .hero {
    padding: 16px;
    overflow: hidden;
  }
  .hero-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .eyebrow {
    font-size: 12px;
    color: var(--family-muted);
    font-weight: 550;
    letter-spacing: 0.01em;
  }
  .price {
    white-space: nowrap;
  }
  .balance-row {
    display: flex;
    align-items: center;
    gap: 2px;
    min-height: 159px;
  }
  .balance-copy {
    flex: 1;
    min-width: 0;
    position: relative;
    z-index: 1;
  }
  .balance {
    display: block;
    font-size: clamp(38px, 11cqw, 52px);
    line-height: 1.15;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    overflow-wrap: anywhere;
  }
  .allowance {
    color: var(--family-muted);
    font-size: 12px;
    line-height: 1.5;
    margin-top: 10px;
  }
  .allowance strong {
    color: var(--primary-text-color, #26352f);
    font-weight: 650;
  }
  .cup-wrap {
    position: relative;
    flex: 0 0 125px;
    margin: 3px -7px 0 0;
    color: var(--coffee-accent);
  }
  .cup-art {
    display: block;
    width: 145px;
    max-width: 100%;
    transform-origin: 50% 82%;
  }
  .purchase {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    width: 100%;
    min-height: 51px;
    padding: 13px;
    border-radius: var(--chip-border-radius);
    background: var(--coffee-accent);
    color: var(--text-primary-color, #fff);
    font-size: 14px;
    font-weight: 650;
    position: relative;
    overflow: hidden;
  }
  .purchase .amount {
    white-space: nowrap;
    flex-shrink: 0;
    margin-left: auto;
    opacity: 0.85;
    font-weight: 500;
    font-size: 12px;
    padding-right: 4px;
  }
  .toolbar {
    display: flex;
    gap: 8px;
    margin-top: 11px;
  }
  .tool {
    flex: 1;
  }
  .float-amount {
    position: absolute;
    top: 15px;
    left: 20px;
    right: 0;
    text-align: center;
    font-weight: 650;
    font-size: 20px;
    animation: float-up 1.8s ease-out both;
    pointer-events: none;
  }
  .celebrate .cup-art {
    animation: cup-cheers 0.75s ease-in-out;
  }
  .celebrate .steam {
    animation: steam-rise 1.8s ease-out;
  }
  .celebrate.purchase:after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      110deg,
      transparent 25%,
      #fff5 50%,
      transparent 75%
    );
    animation: shine 0.9s ease-out;
  }
  .negative {
    color: var(--family-warning-text);
  }
  h2 {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
  }
  #coffee-edit-form {
    display: grid;
    gap: 12px;
    margin-top: 12px;
  }
  .presets {
    display: flex;
    gap: var(--tile-gap);
  }
  .presets > .family-action {
    flex: 1;
  }
  .form-error {
    margin: 0;
    color: var(--family-error-text);
    font-size: 12px;
    line-height: 1.5;
  }
  .hint {
    font-size: 12px;
    line-height: 1.55;
    color: var(--family-muted);
    margin: 0;
  }
  .history-heading {
    margin: 0;
    font-weight: 400;
  }
  #coffee-activity:not([hidden]) {
    display: grid;
    gap: var(--tile-gap);
  }
  #coffee-activity[hidden] {
    display: none;
  }
  /* The discs of the entries stand under the disc of the Activity row. */
  .history {
    padding: 0 12px;
  }
  .entry {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid
      color-mix(in srgb, var(--primary-text-color, #26352f) 7%, transparent);
  }
  .entry:last-child {
    border-bottom: 0;
  }
  .entry small {
    overflow-wrap: anywhere;
  }
  .entry-value {
    display: grid;
    flex: none;
    gap: 2px;
    white-space: nowrap;
  }
  .entry-value strong {
    font-weight: 600;
    line-height: 1.35;
  }
  .entry-value.credit strong {
    color: var(--family-success-text);
  }
  .entry-value small {
    color: var(--family-muted);
    font-size: 12px;
    line-height: 1.5;
  }
  .history-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 0 2px;
  }
  .empty {
    padding: 18px 10px;
  }
  .empty .family-async-state {
    justify-content: center;
    text-align: center;
  }
  .family-notice + .settings-options,
  .family-notice + .edit-content {
    margin-top: 12px;
  }
  .settings-options {
    display: grid;
    gap: var(--tile-gap);
    margin-bottom: 12px;
  }
  .reset-dialog .family-dialog-body p {
    font-size: 13px;
    line-height: 1.65;
    margin: 0 0 16px;
  }
  .reset-summary {
    margin: 0 0 16px;
  }
  @keyframes cup-cheers {
    0%,
    100% {
      transform: rotate(0) translateY(0);
    }
    35% {
      transform: rotate(-8deg) translateY(-8px);
    }
    70% {
      transform: rotate(4deg) translateY(-3px);
    }
  }
  @keyframes float-up {
    0% {
      transform: translateY(20px);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    70% {
      opacity: 1;
    }
    100% {
      transform: translateY(-20px);
      opacity: 0;
    }
  }
  @keyframes steam-rise {
    0% {
      transform: translateY(5px);
      opacity: 0.4;
    }
    100% {
      transform: translateY(-12px);
      opacity: 0;
    }
  }
  @keyframes shine {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(100%);
    }
  }
  @container (max-width:340px) {
    .hero {
      padding: 19px 15px 16px;
    }
    .cup-wrap {
      flex-basis: 103px;
      margin-right: -7px;
    }
    .balance-row {
      min-height: 145px;
    }
    .hero-top {
      gap: 6px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *:after {
      animation: none !important;
      transition: none !important;
    }
    .float-amount {
      display: none;
    }
  }
`,et={coffee:"mdi:coffee-outline",balance:"mdi:wallet-outline",price:"mdi:tag-outline",settings:de.settings,plus:de.add,check:de.check,adjust:de.edit,history:de.history,expand:de.expand,undo:de.undo},tt=e=>F`<ha-icon .icon=${et[e]} aria-hidden="true"></ha-icon>`;function it(e){return"coffee_tracker"===e?.attributes.integration&&"string"==typeof e.attributes.pool_id&&"balance_minor"in e.attributes}function at(e){return(e/100).toFixed(2)}async function ot(e,t,i){const a=e.callWS?await e.callWS({type:"call_service",domain:"coffee_tracker",service:t,service_data:i,return_response:!0}):await e.callService("coffee_tracker",t,i,void 0,!1,!0);return a&&"object"==typeof a&&"response"in a?a.response:a}const rt={opening_balance:"Pool opened",add_funds:"Money added",buy_coffee:"Coffee purchased",set_balance:"Balance adjusted",set_price:"Cup price changed",undo:"Action undone"};class nt extends se{setConfig(e){this.config={...e}}change(e,t){const i={...this.config,[e]:t};this.config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}render(){if(!this.config)return F``;const e=Object.entries(this.hass?.states||{}).filter(([e,t])=>e.startsWith("sensor.")&&it(t));return F`<label
        >Coffee pool<select
          data-entity
          .value=${this.config.entity}
          @change=${e=>this.change("entity",e.target.value)}
        >
          <option value="">Select a pool</option>
          ${e.map(([e,t])=>F`<option value=${e}>${t.attributes.friendly_name||e}</option>`)}
        </select></label
      ><label
        >Title (optional)<input
          data-title
          .value=${this.config.title||""}
          @input=${e=>this.change("title",e.target.value)}
          placeholder="Coffee pool"
      /></label>
      <p>
        ${e.length?"Balance, cup price, and activity are shared with everyone who can access this pool.":"Add the Coffee Tracker integration in Settings → Devices & services first."}
      </p>`}}nt.properties={hass:{attribute:!1},config:{state:!0}},nt.styles=n`
    :host {
      display: block;
    }
    label {
      display: grid;
      gap: 8px;
      font-size: 14px;
      margin: 16px 0;
    }
    select,
    input {
      min-height: 44px;
      padding: 10px;
      font: inherit;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
    }
    p {
      font-size: 12px;
      color: var(--secondary-text-color, #666);
      line-height: 1.6;
    }
  `,customElements.get("coffee-tracker-card-editor")||customElements.define("coffee-tracker-card-editor",nt);class st extends se{constructor(){super(...arguments),this.history=[],this.historyLoading=!1,this.historyError="",this.hasMore=!1,this.nextBefore=null,this.pending=!1,this.pendingAction="",this.mode=null,this.settings=!1,this.amount="",this.note="",this.formError="",this.feedback="",this.error="",this.celebrating=!1,this.spent=0,this.failed=null,this.undoConfirm=!1,this.activityExpanded=!1,this.resetOpen=!1,this.resetSnapshot=null,this.formRevision=0,this.formBaseline={amount:"",note:""},this.operationEpoch=0,this.flow=new ze(this,{guard:e=>({pending:"navigate"===e&&this.pending,dirty:!(!this.mode||this.pending||this.failed||this.amount===this.formBaseline.amount&&this.note===this.formBaseline.note),discard:()=>{this.amount=this.formBaseline.amount,this.note=this.formBaseline.note}}),onChange:e=>{this.mode="add"===e||"balance"===e||"price"===e?e:null,this.settings="settings"===e,this.resetOpen="reset"===e,this.undoConfirm="undo"===e,this.formError="",this.mode&&(this.amount="balance"===this.mode?at(this.pool?.balance||0):"price"===this.mode?at(this.pool?.price||0):"",this.note="",this.formRevision=this.pool?.revision||0,this.formBaseline={amount:this.amount,note:this.note})}}),this.historyGeneration=0,this.observed="",this.feedbackDuration=6e3}setConfig(e){if(!e||"string"!=typeof e.entity||!e.entity.startsWith("sensor."))throw new Error("Select the Coffee Tracker balance sensor.");if(void 0!==e.title&&"string"!=typeof e.title)throw new Error("Title must be text.");this.config?.entity!==e.entity&&(this.flow.forceClose(!1),this.operationEpoch++,this.pending=!1,this.pendingAction="",this.resetOpen=!1,this.resetSnapshot=null,this.activityExpanded=!1,this.historyGeneration++,this.history=[],this.hasMore=!1,this.historyError="",this.historyLoading=!1,this.mode=null,this.settings=!1,this.failed=null,this.error="",this.feedback="",clearTimeout(this.feedbackTimer),this.observed=""),this.config={...e}}static getConfigElement(){return document.createElement("coffee-tracker-card-editor")}static getStubConfig(e){return{type:"custom:coffee-tracker-card",entity:Object.keys(e?.states||{}).find(t=>t.startsWith("sensor.")&&it(e.states[t]))||""}}getCardSize(){return this.activityExpanded?7:4}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get pool(){return function(e){if(!it(e)||["unknown","unavailable"].includes(e.state))return null;const t=e.attributes;return![t.balance_minor,t.cup_price_minor,t.revision,t.coffee_count].every(Number.isSafeInteger)||Number(t.cup_price_minor)<=0||"string"!=typeof t.currency?null:{balance:Number(t.balance_minor),price:Number(t.cup_price_minor),revision:Number(t.revision),currency:t.currency,count:Number(t.coffee_count)}}(this.hass?.states[this.config?.entity||""])}get online(){return!1!==this.hass?.connected&&!!this.pool}get supportsReset(){return!0===this.hass?.states[this.config?.entity||""]?.attributes.supports_reset}currency(e,t=this.pool?.currency||"EUR"){return Xe(this.hass,e/100,{currency:t,digits:2})}updated(e){const t=`${this.config?.entity}:${this.pool?.revision}:${this.online}`;t!==this.observed&&(this.observed=t,this.online&&this.loadHistory())}connectedCallback(){super.connectedCallback(),this.observed="",this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.resetOpen=!1,this.mode=null,this.settings=!1,this.undoConfirm=!1,this.historyGeneration++,clearTimeout(this.animationTimer),clearTimeout(this.feedbackTimer),this.celebrating=!1,this.feedback=""}async loadHistory(e=!1){const t=this.hass,i=this.config?.entity;if(!t||!i||!this.online)return;const a=++this.historyGeneration;this.historyLoading=!0,this.historyError="";try{const o={entity_id:i,limit:5};e&&null!==this.nextBefore&&(o.before=this.nextBefore);const r=await ot(t,"get_history",o);if(a!==this.historyGeneration||i!==this.config?.entity)return;if(!r||!Array.isArray(r.items))throw new Error("History response was not available.");if(e&&r.revision!==this.pool?.revision)return void this.loadHistory();this.history=e?[...this.history,...r.items.filter(e=>!this.history.some(t=>t.id===e.id))]:r.items,this.hasMore=r.has_more,this.nextBefore=r.next_before}catch(e){a===this.historyGeneration&&(this.historyError=this.errorText(e))}finally{a===this.historyGeneration&&(this.historyLoading=!1)}}errorText(e){return String(e&&"object"==typeof e&&"message"in e?e.message:e||"Could not reach Home Assistant.")}open(e,t){!this.pending&&e&&("settings"===this.flow.current?this.flow.push(e):this.flow.open(e,t))}close(){this.flow.close()}openReset(){this.pending||!this.online||!this.supportsReset||this.failed&&"reset_ledger"!==this.failed.name||("reset_ledger"!==this.failed?.name&&(this.resetSnapshot={...this.pool},this.error=""),"settings"===this.flow.current?this.flow.push("reset"):this.flow.open("reset",this.renderRoot.querySelector(".coffee-retry")??void 0))}closeReset(){this.flow.back()}confirmReset(){this.resetOpen&&this.resetSnapshot&&this.supportsReset&&("reset_ledger"===this.failed?.name?this.mutate(this.failed.name,this.failed.data,this.failed.label,this.failed):this.pool?.revision===this.resetSnapshot.revision&&this.mutate("reset_ledger",{confirmed:!0,expected_revision:this.resetSnapshot.revision},"Ledger reset. Previous activity was deleted."))}resetContent(e){if(!this.resetSnapshot)return G;const t="reset_ledger"===this.failed?.name,i=!t&&this.pool?.revision!==this.resetSnapshot.revision;return F`
      <p id="reset-description">
        Delete all activity in <strong>${e}</strong> and reset its balance
        and coffee count to zero. This affects everyone using this pool and
        cannot be undone.
      </p>
      <div class="reset-summary family-tile-grid">
        ${Ke({label:"Current balance",shortLabel:"Balance",value:this.currency(this.resetSnapshot.balance,this.resetSnapshot.currency),icon:et.balance})}${Ke({label:"Coffees recorded",shortLabel:"Coffees",value:String(this.resetSnapshot.count),icon:et.coffee})}
      </div>
      <p class="hint">
        Cup price
        (${this.currency(this.resetSnapshot.price,this.resetSnapshot.currency)})
        and currency (${this.resetSnapshot.currency}) stay the same.
      </p>
      ${this.error?He({tone:"error",message:this.error,body:t?F`<p class="hint">
                    The reset was not confirmed. Retry the same request safely,
                    or close and check the balance and activity. A retry will
                    not delete any activity recorded after a completed reset.
                  </p>`:void 0}):G}
      ${i?F`<p class="form-error" role="status">
                The pool changed since you opened this confirmation. Review the
                latest balance before resetting.
              </p>
              <button
                class="family-action quiet"
                data-action="review-reset"
                ?disabled=${this.pending||!this.online}
                @click=${()=>{this.resetSnapshot={...this.pool},this.error=""}}
              >
                Review latest balance
              </button>`:G}
      ${this.pending?F`<p class="hint" role="status">Resetting ledger. Closing this view will not cancel the request.</p>`:G}
    `}resetFooter(){const e="reset_ledger"===this.failed?.name,t=!e&&this.pool?.revision!==this.resetSnapshot?.revision;return F`
      ${e?G:F`<button
              class="reset-cancel family-action"
              data-family-initial-focus
              data-action="cancel-reset"
              ?disabled=${this.pending}
              @click=${this.closeReset}
            >
              Cancel
            </button>`}
      <button
        class="reset-confirm family-action destructive"
        data-action="confirm-reset"
        aria-busy=${this.pending?"true":"false"}
        ?disabled=${this.pending||!this.online||!this.supportsReset||t}
        @click=${this.confirmReset}
      >
        ${this.pending?F`${Pe()}Resetting…`:e?"Retry reset":"Reset ledger"}
      </button>
    `}async mutate(e,t,i,a){if(this.pending||!this.online||!this.hass||!this.config||!a&&this.failed)return;const o=a||{name:e,data:{entity_id:this.config.entity,request_id:globalThis.crypto?.randomUUID?.()||`coffee-${Date.now()}-${Math.random().toString(36).slice(2)}`,...t},label:i,price:this.pool.price,entity:this.config.entity},r=this.operationEpoch,n=this.flow.generation;this.pending=!0,this.pendingAction=o.name,this.error="",this.feedback="",clearTimeout(this.feedbackTimer);try{const e=await ot(this.hass,o.name,o.data);if(r!==this.operationEpoch||this.config.entity!==o.entity)return;if(!e||!Number.isSafeInteger(e.revision)||!e.transaction_id)throw new Error("Home Assistant did not confirm this action.");if(this.failed=null,this.flow.isCurrent(n)&&this.flow.forceClose(),this.feedback=o.label,this.feedbackTimer=setTimeout(()=>{this.feedback=""},this.feedbackDuration),"reset_ledger"===o.name&&(this.resetOpen||(this.resetSnapshot=null),this.history=[],this.hasMore=!1,this.nextBefore=null,this.activityExpanded=!1,clearTimeout(this.animationTimer),this.celebrating=!1),"buy_coffee"===o.name){if(this.spent=e.cup_price_minor,this.celebrating=!1,await this.updateComplete,r!==this.operationEpoch||!this.isConnected)return;this.celebrating=!0,clearTimeout(this.animationTimer),this.animationTimer=setTimeout(()=>{this.celebrating=!1},1900)}this.loadHistory()}catch(e){r===this.operationEpoch&&this.config.entity===o.entity&&(this.failed=function(e){if(!e||"object"!=typeof e)return!1;const t=e;return["service_validation_error","unauthorized","invalid_format","not_found","unknown_command","stale_revision","invalid_amount","invalid_request","nothing_to_undo","cannot_undo","request_retired","request_conflict","confirmation_required","missing_request_id"].includes(t.code||"")||["stale_revision","invalid_amount","invalid_request","nothing_to_undo","cannot_undo","request_retired","request_conflict","confirmation_required","missing_request_id"].includes(t.translation_key||"")}(e)?null:o,this.error=this.errorText(e),this.loadHistory())}finally{r===this.operationEpoch&&(this.pending=!1,this.pendingAction="")}}buy(){this.pool&&this.mutate("buy_coffee",{expected_revision:this.pool.revision},"Coffee recorded. Enjoy your break.")}submit(e){if(e.preventDefault(),!this.pool||!this.mode)return;const t=function(e,t=!1){const i=e.trim().replace(",",".");if(!/^-?\d{1,12}(?:\.\d{1,2})?$/.test(i))return null;const[a,o=""]=i.split("."),r=100*Number(a)+(i.startsWith("-")?-1:1)*Number(o.padEnd(2,"0"));return!Number.isSafeInteger(r)||t&&r<=0?null:`${r<0?"-":""}${Math.floor(Math.abs(r)/100)}.${String(Math.abs(r)%100).padStart(2,"0")}`}(this.amount,"balance"!==this.mode);null!==t?"price"===this.mode&&Number(t)>1e4?this.formError="Cup price must be 10,000 or less.":"add"===this.mode?this.mutate("add_funds",{amount:t},`${this.currency(Math.round(100*Number(t)))} added to the pool.`):"balance"===this.mode?this.mutate("set_balance",{amount:t,expected_revision:this.formRevision,...this.note.trim()?{note:this.note.trim()}:{}},"Balance updated."):this.mutate("set_price",{amount:t,expected_revision:this.formRevision},"Cup price updated for future coffees."):this.formError="balance"===this.mode?"Enter an amount with up to two decimal places.":"Enter an amount greater than zero, with up to two decimal places."}date(e){return function(e,t,i={}){return Ze(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(this.hass,e,{year:!1})}entry(e){const t=e.amount_minor>0;return F`<div class="entry">
      <span class="family-row-disc" data-tone=${t?"success":"neutral"}
        >${tt("buy_coffee"===e.kind?"coffee":"set_price"===e.kind?"price":"undo"===e.kind?"undo":t?"plus":"adjust")}</span
      >
      <div class="family-control-copy">
        <strong>${rt[e.kind]||"Pool updated"}</strong>
        <small
          ><time datetime=${e.timestamp}>${this.date(e.timestamp)}</time>
          · ${e.actor||"Automation"}</small
        >
        ${e.note?F`<small>${e.note}</small>`:G}
      </div>
      <div class="family-row-trailing entry-value ${t?"credit":""}">
        <strong
          >${"set_price"===e.kind?this.currency(e.cup_price_minor):`${t?"+":""}${this.currency(e.amount_minor)}`}</strong
        >
        <small
          >${"set_price"===e.kind?"per cup":`${this.currency(e.balance_minor)} left`}</small
        >
      </div>
    </div>`}editPanel(){if(!this.mode)return G;const e="add"===this.mode?"Add to the pool":"balance"===this.mode?"Adjust balance":"Price per cup",t="add"!==this.mode&&this.pool?.revision!==this.formRevision;return F`<section class="edit-content" aria-label=${e}>
      <p class="hint">
        ${"add"===this.mode?"Record a contribution to the shared coffee pool.":"balance"===this.mode?"Set the correct total. The adjustment stays in the history.":"Applies to everyone. Previous coffees keep their original price."}
      </p>
      <form id="coffee-edit-form" @submit=${this.submit}>
        <label class="family-field"
          >${"balance"===this.mode?"New balance":"Amount"}
          (${this.pool?.currency})<input
            class="family-input"
            data-amount
            data-family-initial-focus
            inputmode="decimal"
            autocomplete="off"
            .value=${this.amount}
            ?disabled=${this.pending||!!this.failed}
            @input=${e=>{this.amount=e.target.value,this.formError=""}}
            placeholder="0.00"
            required
            aria-describedby="amount-hint"
          /><small id="amount-hint"
            >${"balance"===this.mode?"A negative balance represents money owed.":"Use up to two decimal places."}</small
          ></label
        >${"add"===this.mode?F`<div class="presets">
                ${[5,10,20].map(e=>Me({label:this.currency(100*e),disabled:this.pending||!!this.failed,onClick:()=>{this.amount=e.toFixed(2)}}))}
              </div>`:G}${"balance"===this.mode?F`<label class="family-field"
                >Reason (optional)<input
                  class="family-input"
                  maxlength="200"
                  .value=${this.note}
                  ?disabled=${this.pending}
                  @input=${e=>{this.note=e.target.value}}
                  placeholder="e.g. Correcting a contribution"
              /></label>`:G}${t?F`<p class="form-error" role="status">
                  The pool changed while you were editing. Review the current
                  balance before saving.
                </p>
                <button
                  type="button"
                  class="family-action quiet"
                  @click=${()=>{this.formRevision=this.pool.revision,this.amount=at("balance"===this.mode?this.pool.balance:this.pool.price),this.formBaseline={amount:this.amount,note:this.note}}}
                >
                  Use latest value
                </button>`:G}${this.formError?F`<p class="form-error" role="alert">${this.formError}</p>`:G}
      </form>
    </section>`}editFooter(){if(!this.mode)return G;const e="add"!==this.mode&&this.pool?.revision!==this.formRevision;return F`<button
      type="submit"
      form="coffee-edit-form"
      class="family-action primary form-submit"
      aria-busy=${this.pending?"true":"false"}
      ?disabled=${this.pending||!!this.failed||e||!this.online}
    >
      ${this.pending?F`${Pe()}Saving…`:"add"===this.mode?"Add money":"balance"===this.mode?"Save balance":"Save cup price"}
    </button>`}settingsContent(){if(!this.pool)return G;const e=this.pending||!!this.failed||!this.online;return F`<div class="settings-options">
        ${Le({label:"Price per cup",secondary:`${this.currency(this.pool.price)} · shared by everyone`,icon:et.price,className:"settings-option price-option",hasPopup:!1,disabled:e,onClick:()=>this.open("price")})}${Le({label:"Adjust balance",secondary:"Correct the total with an audit trail",icon:et.adjust,className:"settings-option balance-option",hasPopup:!1,disabled:e,onClick:()=>this.open("balance")})}${Le({label:"Reset ledger",secondary:this.supportsReset?"Delete activity and start the balance at zero":"Restart Home Assistant after updating to enable reset",icon:"mdi:delete-outline",tone:"error",className:"settings-option reset-option",hasPopup:!1,disabled:e||!this.supportsReset,onClick:()=>this.openReset()})}
      </div>
      <p class="hint">
        Your balance and history are saved in Home Assistant, including after
        restarts.
      </p> `}renderFlow(e){const t=this.flow.current,i=this.error?He({message:this.error,tone:"error",action:this.failed?{label:"reset_ledger"===this.failed.name?"Review reset":"Retry",onClick:()=>{const e=this.failed;"reset_ledger"===e?.name?this.openReset():e&&this.mutate(e.name,e.data,e.label,e)}}:void 0}):this.pending?He({message:"Waiting for Home Assistant to confirm. Closing this view will not cancel the request."}):G,a="reset_ledger"===this.failed?.name,o="add"===t?"Add money":"balance"===t?"Adjust balance":"Price per cup";return Te(this.flow,{title:"settings"===t?"Coffee pool settings":"reset"===t?"Reset ledger?":"undo"===t?"Undo last action?":o,className:`${t}-dialog`,ariaDescribedBy:"reset"===t?"reset-description":void 0,footerLayout:"undo"===t||"reset"===t&&!a?"equal":void 0,content:"reset"===t?this.resetContent(e):F`${i}${"settings"===t?this.settingsContent():"undo"===t?F`<p>
                      Undo “${this.undoSnapshot?.label}”? A reversal will be
                      added to the history.
                    </p>`:this.editPanel()}`,footer:"reset"===t?this.resetFooter():"undo"===t?F` <button
                  class="family-action"
                  data-family-initial-focus
                  @click=${()=>this.flow.back()}
                >
                  Keep it
                </button>
                <button
                  class="family-action destructive"
                  data-action="confirm-undo"
                  aria-busy=${this.pending?"true":"false"}
                  ?disabled=${this.pending||!!this.failed||!this.online||!this.undoSnapshot}
                  @click=${()=>{const e=this.undoSnapshot;e&&this.mutate("undo",{transaction_id:e.transaction_id,expected_revision:e.expected_revision},"Last action undone.")}}
                >
                  ${this.pending?F`${Pe()}Undoing…`:"Undo action"}
                </button>`:"settings"===t?void 0:this.editFooter()})}render(){if(!this.config)return G;const e=this.pool,t=this.pending||!!this.failed||!this.online,i=function(e,t="static",i=!1){return e&&"none"!==t&&i?{style:`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong}; ${"pulse"===t?"animation: glowPulse 2.4s ease-in-out infinite;":""} box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`,overlay:F`<div class="glow-overlay" aria-hidden="true"></div>`}:{style:"",overlay:G}}({weak:"color-mix(in srgb,var(--coffee-accent) 10%,transparent)",strong:"color-mix(in srgb,var(--coffee-accent) 16%,transparent)"},"static",!!e),a=this.history.find(e=>e.undoable),o=this.config.title||String(this.hass?.states[this.config.entity]?.attributes.friendly_name||"Coffee pool").replace(/ balance$/i,"");return F`<ha-card
      ><div class="container">
        <div class="root">
          <header class="family-header">
            <div class="brand family-brand">${tt("coffee")}</div>
            <div class="family-identity">
              <h1 class="family-title">${o}</h1>
            </div>
            <button
              class="family-icon-button"
              data-action="settings"
              aria-label="Coffee pool settings"
              ?disabled=${!this.online}
              aria-haspopup="dialog"
              @click=${e=>this.flow.open("settings",e.currentTarget)}
            >
              ${tt("settings")}
            </button>
          </header>
          ${e?F`<div class="tile-wrap">
                    <div class="glow-under" style=${i.style}>
                      ${i.overlay}
                    </div>
                    <section
                      class="family-surface hero"
                      aria-label="Coffee pool balance"
                    >
                      <div class="hero-top">
                        <span class="eyebrow">Available balance</span
                        ><button
                          class="family-chip price"
                          data-tone="neutral"
                          data-action="price"
                          aria-haspopup="dialog"
                          aria-label=${`Change price per cup, currently ${this.currency(e.price)}`}
                          ?disabled=${t}
                          @click=${e=>this.open("price",e.currentTarget)}
                        >
                          ${this.currency(e.price)} / cup
                        </button>
                      </div>
                      <div class="balance-row">
                        <div class="balance-copy">
                          <strong
                            class="balance ${e.balance<0?"negative":""}"
                            data-balance
                            >${this.currency(e.balance)}</strong
                          >
                          <div class="allowance">
                            ${e.balance<0?F`Add money to settle the balance.`:F`Enough for <strong>${Math.floor(Math.max(0,e.balance)/e.price)}</strong> ${1===Math.floor(Math.max(0,e.balance)/e.price)?"coffee":"coffees"}.`}
                          </div>
                        </div>
                        <div
                          class="cup-wrap ${this.celebrating?"celebrate":""}"
                        >
                          ${F`<svg
    class="cup-art"
    aria-hidden="true"
    viewBox="0 0 180 156"
    fill="none"
  >
    <ellipse
      cx="87"
      cy="132"
      rx="66"
      ry="13"
      fill="currentColor"
      opacity=".055"
    />
    <ellipse
      cx="87"
      cy="128"
      rx="57"
      ry="10"
      fill="currentColor"
      opacity=".11"
    />
    <path
      d="M126 64h12c21 0 21 32 0 32h-14"
      stroke="currentColor"
      stroke-width="9"
      opacity=".72"
    />
    <path
      d="M41 55h87v37c0 22-16 35-43 35S41 114 41 92V55Z"
      fill="currentColor"
      opacity=".88"
    />
    <ellipse cx="84.5" cy="55" rx="43.5" ry="12" fill="currentColor" />
    <ellipse
      cx="84.5"
      cy="56"
      rx="35.5"
      ry="7"
      fill="var(--family-surface)"
      opacity=".75"
    />
    <path
      d="M56 74v16c0 10 3 17 9 21"
      stroke="var(--family-surface)"
      opacity=".4"
      stroke-width="4"
      stroke-linecap="round"
    />
    <g
      class="steam"
      stroke="currentColor"
      stroke-width="3.5"
      stroke-linecap="round"
      opacity=".4"
    >
      <path class="steam-one" d="M67 35c-10-11 10-13 0-25" />
      <path class="steam-two" d="M86 30c-10-11 10-13 0-25" />
      <path class="steam-three" d="M105 35c-10-11 10-13 0-25" />
    </g>
  </svg>`}${this.celebrating?F`<span class="float-amount">−${this.currency(this.spent)}</span>`:G}
                        </div>
                      </div>
                      <button
                        class="purchase ${this.celebrating?"celebrate":""}"
                        data-action="buy"
                        aria-busy=${this.pending&&!this.mode?"true":"false"}
                        ?disabled=${t}
                        @click=${this.buy}
                      >
                        ${this.pending&&!this.mode?Pe():tt(this.celebrating?"check":"coffee")}<span
                          >${this.pending&&!this.mode?"buy_coffee"===this.pendingAction?"Recording…":"Saving…":this.celebrating?"Enjoy your coffee":"Coffee purchased"}</span
                        ><span class="amount"
                          >−${this.currency(e.price)}</span
                        >
                      </button>
                      <div class="toolbar">
                        <button
                          class="family-action tool"
                          data-action="add"
                          aria-haspopup="dialog"
                          ?disabled=${t}
                          @click=${e=>this.open("add",e.currentTarget)}
                        >
                          ${tt("plus")} Add money</button
                        ><button
                          class="family-action tool"
                          data-action="balance"
                          aria-haspopup="dialog"
                          ?disabled=${t}
                          @click=${e=>this.open("balance",e.currentTarget)}
                        >
                          ${tt("adjust")} Adjust balance
                        </button>
                      </div>
                    </section>
                  </div>
                  ${this.pending&&"reset_ledger"===this.pendingAction&&!this.resetOpen?He({message:"Resetting ledger… Waiting for Home Assistant to confirm."}):G}${this.online?G:He({tone:"unavailable",message:"Home Assistant is disconnected. Reconnect to record a coffee."})}${e.balance<e.price&&e.balance>=0?He({tone:"warning",message:"Time for a top-up. You can still record a coffee; the balance will go below zero."}):G}${this.error&&!this.resetOpen?He({tone:"error",message:this.error,body:F`<span class="hint"
                            >${this.failed?"The action was not confirmed. Retry safely with the same request, or check the history before dismissing.":"This action was declined. Review the current values and try again."}</span
                          >`,action:this.failed?{label:"reset_ledger"===this.failed.name?"Review reset":"Retry",className:"coffee-retry",hasPopup:"reset_ledger"===this.failed.name?"dialog":void 0,disabled:this.pending||!this.online,onClick:()=>{"reset_ledger"===this.failed?.name?this.openReset():this.failed&&this.mutate(this.failed.name,this.failed.data,this.failed.label,this.failed)}}:void 0,actions:[{label:"Dismiss",emphasis:"quiet",className:"coffee-dismiss",disabled:this.pending,onClick:()=>{this.failed=null,this.error="",this.loadHistory()}}]}):G}${this.feedback?He({message:this.feedback,tone:"success"}):G}
                  <h2 class="history-heading">
                    <button
                      type="button"
                      class="family-row family-surface"
                      data-action="activity"
                      aria-expanded=${this.activityExpanded}
                      aria-controls="coffee-activity"
                      @click=${()=>{this.activityExpanded=!this.activityExpanded,this.undoConfirm=!1}}
                    >
                      <span class="family-row-disc" data-tone="neutral"
                        >${tt("history")}</span
                      >
                      <span class="family-control-copy"
                        ><strong>Activity</strong>
                        <small
                          >${e.count}
                          ${1===e.count?"coffee":"coffees"}
                          enjoyed</small
                        ></span
                      >
                      <ha-icon
                        class="family-row-next"
                        icon=${this.activityExpanded?"mdi:chevron-up":"mdi:chevron-down"}
                        aria-hidden="true"
                      ></ha-icon>
                    </button>
                  </h2>
                  <div id="coffee-activity" ?hidden=${!this.activityExpanded}>
                    ${this.activityExpanded?F`${this.history.length||!this.historyError?F`<section
                                    class="family-surface history"
                                    aria-label="Coffee pool history"
                                    aria-busy=${this.historyLoading}
                                  >
                                    ${this.history.length?this.history.map(e=>this.entry(e)):F`<div class="empty">${Oe(this.historyLoading?{state:"loading",message:"Loading activity…"}:{state:"empty",message:"Your coffee story starts here. Add a contribution, then record your first coffee."})}</div>`}
                                  </section>`:G}
                            ${this.historyError?Oe({state:"error",message:`History could not be loaded. ${this.historyError}`,retrying:this.historyLoading,onRetry:()=>{this.online&&this.loadHistory()}}):G}
                            <div class="history-actions">
                              ${a?F`<button
                                      class="family-action quiet"
                                      data-action="undo"
                                      aria-haspopup="dialog"
                                      ?disabled=${t||this.historyLoading}
                                      @click=${t=>{this.undoSnapshot={transaction_id:a.id,expected_revision:e.revision,label:rt[a.kind]||"last action"},this.flow.open("undo",t.currentTarget)}}
                                    >
                                      ${tt("undo")} Undo last action
                                    </button>`:F`<span></span>`}${this.hasMore?F`<button class="family-action quiet" data-action="more" aria-busy=${this.historyLoading?"true":"false"} ?disabled=${this.historyLoading||!this.online} @click=${()=>this.loadHistory(!0)}>${this.historyLoading?F`${Pe()}Loading…`:F`${tt("expand")} Older activity`}</button>`:G}
                            </div> `:G}
                  </div>`:this.hass?.states[this.config.entity]?He({tone:"unavailable",message:"The coffee pool is unavailable. Controls will return when the integration reconnects."}):He({message:"Select a Coffee Tracker balance sensor in the card settings."})}
        </div>
      </div>
      ${this.renderFlow(o)}</ha-card
    >`}}st.properties={hass:{attribute:!1},config:{state:!0},history:{state:!0},historyLoading:{state:!0},historyError:{state:!0},hasMore:{state:!0},pending:{state:!0},pendingAction:{state:!0},mode:{state:!0},settings:{state:!0},amount:{state:!0},note:{state:!0},formError:{state:!0},feedback:{state:!0},error:{state:!0},celebrating:{state:!0},spent:{state:!0},failed:{state:!0},undoConfirm:{state:!0},activityExpanded:{state:!0},resetOpen:{state:!0},resetSnapshot:{state:!0}},st.styles=[ce,Qe,pe,fe,me,qe,je,De,Je,Fe],customElements.get("coffee-tracker-card")||customElements.define("coffee-tracker-card",st);const lt=window;lt.customCards=lt.customCards||[],lt.customCards.some(e=>"coffee-tracker-card"===e.type)||lt.customCards.push({type:"coffee-tracker-card",name:"Coffee Tracker",description:"A shared coffee pool with contributions, one-tap coffees, and an activity history.",preview:!0});export{st as CoffeeTrackerCard};
