/* Coffee Tracker 0.6.0 | MIT | Space Hub design tokens: see THIRD_PARTY_NOTICES.md */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let o=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=a.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&a.set(i,e))}return e}toString(){return this.cssText}};const r=e=>new o("string"==typeof e?e:e+"",void 0,i),n=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,i,a)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[a+1],e[0]);return new o(a,e,i)},s=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return r(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:f}=Object,m=globalThis,u=m.trustedTypes,g=u?u.emptyScript:"",y=m.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},x=(e,t)=>!l(e,t),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(e,i,t);void 0!==a&&c(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){const{get:a,set:o}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:a,set(t){const r=a?.call(this);o?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=f(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(s(e))}else void 0!==e&&t.push(s(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(t)i.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of a){const a=document.createElement("style"),o=e.litNonce;void 0!==o&&a.setAttribute("nonce",o),a.textContent=t.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(void 0!==a&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(a):this.setAttribute(a,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,a=i._$Eh.get(e);if(void 0!==a&&this._$Em!==a){const e=i.getPropertyOptions(a),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=a;const r=o.fromAttribute(t,e.type);this[a]=r??this._$Ej?.get(a)??r,this._$Em=null}}requestUpdate(e,t,i,a=!1,o){if(void 0!==e){const r=this.constructor;if(!1===a&&(o=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??x)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:o},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==o||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===a&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,a=this[t];!0!==e||this._$AL.has(t)||void 0===a||this.C(t,void 0,i,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[v("elementProperties")]=new Map,$[v("finalized")]=new Map,y?.({ReactiveElement:$}),(m.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,_=e=>e,A=k.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+S,T=`<${z}>`,R=document,N=()=>R.createComment(""),U=e=>null===e||"object"!=typeof e&&"function"!=typeof e,P=Array.isArray,M="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,q=/>/g,L=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,B=/"/g,D=/^(?:script|style|textarea|title)$/i,F=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),W=Symbol.for("lit-noChange"),I=Symbol.for("lit-nothing"),G=new WeakMap,Y=R.createTreeWalker(R,129);function V(e,t){if(!P(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const X=(e,t)=>{const i=e.length-1,a=[];let o,r=2===t?"<svg>":3===t?"<math>":"",n=O;for(let t=0;t<i;t++){const i=e[t];let s,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===O?"!--"===l[1]?n=H:void 0!==l[1]?n=q:void 0!==l[2]?(D.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=L):void 0!==l[3]&&(n=L):n===L?">"===l[0]?(n=o??O,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,s=l[1],n=void 0===l[3]?L:'"'===l[3]?B:j):n===B||n===j?n=L:n===H||n===q?n=O:(n=L,o=void 0);const h=n===L&&e[t+1].startsWith("/>")?" ":"";r+=n===O?i+T:c>=0?(a.push(s),i.slice(0,c)+E+i.slice(c)+S+h):i+S+(-2===c?t:h)}return[V(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),a]};class Z{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let o=0,r=0;const n=e.length-1,s=this.parts,[l,c]=X(e,t);if(this.el=Z.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(a=Y.nextNode())&&s.length<n;){if(1===a.nodeType){if(a.hasAttributes())for(const e of a.getAttributeNames())if(e.endsWith(E)){const t=c[r++],i=a.getAttribute(e).split(S),n=/([.?@])?(.*)/.exec(t);s.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?te:"?"===n[1]?ie:"@"===n[1]?ae:ee}),a.removeAttribute(e)}else e.startsWith(S)&&(s.push({type:6,index:o}),a.removeAttribute(e));if(D.test(a.tagName)){const e=a.textContent.split(S),t=e.length-1;if(t>0){a.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)a.append(e[i],N()),Y.nextNode(),s.push({type:2,index:++o});a.append(e[t],N())}}}else if(8===a.nodeType)if(a.data===z)s.push({type:2,index:o});else{let e=-1;for(;-1!==(e=a.data.indexOf(S,e+1));)s.push({type:7,index:o}),e+=S.length-1}o++}}static createElement(e,t){const i=R.createElement("template");return i.innerHTML=e,i}}function K(e,t,i=e,a){if(t===W)return t;let o=void 0!==a?i._$Co?.[a]:i._$Cl;const r=U(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(e),o._$AT(e,i,a)),void 0!==a?(i._$Co??=[])[a]=o:i._$Cl=o),void 0!==o&&(t=K(e,o._$AS(e,t.values),o,a)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??R).importNode(t,!0);Y.currentNode=a;let o=Y.nextNode(),r=0,n=0,s=i[0];for(;void 0!==s;){if(r===s.index){let t;2===s.type?t=new Q(o,o.nextSibling,this,e):1===s.type?t=new s.ctor(o,s.name,s.strings,this,e):6===s.type&&(t=new oe(o,this,e)),this._$AV.push(t),s=i[++n]}r!==s?.index&&(o=Y.nextNode(),r++)}return Y.currentNode=R,a}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=K(this,e,t),U(e)?e===I||null==e||""===e?(this._$AH!==I&&this._$AR(),this._$AH=I):e!==this._$AH&&e!==W&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>P(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==I&&U(this._$AH)?this._$AA.nextSibling.data=e:this.T(R.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,a="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{const e=new J(a,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new Z(e)),t}k(e){P(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,a=0;for(const o of e)a===t.length?t.push(i=new Q(this.O(N()),this.O(N()),this,this.options)):i=t[a],i._$AI(o),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=_(e).nextSibling;_(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,o){this.type=1,this._$AH=I,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=I}_$AI(e,t=this,i,a){const o=this.strings;let r=!1;if(void 0===o)e=K(this,e,t,0),r=!U(e)||e!==this._$AH&&e!==W,r&&(this._$AH=e);else{const a=e;let n,s;for(e=o[0],n=0;n<o.length-1;n++)s=K(this,a[i+n],t,n),s===W&&(s=this._$AH[n]),r||=!U(s)||s!==this._$AH[n],s===I?e=I:e!==I&&(e+=(s??"")+o[n+1]),this._$AH[n]=s}r&&!a&&this.j(e)}j(e){e===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===I?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==I)}}class ae extends ee{constructor(e,t,i,a,o){super(e,t,i,a,o),this.type=5}_$AI(e,t=this){if((e=K(this,e,t,0)??I)===W)return;const i=this._$AH,a=e===I&&i!==I||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==I&&(i===I||a);a&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){K(this,e)}}const re=k.litHtmlPolyfillSupport;re?.(Z,Q),(k.litHtmlVersions??=[]).push("3.3.3");const ne=globalThis;let se=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const a=i?.renderBefore??t;let o=a._$litPart$;if(void 0===o){const e=i?.renderBefore??null;a._$litPart$=o=new Q(t.insertBefore(N(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};se._$litElement$=!0,se.finalized=!0,ne.litElementHydrateSupport?.({LitElement:se});const le=ne.litElementPolyfillSupport;le?.({LitElement:se}),(ne.litElementVersions??=[]).push("4.2.2");const ce=n`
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
    --family-caution-text: color-mix(in srgb, var(--family-caution) 40%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 45%, var(--primary-text-color));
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
  /* A large tile whose device is at work: the brighter face of a tile that is on, with its glow. */
  .family-surface.on {
    --secondary-text-color: var(--family-muted-active);
    background: var(--tile-face-active);
  }
  /* The fill of an icon disc while on, in a tile and in a row. */
  :is(.family-device-disc, .family-row-disc).on {
    background: var(--switch-on-color, #ffc107);
    color: var(--icon-on-fill);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="power"] {
    background: var(--switch-smart-on-color, #00c853);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="heat"] {
    background: var(--status-heat-color, #ff7043);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="active"] {
    background: var(--family-active);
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
  /* The title with its state chip beside it. */
  .family-title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    min-width: 0;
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
    color: var(--family-active-text);
  }
  .family-telemetry.icons .on.heat ha-icon {
    color: var(--family-heat-text);
  }
  .family-telemetry.icons .family-telemetry-label {
    font-size: 11px;
    line-height: 1.3;
  }
  .family-telemetry.icons .family-telemetry-value {
    line-height: 1.3;
  }
  /* "Unavailable" stays one word in a third of a phone. */
  .family-telemetry.icons .family-telemetry-value.family-unavailable {
    font-size: 11px;
    font-weight: 400;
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
    .family-telemetry.icons .family-telemetry-value.family-unavailable {
      font-size: 10px;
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
`,ue=new WeakMap;function ge(e,t={}){if(e.open)return;ue.get(e)?.cleanup();const i=t.opener||function(e){let t=e.activeElement;for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0}(e.ownerDocument);let a=!1;const o=t=>{const i=e.getBoundingClientRect();return t.target===e&&(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)},r=e=>{a=o(e)},n=e=>{const i=a&&o(e);a=!1,i&&t.onBackdrop?.()},s=()=>{a=!1},l=()=>{e.removeEventListener("close",c),e.removeEventListener("pointerdown",r),e.removeEventListener("pointerup",n),e.removeEventListener("pointercancel",s),ue.delete(e)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};e.addEventListener("close",c),e.addEventListener("pointerdown",r),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",s),ue.set(e,{opener:i,cleanup:l});try{e.showModal()}catch(e){throw l(),e}t.initialFocus?.focus({preventScroll:!0})}function ye(e){e&&(ue.get(e)?.cleanup(),e.open&&e.close())}const ve=2;class be{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const xe=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),xe(e,t);return!0},we=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},$e=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Ae(t)}};function ke(e){void 0!==this._$AN?(we(this),this._$AM=e,$e(this)):this._$AM=e}function _e(e,t=!1,i=0){const a=this._$AH,o=this._$AN;if(void 0!==o&&0!==o.size)if(t)if(Array.isArray(a))for(let e=i;e<a.length;e++)xe(a[e],!1),we(a[e]);else null!=a&&(xe(a,!1),we(a));else xe(this,e)}const Ae=e=>{e.type==ve&&(e._$AP??=_e,e._$AQ??=ke)};class Ce extends be{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),$e(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(xe(this,e),we(this))}setValue(e){if((e=>void 0===e.strings)(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const Ee=new WeakMap,Se=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends Ce{render(e){return I}update(e,[t]){const i=t!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),I}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){const t=this.ht??globalThis;let i=Ee.get(t);void 0===i&&(i=new WeakMap,Ee.set(t,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?Ee.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class ze{constructor(e,t={}){this.host=e,this.options=t,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const e=this.current;this.routes.pop(),this.update(e)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=e=>{e.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=e=>{const t=e;this.dialog&&t!==this.dialog&&ye(this.dialog),this.dialog=t},e.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(e){return this.active&&e===this.revision}configure(e){this.options=e}update(e){e&&this.dialog&&this.scrollPositions.set(e,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,e),this.host.requestUpdate()}open(e,t){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=t),this.scrollPositions.clear(),this.routes=[e],this.update(i)})}push(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.push(e),this.update(t)})}replace(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,e),this.update(t)})}forceClose(e=!0){if(!this.active)return;const t=this.current;var i;e?(i=this.dialog,i?.open&&i.close()):ye(this.dialog),this.routes=[],this.update(t),this.options.onClose?.()}handoff(e){return this.attempt("close",()=>{this.forceClose(!1),e()})}attempt(e,t){const i=this.active?this.options.guard?.(e,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const e=this.dialog?.getRootNode();this.confirmationFocus=e?.activeElement instanceof HTMLElement?e.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(e,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),t()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return t(),!0}hostUpdated(){if(this.dialog&&this.active&&(ge(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const e=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,e&&(e.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});e&&!this.confirmation&&this.current&&(e.scrollTop=this.scrollPositions.get(this.current)||0);const t=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):t||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){ye(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Te(e,t){return e.active?F`<dialog
    class="family-dialog ${t.long?"long":""} ${t.className||""}"
    id=${t.id||I}
    style=${t.wide?"--family-dialog-width:720px":""}
    aria-label=${t.title}
    aria-describedby=${t.ariaDescribedBy||I}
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
          </button>`:I}
      <h2 tabindex="-1" data-family-heading>${e.confirmation?"Unsaved changes":t.title}</h2>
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
      ${e.notice?F`<p class="family-notice" role="status">${e.notice}</p>`:I}
      ${e.confirmation?F`<section aria-label="Unsaved changes">
            <p class="family-message">${e.confirmation}</p>
          </section>`:I}
      <div ?hidden=${!!e.confirmation}>${t.content}</div>
    </div>
    ${e.confirmation?F`<footer class="family-dialog-footer equal">
          <button class="family-action" type="button" data-family-keep @click=${e.keepEditing}>
            Keep editing
          </button>
          <button class="family-action destructive" type="button" @click=${e.discardAndContinue}>
            Discard changes
          </button>
        </footer>`:null!=t.footer&&t.footer!==I&&!1!==t.footer?F`<footer class="family-dialog-footer ${"equal"===t.footerLayout?"equal":""}">${t.footer}</footer>`:I}
  </dialog>`:I;var i,a}const Re=e=>e??I,Ne=n`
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
`,Ue={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},Pe=e=>e?F`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:I;function Me(){return F`<span class="family-pending-indicator" aria-hidden="true"></span>`}function Oe(e){return e.icon?F`<span
        class=${e.on?"family-row-disc on":"family-row-disc"}
        data-tone=${e.on?"neutral":e.tone||"neutral"}
        data-device-tone=${Re(e.on?e.activeTone||"on":void 0)}
        >${Pe(e.icon)}</span
      >`:I}const He=(e,t)=>F`<span class="family-control-copy"
  ><strong>${e}</strong>${t?F`<small>${t}</small>`:I}</span
>`;function qe(e){return F`<button
    type="button"
    class="family-action ${function(e){return e.emphasis&&"secondary"!==e.emphasis?e.emphasis:[e.primary?"primary":"",e.destructive?"destructive":""].filter(Boolean).join(" ")}(e)} ${e.className||""}"
    title=${e.title||e.label}
    aria-label=${Re(e.ariaLabel)}
    aria-haspopup=${Re(e.hasPopup)}
    ?data-family-initial-focus=${!!e.initialFocus}
    ?disabled=${!!e.disabled&&!e.pending}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.pending?I:e.onClick}
  >
    ${e.pending?Me():Pe(e.icon)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`}function Le(e){const t=e.tone||"neutral",i=!1===e.icon?void 0:e.icon||Ue[t],a=[...e.action?[e.action]:[],...e.actions||[]];return F`<div
    class="family-notice ${e.className||""}"
    data-tone=${t}
    role=${e.role||("error"===t?"alert":"status")}
  >
    ${i?F`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:I}<div class="family-notice-content">
      ${e.title?F`<strong class="family-notice-title">${e.title}</strong>`:I}<span class="family-notice-message">${e.message}</span>${e.body?F`<div class="family-notice-body">${e.body}</div>`:I}
    </div>${a.length?F`<div class="family-notice-actions">${a.map(e=>qe(e))}</div>`:I}
  </div>`}function je(e){return"loading"===e.state?F`<div class="family-async-state" role="status">
      ${Me()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?F`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:Le({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}const Be=n`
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
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-toggle[aria-pressed="true"]:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--family-accent-text);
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
    /* An entity id has no spaces to wrap at. */
    overflow-wrap: anywhere;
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
  .family-disclosure.family-surface > .family-disclosure-toggle {
    min-height: 56px;
    padding: 10px 12px;
    border-radius: inherit;
  }
  .family-disclosure.family-surface > .family-disclosure-content {
    padding: 0 12px 10px;
  }

  /* A dialog page is a column of these: settings, facts or a note, each group on one tile face. */
  .family-group {
    display: grid;
    gap: 8px;
    min-width: 0;
    padding: 10px 12px;
  }
  .family-group > :is(h2, h3) {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-facts {
    display: grid;
    min-width: 0;
  }
  /* A group of facts only: their own height is the space above and below. */
  .family-group:has(> .family-facts:only-child) {
    padding-block: 2px;
  }
  .family-fact {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 6px 0;
    border: 0;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    line-height: 1.4;
    text-align: start;
  }
  .family-fact + .family-fact {
    border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .family-fact-label {
    flex: 1 1 auto;
    min-width: 0;
    color: var(--secondary-text-color);
    overflow-wrap: anywhere;
  }
  /* A number and its unit stay whole, the label wraps instead. Only a word longer than its share breaks. */
  .family-fact-value {
    flex: 0 1 auto;
    min-width: auto;
    max-width: 62%;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: end;
    overflow-wrap: break-word;
  }
  .family-fact-value.family-unavailable {
    font-weight: 400;
  }
  .family-fact-value small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
  }
  .family-fact > .family-row-next {
    --family-row-icon-size: 18px;
    margin-inline-start: -4px;
  }
  /* Where one fact opens something, the values of the others end on the same line. */
  .family-facts:has(> button.family-fact) > :not(button).family-fact {
    padding-inline-end: 26px;
  }
  button.family-fact {
    cursor: pointer;
    touch-action: manipulation;
  }
  button.family-fact:focus-visible {
    border-radius: 8px;
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An explanation under the group it belongs to. Its own layer: the glow of a lit row stays behind it. */
  .family-hint {
    position: relative;
    z-index: 1;
    margin: 0;
    padding-inline: 12px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  :is(.family-group, .family-disclosure-content, .family-notice-body) > .family-hint {
    padding-inline: 0;
  }
  /* What a dialog asks or explains in a sentence or two. */
  .family-message {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
  }
  /* The name of a grid of tiles in a dialog, in line with the text of a group. */
  .family-section-title {
    position: relative;
    z-index: 1;
    margin: 0;
    padding: 6px 12px 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  /* A group inside a folded list has that list's face and edges. */
  .family-disclosure-content > .family-group {
    padding: 0;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function De(e){return F`<button
    type="button"
    class="family-row family-navigation-row ${!1===e.surface?"":"family-surface"} ${e.className||""}"
    data-nav=${Re(e.id)}
    aria-label=${Re(e.ariaLabel)}
    aria-haspopup=${Re(!1===e.hasPopup?void 0:"dialog")}
    ?disabled=${!!e.disabled}
    @click=${e.onClick}
  >
    ${Oe(e)}${He(e.label,e.secondary)}${e.trailing?F`<span class="family-row-trailing">${e.trailing}</span>`:I}<ha-icon class="family-row-next" .icon=${de.next} aria-hidden="true"></ha-icon>
  </button>`}const Fe=n`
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
    /* Quick presses do not zoom the page. */
    touch-action: manipulation;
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
  /* The disc stands beside both lines, as in the rows around it. */
  .family-range.with-disc {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 12px;
  }
  .family-range.with-disc > .family-row-disc {
    grid-row: 1 / span 2;
    align-self: center;
  }
  .family-range-label {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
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
  /* The track and fill of levelMeter with a thumb on it: the browser's own track is nearly black
     in a light theme and brown in a dark one. */
  .family-range input {
    --thumb: 20px;
    --stop: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--family-range-fill, 0));
    --rail: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    --fill: var(--family-range-color, var(--primary-color));
    --to: right;
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    height: 44px;
    margin: 0;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    /* Vertical page scrolling still starts on the slider. */
    touch-action: pan-y;
  }
  .family-range input:dir(rtl) {
    --to: left;
  }
  .family-range input::-webkit-slider-runnable-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    /* Forced colours drop the fill. */
    outline: 1px solid transparent;
  }
  .family-range input::-moz-range-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    outline: 1px solid transparent;
  }
  .family-range input::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    margin-top: calc((6px - var(--thumb)) / 2);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
  }
  .family-range input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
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
  .family-control-label {
    display: flex;
    flex: 1 1 124px;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    cursor: pointer;
  }
  /* The name keeps a narrow column before its control moves to the next line. */
  .family-control-copy {
    display: grid;
    flex: 1 1 76px;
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
  /* Two classes: inside a dialog its own ring lies outside the button, where the scrolling track would cut it. */
  .family-segmented .family-segment:focus-visible {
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
  .family-row-disc[data-tone]:not([data-tone="neutral"]) {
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
`,We=n`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E")`,Ie=n`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9.2 20.1 1.6 12.5 4.3 9.8 9.2 14.7 19.8 4.1 22.5 6.8z'/%3E%3C/svg%3E")`,Ge=n`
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
  /* The browser's own arrow sits against the border. Two strokes in the theme's colour. */
  select.family-input {
    --arrow: color-mix(in srgb, var(--secondary-text-color) 80%, var(--primary-text-color));
    -webkit-appearance: none;
    appearance: none;
    padding-inline-end: 38px;
    background-image:
      linear-gradient(45deg, transparent 41%, var(--arrow) 42% 58%, transparent 59%),
      linear-gradient(135deg, transparent 41%, var(--arrow) 42% 58%, transparent 59%);
    background-position: right 18px top 50%, right 12px top 50%;
    background-repeat: no-repeat;
    background-size: 6px 6px;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  select.family-input:dir(rtl) {
    background-position: left 12px top 50%, left 18px top 50%;
  }
  select.family-input:disabled {
    cursor: default;
  }
  /* The open list takes the field's see-through face otherwise: light text on white. */
  select.family-input option {
    color: var(--primary-text-color);
    background: var(--family-surface);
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
    -webkit-mask: ${We} center / 20px no-repeat;
    mask: ${We} center / 20px no-repeat;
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
    -webkit-appearance: none;
    appearance: none;
    display: grid;
    flex: none;
    place-items: center;
    box-sizing: border-box;
    width: 22px;
    height: 22px;
    margin: 0;
    border: 2px solid color-mix(in srgb, var(--secondary-text-color) 70%, transparent);
    border-radius: 7px;
    background: transparent;
    cursor: inherit;
  }
  .family-check input::before {
    content: "";
    width: 14px;
    height: 14px;
    background: var(--text-primary-color, var(--primary-background-color));
    -webkit-mask: ${Ie} center / contain no-repeat;
    mask: ${Ie} center / contain no-repeat;
    opacity: 0;
  }
  .family-check input:checked {
    border-color: var(--primary-color);
    background: var(--primary-color);
  }
  .family-check input:checked::before {
    opacity: 1;
  }
  .family-check input:disabled {
    opacity: 0.45;
  }
  /* A field with its unit inside, at the end: <span class="family-unit-field"><input class="family-input"><span>€/kWh</span></span>.
     --unit-length: the unit's number of characters, for one longer than four. */
  .family-unit-field {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: 0;
  }
  .family-unit-field > .family-input {
    padding-inline-end: calc(var(--unit-length, 4) * 0.58em + 18px);
  }
  .family-unit-field > :not(.family-input) {
    position: absolute;
    inset-inline-end: 12px;
    color: var(--secondary-text-color);
    font-size: 13px;
    pointer-events: none;
  }
  /* The browser's step arrows are a light box over the unit; the keys still work. */
  .family-unit-field > input[type="number"] {
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .family-unit-field > input[type="number"]::-webkit-inner-spin-button,
  .family-unit-field > input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  /* High contrast drops drawn arrows, crosses and ticks: the browser's own come back. */
  @media (forced-colors: active) {
    select.family-input {
      -webkit-appearance: auto;
      appearance: auto;
      padding-inline-end: 12px;
      background-image: none;
    }
    .family-search > .family-input::-webkit-search-cancel-button {
      forced-color-adjust: none;
      background: CanvasText;
    }
    .family-check input {
      -webkit-appearance: auto;
      appearance: auto;
    }
    .family-check input::before {
      content: none;
    }
  }
  .family-check small {
    display: block;
  }
  .family-check:has(input:disabled) {
    cursor: default;
  }
`,Ye={active:(Ve="var(--family-active, #42a5f5)",Xe=12,Ze=26,{weak:`color-mix(in srgb, ${Ve} ${Xe}%, transparent)`,strong:`color-mix(in srgb, ${Ve} ${Ze}%, transparent)`})};var Ve,Xe,Ze;const Ke=n`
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
`;const Je="Unavailable",Qe=e=>e?.locale?.language||e?.language||"en";const et=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function tt(e){try{return e()}catch{return Je}}const it=e=>"none"!==e?.locale?.number_format;function at(e,t,i={}){const a=function(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!et.test(e.trim()))return;const t=Number(e.trim());return Number.isFinite(t)?t:void 0}(t),o=i.currency||e?.config?.currency;return void 0!==a&&o?tt(()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Qe(e)}}(e),{style:"currency",currency:o.trim(),minimumFractionDigits:i.digits,maximumFractionDigits:i.digits,useGrouping:it(e)}).format(a)):Je}function ot(e,t,i){const a=function(e){if(null==e||""===e)return;const t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0}(t);if(!a)return Je;const o="hour"in i||"minute"in i?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,r=void 0===o?{}:{hourCycle:o?"h12":"h23"},n=t=>new Intl.DateTimeFormat(Qe(e),{...i,...r,timeZone:t}).format(a);return tt(()=>{try{return n(function(e){const t=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!t||"UTC"===t)return e?.config?.time_zone||void 0}(e))}catch{return n(void 0)}})}function rt(e){const t=!1===e.available,i=F`${function(e){const t=e.unavailable?"mdi:alert-circle-outline":e.icon,i=e.controlUnavailable&&!e.unavailable,a=e.controlUnavailableLabel||"Control unavailable",o=e.unavailable?Je:e.state,r=(e.readings||[]).filter(Boolean).slice(0,2),n=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" "),s=void 0!==e.value,l=!e.status||"neutral"===e.status||e.on||e.unavailable?void 0:e.status;return F`<div
    class=${`family-device-tile ${s?"reading":""} ${e.className||""}`.replace(/\s+/g," ").trim()}
    style=${e.style||I}
  >
    <div class="family-device-layout">
      ${!e.disc||e.pending||e.unavailable?t||e.pending?F`<span class=${n} data-device-tone=${e.tone||"on"} data-tone=${Re(l)}
            >${e.pending?Me():F`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span
          >`:I:e.disc}
      <span class="family-device-text">
        ${e.name?e.shortName?F`<span class="family-device-name full">${e.name}</span
                ><span class="family-device-name short" aria-hidden="true">${e.shortName}</span>`:F`<span class="family-device-name">${e.name}</span>`:I}
        ${e.value&&!e.unavailable?F`<span class="family-device-value"
              >${e.value}${e.unit?F`<small>${e.unit}</small>`:I}</span
            >`:I}
        ${e.body??I}
        ${o||i?F`<span class="family-device-state"
              >${i?F`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${a}
                    aria-hidden=${o?I:"true"}
                    role=${o?"img":I}
                    aria-label=${o?a:I}
                  ></ha-icon>`:I}<span>${o||a}</span></span
            >`:I}
      </span>
      ${r.length?F`<span class="family-device-readings"
            >${r.map(e=>F`<span>${e}</span>`)}</span
          >`:I}
    </div>
  </div>`}({name:e.label,shortName:e.shortLabel,icon:e.icon,disc:e.disc,value:e.value??"",unit:e.unit,state:e.note,status:e.tone,on:e.on,tone:e.activeTone,unavailable:t})}${!e.status||t||e.ariaLabel?I:F`<span class="family-visually-hidden">${e.status}</span>`}`,a=`family-device-face ${e.on&&!t?"on":""} ${e.className||""}`.replace(/\s+/g," ").trim();return e.onClick?F`<button
        type="button"
        class=${a}
        title=${Re(t?void 0:e.status)}
        aria-label=${Re(e.ariaLabel)}
        aria-haspopup=${Re(e.hasPopup)}
        @click=${e.onClick}
      >${i}</button>`:F`<div class=${a} title=${Re(t?void 0:e.status)}>${i}</div>`}const nt=n`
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
  /* The transparent outline shows in high contrast, which drops fills and glows. */
  .family-device-face.on { background: var(--tile-face-active); outline: 1px solid transparent; outline-offset: -1px; }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
  /* The one picked out of a few, when nothing is on or at work: the tint and outline of a pressed toggle, and no glow. */
  .family-device-face.chosen {
    background: color-mix(in srgb, var(--primary-color) 16%, var(--tile-face));
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-device-face.chosen .family-device-state,
  .family-device-face.chosen .family-device-readings,
  .family-device-face.chosen .reading .family-device-name,
  .family-device-face.chosen .family-device-value small { color: var(--family-muted-active); }
  /* Only the contents fade: a see-through face would show a neighbour's glow. */
  .family-device-face:disabled { cursor: default; opacity: 1; }
  .family-device-face:disabled:not([aria-busy="true"]) > .family-device-tile:not(:has(.family-device-disc.unavailable)) { opacity: 0.45; }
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
  /* Without readings the text, or a bar in it, goes to the edge, and a long word breaks there. */
  .family-device-layout:has(> .family-device-text:last-child:not(:first-child)) { grid-template-columns: auto minmax(0, 1fr); }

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
  /* The main tile of a card: one size for its disc everywhere. */
  .family-device-disc.large { --disc: 52px; }
  .family-device-disc.large ha-icon { --glyph: 30px; }
  /* What stands beside it. */
  .family-main-reading { display: grid; gap: 2px; min-width: 0; }
  .family-main-label { font-size: 12px; font-weight: 400; line-height: 1.3; color: var(--secondary-text-color); }
  .family-main-value {
    font-size: 38px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .family-main-value small {
    margin-inline-start: 3px;
    font-size: 18px;
    font-weight: 400;
    letter-spacing: normal;
    color: var(--secondary-text-color);
  }
  /* A missing reading is a word at a calm size, not a number. */
  .family-main-value.family-unavailable { font-size: 18px; font-weight: 400; line-height: 1.4; letter-spacing: normal; color: var(--secondary-text-color); }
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
    /* "Unavailable" is just wider than the text column. */
    .family-device-disc.unavailable + .family-device-text .family-device-state { font-size: 11px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`,st=n`
  :host {
    display: block;
    color: var(--primary-text-color, #26352f);
    font-family: var(--paper-font-body1_-_font-family, inherit);
  }
  * {
    box-sizing: border-box;
  }
  button {
    -webkit-tap-highlight-color: transparent;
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

  /* The main tile: the balance on the left, the cup with its price on the right. */
  .hero {
    display: grid;
    gap: var(--tile-gap);
    padding: var(--tile-padding-large);
  }
  .hero-top {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .hero .family-main-reading {
    container-type: inline-size;
    flex: 1;
  }
  .allowance {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
  }
  .allowance strong {
    color: var(--primary-text-color);
    font-weight: 600;
  }
  /* A long amount gets smaller until it fits beside the cup, about 0.58em for a character. Below
     16px it wraps, only between the currency and the number. */
  .hero .family-main-value {
    display: flex;
    flex-wrap: wrap;
    font-size: clamp(
      16px,
      calc(100cqi / (var(--balance-chars, 6) * 0.58)),
      38px
    );
    white-space: nowrap;
  }
  .allowance.owed {
    color: var(--family-warning-text);
  }
  .cup-side {
    display: grid;
    flex: none;
    justify-items: center;
    gap: 4px;
  }
  .cup-wrap {
    position: relative;
    color: var(--primary-color);
  }
  .cup-art {
    display: block;
    width: 72px;
    overflow: visible;
    transform-origin: 50% 82%;
  }
  .price {
    white-space: nowrap;
  }
  .price:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .purchase {
    position: relative;
    width: 100%;
    min-height: 48px;
    font-size: 14px;
    overflow: hidden;
  }
  .purchase .amount {
    margin-inline-start: auto;
    opacity: 0.85;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
  }
  /* Equal halves; on a narrow phone the longer name takes what it needs. */
  .toolbar > .family-action {
    flex: 1;
    min-width: max-content;
  }
  .float-amount {
    position: absolute;
    /* Over the steam, clear of the cup. */
    inset: -3px 0 auto;
    display: flex;
    justify-content: center;
    color: var(--primary-text-color);
    font-weight: 600;
    font-size: 18px;
    white-space: nowrap;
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

  /* The library's disclosure, with the heading and aria-controls it has no place for. */
  .activity > h2 {
    margin: 0;
    font: inherit;
  }
  .activity .family-row {
    min-height: 56px;
    padding: 10px 12px;
    border-radius: inherit;
  }
  #coffee-activity {
    display: grid;
    gap: var(--tile-gap);
  }
  #coffee-activity[hidden] {
    display: none;
  }
  .entry {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 10px 0;
  }
  .entry + .entry {
    border-top: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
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
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  /* The quiet actions have no face: their icon stands under the discs of the entries. */
  .history-actions {
    justify-content: space-between;
    margin-inline: -7px;
  }

  /* A page of the dialog. */
  .page {
    display: grid;
    gap: var(--tile-gap);
  }
  .presets {
    display: flex;
    gap: var(--tile-gap);
  }
  .presets > .family-action {
    flex: 1;
    padding-inline: 8px;
  }
  .form-error {
    margin: 0;
    color: var(--family-error-text);
    font-size: 12px;
    line-height: 1.5;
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
  @container (max-width: 340px) {
    .hero-top {
      gap: 8px;
    }
    .toolbar > .family-action {
      gap: 6px;
      padding-inline: 10px;
    }
    .history-actions {
      margin-inline: 0;
    }
    .history-actions > .family-action {
      gap: 6px;
      padding-inline: 7px 2px;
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
`,lt={coffee:"mdi:coffee-outline",balance:"mdi:wallet-outline",price:"mdi:tag-outline",settings:de.settings,plus:de.add,check:de.check,adjust:de.edit,history:de.history,expand:de.expand,undo:de.undo},ct=e=>F`<ha-icon .icon=${lt[e]} aria-hidden="true"></ha-icon>`;function dt(e){return"coffee_tracker"===e?.attributes.integration&&"string"==typeof e.attributes.pool_id&&"balance_minor"in e.attributes}function ht(e){return(e/100).toFixed(2)}async function pt(e,t,i){const a=e.callWS?await e.callWS({type:"call_service",domain:"coffee_tracker",service:t,service_data:i,return_response:!0}):await e.callService("coffee_tracker",t,i,void 0,!1,!0);return a&&"object"==typeof a&&"response"in a?a.response:a}const ft={opening_balance:"Pool opened",add_funds:"Money added",buy_coffee:"Coffee purchased",set_balance:"Balance adjusted",set_price:"Cup price changed",undo:"Action undone"};class mt extends se{setConfig(e){this.config={...e}}change(e,t){const i={...this.config,[e]:t};this.config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}render(){if(!this.config)return F``;const e=Object.entries(this.hass?.states||{}).filter(([e,t])=>e.startsWith("sensor.")&&dt(t));return F`<label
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
      </p>`}}mt.properties={hass:{attribute:!1},config:{state:!0}},mt.styles=n`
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
  `,customElements.get("coffee-tracker-card-editor")||customElements.define("coffee-tracker-card-editor",mt);class ut extends se{constructor(){super(...arguments),this.history=[],this.historyLoading=!1,this.historyError="",this.hasMore=!1,this.nextBefore=null,this.pending=!1,this.pendingAction="",this.mode=null,this.settings=!1,this.amount="",this.note="",this.formError="",this.feedback="",this.error="",this.celebrating=!1,this.spent=0,this.failed=null,this.undoConfirm=!1,this.activityExpanded=!1,this.resetOpen=!1,this.resetSnapshot=null,this.formRevision=0,this.formBaseline={amount:"",note:""},this.operationEpoch=0,this.flow=new ze(this,{guard:e=>({pending:"navigate"===e&&this.pending,dirty:!(!this.mode||this.pending||this.failed||this.amount===this.formBaseline.amount&&this.note===this.formBaseline.note),discard:()=>{this.amount=this.formBaseline.amount,this.note=this.formBaseline.note}}),onChange:e=>{this.mode="add"===e||"balance"===e||"price"===e?e:null,this.settings="settings"===e,this.resetOpen="reset"===e,this.undoConfirm="undo"===e,this.formError="",this.mode&&(this.amount="balance"===this.mode?ht(this.pool?.balance||0):"price"===this.mode?ht(this.pool?.price||0):"",this.note="",this.formRevision=this.pool?.revision||0,this.formBaseline={amount:this.amount,note:this.note})}}),this.historyGeneration=0,this.observed="",this.feedbackDuration=6e3}setConfig(e){if(!e||"string"!=typeof e.entity||!e.entity.startsWith("sensor."))throw new Error("Select the Coffee Tracker balance sensor.");if(void 0!==e.title&&"string"!=typeof e.title)throw new Error("Title must be text.");this.config?.entity!==e.entity&&(this.flow.forceClose(!1),this.operationEpoch++,this.pending=!1,this.pendingAction="",this.resetOpen=!1,this.resetSnapshot=null,this.activityExpanded=!1,this.historyGeneration++,this.history=[],this.hasMore=!1,this.historyError="",this.historyLoading=!1,this.mode=null,this.settings=!1,this.failed=null,this.error="",this.feedback="",clearTimeout(this.feedbackTimer),this.observed=""),this.config={...e}}static getConfigElement(){return document.createElement("coffee-tracker-card-editor")}static getStubConfig(e){return{type:"custom:coffee-tracker-card",entity:Object.keys(e?.states||{}).find(t=>t.startsWith("sensor.")&&dt(e.states[t]))||""}}getCardSize(){return this.activityExpanded?7:4}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get pool(){return function(e){if(!dt(e)||["unknown","unavailable"].includes(e.state))return null;const t=e.attributes;return![t.balance_minor,t.cup_price_minor,t.revision,t.coffee_count].every(Number.isSafeInteger)||Number(t.cup_price_minor)<=0||"string"!=typeof t.currency?null:{balance:Number(t.balance_minor),price:Number(t.cup_price_minor),revision:Number(t.revision),currency:t.currency,count:Number(t.coffee_count)}}(this.hass?.states[this.config?.entity||""])}get online(){return!1!==this.hass?.connected&&!!this.pool}get supportsReset(){return!0===this.hass?.states[this.config?.entity||""]?.attributes.supports_reset}currency(e,t=this.pool?.currency||"EUR"){return at(this.hass,e/100,{currency:t,digits:2})}updated(e){const t=`${this.config?.entity}:${this.pool?.revision}:${this.online}`;t!==this.observed&&(this.observed=t,this.online&&this.loadHistory())}connectedCallback(){super.connectedCallback(),this.observed="",this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.resetOpen=!1,this.mode=null,this.settings=!1,this.undoConfirm=!1,this.historyGeneration++,clearTimeout(this.animationTimer),clearTimeout(this.feedbackTimer),this.celebrating=!1,this.feedback=""}async loadHistory(e=!1){const t=this.hass,i=this.config?.entity;if(!t||!i||!this.online)return;const a=++this.historyGeneration;this.historyLoading=!0,this.historyError="";try{const o={entity_id:i,limit:5};e&&null!==this.nextBefore&&(o.before=this.nextBefore);const r=await pt(t,"get_history",o);if(a!==this.historyGeneration||i!==this.config?.entity)return;if(!r||!Array.isArray(r.items))throw new Error("History response was not available.");if(e&&r.revision!==this.pool?.revision)return void this.loadHistory();this.history=e?[...this.history,...r.items.filter(e=>!this.history.some(t=>t.id===e.id))]:r.items,this.hasMore=r.has_more,this.nextBefore=r.next_before}catch(e){a===this.historyGeneration&&(this.historyError=this.errorText(e))}finally{a===this.historyGeneration&&(this.historyLoading=!1)}}errorText(e){return String(e&&"object"==typeof e&&"message"in e?e.message:e||"Could not reach Home Assistant.")}open(e,t){!this.pending&&e&&("settings"===this.flow.current?this.flow.push(e):this.flow.open(e,t))}close(){this.flow.close()}openReset(){this.pending||!this.online||!this.supportsReset||this.failed&&"reset_ledger"!==this.failed.name||("reset_ledger"!==this.failed?.name&&(this.resetSnapshot={...this.pool},this.error=""),"settings"===this.flow.current?this.flow.push("reset"):this.flow.open("reset",this.renderRoot.querySelector(".coffee-retry")??void 0))}closeReset(){this.flow.back()}confirmReset(){this.resetOpen&&this.resetSnapshot&&this.supportsReset&&("reset_ledger"===this.failed?.name?this.mutate(this.failed.name,this.failed.data,this.failed.label,this.failed):this.pool?.revision===this.resetSnapshot.revision&&this.mutate("reset_ledger",{confirmed:!0,expected_revision:this.resetSnapshot.revision},"Ledger reset. Previous activity was deleted."))}resetContent(e){if(!this.resetSnapshot)return I;const t="reset_ledger"===this.failed?.name,i=!t&&this.pool?.revision!==this.resetSnapshot.revision,a=this.currency(this.resetSnapshot.balance,this.resetSnapshot.currency);return F`
      <p id="reset-description" class="family-message">
        Delete all activity in <strong>${e}</strong> and reset its balance
        and coffee count to zero. This affects everyone using this pool and
        cannot be undone.
      </p>
      <div
        class="reset-summary ${a.length>9?"page":"family-tile-grid"}"
      >
        ${rt({label:"Current balance",shortLabel:"Balance",value:a,icon:lt.balance})}${rt({label:"Coffees recorded",shortLabel:"Coffees",value:String(this.resetSnapshot.count),icon:lt.coffee})}
      </div>
      <p class="family-hint">
        Cup price
        (${this.currency(this.resetSnapshot.price,this.resetSnapshot.currency)})
        and currency (${this.resetSnapshot.currency}) stay the same.
      </p>
      ${this.error?Le({tone:"error",message:this.error,body:t?"The reset was not confirmed. Retry the same request safely, or close and check the balance and activity. A retry will not delete any activity recorded after a completed reset.":void 0}):I}
      ${i?Le({tone:"warning",message:"The pool changed since you opened this confirmation. Review the latest balance before resetting.",body:F`<button
                type="button"
                class="family-action"
                data-action="review-reset"
                ?disabled=${this.pending||!this.online}
                @click=${()=>{this.resetSnapshot={...this.pool},this.error=""}}
              >
                Review latest balance
              </button>`}):I}
      ${this.pending?Le({message:"Resetting ledger. Closing this view will not cancel the request."}):I}
    `}resetFooter(){const e="reset_ledger"===this.failed?.name,t=!e&&this.pool?.revision!==this.resetSnapshot?.revision;return F`
      ${e?I:F`<button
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
        ${this.pending?F`${Me()}Resetting…`:e?"Retry reset":"Reset ledger"}
      </button>
    `}async mutate(e,t,i,a){if(this.pending||!this.online||!this.hass||!this.config||!a&&this.failed)return;const o=a||{name:e,data:{entity_id:this.config.entity,request_id:globalThis.crypto?.randomUUID?.()||`coffee-${Date.now()}-${Math.random().toString(36).slice(2)}`,...t},label:i,price:this.pool.price,entity:this.config.entity},r=this.operationEpoch,n=this.flow.generation;this.pending=!0,this.pendingAction=o.name,this.error="",this.feedback="",clearTimeout(this.feedbackTimer);try{const e=await pt(this.hass,o.name,o.data);if(r!==this.operationEpoch||this.config.entity!==o.entity)return;if(!e||!Number.isSafeInteger(e.revision)||!e.transaction_id)throw new Error("Home Assistant did not confirm this action.");if(this.failed=null,this.flow.isCurrent(n)&&this.flow.forceClose(),this.feedback=o.label,this.feedbackTimer=setTimeout(()=>{this.feedback=""},this.feedbackDuration),"reset_ledger"===o.name&&(this.resetOpen||(this.resetSnapshot=null),this.history=[],this.hasMore=!1,this.nextBefore=null,this.activityExpanded=!1,clearTimeout(this.animationTimer),this.celebrating=!1),"buy_coffee"===o.name){if(this.spent=e.cup_price_minor,this.celebrating=!1,await this.updateComplete,r!==this.operationEpoch||!this.isConnected)return;this.celebrating=!0,clearTimeout(this.animationTimer),this.animationTimer=setTimeout(()=>{this.celebrating=!1},1900)}this.loadHistory()}catch(e){r===this.operationEpoch&&this.config.entity===o.entity&&(this.failed=function(e){if(!e||"object"!=typeof e)return!1;const t=e;return["service_validation_error","unauthorized","invalid_format","not_found","unknown_command","stale_revision","invalid_amount","invalid_request","nothing_to_undo","cannot_undo","request_retired","request_conflict","confirmation_required","missing_request_id"].includes(t.code||"")||["stale_revision","invalid_amount","invalid_request","nothing_to_undo","cannot_undo","request_retired","request_conflict","confirmation_required","missing_request_id"].includes(t.translation_key||"")}(e)?null:o,this.error=this.errorText(e),this.loadHistory())}finally{r===this.operationEpoch&&(this.pending=!1,this.pendingAction="")}}buy(){this.pool&&this.mutate("buy_coffee",{expected_revision:this.pool.revision},"Coffee recorded. Enjoy your break.")}submit(e){if(e.preventDefault(),!this.pool||!this.mode)return;const t=function(e,t=!1){const i=e.trim().replace(",",".");if(!/^-?\d{1,12}(?:\.\d{1,2})?$/.test(i))return null;const[a,o=""]=i.split("."),r=100*Number(a)+(i.startsWith("-")?-1:1)*Number(o.padEnd(2,"0"));return!Number.isSafeInteger(r)||t&&r<=0?null:`${r<0?"-":""}${Math.floor(Math.abs(r)/100)}.${String(Math.abs(r)%100).padStart(2,"0")}`}(this.amount,"balance"!==this.mode);null!==t?"price"===this.mode&&Number(t)>1e4?this.formError="Cup price must be 10,000 or less.":"add"===this.mode?this.mutate("add_funds",{amount:t},`${this.currency(Math.round(100*Number(t)))} added to the pool.`):"balance"===this.mode?this.mutate("set_balance",{amount:t,expected_revision:this.formRevision,...this.note.trim()?{note:this.note.trim()}:{}},"Balance updated."):this.mutate("set_price",{amount:t,expected_revision:this.formRevision},"Cup price updated for future coffees."):this.formError="balance"===this.mode?"Enter an amount with up to two decimal places.":"Enter an amount greater than zero, with up to two decimal places."}date(e){return function(e,t,i={}){return ot(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(this.hass,e,{year:!1})}entry(e){const t=e.amount_minor>0,i="buy_coffee"===e.kind?"coffee":"set_price"===e.kind?"price":"undo"===e.kind?"undo":t?"plus":"adjust";return F`<div class="entry">
      ${Oe({icon:lt[i],tone:t?"success":"neutral"})}${He(ft[e.kind]||"Pool updated",F`<time datetime=${e.timestamp}
            >${this.date(e.timestamp)}</time
          >
          ·
          ${e.actor||"Automation"}${e.note?F`<br />${e.note}`:I}`)}
      <div class="family-row-trailing entry-value ${t?"credit":""}">
        <strong
          >${"set_price"===e.kind?this.currency(e.cup_price_minor):`${t?"+":""}${this.currency(e.amount_minor)}`}</strong
        >
        <small
          >${"set_price"===e.kind?"per cup":`${this.currency(e.balance_minor)} left`}</small
        >
      </div>
    </div>`}editPanel(){if(!this.mode)return I;const e="add"!==this.mode&&this.pool?.revision!==this.formRevision;return F`<form
        id="coffee-edit-form"
        class="family-surface family-group"
        @submit=${this.submit}
      >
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
                ${[5,10,20].map(e=>qe({label:this.currency(100*e),disabled:this.pending||!!this.failed,onClick:()=>{this.amount=e.toFixed(2)}}))}
              </div>`:I}${"balance"===this.mode?F`<label class="family-field"
                >Reason (optional)<input
                  class="family-input"
                  maxlength="200"
                  .value=${this.note}
                  ?disabled=${this.pending}
                  @input=${e=>{this.note=e.target.value}}
                  placeholder="e.g. Correcting a contribution"
              /></label>`:I}${this.formError?F`<p class="form-error" role="alert">${this.formError}</p>`:I}
      </form>
      <p class="family-hint">
        ${"add"===this.mode?"Record a contribution to the shared coffee pool.":"balance"===this.mode?"Set the correct total. The adjustment stays in the history.":"Applies to everyone. Previous coffees keep their original price."}
      </p>
      ${e?Le({tone:"warning",message:"The pool changed while you were editing. Review the current balance before saving.",action:{label:"Use latest value",onClick:()=>{this.formRevision=this.pool.revision,this.amount=ht("balance"===this.mode?this.pool.balance:this.pool.price),this.formBaseline={amount:this.amount,note:this.note}}}}):I}`}editFooter(){if(!this.mode)return I;const e="add"!==this.mode&&this.pool?.revision!==this.formRevision;return F`<button
        type="button"
        class="family-action"
        data-action="cancel-edit"
        ?disabled=${this.pending}
        @click=${this.flow.back}
      >
        Cancel
      </button>
      <button
        type="submit"
        form="coffee-edit-form"
        class="family-action primary form-submit"
        aria-busy=${this.pending?"true":"false"}
        ?disabled=${this.pending||!!this.failed||e||!this.online}
      >
        ${this.pending?F`${Me()}Saving…`:"add"===this.mode?"Add money":"balance"===this.mode?"Save balance":"Save cup price"}
      </button>`}settingsContent(){if(!this.pool)return I;const e=this.pending||!!this.failed||!this.online;return F`${De({label:"Price per cup",secondary:`${this.currency(this.pool.price)} · shared by everyone`,icon:lt.price,className:"settings-option price-option",hasPopup:!1,disabled:e,onClick:()=>this.open("price")})}${De({label:"Adjust balance",secondary:"Correct the total with an audit trail",icon:lt.adjust,className:"settings-option balance-option",hasPopup:!1,disabled:e,onClick:()=>this.open("balance")})}${De({label:"Reset ledger",secondary:this.supportsReset?"Delete activity and start the balance at zero":"Restart Home Assistant after updating to enable reset",icon:"mdi:delete-outline",tone:"error",className:"settings-option reset-option",hasPopup:!1,disabled:e||!this.supportsReset,onClick:()=>this.openReset()})}
      <p class="family-hint">
        Your balance and history are saved in Home Assistant, including after
        restarts.
      </p>`}renderFlow(e){const t=this.flow.current,i=this.error?Le({message:this.error,tone:"error",action:this.failed?{label:"reset_ledger"===this.failed.name?"Review reset":"Retry",onClick:()=>{const e=this.failed;"reset_ledger"===e?.name?this.openReset():e&&this.mutate(e.name,e.data,e.label,e)}}:void 0}):this.pending?Le({message:"Waiting for Home Assistant to confirm. Closing this view will not cancel the request."}):I,a="reset_ledger"===this.failed?.name,o="add"===t?"Add money":"balance"===t?"Adjust balance":"Price per cup";return Te(this.flow,{title:"settings"===t?"Coffee pool settings":"reset"===t?"Reset ledger?":"undo"===t?"Undo last action?":o,className:`${t}-dialog`,ariaDescribedBy:"reset"===t?"reset-description":void 0,footerLayout:"settings"===t||"reset"===t&&a?void 0:"equal",content:F`<div class="page">
        ${"reset"===t?this.resetContent(e):F`${i}${"settings"===t?this.settingsContent():"undo"===t?F`<p class="family-message">
                        Undo “${this.undoSnapshot?.label}”? A reversal will be
                        added to the history.
                      </p>`:this.editPanel()}`}
      </div>`,footer:"reset"===t?this.resetFooter():"undo"===t?F` <button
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
                  ${this.pending?F`${Me()}Undoing…`:"Undo action"}
                </button>`:"settings"===t?void 0:this.editFooter()})}activityContent(e,t){const i=this.history.find(e=>e.undoable);return F`${this.history.length||!this.historyError?F`<section
            class="history"
            aria-label="Coffee pool history"
            aria-busy=${this.historyLoading}
          >
            ${this.history.length?this.history.map(e=>this.entry(e)):je(this.historyLoading?{state:"loading",message:"Loading activity…"}:{state:"empty",message:"Your coffee story starts here. Add a contribution, then record your first coffee."})}
          </section>`:I}${this.historyError?je({state:"error",message:`History could not be loaded. ${this.historyError}`,retrying:this.historyLoading,onRetry:()=>{this.online&&this.loadHistory()}}):I}${i||this.hasMore?F`<div class="family-actions history-actions">
            ${i?F`<button
                    type="button"
                    class="family-action quiet"
                    data-action="undo"
                    aria-haspopup="dialog"
                    ?disabled=${t||this.historyLoading}
                    @click=${t=>{this.undoSnapshot={transaction_id:i.id,expected_revision:e.revision,label:ft[i.kind]||"last action"},this.flow.open("undo",t.currentTarget)}}
                  >
                    ${ct("undo")} Undo last action
                  </button>`:I}${this.hasMore?F`<button type="button" class="family-action quiet" data-action="more" aria-busy=${this.historyLoading?"true":"false"} ?disabled=${this.historyLoading||!this.online} @click=${()=>this.loadHistory(!0)}>${this.historyLoading?F`${Me()}Loading…`:F`${ct("expand")} Older activity`}</button>`:I}
          </div>`:I}`}disconnectedNotice(){return Le({tone:"warning",title:"Home Assistant is disconnected",message:"You can record a coffee again once it is back."})}render(){if(!this.config)return I;const e=this.pool,t=this.pending||!!this.failed||!this.online,i=!1===this.hass?.connected,a=this.online&&(this.celebrating||this.pending&&"buy_coffee"===this.pendingAction),o=e?this.currency(e.balance):"",r=e?Math.floor(Math.max(0,e.balance)/e.price):0,n=this.config.title||String(this.hass?.states[this.config.entity]?.attributes.friendly_name||"Coffee pool").replace(/ balance$/i,"");return F`<ha-card
      ><div class="container">
        <div class="root">
          <header class="family-header">
            <div class="brand family-brand ${a?"on":""}">
              ${ct("coffee")}
            </div>
            <div class="family-identity">
              <h1 class="family-title">${n}</h1>
            </div>
            <button
              class="family-icon-button"
              data-action="settings"
              aria-label="Coffee pool settings"
              ?disabled=${!this.online}
              aria-haspopup="dialog"
              @click=${e=>this.flow.open("settings",e.currentTarget)}
            >
              ${ct("settings")}
            </button>
          </header>
          ${e?F`<div class="family-tile-wrap">
                    ${s=function(e,t="static",i=!1){return e&&"none"!==t&&i?{style:`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong}; ${"pulse"===t?"animation: glowPulse 2.4s ease-in-out infinite;":""} box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`,overlay:F`<div class="glow-overlay" aria-hidden="true"></div>`}:{style:"",overlay:I}}(Ye.active,"static",a),F`<div class="glow-under" style=${s.style} aria-hidden="true">
    ${s.overlay}
  </div>`}
                    <section
                      class="family-surface hero ${a?"on":""}"
                      aria-label="Coffee pool balance"
                    >
                      <div class="hero-top">
                        <div
                          class="family-main-reading"
                          style=${`--balance-chars:${o.length}`}
                        >
                          <span class="family-main-label"
                            >Available balance</span
                          >
                          <strong class="family-main-value" data-balance
                            >${function(e){const t=/^(\P{Nd}*\s)?(\P{Nd}*\p{Nd}(?:.*\p{Nd})?)(?:(\s)(\P{Nd}+))?$/u.exec(e);if(!t)return[e];const[,i,a,o,r]=t;return[i,r?a+o:a,r].filter(e=>!!e)}(o).map(e=>F`<span>${e}</span>`)}</strong
                          >
                          <span
                            class="allowance ${e.balance<0?"owed":""}"
                            >${e.balance<0?"Add money to settle the balance":F`Enough for <strong>${r}</strong> ${1===r?"coffee":"coffees"}`}</span
                          >
                        </div>
                        <div class="cup-side">
                          <div
                            class="cup-wrap ${this.celebrating?"celebrate":""}"
                          >
                            ${F`<svg
    class="cup-art"
    aria-hidden="true"
    viewBox="20 2 138 143"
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
  </svg>`}${this.celebrating?F`<span class="float-amount">−${this.currency(this.spent)}</span>`:I}
                          </div>
                          <button
                            type="button"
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
                      </div>
                      <button
                        type="button"
                        class="family-action primary purchase ${this.celebrating?"celebrate":""}"
                        data-action="buy"
                        aria-busy=${this.pending&&!this.mode?"true":"false"}
                        ?disabled=${t}
                        @click=${this.buy}
                      >
                        ${this.pending&&!this.mode?Me():ct(this.celebrating?"check":"coffee")}<span
                          >${this.pending&&!this.mode?"buy_coffee"===this.pendingAction?"Recording…":"Saving…":this.celebrating?"Enjoy your coffee":"Coffee purchased"}</span
                        ><span class="amount"
                          >−${this.currency(e.price)}</span
                        >
                      </button>
                      <div class="family-actions toolbar">
                        <button
                          class="family-action"
                          data-action="add"
                          aria-haspopup="dialog"
                          ?disabled=${t}
                          @click=${e=>this.open("add",e.currentTarget)}
                        >
                          ${ct("plus")} Add money</button
                        ><button
                          class="family-action"
                          data-action="balance"
                          aria-haspopup="dialog"
                          ?disabled=${t}
                          @click=${e=>this.open("balance",e.currentTarget)}
                        >
                          ${ct("adjust")} Adjust balance
                        </button>
                      </div>
                    </section>
                  </div>
                  ${this.pending&&"reset_ledger"===this.pendingAction&&!this.resetOpen?Le({message:"Resetting ledger… Waiting for Home Assistant to confirm."}):I}${i?this.disconnectedNotice():I}${e.balance<e.price&&e.balance>=0?Le({tone:"warning",message:"Time for a top-up. You can still record a coffee; the balance will go below zero."}):I}${this.error&&!this.resetOpen?Le({tone:"error",message:this.error,body:this.failed?"The action was not confirmed. Retry safely with the same request, or check the history before dismissing.":"This action was declined. Review the current values and try again.",action:this.failed?{label:"reset_ledger"===this.failed.name?"Review reset":"Retry",className:"coffee-retry",hasPopup:"reset_ledger"===this.failed.name?"dialog":void 0,disabled:this.pending||!this.online,onClick:()=>{"reset_ledger"===this.failed?.name?this.openReset():this.failed&&this.mutate(this.failed.name,this.failed.data,this.failed.label,this.failed)}}:void 0,actions:[{label:"Dismiss",emphasis:"quiet",className:"coffee-dismiss",disabled:this.pending,onClick:()=>{this.failed=null,this.error="",this.loadHistory()}}]}):I}${this.feedback?Le({message:this.feedback,tone:"success"}):I}
                  <section class="family-disclosure family-surface activity">
                    <h2>
                      <button
                        type="button"
                        class="family-row"
                        data-action="activity"
                        aria-expanded=${this.activityExpanded}
                        aria-controls="coffee-activity"
                        @click=${()=>{this.activityExpanded=!this.activityExpanded,this.undoConfirm=!1}}
                      >
                        ${Oe({icon:lt.history})}${He("Activity",`${e.count} ${1===e.count?"coffee":"coffees"} enjoyed`)}<ha-icon
                          class="family-row-next"
                          icon=${this.activityExpanded?"mdi:chevron-up":"mdi:chevron-down"}
                          aria-hidden="true"
                        ></ha-icon>
                      </button>
                    </h2>
                    <div
                      id="coffee-activity"
                      class="family-disclosure-content"
                      ?hidden=${!this.activityExpanded}
                    >
                      ${this.activityExpanded?this.activityContent(e,t):I}
                    </div>
                  </section>`:i?this.disconnectedNotice():this.hass?.states[this.config.entity]?Le({tone:"unavailable",message:"The coffee pool is unavailable. Controls will return when the integration reconnects."}):Le({message:"Select a Coffee Tracker balance sensor in the card settings."})}
        </div>
      </div>
      ${this.renderFlow(n)}</ha-card
    >`;var s}}ut.properties={hass:{attribute:!1},config:{state:!0},history:{state:!0},historyLoading:{state:!0},historyError:{state:!0},hasMore:{state:!0},pending:{state:!0},pendingAction:{state:!0},mode:{state:!0},settings:{state:!0},amount:{state:!0},note:{state:!0},formError:{state:!0},feedback:{state:!0},error:{state:!0},celebrating:{state:!0},spent:{state:!0},failed:{state:!0},undoConfirm:{state:!0},activityExpanded:{state:!0},resetOpen:{state:!0},resetSnapshot:{state:!0}},ut.styles=[ce,st,pe,fe,me,Be,Fe,Ge,nt,Ke],customElements.get("coffee-tracker-card")||customElements.define("coffee-tracker-card",ut);const gt=window;gt.customCards=gt.customCards||[],gt.customCards.some(e=>"coffee-tracker-card"===e.type)||gt.customCards.push({type:"coffee-tracker-card",name:"Coffee Tracker",description:"A shared coffee pool with contributions, one-tap coffees, and an activity history.",preview:!0});export{ut as CoffeeTrackerCard};
