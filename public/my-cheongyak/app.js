(()=>{var i_=Object.create;var Fg=Object.defineProperty;var r_=Object.getOwnPropertyDescriptor;var u_=Object.getOwnPropertyNames;var c_=Object.getPrototypeOf,s_=Object.prototype.hasOwnProperty;var wt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(l){throw n=[l],l}};var yn=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var f_=(t,e,n,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of u_(e))!s_.call(t,o)&&o!==n&&Fg(t,o,{get:()=>e[o],enumerable:!(l=r_(e,o))||l.enumerable});return t};var xo=(t,e,n)=>(n=t!=null?i_(c_(t)):{},f_(e||!t||!t.__esModule?Fg(n,"default",{value:t,enumerable:!0}):n,t));var fm=yn(se=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nd=Symbol.for("react.transitional.element"),d_=Symbol.for("react.portal"),h_=Symbol.for("react.fragment"),g_=Symbol.for("react.strict_mode"),m_=Symbol.for("react.profiler"),y_=Symbol.for("react.consumer"),p_=Symbol.for("react.context"),v_=Symbol.for("react.forward_ref"),b_=Symbol.for("react.suspense"),S_=Symbol.for("react.memo"),lm=Symbol.for("react.lazy"),__=Symbol.for("react.activity"),x_=Symbol.for("react.view_transition"),Wg=Symbol.iterator;function w_(t){return t===null||typeof t!="object"?null:(t=Wg&&t[Wg]||t["@@iterator"],typeof t=="function"?t:null)}var om={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},am=Object.assign,im={};function Na(t,e,n){this.props=t,this.context=e,this.refs=im,this.updater=n||om}Na.prototype.isReactComponent={};Na.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Na.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function rm(){}rm.prototype=Na.prototype;function Cd(t,e,n){this.props=t,this.context=e,this.refs=im,this.updater=n||om}var Md=Cd.prototype=new rm;Md.constructor=Cd;am(Md,Na.prototype);Md.isPureReactComponent=!0;var em=Array.isArray;function Ed(){}var Fe={H:null,A:null,T:null,S:null},um=Object.prototype.hasOwnProperty;function zd(t,e,n){var l=n.ref;return{$$typeof:Nd,type:t,key:e,ref:l!==void 0?l:null,props:n}}function E_(t,e){return zd(t.type,e,t.props)}function Td(t){return typeof t=="object"&&t!==null&&t.$$typeof===Nd}function N_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var tm=/\/+/g;function wd(t,e){return typeof t=="object"&&t!==null&&t.key!=null?N_(""+t.key):e.toString(36)}function C_(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Ed,Ed):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ea(t,e,n,l,o){var a=typeof t;(a==="undefined"||a==="boolean")&&(t=null);var i=!1;if(t===null)i=!0;else switch(a){case"bigint":case"string":case"number":i=!0;break;case"object":switch(t.$$typeof){case Nd:case d_:i=!0;break;case lm:return i=t._init,Ea(i(t._payload),e,n,l,o)}}if(i)return o=o(t),i=l===""?"."+wd(t,0):l,em(o)?(n="",i!=null&&(n=i.replace(tm,"$&/")+"/"),Ea(o,e,n,"",function(c){return c})):o!=null&&(Td(o)&&(o=E_(o,n+(o.key==null||t&&t.key===o.key?"":(""+o.key).replace(tm,"$&/")+"/")+i)),e.push(o)),1;i=0;var r=l===""?".":l+":";if(em(t))for(var u=0;u<t.length;u++)l=t[u],a=r+wd(l,u),i+=Ea(l,e,n,a,o);else if(u=w_(t),typeof u=="function")for(t=u.call(t),u=0;!(l=t.next()).done;)l=l.value,a=r+wd(l,u++),i+=Ea(l,e,n,a,o);else if(a==="object"){if(typeof t.then=="function")return Ea(C_(t),e,n,l,o);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return i}function ec(t,e,n){if(t==null)return t;var l=[],o=0;return Ea(t,l,"","",function(a){return e.call(n,a,o++)}),l}function M_(t){if(t._status===-1){var e=t._result,n=e();n.then(function(l){(t._status===0||t._status===-1)&&(t._status=1,t._result=l,n.status===void 0&&(n.status="fulfilled",n.value=l))},function(l){(t._status===0||t._status===-1)&&(t._status=2,t._result=l,n.status===void 0&&(n.status="rejected",n.reason=l))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var nm=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function cm(t){var e=Fe.T,n={};n.types=e!==null?e.types:null,Fe.T=n;try{var l=t(),o=Fe.S;o!==null&&o(n,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(Ed,nm)}catch(a){nm(a)}finally{e!==null&&n.types!==null&&(e.types=n.types),Fe.T=e}}function sm(t){var e=Fe.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else cm(sm.bind(null,t))}var z_={map:ec,forEach:function(t,e,n){ec(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ec(t,function(){e++}),e},toArray:function(t){return ec(t,function(e){return e})||[]},only:function(t){if(!Td(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};se.Activity=__;se.Children=z_;se.Component=Na;se.Fragment=h_;se.Profiler=m_;se.PureComponent=Cd;se.StrictMode=g_;se.Suspense=b_;se.ViewTransition=x_;se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Fe;se.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Fe.H.useMemoCache(t)}};se.addTransitionType=sm;se.cache=function(t){return function(){return t.apply(null,arguments)}};se.cacheSignal=function(){return null};se.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var l=am({},t.props),o=t.key;if(e!=null)for(a in e.key!==void 0&&(o=""+e.key),e)!um.call(e,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&e.ref===void 0||(l[a]=e[a]);var a=arguments.length-2;if(a===1)l.children=n;else if(1<a){for(var i=Array(a),r=0;r<a;r++)i[r]=arguments[r+2];l.children=i}return zd(t.type,o,l)};se.createContext=function(t){return t={$$typeof:p_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:y_,_context:t},t};se.createElement=function(t,e,n){var l,o={},a=null;if(e!=null)for(l in e.key!==void 0&&(a=""+e.key),e)um.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(o[l]=e[l]);var i=arguments.length-2;if(i===1)o.children=n;else if(1<i){for(var r=Array(i),u=0;u<i;u++)r[u]=arguments[u+2];o.children=r}if(t&&t.defaultProps)for(l in i=t.defaultProps,i)o[l]===void 0&&(o[l]=i[l]);return zd(t,a,o)};se.createRef=function(){return{current:null}};se.forwardRef=function(t){return{$$typeof:v_,render:t}};se.isValidElement=Td;se.lazy=function(t){return{$$typeof:lm,_payload:{_status:-1,_result:t},_init:M_}};se.memo=function(t,e){return{$$typeof:S_,type:t,compare:e===void 0?null:e}};se.startTransition=cm;se.unstable_useCacheRefresh=function(){return Fe.H.useCacheRefresh()};se.use=function(t){return Fe.H.use(t)};se.useActionState=function(t,e,n){return Fe.H.useActionState(t,e,n)};se.useCallback=function(t,e){return Fe.H.useCallback(t,e)};se.useContext=function(t){return Fe.H.useContext(t)};se.useDebugValue=function(){};se.useDeferredValue=function(t,e){return Fe.H.useDeferredValue(t,e)};se.useEffect=function(t,e){return Fe.H.useEffect(t,e)};se.useEffectEvent=function(t){return Fe.H.useEffectEvent(t)};se.useId=function(){return Fe.H.useId()};se.useImperativeHandle=function(t,e,n){return Fe.H.useImperativeHandle(t,e,n)};se.useInsertionEffect=function(t,e){return Fe.H.useInsertionEffect(t,e)};se.useLayoutEffect=function(t,e){return Fe.H.useLayoutEffect(t,e)};se.useMemo=function(t,e){return Fe.H.useMemo(t,e)};se.useOptimistic=function(t,e){return Fe.H.useOptimistic(t,e)};se.useReducer=function(t,e,n){return Fe.H.useReducer(t,e,n)};se.useRef=function(t){return Fe.H.useRef(t)};se.useState=function(t){return Fe.H.useState(t)};se.useSyncExternalStore=function(t,e,n){return Fe.H.useSyncExternalStore(t,e,n)};se.useTransition=function(){return Fe.H.useTransition()};se.version="19.3.1"});var wo=yn((Zz,dm)=>{"use strict";dm.exports=fm()});var xm=yn(it=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Rd(t,e){var n=t.length;t.push(e);e:for(;0<n;){var l=n-1>>>1,o=t[l];if(0<tc(o,e))t[l]=e,t[n]=o,n=l;else break e}}function Xn(t){return t.length===0?null:t[0]}function lc(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var l=0,o=t.length,a=o>>>1;l<a;){var i=2*(l+1)-1,r=t[i],u=i+1,c=t[u];if(0>tc(r,n))u<o&&0>tc(c,r)?(t[l]=c,t[u]=n,l=u):(t[l]=r,t[i]=n,l=i);else if(u<o&&0>tc(c,n))t[l]=c,t[u]=n,l=u;else break e}}return e}function tc(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}it.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(hm=performance,it.unstable_now=function(){return hm.now()}):(Od=Date,gm=Od.now(),it.unstable_now=function(){return Od.now()-gm});var hm,Od,gm,rl=[],Bl=[],T_=1,pn=null,Ut=3,Hd=!1,xr=!1,wr=!1,Bd=!1,pm=typeof setTimeout=="function"?setTimeout:null,vm=typeof clearTimeout=="function"?clearTimeout:null,mm=typeof setImmediate<"u"?setImmediate:null;function nc(t){for(var e=Xn(Bl);e!==null;){if(e.callback===null)lc(Bl);else if(e.startTime<=t)lc(Bl),e.sortIndex=e.expirationTime,Rd(rl,e);else break;e=Xn(Bl)}}function Ud(t){if(wr=!1,nc(t),!xr)if(Xn(rl)!==null)xr=!0,Ma||(Ma=!0,Ca());else{var e=Xn(Bl);e!==null&&Yd(Ud,e.startTime-t)}}var Ma=!1,Er=-1,bm=5,Sm=-1;function _m(){return Bd?!0:!(it.unstable_now()-Sm<bm)}function Ad(){if(Bd=!1,Ma){var t=it.unstable_now();Sm=t;var e=!0;try{e:{xr=!1,wr&&(wr=!1,vm(Er),Er=-1),Hd=!0;var n=Ut;try{t:{for(nc(t),pn=Xn(rl);pn!==null&&!(pn.expirationTime>t&&_m());){var l=pn.callback;if(typeof l=="function"){pn.callback=null,Ut=pn.priorityLevel;var o=l(pn.expirationTime<=t);if(t=it.unstable_now(),typeof o=="function"){pn.callback=o,nc(t),e=!0;break t}pn===Xn(rl)&&lc(rl),nc(t)}else lc(rl);pn=Xn(rl)}if(pn!==null)e=!0;else{var a=Xn(Bl);a!==null&&Yd(Ud,a.startTime-t),e=!1}}break e}finally{pn=null,Ut=n,Hd=!1}e=void 0}}finally{e?Ca():Ma=!1}}}var Ca;typeof mm=="function"?Ca=function(){mm(Ad)}:typeof MessageChannel<"u"?(Dd=new MessageChannel,ym=Dd.port2,Dd.port1.onmessage=Ad,Ca=function(){ym.postMessage(null)}):Ca=function(){pm(Ad,0)};var Dd,ym;function Yd(t,e){Er=pm(function(){t(it.unstable_now())},e)}it.unstable_IdlePriority=5;it.unstable_ImmediatePriority=1;it.unstable_LowPriority=4;it.unstable_NormalPriority=3;it.unstable_Profiling=null;it.unstable_UserBlockingPriority=2;it.unstable_cancelCallback=function(t){t.callback=null};it.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):bm=0<t?Math.floor(1e3/t):5};it.unstable_getCurrentPriorityLevel=function(){return Ut};it.unstable_next=function(t){switch(Ut){case 1:case 2:case 3:var e=3;break;default:e=Ut}var n=Ut;Ut=e;try{return t()}finally{Ut=n}};it.unstable_requestPaint=function(){Bd=!0};it.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Ut;Ut=t;try{return e()}finally{Ut=n}};it.unstable_scheduleCallback=function(t,e,n){var l=it.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?l+n:l):n=l,t){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,t={id:T_++,callback:e,priorityLevel:t,startTime:n,expirationTime:o,sortIndex:-1},n>l?(t.sortIndex=n,Rd(Bl,t),Xn(rl)===null&&t===Xn(Bl)&&(wr?(vm(Er),Er=-1):wr=!0,Yd(Ud,n-l))):(t.sortIndex=o,Rd(rl,t),xr||Hd||(xr=!0,Ma||(Ma=!0,Ca()))),t};it.unstable_shouldYield=_m;it.unstable_wrapCallback=function(t){var e=Ut;return function(){var n=Ut;Ut=e;try{return t.apply(this,arguments)}finally{Ut=n}}}});var Em=yn((jz,wm)=>{"use strict";wm.exports=xm()});var Mm=yn(Yt=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O_=wo();function Cm(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ul(){}var Xt={d:{f:Ul,r:function(){throw Error(Cm(522))},D:Ul,C:Ul,L:Ul,m:Ul,X:Ul,S:Ul,M:Ul},p:0,findDOMNode:null},A_=Symbol.for("react.portal"),D_=Symbol.for("react.recoverable"),Nm=Symbol.for("react.optimistic_key");function R_(t,e,n){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:A_,key:l==null?null:l===Nm?Nm:""+l,children:t,containerInfo:e,implementation:n}}var Nr=O_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function oc(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Yt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xt;Yt.browser=function(t){return{$$typeof:D_,_reason:t}};Yt.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Cm(299));return R_(t,e,null,n)};Yt.flushSync=function(t){var e=Nr.T,n=Xt.p;try{if(Nr.T=null,Xt.p=2,t)return t()}finally{Nr.T=e,Xt.p=n,Xt.d.f()}};Yt.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Xt.d.C(t,e))};Yt.prefetchDNS=function(t){typeof t=="string"&&Xt.d.D(t)};Yt.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,l=oc(n,e.crossOrigin),o=typeof e.integrity=="string"?e.integrity:void 0,a=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Xt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:o,fetchPriority:a}):n==="script"&&Xt.d.X(t,{crossOrigin:l,integrity:o,fetchPriority:a,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Yt.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=oc(e.as,e.crossOrigin);Xt.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Xt.d.M(t)};Yt.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,l=oc(n,e.crossOrigin);Xt.d.L(t,n,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Yt.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=oc(e.as,e.crossOrigin);Xt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Xt.d.m(t)};Yt.requestFormReset=function(t){Xt.d.r(t)};Yt.unstable_batchedUpdates=function(t,e){return t(e)};Yt.useFormState=function(t,e,n){return Nr.H.useFormState(t,e,n)};Yt.useFormStatus=function(){return Nr.H.useHostTransitionStatus()};Yt.version="19.3.1"});var Ld=yn((Kz,Tm)=>{"use strict";function zm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zm)}catch(t){console.error(t)}}zm(),Tm.exports=Mm()});var mb=yn(ks=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _t=Em(),gp=wo(),H_=Ld();function Q(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function mp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function du(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function yp(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function pp(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Om(t){if(du(t)!==t)throw Error(Q(188))}function B_(t){var e=t.alternate;if(!e){if(e=du(t),e===null)throw Error(Q(188));return e!==t?null:t}for(var n=t,l=e;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(l=o.return,l!==null){n=l;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return Om(o),t;if(a===l)return Om(o),e;a=a.sibling}throw Error(Q(188))}if(n.return!==l.return)n=o,l=a;else{for(var i=!1,r=o.child;r;){if(r===n){i=!0,n=o,l=a;break}if(r===l){i=!0,l=o,n=a;break}r=r.sibling}if(!i){for(r=a.child;r;){if(r===n){i=!0,n=a,l=o;break}if(r===l){i=!0,l=a,n=o;break}r=r.sibling}if(!i)throw Error(Q(189))}}if(n.alternate!==l)throw Error(Q(190))}if(n.tag!==3)throw Error(Q(188));return n.stateNode.current===n?t:e}function vp(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=vp(t),e!==null)return e;t=t.sibling}return null}function Ft(t,e,n,l,o,a){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,l,o,a)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&Ft(t.child,e,n,l,o,a))return!0;t=t.sibling}return!1}function Go(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function Am(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function bp(t){var e=[null,null],n=Go(t);return n===null||Sp(e,t,n.child,{foundSelf:!1}),e}function Sp(t,e,n,l){for(;n!==null;){if(n===e)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Sp(t,e,n.child,l))return!0;n=n.sibling}return!1}function St(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(Q(559))}}var Ha=null,y0=null;function U_(t,e,n){return t===n?!0:t===e?(Ha=t,!0):!1}function Y_(t,e,n){return t===n?(y0=t,!1):t===e?(y0!==null&&(Ha=t),!0):!1}function Dm(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function p0(t,e,n){for(var l=0,o=t;o;o=n(o))l++;o=0;for(var a=e;a;a=n(a))o++;for(;0<l-o;)t=n(t),l--;for(;0<o-l;)e=n(e),o--;for(;l--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var Je=Object.assign,L_=Symbol.for("react.element"),ac=Symbol.for("react.transitional.element"),Dr=Symbol.for("react.portal"),Ba=Symbol.for("react.fragment"),_p=Symbol.for("react.strict_mode"),v0=Symbol.for("react.profiler"),xp=Symbol.for("react.consumer"),Qn=Symbol.for("react.context"),Mh=Symbol.for("react.forward_ref"),b0=Symbol.for("react.suspense"),S0=Symbol.for("react.suspense_list"),zh=Symbol.for("react.memo"),Xl=Symbol.for("react.lazy"),_0=Symbol.for("react.activity"),k_=Symbol.for("react.legacy_hidden"),X_=Symbol.for("react.memo_cache_sentinel"),x0=Symbol.for("react.view_transition"),V_=Symbol.for("react.recoverable"),Rm=Symbol.iterator;function Cr(t){return t===null||typeof t!="object"?null:(t=Rm&&t[Rm]||t["@@iterator"],typeof t=="function"?t:null)}var q_=Symbol.for("react.client.reference");function w0(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===q_?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ba:return"Fragment";case v0:return"Profiler";case _p:return"StrictMode";case b0:return"Suspense";case S0:return"SuspenseList";case _0:return"Activity";case x0:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Dr:return"Portal";case Qn:return t.displayName||"Context";case xp:return(t._context.displayName||"Context")+".Consumer";case Mh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case zh:return e=t.displayName||null,e!==null?e:w0(t.type)||"Memo";case Xl:e=t._payload,t=t._init;try{return w0(t(e))}catch{}}return null}var Rr=Array.isArray,ue=gp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,He=H_.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ao={pending:!1,data:null,method:null,action:null},E0=[],Ua=-1;function Wn(t){return{current:t}}function Dt(t){0>Ua||(t.current=E0[Ua],E0[Ua]=null,Ua--)}function tt(t,e){Ua++,E0[Ua]=t.current,t.current=e}var Jn=Wn(null),Jr=Wn(null),$l=Wn(null),jc=Wn(null);function Qc(t,e){switch(tt($l,e),tt(Jr,t),tt(Jn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Ky(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Ky(e),t=G2(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Dt(Jn),tt(Jn,t)}function ni(){Dt(Jn),Dt(Jr),Dt($l)}function N0(t){var e=t.memoizedState;e!==null&&(di._currentValue=e.memoizedState,tt(jc,t)),e=Jn.current;var n=G2(e,t.type);e!==n&&(tt(Jr,t),tt(Jn,n))}function Kc(t){Jr.current===t&&(Dt(Jn),Dt(Jr)),jc.current===t&&(Dt(jc),di._currentValue=Ao)}var kd,Hm;function Ll(t){if(kd===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);kd=e&&e[1]||"",Hm=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kd+t+Hm}var Xd=!1;function Vd(t,e){if(!t||Xd)return"";Xd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(b){var f=b}Reflect.construct(t,[],d)}else{try{d.call()}catch(b){f=b}d=!1;try{var m=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new t}finally{d&&(m!==void 0?Object.defineProperty(t.prototype,"props",m):delete t.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(d=t())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=l.DetermineComponentFrameRoot(),i=a[0],r=a[1];if(i&&r){var u=i.split(`
`),c=r.split(`
`);for(o=l=0;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;for(;o<c.length&&!c[o].includes("DetermineComponentFrameRoot");)o++;if(l===u.length||o===c.length)for(l=u.length-1,o=c.length-1;1<=l&&0<=o&&u[l]!==c[o];)o--;for(;1<=l&&0<=o;l--,o--)if(u[l]!==c[o]){if(l!==1||o!==1)do if(l--,o--,0>o||u[l]!==c[o]){var s=`
`+u[l].replace(" at new "," at ");return t.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",t.displayName)),s}while(1<=l&&0<=o);break}}}finally{Xd=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Ll(n):""}function Z_(t,e){switch(t.tag){case 26:case 27:case 5:return Ll(t.type);case 16:return Ll("Lazy");case 13:return t.child!==e&&e!==null?Ll("Suspense Fallback"):Ll("Suspense");case 19:return Ll("SuspenseList");case 0:case 15:return Vd(t.type,!1);case 11:return Vd(t.type.render,!1);case 1:return Vd(t.type,!0);case 31:return Ll("Activity");case 30:return Ll("ViewTransition");default:return""}}function Bm(t){try{var e="",n=null;do e+=Z_(t,n),n=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var C0=Object.prototype.hasOwnProperty,Th=_t.unstable_scheduleCallback,qd=_t.unstable_cancelCallback,G_=_t.unstable_shouldYield,j_=_t.unstable_requestPaint,un=_t.unstable_now,Q_=_t.unstable_getCurrentPriorityLevel,wp=_t.unstable_ImmediatePriority,Ep=_t.unstable_UserBlockingPriority,Ic=_t.unstable_NormalPriority,K_=_t.unstable_LowPriority,Np=_t.unstable_IdlePriority,I_=_t.log,$_=_t.unstable_setDisableYieldValue,hu=null,cn=null;function Zl(t){if(typeof I_=="function"&&$_(t),cn&&typeof cn.setStrictMode=="function")try{cn.setStrictMode(hu,t)}catch{}}var sn=Math.clz32?Math.clz32:F_,J_=Math.log,P_=Math.LN2;function F_(t){return t>>>=0,t===0?32:31-(J_(t)/P_|0)|0}var ic=256,rc=262144,uc=4194304;function Co(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ss(t,e,n){var l=t.pendingLanes;if(l===0)return 0;var o=0,a=t.suspendedLanes,i=t.pingedLanes;t=t.warmLanes;var r=l&134217727;return r!==0?(l=r&~a,l!==0?o=Co(l):(i&=r,i!==0?o=Co(i):n||(n=r&~t,n!==0&&(o=Co(n))))):(r=l&~a,r!==0?o=Co(r):i!==0?o=Co(i):n||(n=l&~t,n!==0&&(o=Co(n)))),o===0?0:e!==0&&e!==o&&(e&a)===0&&(a=o&-o,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:o}function gu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Cp(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var l=31-sn(n),o=1<<l;e|=t[l],n&=~o}return e}function W_(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mp(){var t=uc;return uc<<=1,(uc&62914560)===0&&(uc=4194304),t}function Zd(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function mu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ex(t,e,n,l,o,a){var i=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var r=t.entanglements,u=t.expirationTimes,c=t.hiddenUpdates;for(n=i&~n;0<n;){var s=31-sn(n),d=1<<s;r[s]=0,u[s]=-1;var f=c[s];if(f!==null)for(c[s]=null,s=0;s<f.length;s++){var m=f[s];m!==null&&(m.lane&=-536870913)}n&=~d}l!==0&&zp(t,l,0),a!==0&&o===0&&t.tag!==0&&(t.suspendedLanes|=a&~(i&~e))}function zp(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-sn(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|n&261930}function Tp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var l=31-sn(n),o=1<<l;o&e|t[l]&e&&(t[l]|=e),n&=~o}}function Op(t,e){var n=e&-e;return n=(n&42)!==0?1:Oh(n),(n&(t.suspendedLanes|e))!==0?0:n}function Oh(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ah(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ap(){var t=He.p;return t!==0?t:(t=window.event,t===void 0?32:db(t.type))}function Um(t,e){var n=He.p;try{return He.p=t,e()}finally{He.p=n}}var Sl=Math.random().toString(36).slice(2),Ot="__reactFiber$"+Sl,Wt="__reactProps$"+Sl,mi="__reactContainer$"+Sl,Ym="__reactEvents$"+Sl,tx="__reactListeners$"+Sl,nx="__reactHandles$"+Sl,Lm="__reactResources$"+Sl,yu="__reactMarker$"+Sl,$c="__reactLoad$"+Sl;function _s(t){delete t[Ot],delete t[Wt],delete t[tx],delete t[nx]}function To(t){var e;if(e=t[Ot])return e;for(var n=t.parentNode;n;){if(e=n[mi]||n[Ot]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=tp(t);t!==null;){if(n=t[Ot])return n;t=tp(t)}return e}t=n,n=t.parentNode}return null}function yi(t){if(t=t[Ot]||t[mi]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Hr(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Q(33))}function Qa(t){var e=t[Lm];return e||(e=t[Lm]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ct(t){t[yu]=!0}function Dp(t){t[$c]=void 0}var Rp=new Set,Hp={};function jo(t,e){li(t,e),li(t+"Capture",e)}function li(t,e){for(Hp[t]=e,t=0;t<e.length;t++)Rp.add(e[t])}var lx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),km={},Xm={};function ox(t){return C0.call(Xm,t)?!0:C0.call(km,t)?!1:lx.test(t)?Xm[t]=!0:(km[t]=!0,!1)}var Oe=!1;function Vm(){var t=Oe;return Oe=!1,t}function Cc(t,e,n){if(ox(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function cc(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function ul(t,e,n,l){if(l===null)t.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,l)}}function ln(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Bp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ax(t,e,n){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var o=l.get,a=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return o.call(this)},set:function(i){n=""+i,a.call(this,i)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function M0(t){if(!t._valueTracker){var e=Bp(t)?"checked":"value";t._valueTracker=ax(t,e,""+t[e])}}function Up(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),l="";return t&&(l=Bp(t)?t.checked?"true":"false":t.value),t=l,t!==n?(e.setValue(t),!0):!1}var ix=/[\n"\\]/g;function xn(t){return t.replace(ix,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function z0(t,e,n,l,o,a,i,r){t.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?t.type=i:t.removeAttribute("type"),e!=null?i==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ln(e)):t.value!==""+ln(e)&&(t.value=""+ln(e)):i!=="submit"&&i!=="reset"||t.removeAttribute("value"),e!=null?i==="number"&&t.value==e?Gd(t,ln(t.value)):Gd(t,ln(e)):n!=null?Gd(t,ln(n)):l!=null&&t.removeAttribute("value"),o==null&&a!=null&&(t.defaultChecked=!!a),o!=null&&(t.checked=o&&typeof o!="function"&&typeof o!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.name=""+ln(r):t.removeAttribute("name")}function Yp(t,e,n,l,o,a,i,r){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!=null)){M0(t);return}n=n!=null?""+ln(n):"",e=e!=null?""+ln(e):n,r||e===t.value||(t.value=e),t.defaultValue=e}l=l??o,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=r?t.checked:!!l,t.defaultChecked=!!l,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.name=i),M0(t)}function Gd(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Ka(t,e,n,l){if(t=t.options,e){e={};for(var o=0;o<n.length;o++)e["$"+n[o]]=!0;for(n=0;n<t.length;n++)o=e.hasOwnProperty("$"+t[n].value),t[n].selected!==o&&(t[n].selected=o),o&&l&&(t[n].defaultSelected=!0)}else{for(n=""+ln(n),e=null,o=0;o<t.length;o++){if(t[o].value===n){t[o].selected=!0,l&&(t[o].defaultSelected=!0);return}e!==null||t[o].disabled||(e=t[o])}e!==null&&(e.selected=!0)}}function Lp(t,e,n){if(e!=null&&(e=""+ln(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+ln(n):""}function kp(t,e,n,l){if(e==null){if(l!=null){if(n!=null)throw Error(Q(92));if(Rr(l)){if(1<l.length)throw Error(Q(93));l=l[0]}n=l}n==null&&(n=""),e=n}n=ln(e),t.defaultValue=n,l=t.textContent,l===n&&l!==""&&l!==null&&(t.value=l),M0(t)}function oi(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var rx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function qm(t,e,n){var l=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,n):typeof n!="number"||n===0||rx.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Xp(t,e,n){if(e!=null&&typeof e!="object")throw Error(Q(62));if(t=t.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",Oe=!0);for(var o in e)l=e[o],e.hasOwnProperty(o)&&n[o]!==l&&(qm(t,o,l),Oe=!0)}else for(var a in e)e.hasOwnProperty(a)&&qm(t,a,e[a])}function Dh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ux=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mc(t){return cx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Kn(){}var T0=null;function Rh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ya=null,Ia=null;function Zm(t){var e=yi(t);if(e&&(t=e.stateNode)){var n=t[Wt]||null;e:switch(t=e.stateNode,e.type){case"input":if(z0(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+xn(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var l=n[e];if(l!==t&&l.form===t.form){var o=l[Wt]||null;if(!o)throw Error(Q(90));z0(l,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(e=0;e<n.length;e++)l=n[e],l.form===t.form&&Up(l)}break e;case"textarea":Lp(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&Ka(t,!!n.multiple,e,!1)}}}var jd=!1;function Vp(t,e,n){if(jd)return t(e,n);jd=!0;try{var l=t(e);return l}finally{if(jd=!1,(Ya!==null||Ia!==null)&&(Bs(),Ya&&(e=Ya,t=Ia,Ia=Ya=null,Zm(e),t)))for(e=0;e<t.length;e++)Zm(t[e])}}function Pr(t,e){var n=t.stateNode;if(n===null)return null;var l=n[Wt]||null;if(l===null)return null;n=l[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Q(231,e,typeof n));return n}var gl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),O0=!1;if(gl)try{za={},Object.defineProperty(za,"passive",{get:function(){O0=!0}}),window.addEventListener("test",za,za),window.removeEventListener("test",za,za)}catch{O0=!1}var za,Gl=null,Hh=null,zc=null;function qp(){if(zc)return zc;var t,e=Hh,n=e.length,l,o="value"in Gl?Gl.value:Gl.textContent,a=o.length;for(t=0;t<n&&e[t]===o[t];t++);var i=n-t;for(l=1;l<=i&&e[n-l]===o[a-l];l++);return zc=o.slice(t,1<l?1-l:void 0)}function Tc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function sc(){return!0}function Gm(){return!1}function Gt(t){function e(n,l,o,a,i){this._reactName=n,this._targetInst=o,this.type=l,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var r in t)t.hasOwnProperty(r)&&(n=t[r],this[r]=n?n(a):a[r]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?sc:Gm,this.isPropagationStopped=Gm,this}return Je(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=sc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=sc)},persist:function(){},isPersistent:sc}),e}var so={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xs=Gt(so),pu=Je({},so,{view:0,detail:0}),sx=Gt(pu),Qd,Kd,Mr,ws=Je({},pu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mr&&(Mr&&t.type==="mousemove"?(Qd=t.screenX-Mr.screenX,Kd=t.screenY-Mr.screenY):Kd=Qd=0,Mr=t),Qd)},movementY:function(t){return"movementY"in t?t.movementY:Kd}}),jm=Gt(ws),fx=Je({},ws,{dataTransfer:0}),dx=Gt(fx),hx=Je({},pu,{relatedTarget:0}),Id=Gt(hx),gx=Je({},so,{animationName:0,elapsedTime:0,pseudoElement:0}),mx=Gt(gx),yx=Je({},so,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),px=Gt(yx),vx=Je({},so,{data:0}),Qm=Gt(vx),bx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_x={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_x[t])?!!e[t]:!1}function Bh(){return xx}var wx=Je({},pu,{key:function(t){if(t.key){var e=bx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Tc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Sx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bh,charCode:function(t){return t.type==="keypress"?Tc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ex=Gt(wx),Nx=Je({},ws,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Km=Gt(Nx),Cx=Je({},so,{submitter:0}),Mx=Gt(Cx),zx=Je({},pu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bh}),Tx=Gt(zx),Ox=Je({},so,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ax=Gt(Ox),Dx=Je({},ws,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Rx=Gt(Dx),Hx=Je({},so,{newState:0,oldState:0,source:0}),Bx=Gt(Hx),Ux=[9,13,27,32],Uh=gl&&"CompositionEvent"in window,Yr=null;gl&&"documentMode"in document&&(Yr=document.documentMode);var Yx=gl&&"TextEvent"in window&&!Yr,Zp=gl&&(!Uh||Yr&&8<Yr&&11>=Yr),Im=" ",$m=!1;function Gp(t,e){switch(t){case"keyup":return Ux.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var La=!1;function Lx(t,e){switch(t){case"compositionend":return jp(e);case"keypress":return e.which!==32?null:($m=!0,Im);case"textInput":return t=e.data,t===Im&&$m?null:t;default:return null}}function kx(t,e){if(La)return t==="compositionend"||!Uh&&Gp(t,e)?(t=qp(),zc=Hh=Gl=null,La=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Zp&&e.locale!=="ko"?null:e.data;default:return null}}var Xx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Xx[t.type]:e==="textarea"}function Qp(t,e,n,l){Ya?Ia?Ia.push(l):Ia=[l]:Ya=l,e=ps(e,"onChange"),0<e.length&&(n=new xs("onChange","change",null,n,l),t.push({event:n,listeners:e}))}var Lr=null,Fr=null;function Vx(t){V2(t,0)}function Es(t){var e=Hr(t);if(Up(e))return t}function Pm(t,e){if(t==="change")return e}var Kp=!1;gl&&(gl?(dc="oninput"in document,dc||($d=document.createElement("div"),$d.setAttribute("oninput","return;"),dc=typeof $d.oninput=="function"),fc=dc):fc=!1,Kp=fc&&(!document.documentMode||9<document.documentMode));var fc,dc,$d;function Fm(){Lr&&(Lr.detachEvent("onpropertychange",Ip),Fr=Lr=null)}function Ip(t){if(t.propertyName==="value"&&Es(Fr)){var e=[];Qp(e,Fr,t,Rh(t)),Vp(Vx,e)}}function qx(t,e,n){t==="focusin"?(Fm(),Lr=e,Fr=n,Lr.attachEvent("onpropertychange",Ip)):t==="focusout"&&Fm()}function Zx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Es(Fr)}function Gx(t,e){if(t==="click")return Es(e)}function jx(t,e){if(t==="input"||t==="change")return Es(e)}function Qx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var dn=typeof Object.is=="function"?Object.is:Qx;function Wr(t,e){if(dn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),l=Object.keys(e);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var o=n[l];if(!C0.call(e,o)||!dn(t[o],e[o]))return!1}return!0}function A0(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ey(t,e){var n=Wm(t);t=0;for(var l;n;){if(n.nodeType===3){if(l=t+n.textContent.length,t<=e&&l>=e)return{node:n,offset:e-t};t=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Wm(n)}}function $p(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?$p(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Jp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=A0(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=A0(t.document)}return e}function Yh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Kx=gl&&"documentMode"in document&&11>=document.documentMode,ka=null,D0=null,kr=null,R0=!1;function ty(t,e,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;R0||ka==null||ka!==A0(l)||(l=ka,"selectionStart"in l&&Yh(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),kr&&Wr(kr,l)||(kr=l,l=ps(D0,"onSelect"),0<l.length&&(e=new xs("onSelect","select",null,e,n),t.push({event:e,listeners:l}),e.target=ka)))}function Eo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Xa={animationend:Eo("Animation","AnimationEnd"),animationiteration:Eo("Animation","AnimationIteration"),animationstart:Eo("Animation","AnimationStart"),transitionrun:Eo("Transition","TransitionRun"),transitionstart:Eo("Transition","TransitionStart"),transitioncancel:Eo("Transition","TransitionCancel"),transitionend:Eo("Transition","TransitionEnd")},Jd={},Pp={};gl&&(Pp=document.createElement("div").style,"AnimationEvent"in window||(delete Xa.animationend.animation,delete Xa.animationiteration.animation,delete Xa.animationstart.animation),"TransitionEvent"in window||delete Xa.transitionend.transition);function Qo(t){if(Jd[t])return Jd[t];if(!Xa[t])return t;var e=Xa[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Pp)return Jd[t]=e[n];return t}var Fp=Qo("animationend"),Wp=Qo("animationiteration"),ev=Qo("animationstart"),Ix=Qo("transitionrun"),$x=Qo("transitionstart"),Jx=Qo("transitioncancel"),tv=Qo("transitionend"),nv=new Map,H0="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");H0.push("scrollEnd");function Hn(t,e){nv.set(t,e),jo(e,[t])}var Px=0;function ml(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Rn.identifierPrefix;var n=Px++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function ny(t){if(t==null||typeof t=="string")return t;var e=null,n=ti;if(n!==null)for(var l=0;l<n.length;l++){var o=t[n[l]];if(o!=null){if(o==="none")return"none";e=e==null?o:e+(" "+o)}}return e??t.default}function _l(t,e){return t=ny(t),e=ny(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Jc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},bn=[],Va=0,Lh=0;function Ns(){for(var t=Va,e=Lh=Va=0;e<t;){var n=bn[e];bn[e++]=null;var l=bn[e];bn[e++]=null;var o=bn[e];bn[e++]=null;var a=bn[e];if(bn[e++]=null,l!==null&&o!==null){var i=l.pending;i===null?o.next=o:(o.next=i.next,i.next=o),l.pending=o}a!==0&&lv(n,o,a)}}function Cs(t,e,n,l){bn[Va++]=t,bn[Va++]=e,bn[Va++]=n,bn[Va++]=l,Lh|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function kh(t,e,n,l){return Cs(t,e,n,l),Pc(t)}function Ko(t,e){return Cs(t,null,null,e),Pc(t)}function lv(t,e,n){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n);for(var o=!1,a=t.return;a!==null;)a.childLanes|=n,l=a.alternate,l!==null&&(l.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(o=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,o&&e!==null&&(o=31-sn(n),t=a.hiddenUpdates,l=t[o],l===null?t[o]=[e]:l.push(e),e.lane=n|536870912),a):null}function Pc(t){if(50<$r)throw $r=0,kc=null,Error(Q(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var qa={};function Fx(t,e,n,l){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jt(t,e,n,l){return new Fx(t,e,n,l)}function Xh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function dl(t,e){var n=t.alternate;return n===null?(n=Jt(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function ov(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Oc(t,e,n,l,o,a){var i=0;if(l=t,typeof l=="function")Xh(l)&&(i=1);else if(typeof l=="string")i=Ew(t,n,Jn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(l){case _0:return t=Jt(31,n,e,o),t.elementType=_0,t.lanes=a,t;case Ba:return Do(n.children,o,a,e);case _p:i=8,o|=24;break;case v0:return t=Jt(12,n,e,o|2),t.elementType=v0,t.lanes=a,t;case b0:return t=Jt(13,n,e,o),t.elementType=b0,t.lanes=a,t;case S0:return t=Jt(19,n,e,o),t.elementType=S0,t.lanes=a,t;case k_:case x0:return t=o|32,t=Jt(30,n,e,t),t.elementType=x0,t.lanes=a,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Qn:i=10;break e;case xp:i=9;break e;case Mh:i=11;break e;case zh:i=14;break e;case Xl:i=16,l=null;break e}i=29,n=Error(Q(130,t===null?"null":typeof t,"")),l=null}return e=Jt(i,n,e,o),e.elementType=t,e.type=l,e.lanes=a,e}function Do(t,e,n,l){return t=Jt(7,t,l,e),t.lanes=n,t}function Pd(t,e,n){return t=Jt(6,t,null,e),t.lanes=n,t}function av(t){var e=Jt(18,null,null,0);return e.stateNode=t,e}function Fd(t,e,n){return e=Jt(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var ly=new WeakMap;function wn(t,e){if(typeof t=="object"&&t!==null){var n=ly.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Bm(e)},ly.set(t,e),e)}return{value:t,source:e,stack:Bm(e)}}var Za=[],Ga=0,Fc=null,eu=0,Sn=[],_n=0,ao=null,In=1,$n="";function sl(t,e){Za[Ga++]=eu,Za[Ga++]=Fc,Fc=t,eu=e}function iv(t,e,n){Sn[_n++]=In,Sn[_n++]=$n,Sn[_n++]=ao,ao=t;var l=In;t=$n;var o=32-sn(l)-1;l&=~(1<<o),n+=1;var a=32-sn(e)+o;if(30<a){var i=o-o%5;a=(l&(1<<i)-1).toString(32),l>>=i,o-=i,In=1<<32-sn(e)+o|n<<o|l,$n=a+t}else In=1<<a|n<<o|l,$n=t}function Ms(t){t.return!==null&&(sl(t,1),iv(t,1,0))}function Vh(t){for(;t===Fc;)Fc=Za[--Ga],Za[Ga]=null,eu=Za[--Ga],Za[Ga]=null;for(;t===ao;)ao=Sn[--_n],Sn[_n]=null,$n=Sn[--_n],Sn[_n]=null,In=Sn[--_n],Sn[_n]=null}function rv(t,e){Sn[_n++]=In,Sn[_n++]=$n,Sn[_n++]=ao,In=e.id,$n=e.overflow,ao=t}var Mt=null,et=null,ge=!1,Jl=null,En=!1,B0=Error(Q(519));function io(t){var e=Error(Q(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw tu(wn(e,t)),B0}function oy(t){var e=t.stateNode,n=t.type,l=t.memoizedProps;switch(e[Ot]=t,e[Wt]=l,n){case"dialog":ve("cancel",e),ve("close",e);break;case"iframe":case"object":case"embed":ve("load",e);break;case"video":case"audio":for(n=0;n<au.length;n++)ve(au[n],e);break;case"source":ve("error",e);break;case"img":case"image":case"link":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"input":ve("invalid",e),Yp(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ve("invalid",e);break;case"textarea":ve("invalid",e),kp(e,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||l.suppressHydrationWarning===!0||Z2(e.textContent,n)?(l.popover!=null&&(ve("beforetoggle",e),ve("toggle",e)),l.onScroll!=null&&ve("scroll",e),l.onScrollEnd!=null&&ve("scrollend",e),l.onClick!=null&&(e.onclick=Kn),e=!0):e=!1,e||io(t,!0)}function Wc(t){for(Mt=t.return;Mt;)switch(Mt.tag){case 5:case 31:case 13:En=!1;return;case 27:case 3:En=!0;return;default:Mt=Mt.return}}function Ta(t){if(t!==Mt)return!1;if(!ge)return Wc(t),ge=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||bh(t.type,t.memoizedProps)),n=!n),n&&et&&io(t),Wc(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Q(317));et=ep(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Q(317));et=ep(t)}else e===27?(e=et,fo(t.type)?(t=wh,wh=null,et=t):et=e):et=Mt?Nn(t.stateNode.nextSibling):null;return!0}function Uo(){et=Mt=null,ge=!1}function Wd(){var t=Jl;return t!==null&&(It===null?It=t:It.push.apply(It,t),Jl=null),t}function tu(t){Jl===null?Jl=[t]:Jl.push(t)}var U0=Wn(null),Io=null,fl=null;function jl(t,e,n){tt(U0,e._currentValue),e._currentValue=n}function hl(t){t._currentValue=U0.current,Dt(U0)}function Ac(t,e,n){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===n)break;t=t.return}}function Y0(t,e,n,l){var o=t.child;for(o!==null&&(o.return=t);o!==null;){var a=o.dependencies;if(a!==null){var i=o.child;a=a.firstContext;e:for(;a!==null;){var r=a;a=o;for(var u=0;u<e.length;u++)if(r.context===e[u]){a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),Ac(a.return,n,t),l||(i=null);break e}a=r.next}}else if(o.tag===18){if(i=o.return,i===null)throw Error(Q(341));i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Ac(i,n,t),i=null}else o.tag===13&&o.memoizedState!==null&&o.memoizedState.dehydrated===null?(o.lanes|=n,i=o.alternate,i!==null&&(i.lanes|=n),Ac(o.return,n,t),i=o.child,i=i!==null?i.sibling:null):i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}}function Yo(t,e,n,l){t=null;for(var o=e,a=!1;o!==null;){if(!a){if((o.flags&524288)!==0)a=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var i=o.alternate;if(i===null)throw Error(Q(387));if(i=i.memoizedProps,i!==null){var r=o.type;dn(o.pendingProps.value,i.value)||(t!==null?t.push(r):t=[r])}}else if(o===jc.current){if(i=o.alternate,i===null)throw Error(Q(387));i.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(t!==null?t.push(di):t=[di])}o=o.return}return t!==null&&Y0(e,t,n,l),e.flags|=262144,t!==null}function es(t){for(t=t.firstContext;t!==null;){if(!dn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Lo(t){Io=t,fl=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function At(t){return uv(Io,t)}function hc(t,e){return Io===null&&Lo(t),uv(t,e)}function uv(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},fl===null){if(t===null)throw Error(Q(308));fl=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else fl=fl.next=e;return n}var Wx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},e5=_t.unstable_scheduleCallback,t5=_t.unstable_NormalPriority,mt={$$typeof:Qn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qh(){return{controller:new Wx,data:new Map,refCount:0}}function vu(t){t.refCount--,t.refCount===0&&e5(t5,function(){t.controller.abort()})}function ay(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var l=e[t];n.indexOf(l)===-1&&n.push(l)}}}var Br=null;function n5(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Xr=null,L0=0,ko=0,$a=null;function l5(t,e){if(Xr===null){var n=Xr=[];L0=0,ko=y1(),$a={status:"pending",value:void 0,then:function(l){n.push(l)}}}return L0++,e.then(iy,iy),e}function iy(){if(--L0===0&&(Br=null,Xr!==null)){$a!==null&&($a.status="fulfilled");var t=Xr;Xr=null,ko=0,$a=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function o5(t,e){var n=[],l={status:"pending",value:null,reason:null,then:function(o){n.push(o)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var o=0;o<n.length;o++)(0,n[o])(e)},function(o){for(l.status="rejected",l.reason=o,o=0;o<n.length;o++)(0,n[o])(void 0)}),l}var ry=ue.S;ue.S=function(t,e){if(C2=un(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&l5(t,e),Br!==null)for(var n=ci;n!==null;)ay(n,Br),n=n.next;if(n=t.types,n!==null){for(var l=ci;l!==null;)ay(l,n),l=l.next;if(ko!==0){l=Br,l===null&&(l=Br=[]);for(var o=0;o<n.length;o++){var a=n[o];l.indexOf(a)===-1&&l.push(a)}}}ry!==null&&ry(t,e)};var Ro=Wn(null);function Zh(){var t=Ro.current;return t!==null?t:$e.pooledCache}function Dc(t,e){e===null?tt(Ro,Ro.current):tt(Ro,e.pool)}function cv(){var t=Zh();return t===null?null:{parent:mt._currentValue,pool:t}}var pi=Error(Q(460)),Gh=Error(Q(474)),zs=Error(Q(542)),ts={then:function(){}};function uy(t){return t=t.status,t==="fulfilled"||t==="rejected"}function sv(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Kn,Kn),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,sy(t),t===void 0&&!("reason"in e)?Error(Q(600)):t;default:if(typeof e.status=="string")e.then(Kn,Kn);else{if(t=$e,t!==null&&100<t.shellSuspendCounter)throw Error(Q(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var o=e;o.status="fulfilled",o.value=l}},function(l){if(e.status==="pending"){var o=e;o.status="rejected",o.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,sy(t),t}throw Ho=e,pi}}function Mo(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ho=n,pi):n}}var Ho=null;function cy(){if(Ho===null)throw Error(Q(459));var t=Ho;return Ho=null,t}function sy(t){if(t===pi||t===zs)throw Error(Q(483))}var Ja=null,nu=0;function gc(t){var e=nu;return nu+=1,Ja===null&&(Ja=[]),sv(Ja,t,e)}function Yl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function mc(t,e){throw e.$$typeof===L_?Error(Q(525)):(t=Object.prototype.toString.call(e),Error(Q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function fv(t){function e(h,p){if(t){var v=h.deletions;v===null?(h.deletions=[p],h.flags|=16):v.push(p)}}function n(h,p){if(!t)return null;for(;p!==null;)e(h,p),p=p.sibling;return null}function l(h){for(var p=new Map;h!==null;)h.key===null?p.set(h.index,h):p.set(h.key,h),h=h.sibling;return p}function o(h,p){return h=dl(h,p),h.index=0,h.sibling=null,h}function a(h,p,v){return h.index=v,t?(v=h.alternate,v!==null?(v=v.index,v<p?(h.flags|=2,p):v):(h.flags|=134217730,p)):(h.flags|=1048576,p)}function i(h){return t&&h.alternate===null&&(h.flags|=134217730),h}function r(h,p,v,g){return p===null||p.tag!==6?(p=Pd(v,h.mode,g),p.return=h,p):(p=o(p,v),p.return=h,p)}function u(h,p,v,g){var _=v.type;return _===Ba?(h=s(h,p,v.props.children,g,v.key),Yl(h,v),h):p!==null&&(p.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Xl&&Mo(_)===p.type)?(p=o(p,v.props),Yl(p,v),p.return=h,p):(p=Oc(v.type,v.key,v.props,null,h.mode,g),Yl(p,v),p.return=h,p)}function c(h,p,v,g){return p===null||p.tag!==4||p.stateNode.containerInfo!==v.containerInfo||p.stateNode.implementation!==v.implementation?(p=Fd(v,h.mode,g),p.return=h,p):(p=o(p,v.children||[]),p.return=h,p)}function s(h,p,v,g,_){return p===null||p.tag!==7?(p=Do(v,h.mode,g,_),p.return=h,p):(p=o(p,v),p.return=h,p)}function d(h,p,v){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Pd(""+p,h.mode,v),p.return=h,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ac:return v=Oc(p.type,p.key,p.props,null,h.mode,v),Yl(v,p),v.return=h,v;case Dr:return p=Fd(p,h.mode,v),p.return=h,p;case Xl:return p=Mo(p),d(h,p,v)}if(Rr(p)||Cr(p))return p=Do(p,h.mode,v,null),p.return=h,p;if(typeof p.then=="function")return d(h,gc(p),v);if(p.$$typeof===Qn)return d(h,hc(h,p),v);mc(h,p)}return null}function f(h,p,v,g){var _=p!==null?p.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return _!==null?null:r(h,p,""+v,g);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ac:return v.key===_?u(h,p,v,g):null;case Dr:return v.key===_?c(h,p,v,g):null;case Xl:return v=Mo(v),f(h,p,v,g)}if(Rr(v)||Cr(v))return _!==null?null:s(h,p,v,g,null);if(typeof v.then=="function")return f(h,p,gc(v),g);if(v.$$typeof===Qn)return f(h,p,hc(h,v),g);mc(h,v)}return null}function m(h,p,v,g,_){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return h=h.get(v)||null,r(p,h,""+g,_);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ac:return h=h.get(g.key===null?v:g.key)||null,u(p,h,g,_);case Dr:return h=h.get(g.key===null?v:g.key)||null,c(p,h,g,_);case Xl:return g=Mo(g),m(h,p,v,g,_)}if(Rr(g)||Cr(g))return h=h.get(v)||null,s(p,h,g,_,null);if(typeof g.then=="function")return m(h,p,v,gc(g),_);if(g.$$typeof===Qn)return m(h,p,v,hc(p,g),_);mc(p,g)}return null}function b(h,p,v,g){for(var _=null,C=null,w=p,N=p=0,x=null;w!==null&&N<v.length;N++){w.index>N?(x=w,w=null):x=w.sibling;var T=f(h,w,v[N],g);if(T===null){w===null&&(w=x);break}t&&w&&T.alternate===null&&e(h,w),p=a(T,p,N),C===null?_=T:C.sibling=T,C=T,w=x}if(N===v.length)return n(h,w),ge&&sl(h,N),_;if(w===null){for(;N<v.length;N++)w=d(h,v[N],g),w!==null&&(p=a(w,p,N),C===null?_=w:C.sibling=w,C=w);return ge&&sl(h,N),_}for(w=l(w);N<v.length;N++)x=m(w,h,N,v[N],g),x!==null&&(t&&(T=x.alternate,T!==null&&w.delete(T.key===null?N:T.key)),p=a(x,p,N),C===null?_=x:C.sibling=x,C=x);return t&&w.forEach(function(D){return e(h,D)}),ge&&sl(h,N),_}function y(h,p,v,g){if(v==null)throw Error(Q(151));for(var _=null,C=null,w=p,N=p=0,x=null,T=v.next();w!==null&&!T.done;N++,T=v.next()){w.index>N?(x=w,w=null):x=w.sibling;var D=f(h,w,T.value,g);if(D===null){w===null&&(w=x);break}t&&w&&D.alternate===null&&e(h,w),p=a(D,p,N),C===null?_=D:C.sibling=D,C=D,w=x}if(T.done)return n(h,w),ge&&sl(h,N),_;if(w===null){for(;!T.done;N++,T=v.next())T=d(h,T.value,g),T!==null&&(p=a(T,p,N),C===null?_=T:C.sibling=T,C=T);return ge&&sl(h,N),_}for(w=l(w);!T.done;N++,T=v.next())T=m(w,h,N,T.value,g),T!==null&&(t&&(x=T.alternate,x!==null&&w.delete(x.key===null?N:x.key)),p=a(T,p,N),C===null?_=T:C.sibling=T,C=T);return t&&w.forEach(function(A){return e(h,A)}),ge&&sl(h,N),_}function S(h,p,v,g){if(typeof v=="object"&&v!==null&&v.type===Ba&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ac:e:{for(var _=v.key;p!==null;){if(p.key===_){if(_=v.type,_===Ba){if(p.tag===7){n(h,p.sibling),g=o(p,v.props.children),Yl(g,v),g.return=h,h=g;break e}}else if(p.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Xl&&Mo(_)===p.type){n(h,p.sibling),g=o(p,v.props),Yl(g,v),g.return=h,h=g;break e}n(h,p);break}else e(h,p);p=p.sibling}v.type===Ba?(g=Do(v.props.children,h.mode,g,v.key),Yl(g,v),g.return=h,h=g):(g=Oc(v.type,v.key,v.props,null,h.mode,g),Yl(g,v),g.return=h,h=g)}return i(h);case Dr:e:{for(_=v.key;p!==null;){if(p.key===_)if(p.tag===4&&p.stateNode.containerInfo===v.containerInfo&&p.stateNode.implementation===v.implementation){n(h,p.sibling),g=o(p,v.children||[]),g.return=h,h=g;break e}else{n(h,p);break}else e(h,p);p=p.sibling}g=Fd(v,h.mode,g),g.return=h,h=g}return i(h);case Xl:return v=Mo(v),S(h,p,v,g)}if(Rr(v))return b(h,p,v,g);if(Cr(v)){if(_=Cr(v),typeof _!="function")throw Error(Q(150));return v=_.call(v),y(h,p,v,g)}if(typeof v.then=="function")return S(h,p,gc(v),g);if(v.$$typeof===Qn)return S(h,p,hc(h,v),g);mc(h,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,p!==null&&p.tag===6?(n(h,p.sibling),g=o(p,v),g.return=h,h=g):(n(h,p),g=Pd(v,h.mode,g),g.return=h,h=g),i(h)):n(h,p)}return function(h,p,v,g){try{nu=0;var _=S(h,p,v,g);return Ja=null,_}catch(w){if(w===pi||w===zs)throw w;var C=Jt(29,w,null,h.mode);return C.lanes=g,C.return=h,C}}}var Xo=fv(!0),dv=fv(!1),Vl=!1;function jh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function k0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Pl(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fl(t,e,n){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Re&2)!==0){var o=l.pending;return o===null?e.next=e:(e.next=o.next,o.next=e),l.pending=e,e=Pc(t),lv(t,null,n),e}return Cs(t,l,e,n),Pc(t)}function Vr(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,Tp(t,n)}}function e0(t,e){var n=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=e:a=a.next=e}else o=a=e;n={baseState:l.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:l.shared,callbacks:l.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var X0=!1;function qr(){if(X0){var t=$a;if(t!==null)throw t}}function Zr(t,e,n,l){X0=!1;var o=t.updateQueue;Vl=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,r=o.shared.pending;if(r!==null){o.shared.pending=null;var u=r,c=u.next;u.next=null,i===null?a=c:i.next=c,i=u;var s=t.alternate;s!==null&&(s=s.updateQueue,r=s.lastBaseUpdate,r!==i&&(r===null?s.firstBaseUpdate=c:r.next=c,s.lastBaseUpdate=u))}if(a!==null){var d=o.baseState;i=0,s=c=u=null,r=a;do{var f=r.lane&-536870913,m=f!==r.lane;if(m?(xe&f)===f:(l&f)===f){f!==0&&f===ko&&(X0=!0),s!==null&&(s=s.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var b=t,y=r;f=e;var S=n;switch(y.tag){case 1:if(b=y.payload,typeof b=="function"){d=b.call(S,d,f);break e}d=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=y.payload,f=typeof b=="function"?b.call(S,d,f):b,f==null)break e;d=Je({},d,f);break e;case 2:Vl=!0}}f=r.callback,f!==null&&(t.flags|=64,m&&(t.flags|=8192),m=o.callbacks,m===null?o.callbacks=[f]:m.push(f))}else m={lane:f,tag:r.tag,payload:r.payload,callback:r.callback,next:null},s===null?(c=s=m,u=d):s=s.next=m,i|=f;if(r=r.next,r===null){if(r=o.shared.pending,r===null)break;m=r,r=m.next,m.next=null,o.lastBaseUpdate=m,o.shared.pending=null}}while(!0);s===null&&(u=d),o.baseState=u,o.firstBaseUpdate=c,o.lastBaseUpdate=s,a===null&&(o.shared.lanes=0),co|=i,t.lanes=i,t.memoizedState=d}}function hv(t,e){if(typeof t!="function")throw Error(Q(191,t));t.call(e)}function gv(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)hv(n[t],e)}var ro=Wn(null),ns=Wn(0);function fy(t,e){t=bl,tt(ns,t),tt(ro,e),bl=t|e.baseLanes}function V0(){tt(ns,bl),tt(ro,ro.current)}function Qh(){bl=ns.current,Dt(ro),Dt(ns)}var Bt=Wn(null),Lt=null;function Wl(t){var e=t.alternate;tt(Rt,Rt.current&1),tt(Bt,t),Lt===null&&(e===null||ro.current!==null||e.memoizedState!==null)&&(Lt=t)}function q0(t){tt(Rt,Rt.current),tt(Bt,t),Lt===null&&(Lt=t)}function mv(t){t.tag===22?(tt(Rt,Rt.current),tt(Bt,t),Lt===null&&(Lt=t)):eo()}function eo(){tt(Rt,Rt.current),tt(Bt,Bt.current)}function on(t){Dt(Bt),Lt===t&&(Lt=null),Dt(Rt)}var Rt=Wn(0);function lu(t,e){tt(Bt,Bt.current),tt(Rt,e)}function Kh(t){Dt(Rt),Dt(Bt),Lt===t&&(Lt=null)}function ls(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||xh(n)||S1(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var yl=0,de=null,Qe=null,gt=null,os=!1,Pa=!1,Vo=!1,as=0,ou=0,Fa=null,a5=0;function st(){throw Error(Q(321))}function Ih(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!dn(t[n],e[n]))return!1;return!0}function $h(t,e,n,l,o,a){return yl=a,de=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ue.H=t===null||t.memoizedState===null?Qv:Kv,Vo=!1,a=n(l,o),Vo=!1,Pa&&(a=pv(e,n,l,o)),yv(t),a}function yv(t){ue.H=is;var e=Qe!==null&&Qe.next!==null;if(yl=0,gt=Qe=de=null,os=!1,ou=0,Fa=null,e)throw Error(Q(300));t===null||yt||(t=t.dependencies,t!==null&&es(t)&&(yt=!0))}function pv(t,e,n,l){de=t;var o=0;do{if(Pa&&(Fa=null),ou=0,Pa=!1,25<=o)throw Error(Q(301));if(o+=1,gt=Qe=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}ue.H=h5,a=e(n,l)}while(Pa);return a}function i5(){var t=ue.H,e=t.useState()[0];return e=typeof e.then=="function"?bu(e):e,t=t.useState()[0],(Qe!==null?Qe.memoizedState:null)!==t&&(de.flags|=1024),e}function Jh(){var t=as!==0;return as=0,t}function Ph(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Fh(t){if(os){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}os=!1}yl=0,gt=Qe=de=null,Pa=!1,ou=as=0,Fa=null}function Zt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gt===null?de.memoizedState=gt=t:gt=gt.next=t,gt}function ht(){if(Qe===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Qe.next;var e=gt===null?de.memoizedState:gt.next;if(e!==null)gt=e,Qe=t;else{if(t===null)throw de.alternate===null?Error(Q(467)):Error(Q(310));Qe=t,t={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},gt===null?de.memoizedState=gt=t:gt=gt.next=t}return gt}function Ts(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bu(t){var e=ou;return ou+=1,Fa===null&&(Fa=[]),t=sv(Fa,t,e),e=de,(gt===null?e.memoizedState:gt.next)===null&&(e=e.alternate,ue.H=e===null||e.memoizedState===null?Qv:Kv),t}function Os(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return bu(t);if(t.$$typeof===V_)return;if(t.$$typeof===Qn)return At(t)}throw Error(Q(438,String(t)))}function Wh(t){var e=null,n=de.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var l=de.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(o){return o.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Ts(),de.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),l=0;l<t;l++)n[l]=X_;return e.index++,n}function pl(t,e){return typeof e=="function"?e(t):e}function Rc(t){var e=ht();return e1(e,Qe,t)}function e1(t,e,n){var l=t.queue;if(l===null)throw Error(Q(311));l.lastRenderedReducer=n;var o=t.baseQueue,a=l.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}e.baseQueue=o=a,l.pending=null}if(a=t.baseState,o===null)t.memoizedState=a;else{e=o.next;var r=i=null,u=null,c=e,s=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(xe&d)===d:(yl&d)===d){var f=c.revertLane;if(f===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===ko&&(s=!0);else if((yl&f)===f){c=c.next,f===ko&&(s=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(r=u=d,i=a):u=u.next=d,de.lanes|=f,co|=f;d=c.action,Vo&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else f={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(r=u=f,i=a):u=u.next=f,de.lanes|=d,co|=d;c=c.next}while(c!==null&&c!==e);if(u===null?i=a:u.next=r,!dn(a,t.memoizedState)&&(yt=!0,s&&(n=$a,n!==null)))throw n;t.memoizedState=a,t.baseState=i,t.baseQueue=u,l.lastRenderedState=a}return o===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function t0(t){var e=ht(),n=e.queue;if(n===null)throw Error(Q(311));n.lastRenderedReducer=t;var l=n.dispatch,o=n.pending,a=e.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=t(a,i.action),i=i.next;while(i!==o);dn(a,e.memoizedState)||(yt=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,l]}function vv(t,e,n){var l=de,o=ht(),a=ge;if(a){if(n===void 0)throw Error(Q(407));n=n()}else n=e();var i=!dn((Qe||o).memoizedState,n);if(i&&(o.memoizedState=n,yt=!0),o=o.queue,t1(_v.bind(null,l,o,t),[t]),t=o.getSnapshot!==e||i||gt!==null&&(gt.memoizedState.tag&1)!==0,ai(t?9:8,{destroy:void 0},Sv.bind(null,l,o,n,e),null),t){if(l.flags|=2048,$e===null)throw Error(Q(349));a||(yl&127)!==0||bv(l,e,n)}return n}function bv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=de.updateQueue,e===null?(e=Ts(),de.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Sv(t,e,n,l){e.value=n,e.getSnapshot=l,xv(e)&&wv(t)}function _v(t,e,n){return n(function(){xv(e)&&wv(t)})}function xv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!dn(t,n)}catch{return!0}}function wv(t){var e=Ko(t,2);e!==null&&Pt(e,t,2)}function Z0(t){var e=Zt();if(typeof t=="function"){var n=t;if(t=n(),Vo){Zl(!0);try{n()}finally{Zl(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:t},e}function Ev(t,e,n,l){return t.baseState=n,e1(t,Qe,typeof l=="function"?l:pl)}function r5(t,e,n,l,o){if(Ds(t))throw Error(Q(485));if(t=e.action,t!==null){var a={payload:o,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){a.listeners.push(i)}};ue.T!==null?n(!0):a.isTransition=!1,l(a),n=e.pending,n===null?(a.next=e.pending=a,Nv(e,a)):(a.next=n.next,e.pending=n.next=a)}}function Nv(t,e){var n=e.action,l=e.payload,o=t.state;if(e.isTransition){var a=ue.T,i={};i.types=a!==null?a.types:null,ue.T=i;try{var r=n(o,l),u=ue.S;u!==null&&u(i,r),dy(t,e,r)}catch(c){G0(t,e,c)}finally{a!==null&&i.types!==null&&(a.types=i.types),ue.T=a}}else try{a=n(o,l),dy(t,e,a)}catch(c){G0(t,e,c)}}function dy(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){hy(t,e,l)},function(l){return G0(t,e,l)}):hy(t,e,n)}function hy(t,e,n){e.status="fulfilled",e.value=n,Cv(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Nv(t,n)))}function G0(t,e,n){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=n,Cv(e),e=e.next;while(e!==l)}t.action=null}function Cv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Mv(t,e){return e}function gy(t,e){if(ge){var n=$e.formState;if(n!==null){e:{var l=de;if(ge){if(et){t:{for(var o=et,a=En;o.nodeType!==8;){if(!a){o=null;break t}if(o=Nn(o.nextSibling),o===null){o=null;break t}}a=o.data,o=a==="F!"||a==="F"?o:null}if(o){et=Nn(o.nextSibling),l=o.data==="F!";break e}}io(l)}l=!1}l&&(e=n[0])}}return n=Zt(),n.memoizedState=n.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mv,lastRenderedState:e},n.queue=l,n=Zv.bind(null,de,l),l.dispatch=n,l=Z0(!1),a=a1.bind(null,de,!1,l.queue),l=Zt(),o={state:e,dispatch:null,action:t,pending:null},l.queue=o,n=r5.bind(null,de,o,a,n),o.dispatch=n,l.memoizedState=t,[e,n,!1]}function my(t){var e=ht();return zv(e,Qe,t)}function zv(t,e,n){if(e=e1(t,e,Mv)[0],t=Rc(pl)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=bu(e)}catch(i){throw i===pi?zs:i}else l=e;e=ht();var o=e.queue,a=o.dispatch;return n!==e.memoizedState&&(de.flags|=2048,ai(9,{destroy:void 0},u5.bind(null,o,n),null)),[l,a,t]}function u5(t,e){t.action=e}function yy(t){var e=ht(),n=Qe;if(n!==null)return zv(e,n,t);ht(),e=e.memoizedState,n=ht();var l=n.queue.dispatch;return n.memoizedState=t,[e,l,!1]}function ai(t,e,n,l){return t={tag:t,create:n,deps:l,inst:e,next:null},e=de.updateQueue,e===null&&(e=Ts(),de.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(l=n.next,n.next=t,t.next=l,e.lastEffect=t),t}function Tv(){return ht().memoizedState}function Hc(t,e,n,l){var o=Zt();de.flags|=t,o.memoizedState=ai(1|e,{destroy:void 0},n,l===void 0?null:l)}function As(t,e,n,l){var o=ht();l=l===void 0?null:l;var a=o.memoizedState.inst;Qe!==null&&l!==null&&Ih(l,Qe.memoizedState.deps)?o.memoizedState=ai(e,a,n,l):(de.flags|=t,o.memoizedState=ai(1|e,a,n,l))}function py(t,e){Hc(8390656,8,t,e)}function t1(t,e){As(2048,8,t,e)}function c5(t){de.flags|=4;var e=de.updateQueue;if(e===null)e=Ts(),de.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Ov(t){var e=ht().memoizedState;return c5({ref:e,nextImpl:t}),function(){if((Re&2)!==0)throw Error(Q(440));return e.impl.apply(void 0,arguments)}}function Av(t,e){return As(4,2,t,e)}function Dv(t,e){return As(4,4,t,e)}function Rv(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Hv(t,e,n){n=n!=null?n.concat([t]):null,As(4,4,Rv.bind(null,e,t),n)}function n1(){}function Bv(t,e){var n=ht();e=e===void 0?null:e;var l=n.memoizedState;return e!==null&&Ih(e,l[1])?l[0]:(n.memoizedState=[t,e],t)}function Uv(t,e){var n=ht();e=e===void 0?null:e;var l=n.memoizedState;if(e!==null&&Ih(e,l[1]))return l[0];if(l=t(),Vo){Zl(!0);try{t()}finally{Zl(!1)}}return n.memoizedState=[l,e],l}function l1(t,e,n){return n===void 0||(yl&1073741824)!==0&&(xe&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=z2(),de.lanes|=t,co|=t,n)}function Yv(t,e,n,l){return dn(n,e)?n:ro.current!==null?(t=l1(t,n,l),dn(t,e)||(yt=!0),t):(yl&106)===0||(yl&1073741824)!==0&&(xe&261930)===0?(yt=!0,t.memoizedState=n):(t=z2(),de.lanes|=t,co|=t,e)}function Lv(t,e,n,l,o){var a=He.p;He.p=a!==0&&8>a?a:8;var i=ue.T,r={};r.types=i!==null?i.types:null,ue.T=r,a1(t,!1,e,n);try{var u=o(),c=ue.S;if(c!==null&&c(r,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var s=o5(u,l);Gr(t,e,s,fn(t))}else Gr(t,e,l,fn(t))}catch(d){Gr(t,e,{then:function(){},status:"rejected",reason:d},fn())}finally{He.p=a,i!==null&&r.types!==null&&(i.types=r.types),ue.T=i}}function s5(){}function j0(t,e,n,l){if(t.tag!==5)throw Error(Q(476));var o=kv(t).queue;Lv(t,o,e,Ao,n===null?s5:function(){return Xv(t),n(l)})}function kv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Ao,baseState:Ao,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:Ao},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Xv(t){var e=kv(t);e.next===null&&(e=t.alternate.memoizedState),Gr(t,e.next.queue,{},fn())}function o1(){return At(di)}function Vv(){return ht().memoizedState}function qv(){return ht().memoizedState}function f5(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=fn();t=Pl(n);var l=Fl(e,t,n);l!==null&&(Pt(l,e,n),Vr(l,e,n)),e={cache:qh()},t.payload=e;return}e=e.return}}function d5(t,e,n){var l=fn();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ds(t)?Gv(e,n):(n=kh(t,e,n,l),n!==null&&(Pt(n,t,l),jv(n,e,l)))}function Zv(t,e,n){var l=fn();Gr(t,e,n,l)}function Gr(t,e,n,l){var o={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ds(t))Gv(e,o);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var i=e.lastRenderedState,r=a(i,n);if(o.hasEagerState=!0,o.eagerState=r,dn(r,i))return Cs(t,e,o,0),$e===null&&Ns(),!1}catch{}if(n=kh(t,e,o,l),n!==null)return Pt(n,t,l),jv(n,e,l),!0}return!1}function a1(t,e,n,l){if(l={lane:2,revertLane:y1(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ds(t)){if(e)throw Error(Q(479))}else e=kh(t,n,l,2),e!==null&&Pt(e,t,2)}function Ds(t){var e=t.alternate;return t===de||e!==null&&e===de}function Gv(t,e){Pa=os=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function jv(t,e,n){if((n&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,Tp(t,n)}}var is={readContext:At,use:Os,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st,useEffectEvent:st},Qv={readContext:At,use:Os,useCallback:function(t,e){return Zt().memoizedState=[t,e===void 0?null:e],t},useContext:At,useEffect:py,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,Hc(4194308,4,Rv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Hc(4194308,4,t,e)},useInsertionEffect:function(t,e){Hc(4,2,t,e)},useMemo:function(t,e){var n=Zt();e=e===void 0?null:e;var l=t();if(Vo){Zl(!0);try{t()}finally{Zl(!1)}}return n.memoizedState=[l,e],l},useReducer:function(t,e,n){var l=Zt();if(n!==void 0){var o=n(e);if(Vo){Zl(!0);try{n(e)}finally{Zl(!1)}}}else o=e;return l.memoizedState=l.baseState=o,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:o},l.queue=t,t=t.dispatch=d5.bind(null,de,t),[l.memoizedState,t]},useRef:function(t){var e=Zt();return t={current:t},e.memoizedState=t},useState:function(t){t=Z0(t);var e=t.queue,n=Zv.bind(null,de,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:n1,useDeferredValue:function(t,e){var n=Zt();return l1(n,t,e)},useTransition:function(){var t=Z0(!1);return t=Lv.bind(null,de,t.queue,!0,!1),Zt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var l=de,o=Zt();if(ge){if(n===void 0)throw Error(Q(407));n=n()}else{if(n=e(),$e===null)throw Error(Q(349));(xe&127)!==0||bv(l,e,n)}o.memoizedState=n;var a={value:n,getSnapshot:e};return o.queue=a,py(_v.bind(null,l,a,t),[t]),l.flags|=2048,ai(9,{destroy:void 0},Sv.bind(null,l,a,n,e),null),n},useId:function(){var t=Zt(),e=$e.identifierPrefix;if(ge){var n=$n,l=In;n=(l&~(1<<32-sn(l)-1)).toString(32)+n,e="_"+e+"R_"+n,n=as++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=a5++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:o1,useFormState:gy,useActionState:gy,useOptimistic:function(t){var e=Zt();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=a1.bind(null,de,!0,n),n.dispatch=e,[t,e]},useMemoCache:Wh,useCacheRefresh:function(){return Zt().memoizedState=f5.bind(null,de)},useEffectEvent:function(t){var e=Zt(),n={impl:t};return e.memoizedState=n,function(){if((Re&2)!==0)throw Error(Q(440));return n.impl.apply(void 0,arguments)}}},Kv={readContext:At,use:Os,useCallback:Bv,useContext:At,useEffect:t1,useImperativeHandle:Hv,useInsertionEffect:Av,useLayoutEffect:Dv,useMemo:Uv,useReducer:Rc,useRef:Tv,useState:function(){return Rc(pl)},useDebugValue:n1,useDeferredValue:function(t,e){var n=ht();return Yv(n,Qe.memoizedState,t,e)},useTransition:function(){var t=Rc(pl)[0],e=ht().memoizedState;return[typeof t=="boolean"?t:bu(t),e]},useSyncExternalStore:vv,useId:Vv,useHostTransitionStatus:o1,useFormState:my,useActionState:my,useOptimistic:function(t,e){var n=ht();return Ev(n,Qe,t,e)},useMemoCache:Wh,useCacheRefresh:qv,useEffectEvent:Ov},h5={readContext:At,use:Os,useCallback:Bv,useContext:At,useEffect:t1,useImperativeHandle:Hv,useInsertionEffect:Av,useLayoutEffect:Dv,useMemo:Uv,useReducer:t0,useRef:Tv,useState:function(){return t0(pl)},useDebugValue:n1,useDeferredValue:function(t,e){var n=ht();return Qe===null?l1(n,t,e):Yv(n,Qe.memoizedState,t,e)},useTransition:function(){var t=t0(pl)[0],e=ht().memoizedState;return[typeof t=="boolean"?t:bu(t),e]},useSyncExternalStore:vv,useId:Vv,useHostTransitionStatus:o1,useFormState:yy,useActionState:yy,useOptimistic:function(t,e){var n=ht();return Qe!==null?Ev(n,Qe,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:Wh,useCacheRefresh:qv,useEffectEvent:Ov};function n0(t,e,n,l){e=t.memoizedState,n=n(l,e),n=n==null?e:Je({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Q0={enqueueSetState:function(t,e,n){t=t._reactInternals;var l=fn(),o=Pl(l);o.payload=e,n!=null&&(o.callback=n),e=Fl(t,o,l),e!==null&&(Pt(e,t,l),Vr(e,t,l))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var l=fn(),o=Pl(l);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=Fl(t,o,l),e!==null&&(Pt(e,t,l),Vr(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=fn(),l=Pl(n);l.tag=2,e!=null&&(l.callback=e),e=Fl(t,l,n),e!==null&&(Pt(e,t,n),Vr(e,t,n))}};function vy(t,e,n,l,o,a,i){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,a,i):e.prototype&&e.prototype.isPureReactComponent?!Wr(n,l)||!Wr(o,a):!0}function by(t,e,n,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,l),e.state!==t&&Q0.enqueueReplaceState(e,e.state,null)}function qo(t,e){var n=e;if("ref"in e){n={};for(var l in e)l!=="ref"&&(n[l]=e[l])}if(t=t.defaultProps){n===e&&(n=Je({},n));for(var o in t)n[o]===void 0&&(n[o]=t[o])}return n}function Iv(t){Jc(t)}function $v(t){console.error(t)}function Jv(t){Jc(t)}function rs(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Sy(t,e,n){try{var l=t.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function K0(t,e,n){return n=Pl(n),n.tag=3,n.payload={element:null},n.callback=function(){rs(t,e)},n}function Pv(t){return t=Pl(t),t.tag=3,t}function Fv(t,e,n,l){var o=n.type.getDerivedStateFromError;if(typeof o=="function"){var a=l.value;t.payload=function(){return o(a)},t.callback=function(){Sy(e,n,l)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Sy(e,n,l),typeof o!="function"&&(to===null?to=new Set([this]):to.add(this));var r=l.stack;this.componentDidCatch(l.value,{componentStack:r!==null?r:""})})}function g5(t,e,n,l,o){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=n.alternate,e!==null&&Yo(e,n,o,!0),n=Bt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Lt===null?ms():n.alternate===null&&ft===0&&(ft=3),n.flags&=-257,n.flags|=65536,n.lanes=o,l===ts?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([l]):e.add(l),c0(t,l,o)),!1;case 22:return n.flags|=65536,l===ts?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([l]):n.add(l)),c0(t,l,o)),!1}throw Error(Q(435,n.tag))}return c0(t,l,o),ms(),!1}if(ge)return e=Bt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=o,l!==B0&&(t=Error(Q(422),{cause:l}),tu(wn(t,n)))):(l!==B0&&(e=Error(Q(423),{cause:l}),tu(wn(e,n))),t=t.current.alternate,t.flags|=65536,o&=-o,t.lanes|=o,l=wn(l,n),o=K0(t.stateNode,l,o),e0(t,o),ft!==4&&(ft=2)),!1;var a=Error(Q(520),{cause:l});if(a=wn(a,n),Ir===null?Ir=[a]:Ir.push(a),ft!==4&&(ft=2),e===null)return!0;l=wn(l,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=o&-o,n.lanes|=t,t=K0(n.stateNode,l,t),e0(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(to===null||!to.has(a))))return n.flags|=65536,o&=-o,n.lanes|=o,o=Pv(o),Fv(o,t,n,l),e0(n,o),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var i1=Error(Q(461)),yt=!1;function bt(t,e,n,l){e.child=t===null?dv(e,null,n,l):Xo(e,t.child,n,l)}function _y(t,e,n,l,o){n=n.render;var a=e.ref;if("ref"in l){var i={};for(var r in l)r!=="ref"&&(i[r]=l[r])}else i=l;return Lo(e),l=$h(t,e,n,i,a,o),r=Jh(),t!==null&&!yt?(Ph(t,e,o),vl(t,e,o)):(ge&&r&&Ms(e),e.flags|=1,bt(t,e,l,o),e.child)}function xy(t,e,n,l,o){if(t===null){var a=n.type;return typeof a=="function"&&!Xh(a)&&a.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=a,Wv(t,e,a,l,o)):(t=Oc(n.type,null,l,e,e.mode,o),t.ref=e.ref,t.return=e,e.child=t)}if(a=t.child,!u1(t,o)){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:Wr,n(i,l)&&t.ref===e.ref)return vl(t,e,o)}return e.flags|=1,t=dl(a,l),t.ref=e.ref,t.return=e,e.child=t}function Wv(t,e,n,l,o){if(t!==null){var a=t.memoizedProps;if(Wr(a,l)&&t.ref===e.ref)if(yt=!1,e.pendingProps=l=a,u1(t,o))(t.flags&131072)!==0&&(yt=!0);else return e.lanes=t.lanes,vl(t,e,o)}return I0(t,e,n,l,o)}function e2(t,e,n,l){var o=l.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){for(l=e.child=t.child,o=0;l!==null;)o=o|l.lanes|l.childLanes,l=l.sibling;l=o&~a}else l=0,e.child=null;return wy(t,e,a,n,l)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Dc(e,a!==null?a.cachePool:null),a!==null?fy(e,a):V0(),mv(e);else return l=e.lanes=536870912,wy(t,e,a!==null?a.baseLanes|n:n,n,l)}else a!==null?(Dc(e,a.cachePool),fy(e,a),eo(),e.memoizedState=null):(t!==null&&Dc(e,null),V0(),eo());return bt(t,e,o,n),e.child}function jr(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function wy(t,e,n,l,o){var a=Zh();return a=a===null?null:{parent:mt._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&Dc(e,null),V0(),mv(e),t!==null&&Yo(t,e,l,!0),e.childLanes=o,null}function Bc(t,e){return e=Rs({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ey(t,e,n){return Xo(e,t.child,null,n),t=Bc(e,e.pendingProps),t.flags|=2,on(e),e.memoizedState=null,t}function m5(t,e,n){var l=e.pendingProps,o=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ge){if(l.mode==="hidden")return t=Bc(e,l),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},jr(null,t);if(q0(e),(t=et)?(t=eb(t,En),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ao!==null?{id:In,overflow:$n}:null,retryLane:536870912,hydrationErrors:null},n=av(t),n.return=e,e.child=n,Mt=e,et=null)):t=null,t===null)throw io(e);return e.lanes=536870912,null}return Bc(e,l)}var a=t.memoizedState;if(a!==null){var i=a.dehydrated;if(q0(e),o)if(e.flags&256)e.flags&=-257,e=Ey(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Q(558));else if(yt||Yo(t,e,n,!1),o=(n&t.childLanes)!==0,yt||o){if(ro.current===null){if(l=$e,l!==null&&(i=Op(l,n),i!==0&&i!==a.retryLane))throw a.retryLane=i,Ko(t,i),Pt(l,t,i),i1;ms()}e=Ey(t,e,n)}else t=a.treeContext,et=Nn(i.nextSibling),Mt=e,ge=!0,Jl=null,En=!1,t!==null&&rv(e,t),e=Bc(e,l),e.flags|=134221824;return e}return t=dl(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Aa(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(Q(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function I0(t,e,n,l,o){return Lo(e),n=$h(t,e,n,l,void 0,o),l=Jh(),t!==null&&!yt?(Ph(t,e,o),vl(t,e,o)):(ge&&l&&Ms(e),e.flags|=1,bt(t,e,n,o),e.child)}function Ny(t,e,n,l,o,a){return Lo(e),e.updateQueue=null,n=pv(e,l,n,o),yv(t),l=Jh(),t!==null&&!yt?(Ph(t,e,a),vl(t,e,a)):(ge&&l&&Ms(e),e.flags|=1,bt(t,e,n,a),e.child)}function Cy(t,e,n,l,o){if(Lo(e),e.stateNode===null){var a=qa,i=n.contextType;typeof i=="object"&&i!==null&&(a=At(i)),a=new n(l,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Q0,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=l,a.state=e.memoizedState,a.refs={},jh(e),i=n.contextType,a.context=typeof i=="object"&&i!==null?At(i):qa,a.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(n0(e,n,i,l),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(i=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),i!==a.state&&Q0.enqueueReplaceState(a,a.state,null),Zr(e,l,a,o),qr(),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){a=e.stateNode;var r=e.memoizedProps,u=qo(n,r);a.props=u;var c=a.context,s=n.contextType;i=qa,typeof s=="object"&&s!==null&&(i=At(s));var d=n.getDerivedStateFromProps;s=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",r=e.pendingProps!==r,s||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r||c!==i)&&by(e,a,l,i),Vl=!1;var f=e.memoizedState;a.state=f,Zr(e,l,a,o),qr(),c=e.memoizedState,r||f!==c||Vl?(typeof d=="function"&&(n0(e,n,d,l),c=e.memoizedState),(u=Vl||vy(e,n,u,l,f,c,i))?(s||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=c),a.props=l,a.state=c,a.context=i,l=u):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{a=e.stateNode,k0(t,e),i=e.memoizedProps,s=qo(n,i),a.props=s,d=e.pendingProps,f=a.context,c=n.contextType,u=qa,typeof c=="object"&&c!==null&&(u=At(c)),r=n.getDerivedStateFromProps,(c=typeof r=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(i!==d||f!==u)&&by(e,a,l,u),Vl=!1,f=e.memoizedState,a.state=f,Zr(e,l,a,o),qr();var m=e.memoizedState;i!==d||f!==m||Vl||t!==null&&t.dependencies!==null&&es(t.dependencies)?(typeof r=="function"&&(n0(e,n,r,l),m=e.memoizedState),(s=Vl||vy(e,n,s,l,f,m,u)||t!==null&&t.dependencies!==null&&es(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(l,m,u),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(l,m,u)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||i===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=m),a.props=l,a.state=m,a.context=u,l=s):(typeof a.componentDidUpdate!="function"||i===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),l=!1)}return a=l,Aa(t,e),l=(e.flags&128)!==0,a||l?(a=e.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:a.render(),e.flags|=1,t!==null&&l?(e.child=Xo(e,t.child,null,o),e.child=Xo(e,null,n,o)):bt(t,e,n,o),e.memoizedState=a.state,t=e.child):t=vl(t,e,o),t}function My(t,e,n,l){return Uo(),e.flags|=256,bt(t,e,n,l),e.child}var $0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function J0(t){return{baseLanes:t,cachePool:cv()}}function P0(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=rn),t}function t2(t,e,n){var l=e.pendingProps,o=!1,a=(e.flags&128)!==0,i;if((i=a)||(i=t!==null&&t.memoizedState===null?!1:(Rt.current&2)!==0),i&&(o=!0,e.flags&=-129),i=(e.flags&32)!==0,e.flags&=-33,t===null){if(ge){if(o?Wl(e):eo(),(t=et)?(t=eb(t,En),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ao!==null?{id:In,overflow:$n}:null,retryLane:536870912,hydrationErrors:null},n=av(t),n.return=e,e.child=n,Mt=e,et=null)):t=null,t===null)throw io(e);return S1(t)?e.lanes=32:e.lanes=536870912,null}return a=l.children,l=l.fallback,o?(eo(),o=e.mode,a=Rs({mode:"hidden",children:a},o),l=Do(l,o,n,null),a.return=e,l.return=e,a.sibling=l,e.child=a,l=e.child,l.memoizedState=J0(n),l.childLanes=P0(t,i,n),e.memoizedState=$0,jr(null,l)):(Wl(e),r1(e,a))}var r=t.memoizedState;if(r!==null){var u=r.dehydrated;if(u!==null)return y5(t,e,a,i,l,u,r,n)}return o?(eo(),o=l.fallback,a=e.mode,r=t.child,u=r.sibling,l=dl(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&1206910976,u!==null?o=dl(u,o):(o=Do(o,a,n,null),o.flags|=2),o.return=e,l.return=e,l.sibling=o,e.child=l,jr(null,l),l=e.child,o=t.child.memoizedState,o===null?o=J0(n):(a=o.cachePool,a!==null?(r=mt._currentValue,a=a.parent!==r?{parent:r,pool:r}:a):a=cv(),o={baseLanes:o.baseLanes|n,cachePool:a}),l.memoizedState=o,l.childLanes=P0(t,i,n),e.memoizedState=$0,jr(t.child,l)):(Wl(e),n=t.child,t=n.sibling,n=dl(n,{mode:"visible",children:l.children}),n.return=e,n.sibling=null,t!==null&&(i=e.deletions,i===null?(e.deletions=[t],e.flags|=16):i.push(t)),e.child=n,e.memoizedState=null,n)}function r1(t,e){return e=Rs({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Rs(t,e){return t=Jt(22,t,null,e),t.lanes=0,t}function yc(t,e,n){return Xo(e,t.child,null,n),t=r1(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function y5(t,e,n,l,o,a,i,r){if(n)return e.flags&256?(Wl(e),e.flags&=-257,yc(t,e,r)):e.memoizedState!==null?(eo(),e.child=t.child,e.flags|=128,null):(eo(),a=o.fallback,i=e.mode,o=Rs({mode:"visible",children:o.children},i),a=Do(a,i,r,null),a.flags|=2,o.return=e,a.return=e,o.sibling=a,e.child=o,Xo(e,t.child,null,r),o=e.child,o.memoizedState=J0(r),o.childLanes=P0(t,l,r),e.memoizedState=$0,jr(null,o));if(Wl(e),S1(a)){if(l=a.nextSibling&&a.nextSibling.dataset,l)var u=l.dgst;return l=u,l!==""&&(o=Error(Q(419)),o.stack="",o.digest=l,tu({value:o,source:null,stack:null})),yc(t,e,r)}if(yt||Yo(t,e,r,!1),l=(r&t.childLanes)!==0,yt||l){if(ro.current!==null)return yc(t,e,r);if(l=$e,l!==null&&(o=Op(l,r),o!==0&&o!==i.retryLane))throw i.retryLane=o,Ko(t,o),Pt(l,t,o),i1;return xh(a)||ms(),yc(t,e,r)}return xh(a)?(e.flags|=192,e.child=t.child,null):(t=i.treeContext,et=Nn(a.nextSibling),Mt=e,ge=!0,Jl=null,En=!1,t!==null&&rv(e,t),e=r1(e,o.children),e.flags|=134221824,e)}function zy(t,e,n){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),Ac(t.return,e,n)}function Ty(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&ls(n)===null&&(e=t),t=t.sibling}return e}function pc(t,e,n,l,o,a){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:o,treeForkCount:a}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=n,i.tailMode=o,i.treeForkCount=a)}function l0(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function F0(t,e,n){var l=e.pendingProps,o=l.revealOrder,a=l.tail;l=l.children;var i=Rt.current;if(e.flags&128)return lu(e,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,e.flags|=128):i&=1,lu(e,i),o==="backwards"&&t!==null?(l0(t),bt(t,e,l,n),l0(t)):bt(t,e,l,n),l=ge?eu:0,!r&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&zy(t,n,e);else if(t.tag===19)zy(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(o){case"backwards":n=Ty(e.child),n===null?(o=e.child,e.child=null):(o=n.sibling,n.sibling=null,l0(e)),pc(e,!0,o,null,a,l);break;case"unstable_legacy-backwards":for(n=null,o=e.child,e.child=null;o!==null;){if(t=o.alternate,t!==null&&ls(t)===null){e.child=o;break}t=o.sibling,o.sibling=n,n=o,o=t}pc(e,!0,n,null,a,l);break;case"together":pc(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:n=Ty(e.child),n===null?(o=e.child,e.child=null):(o=n.sibling,n.sibling=null),pc(e,!1,o,n,a,l)}return e.child}function Oy(t,e,n){var l=e.pendingProps;return jl(e,e.type,l.value),bt(t,e,l.children,n),e.child}function vl(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),co|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Yo(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Q(153));if(e.child!==null){for(t=e.child,n=dl(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=dl(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function u1(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&es(t)))}function p5(t,e,n){switch(e.tag){case 3:Qc(e,e.stateNode.containerInfo),jl(e,mt,t.memoizedState.cache),Uo();break;case 27:case 5:N0(e);break;case 4:Qc(e,e.stateNode.containerInfo);break;case 10:jl(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,q0(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return Wl(e),e.flags|=128,null;l=Yo(t,e,n,!1);var o=e.child.childLanes;return l||(n&o)!==0?t2(t,e,n):(Wl(e),t=vl(t,e,n),t!==null?t.sibling:null)}Wl(e);break;case 19:if(e.flags&128)return F0(t,e,n);if(o=(t.flags&128)!==0,l=(n&e.childLanes)!==0,l||(Yo(t,e,n,!1),l=(n&e.childLanes)!==0),o){if(l)return F0(t,e,n);e.flags|=128}if(o=e.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),lu(e,Rt.current),l)break;return null;case 22:return e.lanes=0,e2(t,e,n,e.pendingProps);case 24:jl(e,mt,t.memoizedState.cache)}return vl(t,e,n)}function n2(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)yt=!0;else{if(!u1(t,n)&&(e.flags&128)===0)return yt=!1,p5(t,e,n);yt=(t.flags&131072)!==0}else yt=!1,ge&&(e.flags&1048576)!==0&&iv(e,eu,e.index);switch(e.lanes=0,e.tag){case 16:e:{var l=e.pendingProps;if(t=Mo(e.elementType),e.type=t,typeof t=="function")Xh(t)?(l=qo(t,l),e.tag=1,e=Cy(null,e,t,l,n)):(e.tag=0,e=I0(null,e,t,l,n));else{if(t!=null){var o=t.$$typeof;if(o===Mh){e.tag=11,e=_y(null,e,t,l,n);break e}else if(o===zh){e.tag=14,e=xy(null,e,t,l,n);break e}else if(o===Qn){e.tag=10,e.type=t,e=Oy(null,e,n);break e}}throw e=w0(t)||t,Error(Q(306,e,""))}}return e;case 0:return I0(t,e,e.type,e.pendingProps,n);case 1:return l=e.type,o=qo(l,e.pendingProps),Cy(t,e,l,o,n);case 3:e:{if(Qc(e,e.stateNode.containerInfo),t===null)throw Error(Q(387));l=e.pendingProps;var a=e.memoizedState;o=a.element,k0(t,e),Zr(e,l,null,n);var i=e.memoizedState;if(l=i.cache,jl(e,mt,l),l!==a.cache&&Y0(e,[mt],n,!0),qr(),l=i.element,a.isDehydrated)if(a={element:l,isDehydrated:!1,cache:i.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=My(t,e,l,n);break e}else if(l!==o){o=wn(Error(Q(424)),e),tu(o),e=My(t,e,l,n);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,et=Nn(t.firstChild),Mt=e,ge=!0,Jl=null,En=!0,n=dv(e,null,l,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Uo(),l===o){e=vl(t,e,n);break e}bt(t,e,l,n)}e=e.child}return e;case 26:return Aa(t,e),t===null?(n=lp(e.type,null,e.pendingProps,null))?e.memoizedState=n:ge||(e.stateNode=j2(e.type,e.pendingProps,$l.current,e)):e.memoizedState=lp(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return N0(e),t===null&&ge&&(l=e.stateNode=tb(e.type,e.pendingProps,$l.current),Mt=e,En=!0,o=et,fo(e.type)?(wh=o,et=Nn(l.firstChild)):et=o),bt(t,e,e.pendingProps.children,n),Aa(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ge&&((o=l=et)&&(l=cw(l,e.type,e.pendingProps,En),l!==null?(e.stateNode=l,Mt=e,et=Nn(l.firstChild),En=!1,o=!0):o=!1),o||io(e)),N0(e),o=e.type,a=e.pendingProps,i=t!==null?t.memoizedProps:null,l=a.children,bh(o,a)?l=null:i!==null&&bh(o,i)&&(e.flags|=32),e.memoizedState!==null&&(o=$h(t,e,i5,null,null,n),di._currentValue=o),Aa(t,e),bt(t,e,l,n),e.child;case 6:return t===null&&ge&&((t=n=et)&&(n=sw(n,e.pendingProps,En),n!==null?(e.stateNode=n,Mt=e,et=null,t=!0):t=!1),t||io(e)),null;case 13:return t2(t,e,n);case 4:return Qc(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=Xo(e,null,l,n):bt(t,e,l,n),e.child;case 11:return _y(t,e,e.type,e.pendingProps,n);case 7:return l=e.pendingProps,Aa(t,e),bt(t,e,l,n),e.child;case 8:return bt(t,e,e.pendingProps.children,n),e.child;case 12:return bt(t,e,e.pendingProps.children,n),e.child;case 10:return Oy(t,e,n);case 9:return o=e.type._context,l=e.pendingProps.children,Lo(e),o=At(o),l=l(o),e.flags|=1,bt(t,e,l,n),e.child;case 14:return xy(t,e,e.type,e.pendingProps,n);case 15:return Wv(t,e,e.type,e.pendingProps,n);case 19:return F0(t,e,n);case 31:return m5(t,e,n);case 22:return e2(t,e,n,e.pendingProps);case 24:return Lo(e),l=At(mt),t===null?(o=Zh(),o===null&&(o=$e,a=qh(),o.pooledCache=a,a.refCount++,a!==null&&(o.pooledCacheLanes|=n),o=a),e.memoizedState={parent:l,cache:o},jh(e),jl(e,mt,o)):((t.lanes&n)!==0&&(k0(t,e),Zr(e,null,null,n),qr()),o=t.memoizedState,a=e.memoizedState,o.parent!==l?(o={parent:l,cache:l},e.memoizedState=o,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=o),jl(e,mt,l)):(l=a.cache,jl(e,mt,l),l!==o.cache&&Y0(e,[mt],n,!0))),bt(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=t===null?18882560:18874368:ge&&Ms(e),t!==null&&t.memoizedProps.name!==l.name?e.flags|=4194816:Aa(t,e),bt(t,e,l.children,n),e.child;case 29:throw e.pendingProps}throw Error(Q(156,e.tag))}function cl(t){t.flags|=4}function o0(t,e,n,l,o){var a;if((a=(t.mode&32)!==0)&&(a=n===null?ip(e,l):ip(e,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),a){if(t.flags|=16777216,(o&335544128)===o)if(t.stateNode.complete)t.flags|=8192;else if(A2())t.flags|=8192;else throw Ho=ts,Gh}else t.flags&=-16777217}function Ay(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ab(e))if(A2())t.flags|=8192;else throw Ho=ts,Gh}function vc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Mp():536870912,t.lanes|=e,ii|=e)}function zr(t,e){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function We(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,l=0;if(e)for(var o=t.child;o!==null;)n|=o.lanes|o.childLanes,l|=o.subtreeFlags&1206910976,l|=o.flags&1206910976,o.return=t,o=o.sibling;else for(o=t.child;o!==null;)n|=o.lanes|o.childLanes,l|=o.subtreeFlags,l|=o.flags,o.return=t,o=o.sibling;return t.subtreeFlags|=l,t.childLanes=n,e}function v5(t,e,n){var l=e.pendingProps;switch(Vh(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(e),null;case 1:return We(e),null;case 3:return n=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),hl(mt),ni(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Ta(e)?cl(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Wd())),We(e),null;case 26:var o=e.type,a=e.memoizedState;return t===null?(cl(e),a!==null?(We(e),Ay(e,a)):(We(e),o0(e,o,null,l,n))):a?a!==t.memoizedState?(cl(e),We(e),Ay(e,a)):(We(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&cl(e),We(e),o0(e,o,t,l,n)),null;case 27:if(Kc(e),n=$l.current,o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&cl(e);else{if(!l){if(e.stateNode===null)throw Error(Q(166));return We(e),e.subtreeFlags&=-33554433,null}t=Jn.current,Ta(e)?oy(e,t):(t=tb(o,l,n),e.stateNode=t,cl(e))}return We(e),e.subtreeFlags&=-33554433,null;case 5:if(Kc(e),o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&cl(e);else{if(!l){if(e.stateNode===null)throw Error(Q(166));return We(e),e.subtreeFlags&=-33554433,null}if(a=Jn.current,Ta(e))oy(e,a);else{var i=ru($l.current);switch(a){case 1:a=i.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:a=i.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":a=i.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":a=i.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":a=i.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof l.is=="string"?i.createElement("select",{is:l.is}):i.createElement("select"),l.multiple?a.multiple=!0:l.size&&(a.size=l.size);break;default:a=typeof l.is=="string"?i.createElement(o,{is:l.is}):i.createElement(o)}}a[Ot]=e,a[Wt]=l;e:for(i=e.child;i!==null;){if(i.tag===5||i.tag===6)a.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break e;for(;i.sibling===null;){if(i.return===null||i.return===e)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}e.stateNode=a;e:switch(Ht(a,o,l),o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&cl(e)}}return We(e),e.subtreeFlags&=-33554433,o0(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&cl(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(Q(166));if(t=$l.current,Ta(e)){if(t=e.stateNode,n=e.memoizedProps,l=null,o=Mt,o!==null)switch(o.tag){case 27:case 5:l=o.memoizedProps}t[Ot]=e,t=!!(t.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||Z2(t.nodeValue,n)),t||io(e,!0)}else t=ru(t).createTextNode(l),t[Ot]=e,e.stateNode=t}return We(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(l=Ta(e),n!==null){if(t===null){if(!l)throw Error(Q(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Q(557));t[Ot]=e}else Uo(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;We(e),t=!1}else n=Wd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(on(e),e):(on(e),null);if((e.flags&128)!==0)throw Error(Q(558))}return We(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(o=Ta(e),l!==null&&l.dehydrated!==null){if(t===null){if(!o)throw Error(Q(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(Q(317));o[Ot]=e}else Uo(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;We(e),o=!1}else o=Wd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=o),o=!0;if(!o)return e.flags&256?(on(e),e):(on(e),null)}return on(e),(e.flags&128)!==0?(e.lanes=n,e):(n=l!==null,t=t!==null&&t.memoizedState!==null,n&&(l=e.child,o=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(o=l.alternate.memoizedState.cachePool.pool),a=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),a!==o&&(l.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),vc(e,e.updateQueue),We(e),null);case 4:return ni(),t===null&&p1(e.stateNode.containerInfo),e.flags|=67108864,We(e),null;case 10:return hl(e.type),We(e),null;case 19:if(Kh(e),l=e.memoizedState,l===null)return We(e),null;if(o=(e.flags&128)!==0,a=l.rendering,a===null)if(o)zr(l,!1);else{if(ft!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=ls(t),a!==null){for(e.flags|=128,zr(l,!1),t=a.updateQueue,e.updateQueue=t,vc(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)ov(n,t),n=n.sibling;return lu(e,Rt.current&1|2),ge&&sl(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&un()>hs&&(e.flags|=128,o=!0,zr(l,!1),e.lanes=4194304)}else{if(!o)if(t=ls(a),t!==null){if(e.flags|=128,o=!0,t=t.updateQueue,e.updateQueue=t,vc(e,t),zr(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!a.alternate&&!ge)return We(e),null}else 2*un()-l.renderingStartTime>hs&&n!==536870912&&(e.flags|=128,o=!0,zr(l,!1),e.lanes=4194304);l.isBackwards?(a.sibling=e.child,e.child=a):(t=l.last,t!==null?t.sibling=a:e.child=a,l.last=a)}if(l.tail!==null){t=l.tail;e:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=un(),t.sibling=null,a=Rt.current,a=o?a&1|2:a&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||ge?lu(e,a):(n=a,tt(Bt,e),tt(Rt,n),Lt===null&&(Lt=e)),ge&&sl(e,l.treeForkCount),t}return We(e),null;case 22:case 23:return on(e),Qh(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(n&536870912)!==0&&(e.flags&128)===0&&(We(e),e.subtreeFlags&6&&(e.flags|=8192)):We(e),n=e.updateQueue,n!==null&&vc(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==n&&(e.flags|=2048),t!==null&&Dt(Ro),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),hl(mt),We(e),null;case 25:return null;case 30:return e.flags|=33554432,We(e),null}throw Error(Q(156,e.tag))}function b5(t,e){switch(Vh(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return hl(mt),ni(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Kc(e),null;case 31:if(e.memoizedState!==null){if(on(e),e.alternate===null)throw Error(Q(340));Uo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(on(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Q(340));Uo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Kh(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return ni(),null;case 10:return hl(e.type),null;case 22:case 23:return on(e),Qh(),t!==null&&Dt(Ro),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return hl(mt),null;case 25:return null;default:return null}}function l2(t,e){switch(Vh(e),e.tag){case 3:hl(mt),ni();break;case 26:case 27:case 5:Kc(e);break;case 4:ni();break;case 31:e.memoizedState!==null&&on(e);break;case 13:on(e);break;case 19:Kh(e);break;case 10:hl(e.type);break;case 22:case 23:on(e),Qh(),t!==null&&Dt(Ro);break;case 24:hl(mt)}}function Su(t,e){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var o=l.next;n=o;do{if((n.tag&t)===t){l=void 0;var a=n.create,i=n.inst;l=a(),i.destroy=l}n=n.next}while(n!==o)}}catch(r){je(e,e.return,r)}}function uo(t,e,n){try{var l=e.updateQueue,o=l!==null?l.lastEffect:null;if(o!==null){var a=o.next;l=a;do{if((l.tag&t)===t){var i=l.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,o=e;var u=n,c=r;try{c()}catch(s){je(o,u,s)}}}l=l.next}while(l!==a)}}catch(s){je(e,e.return,s)}}function o2(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{gv(e,n)}catch(l){je(t,t.return,l)}}}function a2(t,e,n){n.props=qo(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(l){je(t,e,l)}}function Gn(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var o=t.stateNode,a=ml(t.memoizedProps,o);(o.ref===null||o.ref.name!==a)&&(o.ref=$2(a)),l=o.ref;break;case 7:if(t.stateNode===null){var i=new hn(t);Ft(t.child,!1,rw,i,void 0,void 0),t.stateNode=i}l=t.stateNode;break;default:l=t.stateNode}typeof n=="function"?t.refCleanup=n(l):n.current=l}}catch(r){je(t,e,r)}}function Tt(t,e){var n=t.ref,l=t.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(o){je(t,e,o)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(o){je(t,e,o)}else n.current=null}function us(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)W2(t.stateNode,e[n])}function Dy(t){for(var e=t.return;e!==null&&(s1(e)&&W2(t.stateNode,e.stateNode),!c1(e));)e=e.return}function Qr(t){for(var e=t.return;e!==null&&(s1(e)&&uw(t.stateNode,e.stateNode),!c1(e));)e=e.return}function c1(t){return t.tag===5||t.tag===3||t.tag===27}function s1(t){return t&&t.tag===7&&t.stateNode!==null}function W0(t){var e=t.type,n=t.memoizedProps,l=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(o){je(t,t.return,o)}}function a0(t,e,n){try{var l=t.stateNode;Z5(l,t.type,n,e),l[Wt]=e}catch(o){je(t,t.return,o)}}function i2(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&fo(t.type)||t.tag===4}function i0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||i2(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&fo(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function eh(t,e,n,l){var o=t.tag;if(o===5||o===6)o=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(o,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(o),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Kn)),us(t,l),Oe=!0;else if(o!==4&&(o===27&&(us(t,l),l=null,fo(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(eh(t,e,n,l),t=t.sibling;t!==null;)eh(t,e,n,l),t=t.sibling}function cs(t,e,n,l){var o=t.tag;if(o===5||o===6)o=t.stateNode,e?n.insertBefore(o,e):n.appendChild(o),us(t,l),Oe=!0;else if(o!==4&&(o===27&&(us(t,l),l=null,fo(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(cs(t,e,n,l),t=t.sibling;t!==null;)cs(t,e,n,l),t=t.sibling}function r2(t){var e=t.stateNode,n=t.memoizedProps;try{for(var l=t.type,o=e.attributes;o.length;)e.removeAttributeNode(o[0]);Ht(e,l,n),e[Ot]=t,e[Wt]=n}catch(a){je(t,t.return,a)}}var ss=!1,an=null;function Ry(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ss=!0)}var jn=null;function Hy(){var t=jn;return jn=null,t}var $t=0;function vi(t,e,n,l,o){return $t=0,u2(t.child,e,n,l,o)}function u2(t,e,n,l,o){for(var a=!1;t!==null;){if(t.tag===5){var i=t.stateNode;if(l!==null){var r=Sh(i);l.push(r),r.view&&(a=!0)}else a||Sh(i).view&&(a=!0);ss=!0,Q2(i,$t===0?e:e+"_"+$t,n),$t++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o||u2(t.child,e,n,l,o)&&(a=!0));t=t.sibling}return a}function Fn(t,e){for(;t!==null;)t.tag===5?K2(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Fn(t.child,e)),t=t.sibling}function Uc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Uc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(Q(544));var n=e.name;e=_l(e.default,e.share),e!=="none"&&(vi(t,n,e,null,!1)||Fn(t.child,!1))}t=t.sibling}}function th(t,e){if(t.tag===30){var n=t.stateNode,l=t.memoizedProps,o=ml(l,n),a=_l(l.default,n.paired?l.share:l.enter);a!=="none"?vi(t,o,a,null,!1)?(Uc(t),n.paired||e||ri(t,l.onEnter)):Fn(t.child,!1):Uc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)th(t,e),t=t.sibling;else Uc(t)}function nh(t){if(an!==null&&an.size!==0){var e=an;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var o=e.get(l);if(o!==void 0){var a=_l(n.default,n.share);if(a!=="none"&&(vi(t,l,a,null,!1)?(a=t.stateNode,o.paired=a,a.paired=o,ri(t,n.onShare)):Fn(t.child,!1)),e.delete(l),e.size===0)break}}}nh(t)}t=t.sibling}}}function lh(t){if(t.tag===30){var e=t.memoizedProps,n=ml(e,t.stateNode),l=an!==null?an.get(n):void 0,o=_l(e.default,l!==void 0?e.share:e.exit);o!=="none"&&(vi(t,n,o,null,!1)?l!==void 0?(o=t.stateNode,l.paired=o,o.paired=l,an.delete(n),ri(t,e.onShare)):ri(t,e.onExit):Fn(t.child,!1)),an!==null&&nh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)lh(t),t=t.sibling;else an!==null&&nh(t)}function c2(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=ml(e,t.stateNode);e=_l(e.default,e.update),t.flags&=-5,e!=="none"&&vi(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&c2(t);t=t.sibling}}function oh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Fn(t.child,!1))}oh(t)}t=t.sibling}}function Yc(t){if(t.tag===30)t.stateNode.paired=null,Fn(t.child,!1),oh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Yc(t),t=t.sibling;else oh(t)}function s2(t){for(t=t.child;t!==null;)t.tag===30?Fn(t.child,!1):(t.subtreeFlags&33554432)!==0&&s2(t),t=t.sibling}function f1(t,e,n,l,o,a,i){for(var r=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null&&$t<a.length){var c=a[$t],s=Sh(u);(c.view||s.view)&&(r=!0);var d;if(d=(t.flags&4)===0)if(s.clip)d=!0;else{d=c.rect;var f=s.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}d&&(t.flags|=4),s.abs?s=!c.abs:(c=c.rect,s=s.rect,s=c.height!==s.height||c.width!==s.width),s&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Q2(u,$t===0?n:n+"_"+$t,o),r&&(t.flags&4)!==0||(jn===null&&(jn=[]),jn.push(u,$t===0?l:l+"_"+$t,e.memoizedProps)),$t++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i?t.flags|=e.flags&32:f1(t,e.child,n,l,o,a,i)&&(r=!0));e=e.sibling}return r}function f2(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,l=t.stateNode,o=ml(n,l),a=_l(n.default,n.update);if(e){l=l.clones;var i=l===null?null:l.map($5)}else i=t.memoizedState,t.memoizedState=null;l=t;var r=t.child;$t=0,o=f1(l,r,o,o,a,i,!1),(t.flags&4)!==0&&o&&(e||ri(t,n.onUpdate))}else(t.subtreeFlags&33554432)!==0&&f2(t,e);t=t.sibling}}var Et=!1,ke=!1,Vn=!1,r0=!1,By=typeof WeakSet=="function"?WeakSet:Set,Nt=null,qn=!1,Ur=!1,fs=!1,ah=!1;function S5(t,e,n){if(t=t.containerInfo,ph=hi,t=Jp(t),Yh(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else e:{l=(l=t.ownerDocument)&&l.defaultView||window;var o=l.getSelection&&l.getSelection();if(o&&o.rangeCount!==0){l=o.anchorNode;var a=o.anchorOffset,i=o.focusNode;o=o.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var r=0,u=-1,c=-1,s=0,d=0,f=t,m=null;t:for(;;){for(var b;f!==l||a!==0&&f.nodeType!==3||(u=r+a),f!==i||o!==0&&f.nodeType!==3||(c=r+o),f.nodeType===3&&(r+=f.nodeValue.length),(b=f.firstChild)!==null;)m=f,f=b;for(;;){if(f===t)break t;if(m===l&&++s===a&&(u=r),m===i&&++d===o&&(c=r),(b=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=b}l=u===-1||c===-1?null:{start:u,end:c}}else l=null}l=l||{start:0,end:0}}else l=null;for(vh={focusedElem:t,selectionRange:l},hi=!1,n=(n&335544064)===n,Nt=e,e=n?9270:1024;Nt!==null;){if(t=Nt,n&&(l=t.deletions,l!==null))for(a=0;a<l.length;a++)n&&lh(l[a]);if(t.alternate===null&&(t.flags&2)!==0)n&&Ry(t),bc(n);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&lh(l),bc(n);continue}else if(l!==null&&l.memoizedState!==null){n&&Ry(t),bc(n);continue}}l=t.child,(t.subtreeFlags&e)!==0&&l!==null?(l.return=t,Nt=l):(n&&c2(t),bc(n))}}an=null}function bc(t){for(;Nt!==null;){var e=Nt,n=t,l=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((o&1024)!==0&&l!==null){n=void 0,o=l.memoizedProps,l=l.memoizedState;var a=e.stateNode;try{var i=qo(e.type,o);n=a.getSnapshotBeforeUpdate(i,l),a.__reactInternalSnapshotBeforeUpdate=n}catch(r){je(e,e.return,r)}}break;case 3:if((o&1024)!==0){if(l=e.stateNode.containerInfo,n=l.nodeType,n===9)_h(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":_h(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=ml(l.memoizedProps,l.stateNode),o=e.memoizedProps,o=_l(o.default,o.update),o!=="none"&&vi(l,n,o,l.memoizedState=[],!0));break;default:if((o&1024)!==0)throw Error(Q(163))}if(l=e.sibling,l!==null){l.return=e.return,Nt=l;break}Nt=e.return}}function d2(t,e,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Zn(t,n),l&4&&Su(5,n);break;case 1:if(Zn(t,n),l&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(i){je(n,n.return,i)}else{var o=qo(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(o,e,t.__reactInternalSnapshotBeforeUpdate)}catch(i){je(n,n.return,i)}}l&64&&o2(n),l&512&&Gn(n,n.return);break;case 3:if(Zn(t,n),l&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{gv(t,e)}catch(i){je(n,n.return,i)}}break;case 27:e===null&&l&4&&r2(n);case 26:case 5:Zn(t,n),e===null&&l&4&&W0(n),l&512&&Gn(n,n.return);break;case 12:Zn(t,n);break;case 31:Zn(t,n),l&4&&y2(t,n);break;case 13:Zn(t,n),l&4&&p2(t,n),l&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=D5.bind(null,n),fw(t,n))));break;case 22:if(l=n.memoizedState!==null||Et,!l){var a=e!==null&&e.memoizedState!==null||ke;e=Et,o=ke,Et=l,(ke=a)&&!o?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),On(t,n,l)):Zn(t,n),Et=e,ke=o}break;case 30:Zn(t,n),l&512&&Gn(n,n.return);break;case 7:l&512&&Gn(n,n.return);default:Zn(t,n)}}function ih(t,e){for(t=t.child;t!==null;)h2(t,e),t=t.sibling}function h2(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var o=t.stateNode,a=t.memoizedProps.style,i=a!=null&&a.hasOwnProperty("display")?a.display:null;o.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(u){je(t,t.return,u)}rh(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Oe=!0}catch(u){je(t,t.return,u)}break;case 18:try{var r=t.stateNode;e?Py(r,!0):Py(t.stateNode,!1)}catch(u){je(t,t.return,u)}break;case 22:case 23:t.memoizedState===null&&ih(t,e);break;default:ih(t,e)}}function rh(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var n=t,l=e;switch(n.tag){case 4:h2(n,l);break e;case 22:n.memoizedState===null&&rh(n,l);break e;default:rh(n,l)}}t=t.sibling}}function g2(t){var e=t.alternate;e!==null&&(t.alternate=null,g2(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&_s(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var rt=null,Kt=!1;function Tn(t,e,n){for(n=n.child;n!==null;)m2(t,e,n),n=n.sibling}function m2(t,e,n){if(cn&&typeof cn.onCommitFiberUnmount=="function")try{cn.onCommitFiberUnmount(hu,n)}catch{}switch(n.tag){case 26:ke||Tt(n,e),Tn(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ke&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ke||Tt(n,e),Qr(n);var l=rt,o=Kt;fo(n.type)&&(rt=n.stateNode,Kt=!1),Tn(t,e,n),nb(n.stateNode,n.type,n.memoizedProps),rt=l,Kt=o;break;case 5:ke||Tt(n,e),Qr(n);case 6:if(n.tag===6&&Qr(n),l=rt,o=Kt,rt=null,Tn(t,e,n),rt=l,Kt=o,rt!==null)if(Kt)try{(rt.nodeType===9?rt.body:rt.nodeName==="HTML"?rt.ownerDocument.body:rt).removeChild(n.stateNode),Oe=!0}catch(a){je(n,e,a)}else try{rt.removeChild(n.stateNode),Oe=!0}catch(a){je(n,e,a)}break;case 18:rt!==null&&(Kt?(t=rt,Jy(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),gi(t)):Jy(rt,n.stateNode));break;case 4:l=rt,o=Kt,rt=n.stateNode.containerInfo,Kt=!0,Tn(t,e,n),rt=l,Kt=o;break;case 0:case 11:case 14:case 15:uo(2,n,e),ke||uo(4,n,e),Tn(t,e,n);break;case 1:ke||(Tt(n,e),l=n.stateNode,typeof l.componentWillUnmount=="function"&&a2(n,e,l)),Tn(t,e,n);break;case 21:Tn(t,e,n);break;case 22:ke=(l=ke)||n.memoizedState!==null,Tn(t,e,n),ke=l;break;case 30:Tt(n,e),Tn(t,e,n);break;case 7:ke||Tt(n,e),Tn(t,e,n);break;default:Tn(t,e,n)}}function y2(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{gi(t)}catch(n){je(e,e.return,n)}}}function p2(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{gi(t)}catch(n){je(e,e.return,n)}}function _5(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new By),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new By),e;default:throw Error(Q(435,t.tag))}}function Sc(t,e){var n=_5(t);e.forEach(function(l){if(!n.has(l)){n.add(l);var o=R5.bind(null,t,l);l.then(o,o)}})}function Vt(t,e,n){var l=e.deletions;if(l!==null)for(var o=0;o<l.length;o++){var a=l[o],i=t,r=e,u=r;e:for(;u!==null;){switch(u.tag){case 27:if(fo(u.type)){rt=u.stateNode,Kt=!1;break e}break;case 5:rt=u.stateNode,Kt=!1;break e;case 3:case 4:rt=u.stateNode.containerInfo,Kt=!0;break e}u=u.return}if(rt===null)throw Error(Q(160));m2(i,r,a),rt=null,Kt=!1,i=a.alternate,i!==null&&(i.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)v2(e,t,n),e=e.sibling}var An=null;function v2(t,e,n){var l=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(o&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var a=0;a<l.length;a++){var i=l[a];i.ref.impl=i.nextImpl}Vt(e,t,n),qt(t),o&4&&(uo(3,t,t.return),Su(3,t),uo(5,t,t.return));break;case 1:Vt(e,t,n),qt(t),o&512&&(ke||l===null||Tt(l,l.return)),o&64&&Et&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(a=An,Vt(e,t,n),qt(t),o&512&&(ke||l===null||Tt(l,l.return)),o&4)if(o=l!==null?l.memoizedState:null,n=t.memoizedState,l===null)if(n===null)if(t.stateNode===null)if(Et)t.stateNode=j2(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,n=t.memoizedProps,o=a.ownerDocument||a;t:switch(e){case"title":l=o.getElementsByTagName("title")[0],(!l||l[yu]||l[Ot]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=o.createElement(e),o.head.insertBefore(l,o.querySelector("head > title"))),Ht(l,e,n),l[Ot]=t,Ct(l),e=l;break e;case"link":if(a=ap("link","href",o).get(e+(n.href||""))){for(i=0;i<a.length;i++)if(l=a[i],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(i,1);break t}}l=o.createElement(e),Ht(l,e,n),o.head.appendChild(l);break;case"meta":if(a=ap("meta","content",o).get(e+(n.content||""))){for(i=0;i<a.length;i++)if(l=a[i],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(i,1);break t}}l=o.createElement(e),Ht(l,e,n),o.head.appendChild(l);break;default:throw Error(Q(468,e))}l[Ot]=t,Ct(l),e=l}t.stateNode=e}else Et||Eh(a,t.type,t.stateNode);else t.stateNode=op(a,n,t.memoizedProps);else o!==n?(o===null?(e=l.stateNode,e===null||ke||e.parentNode.removeChild(e)):o.count--,n===null?Et||Eh(a,t.type,t.stateNode):op(a,n,t.memoizedProps)):n===null&&t.stateNode!==null&&a0(t,t.memoizedProps,l.memoizedProps);break;case 27:Vt(e,t,n),qt(t),o&512&&(ke||l===null||Tt(l,l.return)),l!==null&&o&4&&a0(t,t.memoizedProps,l.memoizedProps);break;case 5:if(a=Vn,Vn=!1,Vt(e,t,n),Vn=a,qt(t),o&512&&(ke||l===null||Tt(l,l.return)),t.flags&32){e=t.stateNode;try{oi(e,""),Oe=!0}catch(s){je(t,t.return,s)}}o&4&&t.stateNode!=null&&(e=t.memoizedProps,a0(t,e,l!==null?l.memoizedProps:e)),o&1024&&(r0=!0);break;case 6:if(Vt(e,t,n),qt(t),o&4){if(t.stateNode===null)throw Error(Q(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,Oe=!0}catch(s){je(t,t.return,s)}}break;case 3:if(Oe=!1,Vc=null,a=An,An=uu(e.containerInfo),Vt(e,t,n),An=a,qt(t),o&4&&l!==null&&l.memoizedState.isDehydrated)try{gi(e.containerInfo)}catch(s){je(t,t.return,s)}r0&&(r0=!1,b2(t)),Oe=!1;break;case 4:o=Vn,Vn=Et,l=Vm(),a=An,An=uu(t.stateNode.containerInfo),Vt(e,t,n),qt(t),An=a,Oe&&Ur&&(fs=!0),Oe=l,Vn=o;break;case 12:Vt(e,t,n),qt(t);break;case 31:Vt(e,t,n),qt(t),o&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Sc(t,e)));break;case 13:Vt(e,t,n),qt(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Hs=un()),o&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Sc(t,e)));break;case 22:a=t.memoizedState!==null,i=l!==null&&l.memoizedState!==null;var r=Et,u=ke,c=Vn;Et=r||a,Vn=c||a,ke=u||i,Vt(e,t,n),ke=u,Vn=c,Et=r,qt(t),o&8192&&(e=t.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,!a||l===null||i||Et||ke||(e=i||ke,n=Et,l=ke,Et=a||Et,ke=e,kl(t,2),Et=n,ke=l),!a&&Vn||ih(t,a)),o&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,Sc(t,n))));break;case 19:Vt(e,t,n),qt(t),o&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Sc(t,e)));break;case 30:o&512&&(ke||l===null||Tt(l,l.return)),o=Vm(),a=Ur,i=(n&335544064)===n,r=t.memoizedProps,Ur=i&&_l(r.default,r.update)!=="none",Vt(e,t,n),qt(t),i&&l!==null&&Oe&&(t.flags|=4),Ur=a,Oe=o;break;case 21:break;case 7:o&512&&(ke||l===null||Tt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:Vt(e,t,n),qt(t)}}function qt(t){var e=t.flags;if(e&2){try{for(var n,l=t.return;l!==null;){if(i2(l)){n=l;break}l=l.return}l=null;for(var o=t.return;o!==null;){if(s1(o)){var a=o.stateNode;l===null?l=[a]:l.push(a)}if(c1(o))break;o=o.return}var i=l;if(n==null)throw Error(Q(160));switch(n.tag){case 27:var r=n.stateNode,u=i0(t);cs(t,u,r,i);break;case 5:var c=n.stateNode;n.flags&32&&(oi(c,""),n.flags&=-33);var s=i0(t);cs(t,s,c,i);break;case 3:case 4:var d=n.stateNode.containerInfo,f=i0(t);eh(t,f,d,i);break;default:throw Error(Q(161))}}catch(m){je(t,t.return,m)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function b2(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;b2(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,hi=!0,e.reset(),hi=!1),t=t.sibling}}function Oa(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)S2(e,t),e=e.sibling;else f2(e,!1)}function S2(t,e){var n=t.alternate;if(n===null)th(t,!1);else switch(t.tag){case 3:if(ah=qn=!1,Hy(),Oa(e,t),!qn&&!fs){if(t=jn,t!==null)for(var l=0;l<t.length;l+=3){n=t[l];var o=t[l+1];K2(n,t[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+o+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ah=!0}jn=null;break;case 5:Oa(e,t);break;case 4:l=qn,qn=!1,Oa(e,t),qn&&(fs=!0),qn=l;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?th(t,!1):Oa(e,t));break;case 30:l=qn,o=Hy(),qn=!1,Oa(e,t),qn&&(t.flags|=4);var a=t.memoizedProps,i=t.stateNode;e=ml(a,i),i=ml(n.memoizedProps,i);var r=_l(a.default,a.update);r==="none"?e=!1:(a=n.memoizedState,n.memoizedState=null,n=t.child,$t=0,e=f1(t,n,e,i,r,a,!0),$t!==(a===null?0:a.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ri(t,t.memoizedProps.onUpdate),jn=o):o!==null&&(o.push.apply(o,jn),jn=o),qn=(t.flags&32)!==0?!0:l;break;default:Oa(e,t)}}function Zn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)d2(t,e.alternate,e),e=e.sibling}function kl(t,e){for(t=t.child;t!==null;){var n=t,l=e;switch(n.tag){case 0:case 11:case 14:case 15:uo(4,n,n.return),kl(n,l);break;case 1:Tt(n,n.return);var o=n.stateNode;typeof o.componentWillUnmount=="function"&&a2(n,n.return,o),kl(n,l);break;case 27:(l&2)!==0&&nb(n.stateNode,n.type,n.memoizedProps);case 5:Tt(n,n.return),n.tag!==5&&n.tag!==27||Qr(n),kl(n,l);break;case 6:Qr(n);break;case 26:Tt(n,n.return),o=n.stateNode,n.memoizedState!==null||o===null||ke||o.parentNode.removeChild(o),kl(n,l);break;case 22:n.memoizedState===null&&kl(n,l);break;case 30:Tt(n,n.return),kl(n,l);break;case 7:Tt(n,n.return);default:kl(n,l)}t=t.sibling}}function On(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var l=e.alternate,o=t,a=e,i=a.flags,r=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:On(o,a,n),Su(4,a);break;case 1:if(On(o,a,n),l=a,o=l.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(s){je(l,l.return,s)}if(l=a,o=l.updateQueue,o!==null){var u=l.stateNode;try{var c=o.shared.hiddenCallbacks;if(c!==null)for(o.shared.hiddenCallbacks=null,o=0;o<c.length;o++)hv(c[o],u)}catch(s){je(l,l.return,s)}}r&&i&64&&o2(a),Gn(a,a.return);break;case 27:(n&2)!==0&&r2(a);case 5:a.tag!==5&&a.tag!==27||Dy(a),On(o,a,n),r&&l===null&&i&4&&W0(a),Gn(a,a.return);break;case 6:Dy(a);break;case 26:u=a.stateNode,a.memoizedState!==null||u===null||Et||Eh(uu(u.ownerDocument),a.type,u),On(o,a,n),r&&l===null&&i&4&&W0(a),Gn(a,a.return);break;case 12:On(o,a,n);break;case 31:On(o,a,n),r&&i&4&&y2(o,a);break;case 13:On(o,a,n),r&&i&4&&p2(o,a);break;case 22:a.memoizedState===null&&On(o,a,n),Gn(a,a.return);break;case 30:On(o,a,n),Gn(a,a.return);break;case 7:Gn(a,a.return);default:On(o,a,n)}e=e.sibling}}function d1(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&vu(n))}function h1(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&vu(t))}function vn(t,e,n,l){var o=(n&335544064)===n;if(e.subtreeFlags&(o?10262:10256))for(e=e.child;e!==null;)_2(t,e,n,l),e=e.sibling;else o&&s2(e)}function _2(t,e,n,l){var o=(n&335544064)===n;o&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Yc(e);var a=e.flags;switch(e.tag){case 0:case 11:case 15:vn(t,e,n,l),a&2048&&Su(9,e);break;case 1:vn(t,e,n,l);break;case 3:vn(t,e,n,l),o&&ah&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),a&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&vu(a)));break;case 12:if(a&2048){vn(t,e,n,l),a=e.stateNode;try{var i=e.memoizedProps,r=i.id,u=i.onPostCommit;typeof u=="function"&&u(r,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){je(e,e.return,c)}}else vn(t,e,n,l);break;case 31:vn(t,e,n,l);break;case 13:vn(t,e,n,l);break;case 23:break;case 22:i=e.stateNode,r=e.alternate,e.memoizedState!==null?(o&&r!==null&&r.memoizedState===null&&Yc(r),i._visibility&2?vn(t,e,n,l):Kr(t,e)):(o&&r!==null&&r.memoizedState!==null&&Yc(e),i._visibility&2?vn(t,e,n,l):(i._visibility|=2,Da(t,e,n,l,(e.subtreeFlags&10256)!==0||!1))),a&2048&&d1(r,e);break;case 24:vn(t,e,n,l),a&2048&&h1(e.alternate,e);break;case 30:o&&(a=e.alternate,a!==null&&(Fn(a.child,!0),Fn(e.child,!0))),vn(t,e,n,l);break;default:vn(t,e,n,l)}}function Da(t,e,n,l,o){for(o=o&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var a=t,i=e,r=n,u=l,c=i.flags;switch(i.tag){case 0:case 11:case 15:Da(a,i,r,u,o),Su(8,i);break;case 23:break;case 22:var s=i.stateNode;i.memoizedState!==null?s._visibility&2?Da(a,i,r,u,o):Kr(a,i):(s._visibility|=2,Da(a,i,r,u,o)),o&&c&2048&&d1(i.alternate,i);break;case 24:Da(a,i,r,u,o),o&&c&2048&&h1(i.alternate,i);break;default:Da(a,i,r,u,o)}e=e.sibling}}function Kr(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,l=e,o=l.flags;switch(l.tag){case 22:Kr(n,l),o&2048&&d1(l.alternate,l);break;case 24:Kr(n,l),o&2048&&h1(l.alternate,l);break;default:Kr(n,l)}e=e.sibling}}var zo=8192;function No(t,e,n){if(t.subtreeFlags&zo)for(t=t.child;t!==null;)x2(t,e,n),t=t.sibling}function x2(t,e,n){switch(t.tag){case 26:No(t,e,n),t.flags&zo&&(t.memoizedState!==null?Nw(n,An,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&rp(n,t)));break;case 5:No(t,e,n),t.flags&zo&&(t=t.stateNode,(e&335544128)===e&&rp(n,t));break;case 3:case 4:var l=An;An=uu(t.stateNode.containerInfo),No(t,e,n),An=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=zo,zo=16777216,No(t,e,n),zo=l):No(t,e,n));break;case 30:if((t.flags&zo)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var o=t.stateNode;o.paired=null,an===null&&(an=new Map),an.set(l,o)}No(t,e,n);break;default:No(t,e,n)}}function w2(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Tr(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];Nt=l,N2(l,t)}w2(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)E2(t),t=t.sibling}function E2(t){switch(t.tag){case 0:case 11:case 15:Tr(t),t.flags&2048&&uo(9,t,t.return);break;case 3:Tr(t);break;case 12:Tr(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Lc(t)):Tr(t);break;default:Tr(t)}}function Lc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];Nt=l,N2(l,t)}w2(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:uo(8,e,e.return),Lc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Lc(e));break;default:Lc(e)}t=t.sibling}}function N2(t,e){for(;Nt!==null;){var n=Nt;switch(n.tag){case 0:case 11:case 15:uo(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:vu(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,Nt=l;else e:for(n=t;Nt!==null;){l=Nt;var o=l.sibling,a=l.return;if(g2(l),l===n){Nt=null;break e}if(o!==null){o.return=a,Nt=o;break e}Nt=a}}}var x5={getCacheForType:function(t){var e=At(mt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return At(mt).controller.signal}},w5=typeof WeakMap=="function"?WeakMap:Map,Re=0,$e=null,be=null,xe=0,Ze=0,nn=null,Ql=!1,bi=!1,g1=!1,bl=0,ft=0,co=0,Bo=0,ds=0,rn=0,ii=0,Ir=null,It=null,uh=!1,Hs=0,C2=0,hs=1/0,gs=null,to=null,ut=0,Rn=null,Zo=null,Pn=0,ch=0,sh=null,M2=null,Wa=null,ei=null,ti=null,$r=0,kc=null;function fn(){return(Re&2)!==0&&xe!==0?xe&-xe:ue.T!==null?y1():Ap()}function z2(){if(rn===0)if((xe&536870912)===0||ge){var t=rc;rc<<=1,(rc&3932160)===0&&(rc=262144),rn=t}else rn=536870912;return t=Bt.current,t!==null&&(t.flags|=32),rn}function ri(t,e){if(e!=null){var n=t.stateNode,l=n.ref;l===null&&(l=n.ref=$2(ml(t.memoizedProps,n))),ei===null&&(ei=[]),ei.push(e.bind(null,l))}}function Pt(t,e,n){(t===$e&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)&&(ui(t,0),Kl(t,xe,rn,!1)),mu(t,n),((Re&2)===0||t!==$e)&&(t===$e&&((Re&2)===0&&(Bo|=n),ft===4&&Kl(t,xe,rn,!1)),el(t))}function T2(t,e,n){if((Re&6)!==0)throw Error(Q(327));var l=!n&&(e&127)===0&&(e&t.expiredLanes)===0||gu(t,e),o=l?C5(t,e):u0(t,e,!0),a=l;do{if(o===0){bi&&!l&&Kl(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!E5(n)){o=u0(t,e,!1),a=!1;continue}if(o===2){if(a=e,t.errorRecoveryDisabledLanes&a)var i=0;else i=t.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){e=i;e:{var r=t;o=Ir;var u=r.current.memoizedState.isDehydrated;if(u&&(ui(r,i).flags|=256),i=u0(r,i,!1),i!==2&&i!==6){if(g1&&!u){r.errorRecoveryDisabledLanes|=a,Bo|=a,o=4;break e}a=It,It=o,a!==null&&(It===null?It=a:It.push.apply(It,a))}o=i}if(a=!1,o!==2)continue}}if(o===1){ui(t,0),Kl(t,e,0,!0);break}e:{switch(l=t,a=o,a){case 0:case 1:throw Error(Q(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Kl(l,e,rn,!Ql);break e;case 2:It=null;break;case 3:case 5:break;default:throw Error(Q(329))}if((e&62914560)===e&&(o=Hs+300-un(),10<o)){if(Kl(l,e,rn,!Ql),Ss(l,0,!0)!==0)break e;Pn=e,l.timeoutHandle=v1(Uy.bind(null,l,n,It,gs,uh,e,rn,Bo,ii,Ql,a,"Throttled",-0,0),o);break e}Uy(l,n,It,gs,uh,e,rn,Bo,ii,Ql,a,null,-0,0)}}break}while(!0);el(t)}function Uy(t,e,n,l,o,a,i,r,u,c,s,d,f,m){t.timeoutHandle=-1;var b=e.subtreeFlags,y=(a&335544064)===a;if(d=null,(y||b&8192||(b&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Kn},an=null,x2(e,a,d),y&&(b=d,y=t.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(b.count++,b.waitingForViewTransition=!0,b=cu.bind(b),y.finished.then(b,b))),b=(a&62914560)===a?Hs-un():(a&4194048)===a?C2-un():0,b=Cw(d,b),b!==null)){Pn=a,t.cancelPendingCommit=b(Ly.bind(null,t,e,a,n,l,o,i,r,u,c,s,d,null,f,m)),Kl(t,a,i,!c);return}Ly(t,e,a,n,l,o,i,r,u,c,s,d)}function E5(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var o=n[l],a=o.getSnapshot;o=o.value;try{if(!dn(a(),o))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Kl(t,e,n,l){e=Cp(t,e),e&=~ds,e&=~Bo,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var o=e;0<o;){var a=31-sn(o),i=1<<a;l[a]=-1,o&=~i}n!==0&&zp(t,n,e)}function Bs(){return(Re&6)===0?(_u(0,!1),!1):!0}function m1(){if(be!==null){if(Ze===0)var t=be.return;else t=be,fl=Io=null,Fh(t),Ja=null,nu=0,t=be;for(;t!==null;)l2(t.alternate,t),t=t.return;be=null}}function ui(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,Q5(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Pn=0,m1(),$e=t,be=n=dl(t.current,null),xe=e,Ze=0,nn=null,Ql=!1,bi=gu(t,e),g1=!1,ii=rn=ds=Bo=co=ft=0,It=Ir=null,uh=!1,bl=Cp(t,e),Ns(),n}function O2(t,e){de=null,ue.H=is,e===pi||e===zs?(e=cy(),Ze=3):e===Gh?(e=cy(),Ze=4):Ze=e===i1?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,nn=e,be===null&&(ft=1,rs(t,wn(e,t.current)))}function A2(){var t=Bt.current;return t===null?!0:(xe&4194048)===xe?Lt===null:(xe&62914560)===xe||(xe&536870912)!==0?t===Lt:!1}function D2(){var t=ue.H;return ue.H=is,t===null?is:t}function R2(){var t=ue.A;return ue.A=x5,t}function ms(){ft=4,Ql||(xe&4194048)!==xe&&Bt.current!==null||(bi=!0),(co&134217727)===0&&(Bo&134217727)===0||$e===null||Kl($e,xe,rn,!1)}function u0(t,e,n){var l=Re;Re|=2;var o=D2(),a=R2();($e!==t||xe!==e)&&(gs=null,ui(t,e)),e=!1;var i=ft;e:do try{if(Ze!==0&&be!==null){var r=be,u=nn;switch(Ze){case 8:m1(),i=6;break e;case 3:case 2:case 9:case 6:Bt.current===null&&(e=!0);var c=Ze;if(Ze=0,nn=null,ja(t,r,u,c),n&&bi){i=0;break e}break;default:c=Ze,Ze=0,nn=null,ja(t,r,u,c)}}N5(),i=ft;break}catch(s){O2(t,s)}while(!0);return e&&t.shellSuspendCounter++,fl=Io=null,Re=l,ue.H=o,ue.A=a,be===null&&($e=null,xe=0,Ns()),i}function N5(){for(;be!==null;)H2(be)}function C5(t,e){var n=Re;Re|=2;var l=D2(),o=R2();$e!==t||xe!==e?(gs=null,hs=un()+500,ui(t,e)):bi=gu(t,e);e:do try{if(Ze!==0&&be!==null){e=be;var a=nn;t:switch(Ze){case 1:Ze=0,nn=null,ja(t,e,a,1);break;case 2:case 9:if(uy(a)){Ze=0,nn=null,Yy(e);break}e=function(){Ze!==2&&Ze!==9||$e!==t||(Ze=7),el(t)},a.then(e,e);break e;case 3:Ze=7;break e;case 4:Ze=5;break e;case 7:uy(a)?(Ze=0,nn=null,Yy(e)):(Ze=0,nn=null,ja(t,e,a,7));break;case 5:var i=null;switch(be.tag){case 26:i=be.memoizedState;case 5:case 27:var r=be;if(i?ab(i):r.stateNode.complete){Ze=0,nn=null;var u=r.sibling;if(u!==null)be=u;else{var c=r.return;c!==null?(be=c,Us(c)):be=null}break t}}Ze=0,nn=null,ja(t,e,a,5);break;case 6:Ze=0,nn=null,ja(t,e,a,6);break;case 8:m1(),ft=6;break e;default:throw Error(Q(462))}}M5();break}catch(s){O2(t,s)}while(!0);return fl=Io=null,ue.H=l,ue.A=o,Re=n,be!==null?0:($e=null,xe=0,Ns(),ft)}function M5(){for(;be!==null&&!G_();)H2(be)}function H2(t){var e=n2(t.alternate,t,bl);t.memoizedProps=t.pendingProps,e===null?Us(t):be=e}function Yy(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Ny(n,e,e.pendingProps,e.type,void 0,xe);break;case 11:e=Ny(n,e,e.pendingProps,e.type.render,e.ref,xe);break;case 5:Fh(e);var l=e;l===Mt&&(ge?(Wc(l),l.tag===5&&l.stateNode!=null&&(et=l.stateNode)):(Wc(l),ge=!0));default:l2(n,e),e=be=ov(e,bl),e=n2(n,e,bl)}t.memoizedProps=t.pendingProps,e===null?Us(t):be=e}function ja(t,e,n,l){fl=Io=null,Fh(e),Ja=null,nu=0;var o=e.return;try{if(g5(t,o,e,n,xe)){ft=1,rs(t,wn(n,t.current)),be=null;return}}catch(a){if(o!==null)throw be=o,a;ft=1,rs(t,wn(n,t.current)),be=null;return}e.flags&32768?(ge||l===1?t=!0:bi||(xe&536870912)!==0?t=!1:(Ql=t=!0,(l===2||l===9||l===3||l===6)&&(l=Bt.current,l!==null&&l.tag===13&&(l.flags|=16384))),B2(e,t)):Us(e)}function Us(t){var e=t;do{if((e.flags&32768)!==0){B2(e,Ql);return}t=e.return;var n=v5(e.alternate,e,bl);if(n!==null){be=n;return}if(e=e.sibling,e!==null){be=e;return}be=e=t}while(e!==null);ft===0&&(ft=5)}function B2(t,e){do{var n=b5(t.alternate,t);if(n!==null){n.flags&=32767,be=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){be=t;return}be=t=n}while(t!==null);ft=6,be=null}function Ly(t,e,n,l,o,a,i,r,u,c,s,d){t.cancelPendingCommit=null;do Ys();while(ut!==0);if((Re&6)!==0)throw Error(Q(327));if(e!==null){if(e===t.current)throw Error(Q(177));t===$e&&(be=$e=null,xe=0),Zo=e,Rn=t,Pn=n,sh=o,M2=l,z5(t,e,n,i,r,u,d)}}function z5(t,e,n,l,o,a,i){var r=e.lanes|e.childLanes;if(ch=r,r|=Lh,ex(t,n,r,l,o,a),ei=null,(n&335544064)===n?(ti=n5(t),l=10262):(ti=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,H5(Ic,function(){return gh(),null})):(t.callbackNode=null,t.callbackPriority=0),ss=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=ue.T,ue.T=null,o=He.p,He.p=2,a=Re,Re|=4;try{S5(t,e,n)}finally{Re=a,He.p=o,ue.T=l}}ut=1,ss?Wa=F5(i,t.containerInfo,ti,fh,dh,O5,hh,gh,T5,null,null):(fh(),dh(),hh())}function T5(t){if(ut!==0){var e=Rn.onRecoverableError;e(t,{componentStack:null})}}function O5(){ut===3&&(ut=0,S2(Zo,Rn),ut=4)}function fh(){if(ut===1){ut=0;var t=Rn,e=Zo,n=Pn,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=ue.T,ue.T=null;var o=He.p;He.p=2;var a=Re;Re|=4;try{Ur=fs=!1,v2(e,t,n),n=vh;var i=Jp(t.containerInfo),r=n.focusedElem,u=n.selectionRange;if(i!==r&&r&&r.ownerDocument&&$p(r.ownerDocument.documentElement,r)){if(u!==null&&Yh(r)){var c=u.start,s=u.end;if(s===void 0&&(s=c),"selectionStart"in r)r.selectionStart=c,r.selectionEnd=Math.min(s,r.value.length);else{var d=r.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var m=f.getSelection(),b=r.textContent.length,y=Math.min(u.start,b),S=u.end===void 0?y:Math.min(u.end,b);!m.extend&&y>S&&(i=S,S=y,y=i);var h=ey(r,y),p=ey(r,S);if(h&&p&&(m.rangeCount!==1||m.anchorNode!==h.node||m.anchorOffset!==h.offset||m.focusNode!==p.node||m.focusOffset!==p.offset)){var v=d.createRange();v.setStart(h.node,h.offset),m.removeAllRanges(),y>S?(m.addRange(v),m.extend(p.node,p.offset)):(v.setEnd(p.node,p.offset),m.addRange(v))}}}}for(d=[],m=r;m=m.parentNode;)m.nodeType===1&&d.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<d.length;r++){var g=d[r];g.element.scrollLeft=g.left,g.element.scrollTop=g.top}}hi=!!ph,vh=ph=null}finally{Re=a,He.p=o,ue.T=l}}t.current=e,ut=2}}function dh(){if(ut===2){ut=0;var t=Rn,e=Zo,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=ue.T,ue.T=null;var l=He.p;He.p=2;var o=Re;Re|=4;try{d2(t,e.alternate,e)}finally{Re=o,He.p=l,ue.T=n}}ut=3}}function hh(){if(ut===4||ut===3){ut=0;var t=Wa;Wa=null,j_();var e=Rn,n=Zo,l=Pn,o=M2,a=(l&335544064)===l?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?ut=5:(ut=0,Zo=Rn=null,U2(e,e.pendingLanes)),a=e.pendingLanes,a===0&&(to=null),Ah(l),n=n.stateNode,cn&&typeof cn.onCommitFiberRoot=="function")try{cn.onCommitFiberRoot(hu,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=ue.T,a=He.p,He.p=2,ue.T=null;try{for(var i=e.onRecoverableError,r=0;r<o.length;r++){var u=o[r];i(u.value,{componentStack:u.stack})}}finally{ue.T=n,He.p=a}}if(o=ei,i=ti,ti=null,o!==null&&(ei=null,i===null&&(i=[]),t!==null))for(u=0;u<o.length;u++)n=(0,o[u])(i),n!==void 0&&t.finished.finally(n);(Pn&3)!==0&&Ys(),el(e),a=e.pendingLanes,(l&261930)!==0&&(a&42)!==0?e===kc?$r++:($r=0,kc=e):($r=0,kc=null),_u(0,!1)}}function U2(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,vu(e)))}function Ys(){return Wa!==null&&(Wa.skipTransition(),Wa=null),fh(),dh(),hh(),gh()}function gh(){if(ut!==5)return!1;var t=Rn,e=ch;ch=0;var n=Ah(Pn),l=ue.T,o=He.p;try{He.p=32>n?32:n,ue.T=null,n=sh,sh=null;var a=Rn,i=Pn;if(ut=0,Zo=Rn=null,Pn=0,(Re&6)!==0)throw Error(Q(331));var r=Re;if(Re|=4,E2(a.current),_2(a,a.current,i,n),Re=r,_u(0,!1),cn&&typeof cn.onPostCommitFiberRoot=="function")try{cn.onPostCommitFiberRoot(hu,a)}catch{}return!0}finally{He.p=o,ue.T=l,U2(t,e)}}function ky(t,e,n){e=wn(n,e),e=K0(t.stateNode,e,2),t=Fl(t,e,2),t!==null&&(mu(t,2),el(t))}function je(t,e,n){if(t.tag===3)ky(t,t,n);else for(;e!==null;){if(e.tag===3){ky(e,t,n);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(to===null||!to.has(l))){t=wn(n,t),n=Pv(2),l=Fl(e,n,2),l!==null&&(Fv(n,l,e,t),mu(l,2),el(l));break}}e=e.return}}function c0(t,e,n){var l=t.pingCache;if(l===null){l=t.pingCache=new w5;var o=new Set;l.set(e,o)}else o=l.get(e),o===void 0&&(o=new Set,l.set(e,o));o.has(n)||(g1=!0,o.add(n),t=A5.bind(null,t,e,n),e.then(t,t))}function A5(t,e,n){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,$e===t&&(xe&n)===n&&((ft===4||ft===3&&(xe&62914560)===xe&&300>un()-Hs)&&(Re&2)===0?ui(t,0):ds|=n,ii===xe&&(ii=0)),el(t)}function Y2(t,e){e===0&&(e=Mp()),t=Ko(t,e),t!==null&&(mu(t,e),el(t))}function D5(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Y2(t,n)}function R5(t,e){var n=0;switch(t.tag){case 31:case 13:var l=t.stateNode,o=t.memoizedState;o!==null&&(n=o.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(Q(314))}l!==null&&l.delete(e),Y2(t,n)}function H5(t,e){return Th(t,e)}var ci=null,Ra=null,mh=!1,ys=!1,s0=!1,Il=0;function el(t){t!==Ra&&t.next===null&&(Ra===null?ci=Ra=t:Ra=Ra.next=t),ys=!0,mh||(mh=!0,U5())}function _u(t,e){if(!s0&&ys){s0=!0;do for(var n=!1,l=ci;l!==null;){if(!e)if(t!==0){var o=l.pendingLanes;if(o===0)var a=0;else{var i=l.suspendedLanes,r=l.pingedLanes;a=(1<<31-sn(42|t)+1)-1,a&=o&~(i&~r),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Xy(l,a))}else a=xe,a=Ss(l,l===$e?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(a&3)===0||gu(l,a)||(n=!0,Xy(l,a));l=l.next}while(n);s0=!1}}function B5(){L2()}function L2(){ys=mh=!1;var t=0;Il!==0&&j5()&&(t=Il);for(var e=un(),n=null,l=ci;l!==null;){var o=l.next,a=k2(l,e);a===0?(l.next=null,n===null?ci=o:n.next=o,o===null&&(Ra=n)):(n=l,(t!==0||(a&3)!==0)&&(ys=!0)),l=o}ut!==0&&ut!==5||_u(t,!1),Il!==0&&(Il=0)}function k2(t,e){for(var n=t.suspendedLanes,l=t.pingedLanes,o=t.expirationTimes,a=t.pendingLanes&-62914561;0<a;){var i=31-sn(a),r=1<<i,u=o[i];u===-1?((r&n)===0||(r&l)!==0)&&(o[i]=W_(r,e)):u<=e&&(t.expiredLanes|=r),a&=~r}if(e=$e,n=xe,n=Ss(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,n===0||t===e&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&qd(l),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||gu(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(l!==null&&qd(l),Ah(n)){case 2:case 8:n=Ep;break;case 32:n=Ic;break;case 268435456:n=Np;break;default:n=Ic}return l=X2.bind(null,t),n=Th(n,l),t.callbackPriority=e,t.callbackNode=n,e}return l!==null&&l!==null&&qd(l),t.callbackPriority=2,t.callbackNode=null,2}function X2(t,e){if(ut!==0&&ut!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Ys()&&t.callbackNode!==n)return null;var l=xe;return l=Ss(t,t===$e?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(T2(t,l,e),k2(t,un()),t.callbackNode!=null&&t.callbackNode===n?X2.bind(null,t):null)}function Xy(t,e){if(Ys())return null;T2(t,e,!0)}function U5(){K5(function(){(Re&6)!==0?Th(wp,B5):L2()})}function y1(){if(Il===0){var t=ko;t===0&&(t=ic,ic<<=1,(ic&261888)===0&&(ic=256)),Il=t}return Il}function Vy(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Mc(t)}function Y5(t,e,n,l,o){if(e==="submit"&&n&&n.stateNode===o){var a=Vy((o[Wt]||null).action),i=l.submitter;i&&(e=(e=i[Wt]||null)?Vy(e.formAction):i.getAttribute("formAction"),e!==null&&(a=e,i=null));var r=new xs("action","action",null,l,o);t.push({event:r,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Il!==0){var u=new FormData(o,i);j0(n,{pending:!0,data:u,method:o.method,action:a},null,u)}}else typeof a=="function"&&(r.preventDefault(),u=new FormData(o,i),j0(n,{pending:!0,data:u,method:o.method,action:a},a,u))},currentTarget:o}]})}}for(_c=0;_c<H0.length;_c++)xc=H0[_c],qy=xc.toLowerCase(),Zy=xc[0].toUpperCase()+xc.slice(1),Hn(qy,"on"+Zy);var xc,qy,Zy,_c;Hn(Fp,"onAnimationEnd");Hn(Wp,"onAnimationIteration");Hn(ev,"onAnimationStart");Hn("dblclick","onDoubleClick");Hn("focusin","onFocus");Hn("focusout","onBlur");Hn(Ix,"onTransitionRun");Hn($x,"onTransitionStart");Hn(Jx,"onTransitionCancel");Hn(tv,"onTransitionEnd");li("onMouseEnter",["mouseout","mouseover"]);li("onMouseLeave",["mouseout","mouseover"]);li("onPointerEnter",["pointerout","pointerover"]);li("onPointerLeave",["pointerout","pointerover"]);jo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jo("onBeforeInput",["compositionend","keypress","textInput","paste"]);jo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var au="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),L5=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(au));function V2(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var l=t[n],o=l.event;l=l.listeners;e:{var a=void 0;if(e)for(var i=l.length-1;0<=i;i--){var r=l[i],u=r.instance,c=r.currentTarget;if(r=r.listener,u!==a&&o.isPropagationStopped())break e;a=r,o.currentTarget=c;try{a(o)}catch(s){Jc(s)}o.currentTarget=null,a=u}else for(i=0;i<l.length;i++){if(r=l[i],u=r.instance,c=r.currentTarget,r=r.listener,u!==a&&o.isPropagationStopped())break e;a=r,o.currentTarget=c;try{a(o)}catch(s){Jc(s)}o.currentTarget=null,a=u}}}}function ve(t,e){var n=e[Ym];n===void 0&&(n=e[Ym]=new Set);var l=t+"__bubble";n.has(l)||(q2(e,t,2,!1),n.add(l))}function f0(t,e,n){var l=0;e&&(l|=4),q2(n,t,l,e)}var wc="_reactListening"+Math.random().toString(36).slice(2);function p1(t){if(!t[wc]){t[wc]=!0,Rp.forEach(function(n){n!=="selectionchange"&&(L5.has(n)||f0(n,!1,t),f0(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[wc]||(e[wc]=!0,f0("selectionchange",!1,e))}}function q2(t,e,n,l){switch(db(e)){case 2:var o=Ow;break;case 8:o=Aw;break;default:o=E1}n=o.bind(null,e,n,t),o=void 0,!O0||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(o=!0),l?o!==void 0?t.addEventListener(e,n,{capture:!0,passive:o}):t.addEventListener(e,n,!0):o!==void 0?t.addEventListener(e,n,{passive:o}):t.addEventListener(e,n,!1)}function d0(t,e,n,l,o){var a=l;if((e&1)===0&&(e&2)===0&&l!==null)e:for(;;){if(l===null)return;var i=l.tag;if(i===3||i===4){var r=l.stateNode.containerInfo;if(r===o)break;if(i===4)for(i=l.return;i!==null;){var u=i.tag;if((u===3||u===4)&&i.stateNode.containerInfo===o)return;i=i.return}for(;r!==null;){if(i=To(r),i===null)return;if(u=i.tag,u===5||u===6||u===26||u===27){l=a=i;continue e}r=r.parentNode}}l=l.return}Vp(function(){var c=a,s=Rh(n),d=[];e:{var f=nv.get(t);if(f!==void 0){var m=xs,b=t;switch(t){case"keypress":if(Tc(n)===0)break e;case"keydown":case"keyup":m=Ex;break;case"focusin":b="focus",m=Id;break;case"focusout":b="blur",m=Id;break;case"beforeblur":case"afterblur":m=Id;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=jm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=dx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Tx;break;case Fp:case Wp:case ev:m=mx;break;case tv:m=Ax;break;case"scroll":case"scrollend":m=sx;break;case"wheel":m=Rx;break;case"copy":case"cut":case"paste":m=px;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Km;break;case"submit":m=Mx;break;case"toggle":case"beforetoggle":m=Bx}var y=(e&4)!==0,S=!y&&(t==="scroll"||t==="scrollend"),h=y?f!==null?f+"Capture":null:f;y=[];for(var p=c,v;p!==null;){var g=p;if(v=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||v===null||h===null||(g=Pr(p,h),g!=null&&y.push(iu(p,g,v))),S)break;p=p.return}0<y.length&&(f=new m(f,b,null,n,s),d.push({event:f,listeners:y}))}}if((e&7)===0){e:{if(m=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",m&&n!==T0&&(b=n.relatedTarget||n.fromElement)&&(To(b)||b[mi]))break e;(f||m)&&(b=s.window===s?s:(m=s.ownerDocument)?m.defaultView||m.parentWindow:window,f?(m=n.relatedTarget||n.toElement,f=c,m=m?To(m):null,m!==null&&(S=du(m),y=m.tag,m!==S||y!==5&&y!==27&&y!==6)&&(m=null)):(f=null,m=c),f!==m&&(y=jm,g="onMouseLeave",h="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(y=Km,g="onPointerLeave",h="onPointerEnter",p="pointer"),S=f==null?b:Hr(f),v=m==null?b:Hr(m),b=new y(g,p+"leave",f,n,s),b.target=S,b.relatedTarget=v,g=null,To(s)===c&&(y=new y(h,p+"enter",m,n,s),y.target=v,y.relatedTarget=S,g=y),S=g,y=f&&m?p0(f,m,k5):null,f!==null&&Gy(d,b,f,y,!1),m!==null&&S!==null&&Gy(d,S,m,y,!0)))}e:{if(f=c?Hr(c):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var _=Pm;else if(Jm(f))if(Kp)_=jx;else{_=Zx;var C=qx}else m=f.nodeName,!m||m.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Dh(c.elementType)&&(_=Pm):_=Gx;if(_&&(_=_(t,c))){Qp(d,_,n,s);break e}C&&C(t,f,c)}switch(C=c?Hr(c):window,t){case"focusin":(Jm(C)||C.contentEditable==="true")&&(ka=C,D0=c,kr=null);break;case"focusout":kr=D0=ka=null;break;case"mousedown":R0=!0;break;case"contextmenu":case"mouseup":case"dragend":R0=!1,ty(d,n,s);break;case"selectionchange":if(Kx)break;case"keydown":case"keyup":ty(d,n,s)}var w;if(Uh)e:{switch(t){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else La?Gp(t,n)&&(N="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(Zp&&n.locale!=="ko"&&(La||N!=="onCompositionStart"?N==="onCompositionEnd"&&La&&(w=qp()):(Gl=s,Hh="value"in Gl?Gl.value:Gl.textContent,La=!0)),C=ps(c,N),0<C.length&&(N=new Qm(N,t,null,n,s),d.push({event:N,listeners:C}),w?N.data=w:(w=jp(n),w!==null&&(N.data=w)))),(w=Yx?Lx(t,n):kx(t,n))&&(N=ps(c,"onBeforeInput"),0<N.length&&(C=new Qm("onBeforeInput","beforeinput",null,n,s),d.push({event:C,listeners:N}),C.data=w)),Y5(d,t,c,n,s)}V2(d,e)})}function iu(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ps(t,e){for(var n=e+"Capture",l=[];t!==null;){var o=t,a=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||a===null||(o=Pr(t,n),o!=null&&l.unshift(iu(t,o,a)),o=Pr(t,e),o!=null&&l.push(iu(t,o,a))),t.tag===3)return l;t=t.return}return[]}function k5(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Gy(t,e,n,l,o){for(var a=e._reactName,i=[];n!==null&&n!==l;){var r=n,u=r.alternate,c=r.stateNode;if(r=r.tag,u!==null&&u===l)break;r!==5&&r!==26&&r!==27||c===null||(u=c,o?(c=Pr(n,a),c!=null&&i.unshift(iu(n,c,u))):o||(c=Pr(n,a),c!=null&&i.push(iu(n,c,u)))),n=n.return}i.length!==0&&t.push({event:e,listeners:i})}var X5=/\r\n?/g,V5=/\u0000|\uFFFD/g;function jy(t){return(typeof t=="string"?t:""+t).replace(X5,`
`).replace(V5,"")}function Z2(t,e){return e=jy(e),jy(t)===e}function Ge(t,e,n,l,o,a){switch(n){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||oi(t,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&oi(t,""+l);else return;break;case"className":cc(t,"class",l);break;case"tabIndex":cc(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":cc(t,n,l);break;case"style":Xp(t,l,a);return;case"data":if(e!=="object"){cc(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=Mc(l),t.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(e!=="input"&&Ge(t,e,"name",o.name,o,null),Ge(t,e,"formEncType",o.formEncType,o,null),Ge(t,e,"formMethod",o.formMethod,o,null),Ge(t,e,"formTarget",o.formTarget,o,null)):(Ge(t,e,"encType",o.encType,o,null),Ge(t,e,"method",o.method,o,null),Ge(t,e,"target",o.target,o,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=Mc(l),t.setAttribute(n,l);break;case"onClick":l!=null&&(t.onclick=Kn);return;case"onScroll":l!=null&&ve("scroll",t);return;case"onScrollEnd":l!=null&&ve("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(Q(61));if(n=l.__html,n!=null){if(o.children!=null)throw Error(Q(60));a?.__html!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}n=Mc(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":l===!0?t.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(n,l):t.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(n):t.setAttribute(n,l);break;case"popover":ve("beforetoggle",t),ve("toggle",t),Cc(t,"popover",l);break;case"xlinkActuate":ul(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ul(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ul(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ul(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ul(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ul(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ul(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ul(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ul(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Cc(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=ux.get(n)||n,Cc(t,n,l);else return}Oe=!0}function yh(t,e,n,l,o,a){switch(n){case"style":Xp(t,l,a);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(Q(61));if(n=l.__html,n!=null){if(o.children!=null)throw Error(Q(60));a?.__html!==n&&(t.innerHTML=n)}}break;case"children":if(typeof l=="string")oi(t,l);else if(typeof l=="number"||typeof l=="bigint")oi(t,""+l);else return;break;case"onScroll":l!=null&&ve("scroll",t);return;case"onScrollEnd":l!=null&&ve("scrollend",t);return;case"onClick":l!=null&&(t.onclick=Kn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Hp.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(o=n.endsWith("Capture"),a=n.slice(2,o?n.length-7:void 0),e=t[Wt]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(a,e,o),typeof l=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(a,l,o);break e}Oe=!0,n in t?t[n]=l:l===!0?t.setAttribute(n,""):Cc(t,n,l)}return}Oe=!0}function Ht(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var l=!1,o=!1,a;for(a in n)if(n.hasOwnProperty(a)){var i=n[a];if(i!=null)switch(a){case"src":l=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,e));default:Ge(t,e,a,i,n,null)}}o&&Ge(t,e,"srcSet",n.srcSet,n,null),l&&Ge(t,e,"src",n.src,n,null);return;case"input":ve("invalid",t);var r=a=i=o=null,u=null,c=null;for(l in n)if(n.hasOwnProperty(l)){var s=n[l];if(s!=null)switch(l){case"name":o=s;break;case"type":i=s;break;case"checked":u=s;break;case"defaultChecked":c=s;break;case"value":a=s;break;case"defaultValue":r=s;break;case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(Q(137,e));break;default:Ge(t,e,l,s,n,null)}}Yp(t,a,r,u,c,i,o,!1);return;case"select":ve("invalid",t),l=i=a=null;for(o in n)if(n.hasOwnProperty(o)&&(r=n[o],r!=null))switch(o){case"value":a=r;break;case"defaultValue":i=r;break;case"multiple":l=r;default:Ge(t,e,o,r,n,null)}e=a,n=i,t.multiple=!!l,e!=null?Ka(t,!!l,e,!1):n!=null&&Ka(t,!!l,n,!0);return;case"textarea":ve("invalid",t),a=o=l=null;for(i in n)if(n.hasOwnProperty(i)&&(r=n[i],r!=null))switch(i){case"value":l=r;break;case"defaultValue":o=r;break;case"children":a=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(Q(91));break;default:Ge(t,e,i,r,n,null)}kp(t,l,o,a);return;case"option":for(u in n)n.hasOwnProperty(u)&&(l=n[u],l!=null)&&(u==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":Ge(t,e,u,l,n,null));return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(l=0;l<au.length;l++)ve(au[l],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(l=n[c],l!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,e));default:Ge(t,e,c,l,n,null)}return;default:if(Dh(e)){for(s in n)n.hasOwnProperty(s)&&(l=n[s],l!==void 0&&yh(t,e,s,l,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(l=n[r],l!=null&&Ge(t,e,r,l,n,null))}var q5={};function Z5(t,e,n,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,a=null,i=null,r=null,u=null,c=null,s=null;for(m in n){var d=n[m];if(n.hasOwnProperty(m)&&d!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":u=d;default:l.hasOwnProperty(m)||Ge(t,e,m,null,l,d)}}for(var f in l){var m=l[f];if(d=n[f],l.hasOwnProperty(f)&&(m!=null||d!=null))switch(f){case"type":m!==d&&(Oe=!0),a=m;break;case"name":m!==d&&(Oe=!0),o=m;break;case"checked":m!==d&&(Oe=!0),c=m;break;case"defaultChecked":m!==d&&(Oe=!0),s=m;break;case"value":m!==d&&(Oe=!0),i=m;break;case"defaultValue":m!==d&&(Oe=!0),r=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(Q(137,e));break;default:m!==d&&Ge(t,e,f,m,l,d)}}z0(t,i,r,u,c,s,a,o);return;case"select":m=i=r=f=null;for(a in n)if(u=n[a],n.hasOwnProperty(a)&&u!=null)switch(a){case"value":break;case"multiple":m=u;default:l.hasOwnProperty(a)||Ge(t,e,a,null,l,u)}for(o in l)if(a=l[o],u=n[o],l.hasOwnProperty(o)&&(a!=null||u!=null))switch(o){case"value":a!==u&&(Oe=!0),f=a;break;case"defaultValue":a!==u&&(Oe=!0),r=a;break;case"multiple":a!==u&&(Oe=!0),i=a;default:a!==u&&Ge(t,e,o,a,l,u)}e=r,n=i,l=m,f!=null?Ka(t,!!n,f,!1):!!l!=!!n&&(e!=null?Ka(t,!!n,e,!0):Ka(t,!!n,n?[]:"",!1));return;case"textarea":m=f=null;for(r in n)if(o=n[r],n.hasOwnProperty(r)&&o!=null&&!l.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:Ge(t,e,r,null,l,o)}for(i in l)if(o=l[i],a=n[i],l.hasOwnProperty(i)&&(o!=null||a!=null))switch(i){case"value":o!==a&&(Oe=!0),f=o;break;case"defaultValue":o!==a&&(Oe=!0),m=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Q(91));break;default:o!==a&&Ge(t,e,i,o,l,a)}Lp(t,f,m);return;case"option":for(var b in n)f=n[b],n.hasOwnProperty(b)&&f!=null&&!l.hasOwnProperty(b)&&(b==="selected"?t.selected=!1:Ge(t,e,b,null,l,f));for(u in l)f=l[u],m=n[u],l.hasOwnProperty(u)&&f!==m&&(f!=null||m!=null)&&(u==="selected"?(f!==m&&(Oe=!0),t.selected=f&&typeof f!="function"&&typeof f!="symbol"):Ge(t,e,u,f,l,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)f=n[y],n.hasOwnProperty(y)&&f!=null&&!l.hasOwnProperty(y)&&Ge(t,e,y,null,l,f);for(c in l)if(f=l[c],m=n[c],l.hasOwnProperty(c)&&f!==m&&(f!=null||m!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Q(137,e));break;default:Ge(t,e,c,f,l,m)}return;default:if(Dh(e)){for(var S in n)f=n[S],n.hasOwnProperty(S)&&f!==void 0&&!l.hasOwnProperty(S)&&yh(t,e,S,void 0,l,f);for(s in l)f=l[s],m=n[s],!l.hasOwnProperty(s)||f===m||f===void 0&&m===void 0||yh(t,e,s,f,l,m);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!l.hasOwnProperty(h)&&Ge(t,e,h,null,l,f);for(d in l)f=l[d],m=n[d],!l.hasOwnProperty(d)||f===m||f==null&&m==null||Ge(t,e,d,f,l,m)}function Qy(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function G5(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var o=n[l],a=o.transferSize,i=o.initiatorType,r=o.duration;if(a&&r&&Qy(i)){for(i=0,r=o.responseEnd,l+=1;l<n.length;l++){var u=n[l],c=u.startTime;if(c>r)break;var s=u.transferSize,d=u.initiatorType;s&&Qy(d)&&(u=u.responseEnd,i+=s*(u<r?1:(r-c)/(u-c)))}if(--l,e+=8*(a+i)/(o.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ph=null,vh=null;function ru(t){return t.nodeType===9?t:t.ownerDocument}function Ky(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function G2(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function j2(t,e,n,l){return n=ru(n).createElement(t),n[Ot]=l,n[Wt]=e,Ht(n,t,e),Ct(n),n}function bh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var h0=null;function j5(){var t=window.event;return t&&t.type==="popstate"?t===h0?!1:(h0=t,!0):(h0=null,!1)}var v1=typeof setTimeout=="function"?setTimeout:void 0,Q5=typeof clearTimeout=="function"?clearTimeout:void 0,Iy=typeof Promise=="function"?Promise:void 0,$y=typeof requestAnimationFrame=="function"?requestAnimationFrame:v1,K5=typeof queueMicrotask=="function"?queueMicrotask:typeof Iy<"u"?function(t){return Iy.resolve(null).then(t).catch(I5)}:v1;function I5(t){setTimeout(function(){throw t})}function fo(t){return t==="head"}function Jy(t,e){var n=e,l=0;do{var o=n.nextSibling;if(t.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"||n==="/&"){if(l===0){t.removeChild(o),gi(e);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")m0(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,m0(n);for(var a=n.firstChild;a;){var i=a.nextSibling,r=a.nodeName;a[yu]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=i}}else n==="body"&&m0(t.ownerDocument.body);n=o}while(n);gi(e)}function Py(t,e){var n=t;t=0;do{var l=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=l}while(n)}function Q2(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var l=1;else for(var o=l=0;o<e.length;o++){var a=e[o];0<a.width&&0<a.height&&l++}l===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function K2(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function I2(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function Sh(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return I2(e,n,t)}function $5(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var n=getComputedStyle(t);return I2(e,n,t)}function J5(t){return t.documentElement.clientHeight}function P5(t){this.addEventListener("load",t),this.addEventListener("error",t)}function F5(t,e,n,l,o,a,i,r,u){var c=e.nodeType===9?e:e.ownerDocument;try{var s=c.startViewTransition({update:function(){var f=c.defaultView,m=f.navigation&&f.navigation.transition,b=c.fonts.status;l();var y=[];if(b==="loaded"&&(J5(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),b=y.length,t!==null)for(var S=t.suspenseyImages,h=0,p=0;p<S.length;p++){var v=S[p];if(!v.complete){var g=v.getBoundingClientRect();if(0<g.bottom&&0<g.right&&g.top<f.innerHeight&&g.left<f.innerWidth){if(h+=ib(v),h>qc){y.length=b;break}v=new Promise(P5.bind(v)),y.push(v)}}}if(0<y.length)return f=Promise.race([Promise.all(y),new Promise(function(_){return setTimeout(_,500)})]).then(o,o),(m?Promise.allSettled([m.finished,f]):f).then(a,a);if(o(),m)return m.finished.then(a,a);a()},types:n});c.__reactViewTransition=s;var d=[];return s.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),m=0;m<f.length;m++){var b=f[m],y=b.effect,S=y.pseudoElement;if(S!=null&&S.startsWith("::view-transition")){d.push(b),b=y.getKeyframes();for(var h=S=void 0,p=!0,v=0;v<b.length;v++){var g=b[v],_=g.width;if(S===void 0)S=_;else if(S!==_){p=!1;break}if(_=g.height,h===void 0)h=_;else if(h!==_){p=!1;break}delete g.width,delete g.height,g.transform==="none"&&delete g.transform}p&&S!==void 0&&h!==void 0&&(y.setKeyframes(b),p=getComputedStyle(y.target,y.pseudoElement),p.width!==S||p.height!==h)&&(p=b[0],p.width=S,p.height=h,p=b[b.length-1],p.width=S,p.height=h,y.setKeyframes(b))}}i()},function(f){c.__reactViewTransition===s&&(c.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&u(f)}finally{l(),o(),i()}}),s.finished.finally(function(){for(var f=0;f<d.length;f++)d[f].cancel();c.__reactViewTransition===s&&(c.__reactViewTransition=null),r()}),s}catch{return l(),o(),i(),null}}function Oo(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Oo.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Je({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Oo.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),l=[],o=0;o<n.length;o++){var a=n[o].effect;a!==null&&a.target===t&&a.pseudoElement===e&&l.push(n[o])}return l};Oo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function $2(t){return{name:t,group:new Oo("group",t),imagePair:new Oo("image-pair",t),old:new Oo("old",t),new:new Oo("new",t)}}function hn(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}hn.prototype.addEventListener=function(t,e,n){var l=null,o=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(J2(a,t,e,n)===-1){var i=this,r=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(u){i.removeEventListener(t,e,n),typeof e=="function"?e.call(this,u):e.handleEvent(u)}),l!==null&&(o=i.removeEventListener.bind(i,t,e,n),l.addEventListener("abort",o,{once:!0}),o=l.removeEventListener.bind(l,"abort",o)),l=si(n),a.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:r,cleanup:o}),Ft(this._fragmentFiber.child,!1,W5,t,r,l)}this._eventListeners=a}};function W5(t,e,n,l){return St(t).addEventListener(e,n,l),!1}hn.prototype.removeEventListener=function(t,e,n){var l=this._eventListeners;if(l!==null&&(e=J2(l,t,e,n),e!==-1)){var o=l[e];n=o.attachedListener;var a=o.cleanup;o=si(o.optionsOrUseCapture),Ft(this._fragmentFiber.child,!1,ew,t,n,o),l.splice(e,1),a!==null&&a()}};function ew(t,e,n,l){return St(t).removeEventListener(e,n,l),!1}function si(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Fy(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function J2(t,e,n,l){if(t.length===0)return-1;l=Fy(l);for(var o=0;o<t.length;o++){var a=t[o];if(a.type===e&&a.listener===n&&Fy(a.optionsOrUseCapture)===l)return o}return-1}hn.prototype.dispatchEvent=function(t){var e=Go(this._fragmentFiber);if(e===null)return!0;e=St(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var o=0;o<n.length;o++){var a=n[o];l.addEventListener(a.type,a.attachedListener,si(a.optionsOrUseCapture))}if(e.appendChild(l),t=l.dispatchEvent(t),n)for(o=0;o<n.length;o++)a=n[o],l.removeEventListener(a.type,a.attachedListener,si(a.optionsOrUseCapture));return e.removeChild(l),t}return e.dispatchEvent(t)};hn.prototype.focus=function(t){Ft(this._fragmentFiber.child,!0,P2,t,void 0,void 0)};function P2(t,e){return t.tag===6?!1:(t=St(t),dw(t,e))}hn.prototype.focusLast=function(t){var e=[];Ft(this._fragmentFiber.child,!0,b1,e,void 0,void 0);for(var n=e.length-1;0<=n&&!P2(e[n],t);n--);};function b1(t,e){return e.push(t),!1}hn.prototype.blur=function(){var t=Go(this._fragmentFiber);t!==null&&(t=St(t),t=ru(t).activeElement,t!==null&&Ft(this._fragmentFiber.child,!1,tw,t,void 0,void 0))};function tw(t,e){return t.tag===6?!1:(t=St(t),t===e||t.contains(e)?(e.blur(),!0):!1)}hn.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Ft(this._fragmentFiber.child,!1,nw,t,void 0,void 0)};function nw(t,e){return t.tag===6||(t=St(t),e.observe(t)),!1}hn.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),Ft(this._fragmentFiber.child,!1,lw,t,void 0,void 0);for(var n=e=0;n<Dn.length;n++){var l=Dn[n];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):Dn[e++]=l}Dn.length=e}};function lw(t,e){return t.tag===6||(t=St(t),e.unobserve(t)),!1}var Dn=[],g0=!1;function ow(t,e,n){Dn.push({fragmentInstance:t,observer:e,instance:n}),g0||(g0=!0,hw(function(){g0=!1;var l=Dn;Dn=[];for(var o=0;o<l.length;o++){var a=l[o];a.observer.unobserve(a.instance)}}))}hn.prototype.getClientRects=function(){var t=[];return Ft(this._fragmentFiber.child,!1,aw,t,void 0,void 0),t};function aw(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=St(t),e.push.apply(e,t.getClientRects());return!1}hn.prototype.getRootNode=function(t){var e=Go(this._fragmentFiber);return e===null?this:St(e).getRootNode(t)};hn.prototype.compareDocumentPosition=function(t){var e=Go(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Ft(this._fragmentFiber.child,!1,b1,n,void 0,void 0);var l=St(e);if(n.length===0){if(n=l,Am(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var o=l=n.compareDocumentPosition(t);return n===t?o=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=bp(e)[1],n===null?o=Node.DOCUMENT_POSITION_PRECEDING:(t=St(n).compareDocumentPosition(t),o=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),o|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=St(n[0]),o=St(n[n.length-1]);var a=Am(this._fragmentFiber)?e.parentElement:l;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=a.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=e.compareDocumentPosition(t),r=o.compareDocumentPosition(t),u=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=l&&a&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===t||a&&o===t||u||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===t||!a&&o===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||iw(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function iw(t,e,n,l,o){var a=To(o);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===e||a.alternate===e)){n=!0;break e}a=a.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=o.ownerDocument,o===a||o===a.documentElement||o===a.body;e:{for(a=e,e=Go(e);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==e&&a.alternate!==e)){a=!0;break e}a=a.return}a=!1}return a}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!a)&&!(e=a===n)&&(e=p0(n,a,Dm),e===null?e=!1:(Ft(e,!0,U_,a,n),a=Ha,Ha=null,e=a!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!a)&&!(e=a===l)&&(e=p0(l,a,Dm),e===null?e=!1:(Ft(e,!0,Y_,a,l),a=Ha,y0=Ha=null,e=a!==null)),e):!1}function Wy(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}hn.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(Q(566));var e=[];Ft(this._fragmentFiber.child,!1,b1,e,void 0,void 0);var n=t!==!1;if(e.length===0){var l=bp(this._fragmentFiber);if(l=n?l[1]||l[0]||Go(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=St(l),Wy(t,n);return}if(l=St(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=n?e.length-1:0;l!==(n?-1:e.length);){var o=e[l];o.tag===6?(o=St(o),Wy(o,n)):St(o).scrollIntoView(t),l+=n?-1:1}};function rw(t,e){return t=St(t),F2(t,e),!1}function F2(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function W2(t,e){var n=e._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var o=n[l];t.addEventListener(o.type,o.attachedListener,si(o.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(a){for(var i=0,r=0;r<Dn.length;r++){var u=Dn[r];(u.fragmentInstance!==e||u.observer!==a||u.instance!==t)&&(Dn[i++]=u)}Dn.length=i,a.observe(t)}),F2(t,e))}function uw(t,e){var n=e._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var o=n[l];t.removeEventListener(o.type,o.attachedListener,si(o.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?ow(e,a,t):a.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function _h(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":_h(n),_s(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function cw(t,e,n,l){for(;t.nodeType===1;){var o=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[yu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(a!==o.rel||t.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||t.getAttribute("title")!==(o.title==null?null:o.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(o.src==null?null:o.src)||t.getAttribute("type")!==(o.type==null?null:o.type)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var a=o.name==null?null:""+o.name;if(o.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;if(t=Nn(t.nextSibling),t===null)break}return null}function sw(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Nn(t.nextSibling),t===null))return null;return t}function eb(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Nn(t.nextSibling),t===null))return null;return t}function xh(t){return t.data==="$?"||t.data==="$~"}function S1(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function fw(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var l=function(){e(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Nn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var wh=null;function ep(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Nn(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function tp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function dw(t,e){function n(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return l}function hw(t){$y(function(){$y(function(e){return t(e)})})}function tb(t,e,n){switch(e=ru(n),t){case"html":if(t=e.documentElement,!t)throw Error(Q(452));return t;case"head":if(t=e.head,!t)throw Error(Q(453));return t;case"body":if(t=e.body,!t)throw Error(Q(454));return t;default:throw Error(Q(451))}}function nb(t,e,n){for(var l in n){var o=n[l];n.hasOwnProperty(l)&&o!=null&&Ge(t,e,l,null,q5,o)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Kn&&(t.onclick=null),_s(t)}function m0(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);_s(t)}var Cn=new Map,np=new Set;function uu(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var xl=He.d;He.d={f:gw,r:mw,D:yw,C:pw,L:vw,m:bw,X:_w,S:Sw,M:xw};function gw(){var t=xl.f(),e=Bs();return t||e}function mw(t){var e=yi(t);e!==null&&e.tag===5&&e.type==="form"?Xv(e):xl.r(t)}var Si=typeof document>"u"?null:document;function lb(t,e,n){var l=Si;if(l&&typeof e=="string"&&e){var o=xn(e);o='link[rel="'+t+'"][href="'+o+'"]',typeof n=="string"&&(o+='[crossorigin="'+n+'"]'),np.has(o)||(np.add(o),t={rel:t,crossOrigin:n,href:e},l.querySelector(o)===null&&(e=l.createElement("link"),Ht(e,"link",t),Ct(e),l.head.appendChild(e)))}}function yw(t){xl.D(t),lb("dns-prefetch",t,null)}function pw(t,e){xl.C(t,e),lb("preconnect",t,e)}function vw(t,e,n){xl.L(t,e,n);var l=Si;if(l&&t&&e){var o='link[rel="preload"][as="'+xn(e)+'"]';e==="image"&&n&&n.imageSrcSet?(o+='[imagesrcset="'+xn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(o+='[imagesizes="'+xn(n.imageSizes)+'"]')):o+='[href="'+xn(t)+'"]';var a=o;switch(e){case"style":a=fi(t);break;case"script":a=_i(t)}if(!(Cn.has(a)||(t=Je({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Cn.set(a,t),l.querySelector(o)!==null||e==="style"&&l.querySelector(xu(a))||e==="script"&&l.querySelector(wu(a))))){var i=l.createElement("link");Ht(i,"link",t),e==="style"&&(i[$c]=!0,i.onload=i.onerror=function(){Dp(i)}),Ct(i),l.head.appendChild(i)}}}function bw(t,e){xl.m(t,e);var n=Si;if(n&&t){var l=e&&typeof e.as=="string"?e.as:"script",o='link[rel="modulepreload"][as="'+xn(l)+'"][href="'+xn(t)+'"]',a=o;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=_i(t)}if(!Cn.has(a)&&(t=Je({rel:"modulepreload",href:t},e),Cn.set(a,t),n.querySelector(o)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(wu(a)))return}l=n.createElement("link"),Ht(l,"link",t),Ct(l),n.head.appendChild(l)}}}function Sw(t,e,n){xl.S(t,e,n);var l=Si;if(l&&t){var o=Qa(l).hoistableStyles,a=fi(t);e=e||"default";var i=o.get(a);if(!i){var r={loading:0,preload:null};if(i=l.querySelector(xu(a)))r.loading=5;else{t=Je({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Cn.get(a))&&_1(t,n);var u=i=l.createElement("link");Ct(u),Ht(u,"link",t),u._p=new Promise(function(c,s){u.onload=c,u.onerror=s}),u.addEventListener("load",function(){r.loading|=1}),u.addEventListener("error",function(){r.loading|=2}),r.loading|=4,Xc(i,e,l)}i={type:"stylesheet",instance:i,count:1,state:r},o.set(a,i)}}}function _w(t,e){xl.X(t,e);var n=Si;if(n&&t){var l=Qa(n).hoistableScripts,o=_i(t),a=l.get(o);a||(a=n.querySelector(wu(o)),a||(t=Je({src:t,async:!0},e),(e=Cn.get(o))&&x1(t,e),a=n.createElement("script"),Ct(a),Ht(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},l.set(o,a))}}function xw(t,e){xl.M(t,e);var n=Si;if(n&&t){var l=Qa(n).hoistableScripts,o=_i(t),a=l.get(o);a||(a=n.querySelector(wu(o)),a||(t=Je({src:t,async:!0,type:"module"},e),(e=Cn.get(o))&&x1(t,e),a=n.createElement("script"),Ct(a),Ht(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},l.set(o,a))}}function lp(t,e,n,l){var o=(o=$l.current)?uu(o):null;if(!o)throw Error(Q(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=fi(n.href),e=Qa(o).hoistableStyles,l=e.get(n),l||(l={type:"style",instance:null,count:0,state:null},e.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=fi(n.href);var a=Qa(o).hoistableStyles,i=a.get(t);if(i||(o=o.ownerDocument||o,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,i),(a=o.querySelector(xu(t)))?a._p||(i.instance=a,i.state.loading=5):(a=Cn.get(t),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Cn.set(t,a)),ww(o,t,a,i.state))),e&&l===null)throw Error(Q(528,""));return i}if(e&&l!==null)throw Error(Q(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=_i(n),e=Qa(o).hoistableScripts,l=e.get(n),l||(l={type:"script",instance:null,count:0,state:null},e.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(Q(444,t))}}function fi(t){return'href="'+xn(t)+'"'}function xu(t){return'link[rel="stylesheet"]['+t+"]"}function ob(t){return Je({},t,{"data-precedence":t.precedence,precedence:null})}function ww(t,e,n,l){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[$c]!==!0){l.loading=1;return}}else e=t.createElement("link"),e[$c]=!0,e.onload=e.onerror=Dp.bind(null,e),Ht(e,"link",n),Ct(e),t.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function _i(t){return'[src="'+xn(t)+'"]'}function wu(t){return"script[async]"+t}function op(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+xn(n.href)+'"]');if(l)return e.instance=l,Ct(l),l;var o=Je({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Ct(l),Ht(l,"style",o),Xc(l,n.precedence,t),e.instance=l;case"stylesheet":o=fi(n.href);var a=t.querySelector(xu(o));if(a)return e.state.loading|=4,e.instance=a,Ct(a),a;l=ob(n),(o=Cn.get(o))&&_1(l,o),a=(t.ownerDocument||t).createElement("link"),Ct(a);var i=a;return i._p=new Promise(function(r,u){i.onload=r,i.onerror=u}),Ht(a,"link",l),e.state.loading|=4,Xc(a,n.precedence,t),e.instance=a;case"script":return a=_i(n.src),(o=t.querySelector(wu(a)))?(e.instance=o,Ct(o),o):(l=n,(o=Cn.get(a))&&(l=Je({},n),x1(l,o)),t=t.ownerDocument||t,o=t.createElement("script"),Ct(o),Ht(o,"link",l),t.head.appendChild(o),e.instance=o);case"void":return null;default:throw Error(Q(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Xc(l,n.precedence,t));return e.instance}function Xc(t,e,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=l.length?l[l.length-1]:null,a=o,i=0;i<l.length;i++){var r=l[i];if(r.dataset.precedence===e)a=r;else if(a!==o)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function _1(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function x1(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Vc=null;function ap(t,e,n){if(Vc===null){var l=new Map,o=Vc=new Map;o.set(n,l)}else o=Vc,l=o.get(n),l||(l=new Map,o.set(n,l));if(l.has(t))return l;for(l.set(t,null),n=n.getElementsByTagName(t),o=0;o<n.length;o++){var a=n[o];if(!(a[yu]||a[Ot]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var i=a.getAttribute(e)||"";i=t+i;var r=l.get(i);r?r.push(a):l.set(i,[a])}}return l}function Eh(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function Ew(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function ip(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function ab(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ib(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function rp(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=ib(e),t.suspenseyImages.push(e)),t=Mw.bind(t),e.decode().then(t,t))}function Nw(t,e,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var o=fi(l.href),a=e.querySelector(xu(o));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=cu.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,Ct(a);return}a=e.ownerDocument||e,l=ob(l),(o=Cn.get(o))&&_1(l,o),a=a.createElement("link"),Ct(a);var i=a;i._p=new Promise(function(r,u){i.onload=r,i.onerror=u}),Ht(a,"link",l),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=cu.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var qc=0;function Cw(t,e){return t.stylesheets&&t.count===0&&Zc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var l=setTimeout(function(){if(t.stylesheets&&Zc(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},6e4+e);0<t.imgBytes&&qc===0&&(qc=62500*G5());var o=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zc(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>qc?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(o)}}:null}function rb(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Zc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function cu(){this.count--,rb(this)}function Mw(){this.imgCount--,rb(this)}var vs=null;function Zc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,vs=new Map,e.forEach(zw,t),vs=null,cu.call(t))}function zw(t,e){if(!(e.state.loading&4)){var n=vs.get(t);if(n)var l=n.get(null);else{n=new Map,vs.set(t,n);for(var o=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<o.length;a++){var i=o[a];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),l=i)}l&&n.set(null,l)}o=e.instance,i=o.getAttribute("data-precedence"),a=n.get(i)||l,a===l&&n.set(null,o),n.set(i,o),this.count++,l=cu.bind(this),o.addEventListener("load",l),o.addEventListener("error",l),a?a.parentNode.insertBefore(o,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(o,t.firstChild)),e.state.loading|=4}}var di={$$typeof:Qn,Provider:null,Consumer:null,_currentValue:Ao,_currentValue2:Ao,_threadCount:0};function Tw(t,e,n,l,o,a,i,r,u){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Zd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zd(0),this.hiddenUpdates=Zd(null),this.identifierPrefix=l,this.onUncaughtError=o,this.onCaughtError=a,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.transitionTypes=null,this.incompleteTransitions=new Map}function ub(t,e,n,l,o,a,i,r,u,c,s,d){return t=new Tw(t,e,n,i,u,c,s,d,r),e=1,a===!0&&(e|=24),a=Jt(3,null,null,e),t.current=a,a.stateNode=t,e=qh(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:l,isDehydrated:n,cache:e},jh(a),t}function cb(t){return t?(t=qa,t):qa}function sb(t,e,n,l,o,a){o=cb(o),l.context===null?l.context=o:l.pendingContext=o,l=Pl(e),l.payload={element:n},a=a===void 0?null:a,a!==null&&(l.callback=a),n=Fl(t,l,e),n!==null&&(Pt(n,t,e),Vr(n,t,e))}function up(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function w1(t,e){up(t,e),(t=t.alternate)&&up(t,e)}function fb(t){if(t.tag===13||t.tag===31){var e=Ko(t,67108864);e!==null&&Pt(e,t,67108864),w1(t,67108864)}}function cp(t){if(t.tag===13||t.tag===31){var e=fn();e=Oh(e);var n=Ko(t,e);n!==null&&Pt(n,t,e),w1(t,e)}}var hi=!0;function Ow(t,e,n,l){var o=ue.T;ue.T=null;var a=He.p;try{He.p=2,E1(t,e,n,l)}finally{He.p=a,ue.T=o}}function Aw(t,e,n,l){var o=ue.T;ue.T=null;var a=He.p;try{He.p=8,E1(t,e,n,l)}finally{He.p=a,ue.T=o}}function E1(t,e,n,l){if(hi){var o=Nh(l);if(o===null)d0(t,e,l,bs,n),sp(t,l);else if(Rw(o,t,e,n,l))l.stopPropagation();else if(sp(t,l),e&4&&-1<Dw.indexOf(t)){for(;o!==null;){var a=yi(o);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var i=Co(a.pendingLanes);if(i!==0){var r=a;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var u=1<<31-sn(i);r.entanglements[1]|=u,i&=~u}el(a),(Re&6)===0&&(hs=un()+500,_u(0,!1))}}break;case 31:case 13:r=Ko(a,2),r!==null&&Pt(r,a,2),Bs(),w1(a,2)}if(a=Nh(l),a===null&&d0(t,e,l,bs,n),a===o)break;o=a}o!==null&&l.stopPropagation()}else d0(t,e,l,null,n)}}function Nh(t){return t=Rh(t),N1(t)}var bs=null;function N1(t){if(bs=null,t=To(t),t!==null){var e=du(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=yp(e),t!==null)return t;t=null}else if(n===31){if(t=pp(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return bs=t,null}function db(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Q_()){case wp:return 2;case Ep:return 8;case Ic:case K_:return 32;case Np:return 268435456;default:return 32}default:return 32}}var Ch=!1,no=null,lo=null,oo=null,su=new Map,fu=new Map,ql=[],Dw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function sp(t,e){switch(t){case"focusin":case"focusout":no=null;break;case"dragenter":case"dragleave":lo=null;break;case"mouseover":case"mouseout":oo=null;break;case"pointerover":case"pointerout":su.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":fu.delete(e.pointerId)}}function Or(t,e,n,l,o,a){return t===null||t.nativeEvent!==a?(t={blockedOn:e,domEventName:n,eventSystemFlags:l,nativeEvent:a,targetContainers:[o]},e!==null&&(e=yi(e),e!==null&&fb(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,o!==null&&e.indexOf(o)===-1&&e.push(o),t)}function Rw(t,e,n,l,o){switch(e){case"focusin":return no=Or(no,t,e,n,l,o),!0;case"dragenter":return lo=Or(lo,t,e,n,l,o),!0;case"mouseover":return oo=Or(oo,t,e,n,l,o),!0;case"pointerover":var a=o.pointerId;return su.set(a,Or(su.get(a)||null,t,e,n,l,o)),!0;case"gotpointercapture":return a=o.pointerId,fu.set(a,Or(fu.get(a)||null,t,e,n,l,o)),!0}return!1}function hb(t){var e=To(t.target);if(e!==null){var n=du(e);if(n!==null){if(e=n.tag,e===13){if(e=yp(n),e!==null){t.blockedOn=e,Um(t.priority,function(){cp(n)});return}}else if(e===31){if(e=pp(n),e!==null){t.blockedOn=e,Um(t.priority,function(){cp(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Gc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Nh(t.nativeEvent);if(n===null){n=t.nativeEvent;var l=new n.constructor(n.type,n);T0=l,n.target.dispatchEvent(l),T0=null}else return e=yi(n),e!==null&&fb(e),t.blockedOn=n,!1;e.shift()}return!0}function fp(t,e,n){Gc(t)&&n.delete(e)}function Hw(){Ch=!1,no!==null&&Gc(no)&&(no=null),lo!==null&&Gc(lo)&&(lo=null),oo!==null&&Gc(oo)&&(oo=null),su.forEach(fp),fu.forEach(fp)}function Ec(t,e){t.blockedOn===e&&(t.blockedOn=null,Ch||(Ch=!0,_t.unstable_scheduleCallback(_t.unstable_NormalPriority,Hw)))}var Nc=null;function dp(t){Nc!==t&&(Nc=t,_t.unstable_scheduleCallback(_t.unstable_NormalPriority,function(){Nc===t&&(Nc=null);for(var e=0;e<t.length;e+=3){var n=t[e],l=t[e+1],o=t[e+2];if(typeof l!="function"){if(N1(l||n)===null)continue;break}var a=yi(n);a!==null&&(t.splice(e,3),e-=3,j0(a,{pending:!0,data:o,method:n.method,action:l},l,o))}}))}function gi(t){function e(u){return Ec(u,t)}no!==null&&Ec(no,t),lo!==null&&Ec(lo,t),oo!==null&&Ec(oo,t),su.forEach(e),fu.forEach(e);for(var n=0;n<ql.length;n++){var l=ql[n];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ql.length&&(n=ql[0],n.blockedOn===null);)hb(n),n.blockedOn===null&&ql.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var o=n[l],a=n[l+1],i=o[Wt]||null;if(typeof a=="function")i||dp(n);else if(i){var r=null;if(a&&a.hasAttribute("formAction")){if(o=a,i=a[Wt]||null)r=i.formAction;else if(N1(o)!==null)continue}else r=i.action;typeof r=="function"?n[l+1]=r:(n.splice(l,3),l-=3),dp(n)}}}function gb(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(i){return o=i})},focusReset:"manual",scroll:"manual"})}function e(){o!==null&&(o(),o=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,o=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),o!==null&&(o(),o=null)}}}function C1(t){this._internalRoot=t}Ls.prototype.render=C1.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Q(409));var n=e.current,l=fn();sb(n,l,t,e,null,null)};Ls.prototype.unmount=C1.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;sb(t.current,2,null,t,null,null),Bs(),e[mi]=null}};function Ls(t){this._internalRoot=t}Ls.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ap();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ql.length&&e!==0&&e<ql[n].priority;n++);ql.splice(n,0,t),n===0&&hb(t)}};var hp=gp.version;if(hp!=="19.3.1")throw Error(Q(527,hp,"19.3.1"));He.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Q(188)):(t=Object.keys(t).join(","),Error(Q(268,t)));return t=B_(e),t=t!==null?vp(t):null,t=t===null?null:t.stateNode,t};var Bw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ue,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ar=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ar.isDisabled&&Ar.supportsFiber))try{hu=Ar.inject(Bw),cn=Ar}catch{}var Ar;ks.createRoot=function(t,e){if(!mp(t))throw Error(Q(299));var n=!1,l="",o=Iv,a=$v,i=Jv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(o=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=ub(t,1,!1,null,null,n,l,null,o,a,i,gb),t[mi]=e.current,p1(t),new C1(e)};ks.hydrateRoot=function(t,e,n){if(!mp(t))throw Error(Q(299));var l=!1,o="",a=Iv,i=$v,r=Jv,u=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(u=n.formState)),e=ub(t,1,!0,e,n??null,l,o,u,a,i,r,gb),e.context=cb(null),n=e.current,l=fn(),l=Oh(l),o=Pl(l),o.callback=null,Fl(n,o,l),n=l,e.current.lanes=n,mu(e,n),el(e),t[mi]=e.current,p1(t),new Ls(e)};ks.version="19.3.1"});var vb=yn(($z,pb)=>{"use strict";function yb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yb)}catch(t){console.error(t)}}yb(),pb.exports=mb()});var Nb=yn((Jz,Eb)=>{"use no memo";"use strict";/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @lightSyntaxTransform
 * @noflow
 * @nolint
 * @preventMunge
 * @preserve-invariant-messages
 */var Uw=Object.create,qs=Object.defineProperty,Yw=Object.getOwnPropertyDescriptor,Lw=Object.getOwnPropertyNames,kw=Object.getPrototypeOf,Xw=Object.prototype.hasOwnProperty,Vw=(t,e)=>{for(var n in e)qs(t,n,{get:e[n],enumerable:!0})},xb=(t,e,n,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of Lw(e))!Xw.call(t,o)&&o!==n&&qs(t,o,{get:()=>e[o],enumerable:!(l=Yw(e,o))||l.enumerable});return t},qw=(t,e,n)=>(n=t!=null?Uw(kw(t)):{},xb(e||!t||!t.__esModule?qs(n,"default",{value:t,enumerable:!0}):n,t)),Zw=t=>xb(qs({},"__esModule",{value:!0}),t),wb={};Vw(wb,{$dispatcherGuard:()=>Kw,$makeReadOnly:()=>$w,$reset:()=>Iw,$structuralCheck:()=>eE,c:()=>Qw,clearRenderCounterRegistry:()=>Jw,renderCounterRegistry:()=>Nu,useRenderCounter:()=>Ww});Eb.exports=Zw(wb);var Ei=qw(wo()),{useRef:Gw,useEffect:jw,isValidElement:xi}=Ei,bb,M1=(bb=Ei.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE)!=null?bb:Ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z1=Symbol.for("react.memo_cache_sentinel"),Sb,Qw=typeof((Sb=Ei.__COMPILER_RUNTIME)==null?void 0:Sb.c)=="function"?Ei.__COMPILER_RUNTIME.c:function(e){return Ei.useMemo(()=>{let n=new Array(e);for(let l=0;l<e;l++)n[l]=z1;return n[z1]=!0,n},[])},Vs={};["readContext","useCallback","useContext","useEffect","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useDebugValue","useDeferredValue","useTransition","useMutableSource","useSyncExternalStore","useId","unstable_isNewReconciler","getCacheSignal","getCacheForType","useCacheRefresh"].forEach(t=>{Vs[t]=()=>{throw new Error(`[React] Unexpected React hook call (${t}) from a React compiled function. Check that all hooks are called directly and named according to convention ('use[A-Z]') `)}});var Eu=null;Vs.useMemoCache=t=>{if(Eu==null)throw new Error("React Compiler internal invariant violation: unexpected null dispatcher");return Eu.useMemoCache(t)};function Xs(t){return M1.ReactCurrentDispatcher.current=t,M1.ReactCurrentDispatcher.current}var wi=[];function Kw(t){let e=M1.ReactCurrentDispatcher.current;if(t===0){if(wi.push(e),wi.length===1&&(Eu=e),e===Vs)throw new Error("[React] Unexpected call to custom hook or component from a React compiled function. Check that (1) all hooks are called directly and named according to convention ('use[A-Z]') and (2) components are returned as JSX instead of being directly invoked.");Xs(Vs)}else if(t===1){let n=wi.pop();if(n==null)throw new Error("React Compiler internal error: unexpected null in guard stack");wi.length===0&&(Eu=null),Xs(n)}else if(t===2)wi.push(e),Xs(Eu);else if(t===3){let n=wi.pop();if(n==null)throw new Error("React Compiler internal error: unexpected null in guard stack");Xs(n)}else throw new Error("React Compiler internal error: unreachable block"+t)}function Iw(t){for(let e=0;e<t.length;e++)t[e]=z1}function $w(){throw new Error("TODO: implement $makeReadOnly in react-compiler-runtime")}var Nu=new Map;function Jw(){for(let t of Nu.values())t.forEach(e=>{e.count=0})}function Pw(t,e){let n=Nu.get(t);n==null&&(n=new Set,Nu.set(t,n)),n.add(e)}function Fw(t,e){let n=Nu.get(t);n?.delete(e)}function Ww(t){let e=Gw(null);e.current!=null&&(e.current.count+=1),jw(()=>{if(e.current==null){let n={count:0};Pw(t,n),e.current=n}return()=>{e.current!==null&&Fw(t,e.current)}})}var _b=new Set;function eE(t,e,n,l,o,a){function i(c,s,d,f){let m=`${l}:${a} [${o}] ${n}${d} changed from ${c} to ${s} at depth ${f}`;_b.has(m)||(_b.add(m),console.error(m))}let r=2;function u(c,s,d,f){if(!(f>r)){if(c===s)return;if(typeof c!=typeof s)i(`type ${typeof c}`,`type ${typeof s}`,d,f);else if(typeof c=="object"){let m=Array.isArray(c),b=Array.isArray(s);if(c===null&&s!==null)i("null",`type ${typeof s}`,d,f);else if(s===null)i(`type ${typeof c}`,"null",d,f);else if(c instanceof Map)if(!(s instanceof Map))i("Map instance","other value",d,f);else if(c.size!==s.size)i(`Map instance with size ${c.size}`,`Map instance with size ${s.size}`,d,f);else for(let[y,S]of c)s.has(y)?u(S,s.get(y),`${d}.get(${y})`,f+1):i(`Map instance with key ${y}`,`Map instance without key ${y}`,d,f);else if(s instanceof Map)i("other value","Map instance",d,f);else if(c instanceof Set)if(!(s instanceof Set))i("Set instance","other value",d,f);else if(c.size!==s.size)i(`Set instance with size ${c.size}`,`Set instance with size ${s.size}`,d,f);else for(let y of s)c.has(y)||i(`Set instance without element ${y}`,`Set instance with element ${y}`,d,f);else if(s instanceof Set)i("other value","Set instance",d,f);else if(m||b)if(m!==b)i(`type ${m?"array":"object"}`,`type ${b?"array":"object"}`,d,f);else if(c.length!==s.length)i(`array with length ${c.length}`,`array with length ${s.length}`,d,f);else for(let y=0;y<c.length;y++)u(c[y],s[y],`${d}[${y}]`,f+1);else if(xi(c)||xi(s))xi(c)!==xi(s)?i(`type ${xi(c)?"React element":"object"}`,`type ${xi(s)?"React element":"object"}`,d,f):c.type!==s.type?i(`React element of type ${c.type}`,`React element of type ${s.type}`,d,f):u(c.props,s.props,`[props of ${d}]`,f+1);else{for(let y in s)y in c||i(`object without key ${y}`,`object with key ${y}`,d,f);for(let y in c)y in s?u(c[y],s[y],`${d}.${y}`,f+1):i(`object with key ${y}`,`object without key ${y}`,d,f)}}else{if(typeof c=="function")return;isNaN(c)||isNaN(s)?isNaN(c)!==isNaN(s)&&i(`${isNaN(c)?"NaN":"non-NaN value"}`,`${isNaN(s)?"NaN":"non-NaN value"}`,d,f):c!==s&&i(c,s,d,f)}}}u(t,e,"",0)}});function dt(t){if(typeof t=="string"||typeof t=="number")return""+t;let e="";if(Array.isArray(t))for(let n=0,l;n<t.length;n++)(l=dt(t[n]))!==""&&(e+=(e&&" ")+l);else for(let n in t)t[n]&&(e+=(e&&" ")+n);return e}var Cb=wt(()=>{});function $o(){for(var t=0,e=arguments.length,n={},l;t<e;++t){if(!(l=arguments[t]+"")||l in n||/[\s.]/.test(l))throw new Error("illegal type: "+l);n[l]=[]}return new Zs(n)}function Zs(t){this._=t}function nE(t,e){return t.trim().split(/^|\s+/).map(function(n){var l="",o=n.indexOf(".");if(o>=0&&(l=n.slice(o+1),n=n.slice(0,o)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:l}})}function lE(t,e){for(var n=0,l=t.length,o;n<l;++n)if((o=t[n]).name===e)return o.value}function Mb(t,e,n){for(var l=0,o=t.length;l<o;++l)if(t[l].name===e){t[l]=tE,t=t.slice(0,l).concat(t.slice(l+1));break}return n!=null&&t.push({name:e,value:n}),t}var tE,Gs=wt(()=>{tE={value:()=>{}};Zs.prototype=$o.prototype={constructor:Zs,on:function(t,e){var n=this._,l=nE(t+"",n),o,a=-1,i=l.length;if(arguments.length<2){for(;++a<i;)if((o=(t=l[a]).type)&&(o=lE(n[o],t.name)))return o;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++a<i;)if(o=(t=l[a]).type)n[o]=Mb(n[o],t.name,e);else if(e==null)for(o in n)n[o]=Mb(n[o],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new Zs(t)},call:function(t,e){if((o=arguments.length-2)>0)for(var n=new Array(o),l=0,o,a;l<o;++l)n[l]=arguments[l+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(a=this._[t],l=0,o=a.length;l<o;++l)a[l].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var l=this._[t],o=0,a=l.length;o<a;++o)l[o].value.apply(e,n)}}});function Cu(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),zb.hasOwnProperty(e)?{space:zb[e],local:t}:t}function oE(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===T1&&e.documentElement.namespaceURI===T1?e.createElement(t):e.createElementNS(n,t)}}function aE(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function Tb(t){var e=Cu(t);return(e.local?aE:oE)(e)}function iE(){}function Qs(t){return t==null?iE:function(){return this.querySelector(t)}}function rE(t){typeof t!="function"&&(t=Qs(t));for(var e=this._groups,n=e.length,l=new Array(n),o=0;o<n;++o)for(var a=e[o],i=a.length,r=l[o]=new Array(i),u,c,s=0;s<i;++s)(u=a[s])&&(c=t.call(u,u.__data__,s,a))&&("__data__"in u&&(c.__data__=u.__data__),r[s]=c);return new gn(l,this._parents)}function uE(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function cE(){return[]}function A1(t){return t==null?cE:function(){return this.querySelectorAll(t)}}function sE(t){return function(){return uE(t.apply(this,arguments))}}function fE(t){typeof t=="function"?t=sE(t):t=A1(t);for(var e=this._groups,n=e.length,l=[],o=[],a=0;a<n;++a)for(var i=e[a],r=i.length,u,c=0;c<r;++c)(u=i[c])&&(l.push(t.call(u,u.__data__,c,i)),o.push(u));return new gn(l,o)}function D1(t){return function(){return this.matches(t)}}function Ob(t){return function(e){return e.matches(t)}}function hE(t){return function(){return dE.call(this.children,t)}}function gE(){return this.firstElementChild}function mE(t){return this.select(t==null?gE:hE(typeof t=="function"?t:Ob(t)))}function pE(){return Array.from(this.children)}function vE(t){return function(){return yE.call(this.children,t)}}function bE(t){return this.selectAll(t==null?pE:vE(typeof t=="function"?t:Ob(t)))}function SE(t){typeof t!="function"&&(t=D1(t));for(var e=this._groups,n=e.length,l=new Array(n),o=0;o<n;++o)for(var a=e[o],i=a.length,r=l[o]=[],u,c=0;c<i;++c)(u=a[c])&&t.call(u,u.__data__,c,a)&&r.push(u);return new gn(l,this._parents)}function Ab(t){return new Array(t.length)}function _E(){return new gn(this._enter||this._groups.map(Ab),this._parents)}function js(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}function xE(t){return function(){return t}}function wE(t,e,n,l,o,a){for(var i=0,r,u=e.length,c=a.length;i<c;++i)(r=e[i])?(r.__data__=a[i],l[i]=r):n[i]=new js(t,a[i]);for(;i<u;++i)(r=e[i])&&(o[i]=r)}function EE(t,e,n,l,o,a,i){var r,u,c=new Map,s=e.length,d=a.length,f=new Array(s),m;for(r=0;r<s;++r)(u=e[r])&&(f[r]=m=i.call(u,u.__data__,r,e)+"",c.has(m)?o[r]=u:c.set(m,u));for(r=0;r<d;++r)m=i.call(t,a[r],r,a)+"",(u=c.get(m))?(l[r]=u,u.__data__=a[r],c.delete(m)):n[r]=new js(t,a[r]);for(r=0;r<s;++r)(u=e[r])&&c.get(f[r])===u&&(o[r]=u)}function NE(t){return t.__data__}function CE(t,e){if(!arguments.length)return Array.from(this,NE);var n=e?EE:wE,l=this._parents,o=this._groups;typeof t!="function"&&(t=xE(t));for(var a=o.length,i=new Array(a),r=new Array(a),u=new Array(a),c=0;c<a;++c){var s=l[c],d=o[c],f=d.length,m=ME(t.call(s,s&&s.__data__,c,l)),b=m.length,y=r[c]=new Array(b),S=i[c]=new Array(b),h=u[c]=new Array(f);n(s,d,y,S,h,m,e);for(var p=0,v=0,g,_;p<b;++p)if(g=y[p]){for(p>=v&&(v=p+1);!(_=S[v])&&++v<b;);g._next=_||null}}return i=new gn(i,l),i._enter=r,i._exit=u,i}function ME(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function zE(){return new gn(this._exit||this._groups.map(Ab),this._parents)}function TE(t,e,n){var l=this.enter(),o=this,a=this.exit();return typeof t=="function"?(l=t(l),l&&(l=l.selection())):l=l.append(t+""),e!=null&&(o=e(o),o&&(o=o.selection())),n==null?a.remove():n(a),l&&o?l.merge(o).order():o}function OE(t){for(var e=t.selection?t.selection():t,n=this._groups,l=e._groups,o=n.length,a=l.length,i=Math.min(o,a),r=new Array(o),u=0;u<i;++u)for(var c=n[u],s=l[u],d=c.length,f=r[u]=new Array(d),m,b=0;b<d;++b)(m=c[b]||s[b])&&(f[b]=m);for(;u<o;++u)r[u]=n[u];return new gn(r,this._parents)}function AE(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var l=t[e],o=l.length-1,a=l[o],i;--o>=0;)(i=l[o])&&(a&&i.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(i,a),a=i);return this}function DE(t){t||(t=RE);function e(d,f){return d&&f?t(d.__data__,f.__data__):!d-!f}for(var n=this._groups,l=n.length,o=new Array(l),a=0;a<l;++a){for(var i=n[a],r=i.length,u=o[a]=new Array(r),c,s=0;s<r;++s)(c=i[s])&&(u[s]=c);u.sort(e)}return new gn(o,this._parents).order()}function RE(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function HE(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function BE(){return Array.from(this)}function UE(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var l=t[e],o=0,a=l.length;o<a;++o){var i=l[o];if(i)return i}return null}function YE(){let t=0;for(let e of this)++t;return t}function LE(){return!this.node()}function kE(t){for(var e=this._groups,n=0,l=e.length;n<l;++n)for(var o=e[n],a=0,i=o.length,r;a<i;++a)(r=o[a])&&t.call(r,r.__data__,a,o);return this}function XE(t){return function(){this.removeAttribute(t)}}function VE(t){return function(){this.removeAttributeNS(t.space,t.local)}}function qE(t,e){return function(){this.setAttribute(t,e)}}function ZE(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function GE(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function jE(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function QE(t,e){var n=Cu(t);if(arguments.length<2){var l=this.node();return n.local?l.getAttributeNS(n.space,n.local):l.getAttribute(n)}return this.each((e==null?n.local?VE:XE:typeof e=="function"?n.local?jE:GE:n.local?ZE:qE)(n,e))}function Db(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function KE(t){return function(){this.style.removeProperty(t)}}function IE(t,e,n){return function(){this.style.setProperty(t,e,n)}}function $E(t,e,n){return function(){var l=e.apply(this,arguments);l==null?this.style.removeProperty(t):this.style.setProperty(t,l,n)}}function JE(t,e,n){return arguments.length>1?this.each((e==null?KE:typeof e=="function"?$E:IE)(t,e,n??"")):Jo(this.node(),t)}function Jo(t,e){return t.style.getPropertyValue(e)||Db(t).getComputedStyle(t,null).getPropertyValue(e)}function PE(t){return function(){delete this[t]}}function FE(t,e){return function(){this[t]=e}}function WE(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function e6(t,e){return arguments.length>1?this.each((e==null?PE:typeof e=="function"?WE:FE)(t,e)):this.node()[t]}function Rb(t){return t.trim().split(/^|\s+/)}function R1(t){return t.classList||new Hb(t)}function Hb(t){this._node=t,this._names=Rb(t.getAttribute("class")||"")}function Bb(t,e){for(var n=R1(t),l=-1,o=e.length;++l<o;)n.add(e[l])}function Ub(t,e){for(var n=R1(t),l=-1,o=e.length;++l<o;)n.remove(e[l])}function t6(t){return function(){Bb(this,t)}}function n6(t){return function(){Ub(this,t)}}function l6(t,e){return function(){(e.apply(this,arguments)?Bb:Ub)(this,t)}}function o6(t,e){var n=Rb(t+"");if(arguments.length<2){for(var l=R1(this.node()),o=-1,a=n.length;++o<a;)if(!l.contains(n[o]))return!1;return!0}return this.each((typeof e=="function"?l6:e?t6:n6)(n,e))}function a6(){this.textContent=""}function i6(t){return function(){this.textContent=t}}function r6(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function u6(t){return arguments.length?this.each(t==null?a6:(typeof t=="function"?r6:i6)(t)):this.node().textContent}function c6(){this.innerHTML=""}function s6(t){return function(){this.innerHTML=t}}function f6(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function d6(t){return arguments.length?this.each(t==null?c6:(typeof t=="function"?f6:s6)(t)):this.node().innerHTML}function h6(){this.nextSibling&&this.parentNode.appendChild(this)}function g6(){return this.each(h6)}function m6(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function y6(){return this.each(m6)}function p6(t){var e=typeof t=="function"?t:Tb(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function v6(){return null}function b6(t,e){var n=typeof t=="function"?t:Tb(t),l=e==null?v6:typeof e=="function"?e:Qs(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),l.apply(this,arguments)||null)})}function S6(){var t=this.parentNode;t&&t.removeChild(this)}function _6(){return this.each(S6)}function x6(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function w6(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function E6(t){return this.select(t?w6:x6)}function N6(t){return arguments.length?this.property("__data__",t):this.node().__data__}function C6(t){return function(e){t.call(this,e,this.__data__)}}function M6(t){return t.trim().split(/^|\s+/).map(function(e){var n="",l=e.indexOf(".");return l>=0&&(n=e.slice(l+1),e=e.slice(0,l)),{type:e,name:n}})}function z6(t){return function(){var e=this.__on;if(e){for(var n=0,l=-1,o=e.length,a;n<o;++n)a=e[n],(!t.type||a.type===t.type)&&a.name===t.name?this.removeEventListener(a.type,a.listener,a.options):e[++l]=a;++l?e.length=l:delete this.__on}}}function T6(t,e,n){return function(){var l=this.__on,o,a=C6(e);if(l){for(var i=0,r=l.length;i<r;++i)if((o=l[i]).type===t.type&&o.name===t.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=a,o.options=n),o.value=e;return}}this.addEventListener(t.type,a,n),o={type:t.type,name:t.name,value:e,listener:a,options:n},l?l.push(o):this.__on=[o]}}function O6(t,e,n){var l=M6(t+""),o,a=l.length,i;if(arguments.length<2){var r=this.node().__on;if(r){for(var u=0,c=r.length,s;u<c;++u)for(o=0,s=r[u];o<a;++o)if((i=l[o]).type===s.type&&i.name===s.name)return s.value}return}for(r=e?T6:z6,o=0;o<a;++o)this.each(r(l[o],e,n));return this}function Yb(t,e,n){var l=Db(t),o=l.CustomEvent;typeof o=="function"?o=new o(e,n):(o=l.document.createEvent("Event"),n?(o.initEvent(e,n.bubbles,n.cancelable),o.detail=n.detail):o.initEvent(e,!1,!1)),t.dispatchEvent(o)}function A6(t,e){return function(){return Yb(this,t,e)}}function D6(t,e){return function(){return Yb(this,t,e.apply(this,arguments))}}function R6(t,e){return this.each((typeof e=="function"?D6:A6)(t,e))}function*H6(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var l=t[e],o=0,a=l.length,i;o<a;++o)(i=l[o])&&(yield i)}function gn(t,e){this._groups=t,this._parents=e}function Po(){return new gn([[document.documentElement]],Lb)}function B6(){return this}function kt(t){return typeof t=="string"?new gn([[document.querySelector(t)]],[document.documentElement]):new gn([[t]],Lb)}function Y6(){return new O1}function O1(){this._="@"+(++U6).toString(36)}function L6(t){let e;for(;e=t.sourceEvent;)t=e;return t}function en(t,e){if(t=L6(t),e===void 0&&(e=t.currentTarget),e){var n=e.ownerSVGElement||e;if(n.createSVGPoint){var l=n.createSVGPoint();return l.x=t.clientX,l.y=t.clientY,l=l.matrixTransform(e.getScreenCTM().inverse()),[l.x,l.y]}if(e.getBoundingClientRect){var o=e.getBoundingClientRect();return[t.clientX-o.left-e.clientLeft,t.clientY-o.top-e.clientTop]}}return[t.pageX,t.pageY]}var T1,zb,dE,yE,Lb,U6,Mu=wt(()=>{T1="http://www.w3.org/1999/xhtml",zb={svg:"http://www.w3.org/2000/svg",xhtml:T1,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};dE=Array.prototype.find;yE=Array.prototype.filter;js.prototype={constructor:js,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};Hb.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};Lb=[null];gn.prototype=Po.prototype={constructor:gn,select:rE,selectAll:fE,selectChild:mE,selectChildren:bE,filter:SE,data:CE,enter:_E,exit:zE,join:TE,merge:OE,selection:B6,order:AE,sort:DE,call:HE,nodes:BE,node:UE,size:YE,empty:LE,each:kE,attr:QE,style:JE,property:e6,classed:o6,text:u6,html:d6,raise:g6,lower:y6,append:p6,insert:b6,remove:_6,clone:E6,datum:N6,on:O6,dispatch:R6,[Symbol.iterator]:H6};U6=0;O1.prototype=Y6.prototype={constructor:O1,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}}});function H1(t){t.stopImmediatePropagation()}function Ni(t){t.preventDefault(),t.stopImmediatePropagation()}function U1(t){var e=t.document.documentElement,n=kt(t).on("dragstart.drag",Ni,zu);"onselectstart"in e?n.on("selectstart.drag",Ni,zu):(e.__noselect=e.style.MozUserSelect,e.style.MozUserSelect="none")}function Y1(t,e){var n=t.document.documentElement,l=kt(t).on("dragstart.drag",null);e&&(l.on("click.drag",Ni,zu),setTimeout(function(){l.on("click.drag",null)},0)),"onselectstart"in n?l.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}function B1(t,{sourceEvent:e,subject:n,target:l,identifier:o,active:a,x:i,y:r,dx:u,dy:c,dispatch:s}){Object.defineProperties(this,{type:{value:t,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:l,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:a,enumerable:!0,configurable:!0},x:{value:i,enumerable:!0,configurable:!0},y:{value:r,enumerable:!0,configurable:!0},dx:{value:u,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:s}})}function X6(t){return!t.ctrlKey&&!t.button}function V6(){return this.parentNode}function q6(t,e){return e??{x:t.x,y:t.y}}function Z6(){return navigator.maxTouchPoints||"ontouchstart"in this}function L1(){var t=X6,e=V6,n=q6,l=Z6,o={},a=$o("start","drag","end"),i=0,r,u,c,s,d=0;function f(g){g.on("mousedown.drag",m).filter(l).on("touchstart.drag",S).on("touchmove.drag",h,k6).on("touchend.drag touchcancel.drag",p).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function m(g,_){if(!(s||!t.call(this,g,_))){var C=v(this,e.call(this,g,_),g,_,"mouse");C&&(kt(g.view).on("mousemove.drag",b,zu).on("mouseup.drag",y,zu),U1(g.view),H1(g),c=!1,r=g.clientX,u=g.clientY,C("start",g))}}function b(g){if(Ni(g),!c){var _=g.clientX-r,C=g.clientY-u;c=_*_+C*C>d}o.mouse("drag",g)}function y(g){kt(g.view).on("mousemove.drag mouseup.drag",null),Y1(g.view,c),Ni(g),o.mouse("end",g)}function S(g,_){if(t.call(this,g,_)){var C=g.changedTouches,w=e.call(this,g,_),N=C.length,x,T;for(x=0;x<N;++x)(T=v(this,w,g,_,C[x].identifier,C[x]))&&(H1(g),T("start",g,C[x]))}}function h(g){var _=g.changedTouches,C=_.length,w,N;for(w=0;w<C;++w)(N=o[_[w].identifier])&&(Ni(g),N("drag",g,_[w]))}function p(g){var _=g.changedTouches,C=_.length,w,N;for(s&&clearTimeout(s),s=setTimeout(function(){s=null},500),w=0;w<C;++w)(N=o[_[w].identifier])&&(H1(g),N("end",g,_[w]))}function v(g,_,C,w,N,x){var T=a.copy(),D=en(x||C,_),A,O,E;if((E=n.call(g,new B1("beforestart",{sourceEvent:C,target:f,identifier:N,active:i,x:D[0],y:D[1],dx:0,dy:0,dispatch:T}),w))!=null)return A=E.x-D[0]||0,O=E.y-D[1]||0,function z(M,H,R){var Y=D,q;switch(M){case"start":o[N]=z,q=i++;break;case"end":delete o[N],--i;case"drag":D=en(R||H,_),q=i;break}T.call(M,g,new B1(M,{sourceEvent:H,subject:E,target:f,identifier:N,active:q,x:D[0]+A,y:D[1]+O,dx:D[0]-Y[0],dy:D[1]-Y[1],dispatch:T}),w)}}return f.filter=function(g){return arguments.length?(t=typeof g=="function"?g:Ks(!!g),f):t},f.container=function(g){return arguments.length?(e=typeof g=="function"?g:Ks(g),f):e},f.subject=function(g){return arguments.length?(n=typeof g=="function"?g:Ks(g),f):n},f.touchable=function(g){return arguments.length?(l=typeof g=="function"?g:Ks(!!g),f):l},f.on=function(){var g=a.on.apply(a,arguments);return g===a?f:g},f.clickDistance=function(g){return arguments.length?(d=(g=+g)*g,f):Math.sqrt(d)},f}var k6,zu,Ks,k1=wt(()=>{Gs();Mu();k6={passive:!1},zu={capture:!0,passive:!1};Ks=t=>()=>t;B1.prototype.on=function(){var t=this._.on.apply(this._,arguments);return t===this._?this:t}});function Ti(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function Au(t,e){var n=Object.create(t.prototype);for(var l in e)n[l]=e[l];return n}function ho(){}function Xb(){return this.rgb().formatHex()}function P6(){return this.rgb().formatHex8()}function F6(){return Jb(this).formatHsl()}function Vb(){return this.rgb().formatRgb()}function El(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=G6.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?qb(e):n===3?new zt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?Is(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?Is(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=j6.exec(t))?new zt(e[1],e[2],e[3],1):(e=Q6.exec(t))?new zt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=K6.exec(t))?Is(e[1],e[2],e[3],e[4]):(e=I6.exec(t))?Is(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=$6.exec(t))?jb(e[1],e[2]/100,e[3]/100,1):(e=J6.exec(t))?jb(e[1],e[2]/100,e[3]/100,e[4]):kb.hasOwnProperty(t)?qb(kb[t]):t==="transparent"?new zt(NaN,NaN,NaN,0):null}function qb(t){return new zt(t>>16&255,t>>8&255,t&255,1)}function Is(t,e,n,l){return l<=0&&(t=e=n=NaN),new zt(t,e,n,l)}function j1(t){return t instanceof ho||(t=El(t)),t?(t=t.rgb(),new zt(t.r,t.g,t.b,t.opacity)):new zt}function Du(t,e,n,l){return arguments.length===1?j1(t):new zt(t,e,n,l??1)}function zt(t,e,n,l){this.r=+t,this.g=+e,this.b=+n,this.opacity=+l}function Zb(){return`#${Fo(this.r)}${Fo(this.g)}${Fo(this.b)}`}function W6(){return`#${Fo(this.r)}${Fo(this.g)}${Fo(this.b)}${Fo((isNaN(this.opacity)?1:this.opacity)*255)}`}function Gb(){let t=Js(this.opacity);return`${t===1?"rgb(":"rgba("}${Wo(this.r)}, ${Wo(this.g)}, ${Wo(this.b)}${t===1?")":`, ${t})`}`}function Js(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Wo(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function Fo(t){return t=Wo(t),(t<16?"0":"")+t.toString(16)}function jb(t,e,n,l){return l<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new Bn(t,e,n,l)}function Jb(t){if(t instanceof Bn)return new Bn(t.h,t.s,t.l,t.opacity);if(t instanceof ho||(t=El(t)),!t)return new Bn;if(t instanceof Bn)return t;t=t.rgb();var e=t.r/255,n=t.g/255,l=t.b/255,o=Math.min(e,n,l),a=Math.max(e,n,l),i=NaN,r=a-o,u=(a+o)/2;return r?(e===a?i=(n-l)/r+(n<l)*6:n===a?i=(l-e)/r+2:i=(e-n)/r+4,r/=u<.5?a+o:2-a-o,i*=60):r=u>0&&u<1?0:i,new Bn(i,r,u,t.opacity)}function Fs(t,e,n,l){return arguments.length===1?Jb(t):new Bn(t,e,n,l??1)}function Bn(t,e,n,l){this.h=+t,this.s=+e,this.l=+n,this.opacity=+l}function Qb(t){return t=(t||0)%360,t<0?t+360:t}function $s(t){return Math.max(0,Math.min(1,t||0))}function X1(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}function o3(t){if(t instanceof nl)return new nl(t.l,t.a,t.b,t.opacity);if(t instanceof wl)return i3(t);t instanceof zt||(t=j1(t));var e=G1(t.r),n=G1(t.g),l=G1(t.b),o=V1((.2225045*e+.7168786*n+.0606169*l)/e3),a,i;return e===n&&n===l?a=i=o:(a=V1((.4360747*e+.3850649*n+.1430804*l)/Wb),i=V1((.0139322*e+.0971045*n+.7141733*l)/t3)),new nl(116*o-16,500*(a-o),200*(o-i),t.opacity)}function a3(t,e,n,l){return arguments.length===1?o3(t):new nl(t,e,n,l??1)}function nl(t,e,n,l){this.l=+t,this.a=+e,this.b=+n,this.opacity=+l}function V1(t){return t>eN?Math.pow(t,1/3):t/l3+n3}function q1(t){return t>Mi?t*t*t:l3*(t-n3)}function Z1(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function G1(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function tN(t){if(t instanceof wl)return new wl(t.h,t.c,t.l,t.opacity);if(t instanceof nl||(t=o3(t)),t.a===0&&t.b===0)return new wl(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*Fb;return new wl(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function Ws(t,e,n,l){return arguments.length===1?tN(t):new wl(t,e,n,l??1)}function wl(t,e,n,l){this.h=+t,this.c=+e,this.l=+n,this.opacity=+l}function i3(t){if(isNaN(t.h))return new nl(t.l,0,0,t.opacity);var e=t.h*Pb;return new nl(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}function nN(t){if(t instanceof ea)return new ea(t.h,t.s,t.l,t.opacity);t instanceof zt||(t=j1(t));var e=t.r/255,n=t.g/255,l=t.b/255,o=($b*l+Kb*e-Ib*n)/($b+Kb-Ib),a=l-o,i=(Ou*(n-o)-K1*a)/ef,r=Math.sqrt(i*i+a*a)/(Ou*o*(1-o)),u=r?Math.atan2(i,a)*Fb-120:NaN;return new ea(u<0?u+360:u,r,o,t.opacity)}function tf(t,e,n,l){return arguments.length===1?nN(t):new ea(t,e,n,l??1)}function ea(t,e,n,l){this.h=+t,this.s=+e,this.l=+n,this.opacity=+l}var ta,zi,Ci,Tu,tl,G6,j6,Q6,K6,I6,$6,J6,kb,Pb,Fb,Ps,Wb,e3,t3,n3,Mi,l3,eN,r3,Q1,K1,ef,Ou,Kb,Ib,$b,I1=wt(()=>{ta=.7,zi=1/ta,Ci="\\s*([+-]?\\d+)\\s*",Tu="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",tl="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",G6=/^#([0-9a-f]{3,8})$/,j6=new RegExp(`^rgb\\(${Ci},${Ci},${Ci}\\)$`),Q6=new RegExp(`^rgb\\(${tl},${tl},${tl}\\)$`),K6=new RegExp(`^rgba\\(${Ci},${Ci},${Ci},${Tu}\\)$`),I6=new RegExp(`^rgba\\(${tl},${tl},${tl},${Tu}\\)$`),$6=new RegExp(`^hsl\\(${Tu},${tl},${tl}\\)$`),J6=new RegExp(`^hsla\\(${Tu},${tl},${tl},${Tu}\\)$`),kb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Ti(ho,El,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:Xb,formatHex:Xb,formatHex8:P6,formatHsl:F6,formatRgb:Vb,toString:Vb});Ti(zt,Du,Au(ho,{brighter(t){return t=t==null?zi:Math.pow(zi,t),new zt(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?ta:Math.pow(ta,t),new zt(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new zt(Wo(this.r),Wo(this.g),Wo(this.b),Js(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Zb,formatHex:Zb,formatHex8:W6,formatRgb:Gb,toString:Gb}));Ti(Bn,Fs,Au(ho,{brighter(t){return t=t==null?zi:Math.pow(zi,t),new Bn(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?ta:Math.pow(ta,t),new Bn(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,l=n+(n<.5?n:1-n)*e,o=2*n-l;return new zt(X1(t>=240?t-240:t+120,o,l),X1(t,o,l),X1(t<120?t+240:t-120,o,l),this.opacity)},clamp(){return new Bn(Qb(this.h),$s(this.s),$s(this.l),Js(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let t=Js(this.opacity);return`${t===1?"hsl(":"hsla("}${Qb(this.h)}, ${$s(this.s)*100}%, ${$s(this.l)*100}%${t===1?")":`, ${t})`}`}}));Pb=Math.PI/180,Fb=180/Math.PI,Ps=18,Wb=.96422,e3=1,t3=.82521,n3=4/29,Mi=6/29,l3=3*Mi*Mi,eN=Mi*Mi*Mi;Ti(nl,a3,Au(ho,{brighter(t){return new nl(this.l+Ps*(t??1),this.a,this.b,this.opacity)},darker(t){return new nl(this.l-Ps*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=Wb*q1(e),t=e3*q1(t),n=t3*q1(n),new zt(Z1(3.1338561*e-1.6168667*t-.4906146*n),Z1(-.9787684*e+1.9161415*t+.033454*n),Z1(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));Ti(wl,Ws,Au(ho,{brighter(t){return new wl(this.h,this.c,this.l+Ps*(t??1),this.opacity)},darker(t){return new wl(this.h,this.c,this.l-Ps*(t??1),this.opacity)},rgb(){return i3(this).rgb()}}));r3=-.14861,Q1=1.78277,K1=-.29227,ef=-.90649,Ou=1.97294,Kb=Ou*ef,Ib=Ou*Q1,$b=Q1*K1-ef*r3;Ti(ea,tf,Au(ho,{brighter(t){return t=t==null?zi:Math.pow(zi,t),new ea(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?ta:Math.pow(ta,t),new ea(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*Pb,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),l=Math.cos(t),o=Math.sin(t);return new zt(255*(e+n*(r3*l+Q1*o)),255*(e+n*(K1*l+ef*o)),255*(e+n*(Ou*l)),this.opacity)}}))});function s3(t,e,n,l,o){var a=t*t,i=a*t;return((1-3*t+3*a-i)*e+(4-6*a+3*i)*n+(1+3*t+3*a-3*i)*l+i*o)/6}function lN(t){var e=t.length-1;return function(n){var l=n<=0?n=0:n>=1?(n=1,e-1):Math.floor(n*e),o=t[l],a=t[l+1],i=l>0?t[l-1]:2*o-a,r=l<e-1?t[l+2]:2*a-o;return s3((n-l/e)*e,i,o,a,r)}}function oN(t){var e=t.length;return function(n){var l=Math.floor(((n%=1)<0?++n:n)*e),o=t[(l+e-1)%e],a=t[l%e],i=t[(l+1)%e],r=t[(l+2)%e];return s3((n-l/e)*e,o,a,i,r)}}function f3(t,e){return function(n){return t+n*e}}function aN(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(l){return Math.pow(t+l*e,n)}}function F1(t,e){var n=e-t;return n?f3(t,n>180||n<-180?n-360*Math.round(n/360):n):lf(isNaN(t)?e:t)}function iN(t){return(t=+t)==1?tn:function(e,n){return n-e?aN(e,n,t):lf(isNaN(e)?n:e)}}function tn(t,e){var n=e-t;return n?f3(t,n):lf(isNaN(t)?e:t)}function d3(t){return function(e){var n=e.length,l=new Array(n),o=new Array(n),a=new Array(n),i,r;for(i=0;i<n;++i)r=Du(e[i]),l[i]=r.r||0,o[i]=r.g||0,a[i]=r.b||0;return l=t(l),o=t(o),a=t(a),r.opacity=1,function(u){return r.r=l(u),r.g=o(u),r.b=a(u),r+""}}}function rN(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,l=e.slice(),o;return function(a){for(o=0;o<n;++o)l[o]=t[o]*(1-a)+e[o]*a;return l}}function uN(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function cN(t,e){var n=e?e.length:0,l=t?Math.min(n,t.length):0,o=new Array(l),a=new Array(n),i;for(i=0;i<l;++i)o[i]=Oi(t[i],e[i]);for(;i<n;++i)a[i]=e[i];return function(r){for(i=0;i<l;++i)a[i]=o[i](r);return a}}function sN(t,e){var n=new Date;return t=+t,e=+e,function(l){return n.setTime(t*(1-l)+e*l),n}}function Un(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function fN(t,e){var n={},l={},o;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(o in e)o in t?n[o]=Oi(t[o],e[o]):l[o]=e[o];return function(a){for(o in n)l[o]=n[o](a);return l}}function dN(t){return function(){return t}}function hN(t){return function(e){return t(e)+""}}function W1(t,e){var n=J1.lastIndex=$1.lastIndex=0,l,o,a,i=-1,r=[],u=[];for(t=t+"",e=e+"";(l=J1.exec(t))&&(o=$1.exec(e));)(a=o.index)>n&&(a=e.slice(n,a),r[i]?r[i]+=a:r[++i]=a),(l=l[0])===(o=o[0])?r[i]?r[i]+=o:r[++i]=o:(r[++i]=null,u.push({i,x:Un(l,o)})),n=$1.lastIndex;return n<e.length&&(a=e.slice(n),r[i]?r[i]+=a:r[++i]=a),r.length<2?u[0]?hN(u[0].x):dN(e):(e=u.length,function(c){for(var s=0,d;s<e;++s)r[(d=u[s]).i]=d.x(c);return r.join("")})}function Oi(t,e){var n=typeof e,l;return e==null||n==="boolean"?lf(e):(n==="number"?Un:n==="string"?(l=El(e))?(e=l,Ru):W1:e instanceof El?Ru:e instanceof Date?sN:uN(e)?rN:Array.isArray(e)?cN:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?fN:Un)(t,e)}function h3(t,e,n,l,o,a){var i,r,u;return(i=Math.sqrt(t*t+e*e))&&(t/=i,e/=i),(u=t*n+e*l)&&(n-=t*u,l-=e*u),(r=Math.sqrt(n*n+l*l))&&(n/=r,l/=r,u/=r),t*l<e*n&&(t=-t,e=-e,u=-u,i=-i),{translateX:o,translateY:a,rotate:Math.atan2(e,t)*u3,skewX:Math.atan(u)*u3,scaleX:i,scaleY:r}}function gN(t){let e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?P1:h3(e.a,e.b,e.c,e.d,e.e,e.f)}function mN(t){return t==null||(nf||(nf=document.createElementNS("http://www.w3.org/2000/svg","g")),nf.setAttribute("transform",t),!(t=nf.transform.baseVal.consolidate()))?P1:(t=t.matrix,h3(t.a,t.b,t.c,t.d,t.e,t.f))}function g3(t,e,n,l){function o(c){return c.length?c.pop()+" ":""}function a(c,s,d,f,m,b){if(c!==d||s!==f){var y=m.push("translate(",null,e,null,n);b.push({i:y-4,x:Un(c,d)},{i:y-2,x:Un(s,f)})}else(d||f)&&m.push("translate("+d+e+f+n)}function i(c,s,d,f){c!==s?(c-s>180?s+=360:s-c>180&&(c+=360),f.push({i:d.push(o(d)+"rotate(",null,l)-2,x:Un(c,s)})):s&&d.push(o(d)+"rotate("+s+l)}function r(c,s,d,f){c!==s?f.push({i:d.push(o(d)+"skewX(",null,l)-2,x:Un(c,s)}):s&&d.push(o(d)+"skewX("+s+l)}function u(c,s,d,f,m,b){if(c!==d||s!==f){var y=m.push(o(m)+"scale(",null,",",null,")");b.push({i:y-4,x:Un(c,d)},{i:y-2,x:Un(s,f)})}else(d!==1||f!==1)&&m.push(o(m)+"scale("+d+","+f+")")}return function(c,s){var d=[],f=[];return c=t(c),s=t(s),a(c.translateX,c.translateY,s.translateX,s.translateY,d,f),i(c.rotate,s.rotate,d,f),r(c.skewX,s.skewX,d,f),u(c.scaleX,c.scaleY,s.scaleX,s.scaleY,d,f),c=s=null,function(m){for(var b=-1,y=f.length,S;++b<y;)d[(S=f[b]).i]=S.x(m);return d.join("")}}}function c3(t){return((t=Math.exp(t))+1/t)/2}function pN(t){return((t=Math.exp(t))-1/t)/2}function vN(t){return((t=Math.exp(2*t))-1)/(t+1)}function p3(t){return function(e,n){var l=t((e=Fs(e)).h,(n=Fs(n)).h),o=tn(e.s,n.s),a=tn(e.l,n.l),i=tn(e.opacity,n.opacity);return function(r){return e.h=l(r),e.s=o(r),e.l=a(r),e.opacity=i(r),e+""}}}function v3(t){return function(e,n){var l=t((e=Ws(e)).h,(n=Ws(n)).h),o=tn(e.c,n.c),a=tn(e.l,n.l),i=tn(e.opacity,n.opacity);return function(r){return e.h=l(r),e.c=o(r),e.l=a(r),e.opacity=i(r),e+""}}}function b3(t){return(function e(n){n=+n;function l(o,a){var i=t((o=tf(o)).h,(a=tf(a)).h),r=tn(o.s,a.s),u=tn(o.l,a.l),c=tn(o.opacity,a.opacity);return function(s){return o.h=i(s),o.s=r(s),o.l=u(Math.pow(s,n)),o.opacity=c(s),o+""}}return l.gamma=e,l})(1)}var lf,Ru,aT,iT,J1,$1,u3,P1,nf,m3,y3,yN,Ai,rT,uT,cT,sT,fT,dT,of=wt(()=>{I1();lf=t=>()=>t;Ru=(function t(e){var n=iN(e);function l(o,a){var i=n((o=Du(o)).r,(a=Du(a)).r),r=n(o.g,a.g),u=n(o.b,a.b),c=tn(o.opacity,a.opacity);return function(s){return o.r=i(s),o.g=r(s),o.b=u(s),o.opacity=c(s),o+""}}return l.gamma=t,l})(1);aT=d3(lN),iT=d3(oN);J1=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,$1=new RegExp(J1.source,"g");u3=180/Math.PI,P1={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};m3=g3(gN,"px, ","px)","deg)"),y3=g3(mN,", ",")",")"),yN=1e-12;Ai=(function t(e,n,l){function o(a,i){var r=a[0],u=a[1],c=a[2],s=i[0],d=i[1],f=i[2],m=s-r,b=d-u,y=m*m+b*b,S,h;if(y<yN)h=Math.log(f/c)/e,S=function(w){return[r+w*m,u+w*b,c*Math.exp(e*w*h)]};else{var p=Math.sqrt(y),v=(f*f-c*c+l*y)/(2*c*n*p),g=(f*f-c*c-l*y)/(2*f*n*p),_=Math.log(Math.sqrt(v*v+1)-v),C=Math.log(Math.sqrt(g*g+1)-g);h=(C-_)/e,S=function(w){var N=w*h,x=c3(_),T=c/(n*p)*(x*vN(e*N+_)-pN(_));return[r+T*m,u+T*b,c*x/c3(e*N+_)]}}return S.duration=Math.abs(h)*1e3*e/Math.SQRT2,S}return o.rho=function(a){var i=Math.max(.001,+a),r=i*i,u=r*r;return t(i,r,u)},o})(Math.SQRT2,2,4);rT=p3(F1),uT=p3(tn);cT=v3(F1),sT=v3(tn);fT=b3(F1),dT=b3(tn)});function sf(){return na||(x3(bN),na=Yu.now()+cf)}function bN(){na=0}function uf(){this._call=this._time=this._next=null}function tg(t,e,n){var l=new uf;return l.restart(t,e,n),l}function SN(){sf(),++Di;for(var t=af,e;t;)(e=na-t._time)>=0&&t._call.call(void 0,e),t=t._next;--Di}function S3(){na=(rf=Yu.now())+cf,Di=Bu=0;try{SN()}finally{Di=0,xN(),na=0}}function _N(){var t=Yu.now(),e=t-rf;e>_3&&(cf-=e,rf=t)}function xN(){for(var t,e=af,n,l=1/0;e;)e._call?(l>e._time&&(l=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:af=n);Uu=t,eg(l)}function eg(t){if(!Di){Bu&&(Bu=clearTimeout(Bu));var e=t-na;e>24?(t<1/0&&(Bu=setTimeout(S3,Math.ceil(t-Yu.now()-cf)+1)),Hu&&(Hu=clearInterval(Hu))):(Hu||(rf=Yu.now(),Hu=setInterval(_N,_3)),Di=1,x3(S3))}}function ng(t,e,n){var l=new uf;return e=e==null?0:+e,l.restart(o=>{l.stop(),t(o+e)},e,n),l}var Di,Bu,Hu,_3,af,Uu,rf,na,cf,Yu,x3,w3=wt(()=>{Di=0,Bu=0,Hu=0,_3=1e3,rf=0,na=0,cf=0,Yu=typeof performance=="object"&&performance.now?performance:Date,x3=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};uf.prototype=tg.prototype={constructor:uf,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?sf():+n)+(e==null?0:+e),!this._next&&Uu!==this&&(Uu?Uu._next=this:af=this,Uu=this),this._call=t,this._time=n,eg()},stop:function(){this._call&&(this._call=null,this._time=1/0,eg())}}});function N3(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}function ff(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var lg,mT,yT,pT,wN,vT,E3,bT,ST,_T,xT,wT,ET,NT,CT,MT,og,zT,TT,OT,Ri,ag,ig,AT,DT,RT,C3=wt(()=>{lg=3,mT=(function t(e){e=+e;function n(l){return Math.pow(l,e)}return n.exponent=t,n})(lg),yT=(function t(e){e=+e;function n(l){return 1-Math.pow(1-l,e)}return n.exponent=t,n})(lg),pT=(function t(e){e=+e;function n(l){return((l*=2)<=1?Math.pow(l,e):2-Math.pow(2-l,e))/2}return n.exponent=t,n})(lg),wN=Math.PI,vT=wN/2;E3=4/11,bT=6/11,ST=8/11,_T=3/4,xT=9/11,wT=10/11,ET=15/16,NT=21/22,CT=63/64,MT=1/E3/E3,og=1.70158,zT=(function t(e){e=+e;function n(l){return(l=+l)*l*(e*(l-1)+l)}return n.overshoot=t,n})(og),TT=(function t(e){e=+e;function n(l){return--l*l*((l+1)*e+l)+1}return n.overshoot=t,n})(og),OT=(function t(e){e=+e;function n(l){return((l*=2)<1?l*l*((e+1)*l-e):(l-=2)*l*((e+1)*l+e)+2)/2}return n.overshoot=t,n})(og),Ri=2*Math.PI,ag=1,ig=.3,AT=(function t(e,n){var l=Math.asin(1/(e=Math.max(1,e)))*(n/=Ri);function o(a){return e*ff(- --a)*Math.sin((l-a)/n)}return o.amplitude=function(a){return t(a,n*Ri)},o.period=function(a){return t(e,a)},o})(ag,ig),DT=(function t(e,n){var l=Math.asin(1/(e=Math.max(1,e)))*(n/=Ri);function o(a){return 1-e*ff(a=+a)*Math.sin((a+l)/n)}return o.amplitude=function(a){return t(a,n*Ri)},o.period=function(a){return t(e,a)},o})(ag,ig),RT=(function t(e,n){var l=Math.asin(1/(e=Math.max(1,e)))*(n/=Ri);function o(a){return((a=a*2-1)<0?e*ff(-a)*Math.sin((l-a)/n):2-e*ff(a)*Math.sin((l+a)/n))/2}return o.amplitude=function(a){return t(a,n*Ri)},o.period=function(a){return t(e,a)},o})(ag,ig)});function gf(t,e,n,l,o,a){var i=t.__transition;if(!i)t.__transition={};else if(n in i)return;CN(t,n,{name:e,index:l,group:o,on:EN,tween:NN,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:T3})}function cg(t,e){var n=Yn(t,e);if(n.state>T3)throw new Error("too late; already scheduled");return n}function ll(t,e){var n=Yn(t,e);if(n.state>df)throw new Error("too late; already running");return n}function Yn(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function CN(t,e,n){var l=t.__transition,o;l[e]=n,n.timer=tg(a,0,n.time);function a(c){n.state=M3,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var s,d,f,m;if(n.state!==M3)return u();for(s in l)if(m=l[s],m.name===n.name){if(m.state===df)return ng(i);m.state===z3?(m.state=hf,m.timer.stop(),m.on.call("interrupt",t,t.__data__,m.index,m.group),delete l[s]):+s<e&&(m.state=hf,m.timer.stop(),m.on.call("cancel",t,t.__data__,m.index,m.group),delete l[s])}if(ng(function(){n.state===df&&(n.state=z3,n.timer.restart(r,n.delay,n.time),r(c))}),n.state=rg,n.on.call("start",t,t.__data__,n.index,n.group),n.state===rg){for(n.state=df,o=new Array(f=n.tween.length),s=0,d=-1;s<f;++s)(m=n.tween[s].value.call(t,t.__data__,n.index,n.group))&&(o[++d]=m);o.length=d+1}}function r(c){for(var s=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(u),n.state=ug,1),d=-1,f=o.length;++d<f;)o[d].call(t,s);n.state===ug&&(n.on.call("end",t,t.__data__,n.index,n.group),u())}function u(){n.state=hf,n.timer.stop(),delete l[e];for(var c in l)return;delete t.__transition}}function Lu(t,e){var n=t.__transition,l,o,a=!0,i;if(n){e=e==null?null:e+"";for(i in n){if((l=n[i]).name!==e){a=!1;continue}o=l.state>rg&&l.state<ug,l.state=hf,l.timer.stop(),l.on.call(o?"interrupt":"cancel",t,t.__data__,l.index,l.group),delete n[i]}a&&delete t.__transition}}function MN(t){return this.each(function(){Lu(this,t)})}function zN(t,e){var n,l;return function(){var o=ll(this,t),a=o.tween;if(a!==n){l=n=a;for(var i=0,r=l.length;i<r;++i)if(l[i].name===e){l=l.slice(),l.splice(i,1);break}}o.tween=l}}function TN(t,e,n){var l,o;if(typeof n!="function")throw new Error;return function(){var a=ll(this,t),i=a.tween;if(i!==l){o=(l=i).slice();for(var r={name:e,value:n},u=0,c=o.length;u<c;++u)if(o[u].name===e){o[u]=r;break}u===c&&o.push(r)}a.tween=o}}function ON(t,e){var n=this._id;if(t+="",arguments.length<2){for(var l=Yn(this.node(),n).tween,o=0,a=l.length,i;o<a;++o)if((i=l[o]).name===t)return i.value;return null}return this.each((e==null?zN:TN)(n,t,e))}function sg(t,e,n){var l=t._id;return t.each(function(){var o=ll(this,l);(o.value||(o.value={}))[e]=n.apply(this,arguments)}),function(o){return Yn(o,l).value[e]}}function O3(t,e){var n;return(typeof e=="number"?Un:e instanceof El?Ru:(n=El(e))?(e=n,Ru):W1)(t,e)}function AN(t){return function(){this.removeAttribute(t)}}function DN(t){return function(){this.removeAttributeNS(t.space,t.local)}}function RN(t,e,n){var l,o=n+"",a;return function(){var i=this.getAttribute(t);return i===o?null:i===l?a:a=e(l=i,n)}}function HN(t,e,n){var l,o=n+"",a;return function(){var i=this.getAttributeNS(t.space,t.local);return i===o?null:i===l?a:a=e(l=i,n)}}function BN(t,e,n){var l,o,a;return function(){var i,r=n(this),u;return r==null?void this.removeAttribute(t):(i=this.getAttribute(t),u=r+"",i===u?null:i===l&&u===o?a:(o=u,a=e(l=i,r)))}}function UN(t,e,n){var l,o,a;return function(){var i,r=n(this),u;return r==null?void this.removeAttributeNS(t.space,t.local):(i=this.getAttributeNS(t.space,t.local),u=r+"",i===u?null:i===l&&u===o?a:(o=u,a=e(l=i,r)))}}function YN(t,e){var n=Cu(t),l=n==="transform"?y3:O3;return this.attrTween(t,typeof e=="function"?(n.local?UN:BN)(n,l,sg(this,"attr."+t,e)):e==null?(n.local?DN:AN)(n):(n.local?HN:RN)(n,l,e))}function LN(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function kN(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function XN(t,e){var n,l;function o(){var a=e.apply(this,arguments);return a!==l&&(n=(l=a)&&kN(t,a)),n}return o._value=e,o}function VN(t,e){var n,l;function o(){var a=e.apply(this,arguments);return a!==l&&(n=(l=a)&&LN(t,a)),n}return o._value=e,o}function qN(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var l=Cu(t);return this.tween(n,(l.local?XN:VN)(l,e))}function ZN(t,e){return function(){cg(this,t).delay=+e.apply(this,arguments)}}function GN(t,e){return e=+e,function(){cg(this,t).delay=e}}function jN(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?ZN:GN)(e,t)):Yn(this.node(),e).delay}function QN(t,e){return function(){ll(this,t).duration=+e.apply(this,arguments)}}function KN(t,e){return e=+e,function(){ll(this,t).duration=e}}function IN(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?QN:KN)(e,t)):Yn(this.node(),e).duration}function $N(t,e){if(typeof e!="function")throw new Error;return function(){ll(this,t).ease=e}}function JN(t){var e=this._id;return arguments.length?this.each($N(e,t)):Yn(this.node(),e).ease}function PN(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;ll(this,t).ease=n}}function FN(t){if(typeof t!="function")throw new Error;return this.each(PN(this._id,t))}function WN(t){typeof t!="function"&&(t=D1(t));for(var e=this._groups,n=e.length,l=new Array(n),o=0;o<n;++o)for(var a=e[o],i=a.length,r=l[o]=[],u,c=0;c<i;++c)(u=a[c])&&t.call(u,u.__data__,c,a)&&r.push(u);return new Cl(l,this._parents,this._name,this._id)}function eC(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,l=e.length,o=n.length,a=Math.min(l,o),i=new Array(l),r=0;r<a;++r)for(var u=e[r],c=n[r],s=u.length,d=i[r]=new Array(s),f,m=0;m<s;++m)(f=u[m]||c[m])&&(d[m]=f);for(;r<l;++r)i[r]=e[r];return new Cl(i,this._parents,this._name,this._id)}function tC(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function nC(t,e,n){var l,o,a=tC(e)?cg:ll;return function(){var i=a(this,t),r=i.on;r!==l&&(o=(l=r).copy()).on(e,n),i.on=o}}function lC(t,e){var n=this._id;return arguments.length<2?Yn(this.node(),n).on.on(t):this.each(nC(n,t,e))}function oC(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function aC(){return this.on("end.remove",oC(this._id))}function iC(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Qs(t));for(var l=this._groups,o=l.length,a=new Array(o),i=0;i<o;++i)for(var r=l[i],u=r.length,c=a[i]=new Array(u),s,d,f=0;f<u;++f)(s=r[f])&&(d=t.call(s,s.__data__,f,r))&&("__data__"in s&&(d.__data__=s.__data__),c[f]=d,gf(c[f],e,n,f,c,Yn(s,n)));return new Cl(a,this._parents,e,n)}function rC(t){var e=this._name,n=this._id;typeof t!="function"&&(t=A1(t));for(var l=this._groups,o=l.length,a=[],i=[],r=0;r<o;++r)for(var u=l[r],c=u.length,s,d=0;d<c;++d)if(s=u[d]){for(var f=t.call(s,s.__data__,d,u),m,b=Yn(s,n),y=0,S=f.length;y<S;++y)(m=f[y])&&gf(m,e,n,y,f,b);a.push(f),i.push(s)}return new Cl(a,i,e,n)}function cC(){return new uC(this._groups,this._parents)}function sC(t,e){var n,l,o;return function(){var a=Jo(this,t),i=(this.style.removeProperty(t),Jo(this,t));return a===i?null:a===n&&i===l?o:o=e(n=a,l=i)}}function A3(t){return function(){this.style.removeProperty(t)}}function fC(t,e,n){var l,o=n+"",a;return function(){var i=Jo(this,t);return i===o?null:i===l?a:a=e(l=i,n)}}function dC(t,e,n){var l,o,a;return function(){var i=Jo(this,t),r=n(this),u=r+"";return r==null&&(u=r=(this.style.removeProperty(t),Jo(this,t))),i===u?null:i===l&&u===o?a:(o=u,a=e(l=i,r))}}function hC(t,e){var n,l,o,a="style."+e,i="end."+a,r;return function(){var u=ll(this,t),c=u.on,s=u.value[a]==null?r||(r=A3(e)):void 0;(c!==n||o!==s)&&(l=(n=c).copy()).on(i,o=s),u.on=l}}function gC(t,e,n){var l=(t+="")=="transform"?m3:O3;return e==null?this.styleTween(t,sC(t,l)).on("end.style."+t,A3(t)):typeof e=="function"?this.styleTween(t,dC(t,l,sg(this,"style."+t,e))).each(hC(this._id,t)):this.styleTween(t,fC(t,l,e),n).on("end.style."+t,null)}function mC(t,e,n){return function(l){this.style.setProperty(t,e.call(this,l),n)}}function yC(t,e,n){var l,o;function a(){var i=e.apply(this,arguments);return i!==o&&(l=(o=i)&&mC(t,i,n)),l}return a._value=e,a}function pC(t,e,n){var l="style."+(t+="");if(arguments.length<2)return(l=this.tween(l))&&l._value;if(e==null)return this.tween(l,null);if(typeof e!="function")throw new Error;return this.tween(l,yC(t,e,n??""))}function vC(t){return function(){this.textContent=t}}function bC(t){return function(){var e=t(this);this.textContent=e??""}}function SC(t){return this.tween("text",typeof t=="function"?bC(sg(this,"text",t)):vC(t==null?"":t+""))}function _C(t){return function(e){this.textContent=t.call(this,e)}}function xC(t){var e,n;function l(){var o=t.apply(this,arguments);return o!==n&&(e=(n=o)&&_C(o)),e}return l._value=t,l}function wC(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,xC(t))}function EC(){for(var t=this._name,e=this._id,n=D3(),l=this._groups,o=l.length,a=0;a<o;++a)for(var i=l[a],r=i.length,u,c=0;c<r;++c)if(u=i[c]){var s=Yn(u,e);gf(u,t,n,c,i,{time:s.time+s.delay+s.duration,delay:0,duration:s.duration,ease:s.ease})}return new Cl(l,this._parents,t,n)}function NC(){var t,e,n=this,l=n._id,o=n.size();return new Promise(function(a,i){var r={value:i},u={value:function(){--o===0&&a()}};n.each(function(){var c=ll(this,l),s=c.on;s!==t&&(e=(t=s).copy(),e._.cancel.push(r),e._.interrupt.push(r),e._.end.push(u)),c.on=e}),o===0&&a()})}function Cl(t,e,n,l){this._groups=t,this._parents=e,this._name=n,this._id=l}function MC(t){return Po().transition(t)}function D3(){return++CC}function TC(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function OC(t){var e,n;t instanceof Cl?(e=t._id,t=t._name):(e=D3(),(n=zC).time=sf(),t=t==null?null:t+"");for(var l=this._groups,o=l.length,a=0;a<o;++a)for(var i=l[a],r=i.length,u,c=0;c<r;++c)(u=i[c])&&gf(u,t,e,c,i,n||TC(u,e));return new Cl(l,this._parents,t,e)}var EN,NN,T3,M3,rg,df,z3,ug,hf,uC,CC,Nl,zC,R3=wt(()=>{Mu();Gs();w3();of();I1();C3();EN=$o("start","end","cancel","interrupt"),NN=[],T3=0,M3=1,rg=2,df=3,z3=4,ug=5,hf=6;uC=Po.prototype.constructor;CC=0;Nl=Po.prototype;Cl.prototype=MC.prototype={constructor:Cl,select:iC,selectAll:rC,selectChild:Nl.selectChild,selectChildren:Nl.selectChildren,filter:WN,merge:eC,selection:cC,transition:EC,call:Nl.call,nodes:Nl.nodes,node:Nl.node,size:Nl.size,empty:Nl.empty,each:Nl.each,on:lC,attr:YN,attrTween:qN,style:gC,styleTween:pC,text:SC,textTween:wC,remove:aC,tween:ON,delay:jN,duration:IN,ease:JN,easeVarying:FN,end:NC,[Symbol.iterator]:Nl[Symbol.iterator]};zC={time:null,delay:0,duration:250,ease:N3};Po.prototype.interrupt=MN;Po.prototype.transition=OC});function AC(t,{sourceEvent:e,target:n,transform:l,dispatch:o}){Object.defineProperties(this,{type:{value:t,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:l,enumerable:!0,configurable:!0},_:{value:o}})}function Ml(t,e,n){this.k=t,this.x=e,this.y=n}function dg(t){for(;!t.__zoom;)if(!(t=t.parentNode))return Xu;return t.__zoom}function fg(t){t.stopImmediatePropagation()}function ku(t){t.preventDefault(),t.stopImmediatePropagation()}function DC(t){return(!t.ctrlKey||t.type==="wheel")&&!t.button}function RC(){var t=this;return t instanceof SVGElement?(t=t.ownerSVGElement||t,t.hasAttribute("viewBox")?(t=t.viewBox.baseVal,[[t.x,t.y],[t.x+t.width,t.y+t.height]]):[[0,0],[t.width.baseVal.value,t.height.baseVal.value]]):[[0,0],[t.clientWidth,t.clientHeight]]}function H3(){return this.__zoom||Xu}function HC(t){return-t.deltaY*(t.deltaMode===1?.05:t.deltaMode?1:.002)*(t.ctrlKey?10:1)}function BC(){return navigator.maxTouchPoints||"ontouchstart"in this}function UC(t,e,n){var l=t.invertX(e[0][0])-n[0][0],o=t.invertX(e[1][0])-n[1][0],a=t.invertY(e[0][1])-n[0][1],i=t.invertY(e[1][1])-n[1][1];return t.translate(o>l?(l+o)/2:Math.min(0,l)||Math.max(0,o),i>a?(a+i)/2:Math.min(0,a)||Math.max(0,i))}function hg(){var t=DC,e=RC,n=UC,l=HC,o=BC,a=[0,1/0],i=[[-1/0,-1/0],[1/0,1/0]],r=250,u=Ai,c=$o("start","zoom","end"),s,d,f,m=500,b=150,y=0,S=10;function h(E){E.property("__zoom",H3).on("wheel.zoom",N,{passive:!1}).on("mousedown.zoom",x).on("dblclick.zoom",T).filter(o).on("touchstart.zoom",D).on("touchmove.zoom",A).on("touchend.zoom touchcancel.zoom",O).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}h.transform=function(E,z,M,H){var R=E.selection?E.selection():E;R.property("__zoom",H3),E!==R?_(E,z,M,H):R.interrupt().each(function(){C(this,arguments).event(H).start().zoom(null,typeof z=="function"?z.apply(this,arguments):z).end()})},h.scaleBy=function(E,z,M,H){h.scaleTo(E,function(){var R=this.__zoom.k,Y=typeof z=="function"?z.apply(this,arguments):z;return R*Y},M,H)},h.scaleTo=function(E,z,M,H){h.transform(E,function(){var R=e.apply(this,arguments),Y=this.__zoom,q=M==null?g(R):typeof M=="function"?M.apply(this,arguments):M,L=Y.invert(q),I=typeof z=="function"?z.apply(this,arguments):z;return n(v(p(Y,I),q,L),R,i)},M,H)},h.translateBy=function(E,z,M,H){h.transform(E,function(){return n(this.__zoom.translate(typeof z=="function"?z.apply(this,arguments):z,typeof M=="function"?M.apply(this,arguments):M),e.apply(this,arguments),i)},null,H)},h.translateTo=function(E,z,M,H,R){h.transform(E,function(){var Y=e.apply(this,arguments),q=this.__zoom,L=H==null?g(Y):typeof H=="function"?H.apply(this,arguments):H;return n(Xu.translate(L[0],L[1]).scale(q.k).translate(typeof z=="function"?-z.apply(this,arguments):-z,typeof M=="function"?-M.apply(this,arguments):-M),Y,i)},H,R)};function p(E,z){return z=Math.max(a[0],Math.min(a[1],z)),z===E.k?E:new Ml(z,E.x,E.y)}function v(E,z,M){var H=z[0]-M[0]*E.k,R=z[1]-M[1]*E.k;return H===E.x&&R===E.y?E:new Ml(E.k,H,R)}function g(E){return[(+E[0][0]+ +E[1][0])/2,(+E[0][1]+ +E[1][1])/2]}function _(E,z,M,H){E.on("start.zoom",function(){C(this,arguments).event(H).start()}).on("interrupt.zoom end.zoom",function(){C(this,arguments).event(H).end()}).tween("zoom",function(){var R=this,Y=arguments,q=C(R,Y).event(H),L=e.apply(R,Y),I=M==null?g(L):typeof M=="function"?M.apply(R,Y):M,U=Math.max(L[1][0]-L[0][0],L[1][1]-L[0][1]),B=R.__zoom,X=typeof z=="function"?z.apply(R,Y):z,V=u(B.invert(I).concat(U/B.k),X.invert(I).concat(U/X.k));return function(j){if(j===1)j=X;else{var Z=V(j),G=U/Z[2];j=new Ml(G,I[0]-Z[0]*G,I[1]-Z[1]*G)}q.zoom(null,j)}})}function C(E,z,M){return!M&&E.__zooming||new w(E,z)}function w(E,z){this.that=E,this.args=z,this.active=0,this.sourceEvent=null,this.extent=e.apply(E,z),this.taps=0}w.prototype={event:function(E){return E&&(this.sourceEvent=E),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(E,z){return this.mouse&&E!=="mouse"&&(this.mouse[1]=z.invert(this.mouse[0])),this.touch0&&E!=="touch"&&(this.touch0[1]=z.invert(this.touch0[0])),this.touch1&&E!=="touch"&&(this.touch1[1]=z.invert(this.touch1[0])),this.that.__zoom=z,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(E){var z=kt(this.that).datum();c.call(E,this.that,new AC(E,{sourceEvent:this.sourceEvent,target:h,transform:this.that.__zoom,dispatch:c}),z)}};function N(E,...z){if(!t.apply(this,arguments))return;var M=C(this,z).event(E),H=this.__zoom,R=Math.max(a[0],Math.min(a[1],H.k*Math.pow(2,l.apply(this,arguments)))),Y=en(E);if(M.wheel)(M.mouse[0][0]!==Y[0]||M.mouse[0][1]!==Y[1])&&(M.mouse[1]=H.invert(M.mouse[0]=Y)),clearTimeout(M.wheel);else{if(H.k===R)return;M.mouse=[Y,H.invert(Y)],Lu(this),M.start()}ku(E),M.wheel=setTimeout(q,b),M.zoom("mouse",n(v(p(H,R),M.mouse[0],M.mouse[1]),M.extent,i));function q(){M.wheel=null,M.end()}}function x(E,...z){if(f||!t.apply(this,arguments))return;var M=E.currentTarget,H=C(this,z,!0).event(E),R=kt(E.view).on("mousemove.zoom",I,!0).on("mouseup.zoom",U,!0),Y=en(E,M),q=E.clientX,L=E.clientY;U1(E.view),fg(E),H.mouse=[Y,this.__zoom.invert(Y)],Lu(this),H.start();function I(B){if(ku(B),!H.moved){var X=B.clientX-q,V=B.clientY-L;H.moved=X*X+V*V>y}H.event(B).zoom("mouse",n(v(H.that.__zoom,H.mouse[0]=en(B,M),H.mouse[1]),H.extent,i))}function U(B){R.on("mousemove.zoom mouseup.zoom",null),Y1(B.view,H.moved),ku(B),H.event(B).end()}}function T(E,...z){if(t.apply(this,arguments)){var M=this.__zoom,H=en(E.changedTouches?E.changedTouches[0]:E,this),R=M.invert(H),Y=M.k*(E.shiftKey?.5:2),q=n(v(p(M,Y),H,R),e.apply(this,z),i);ku(E),r>0?kt(this).transition().duration(r).call(_,q,H,E):kt(this).call(h.transform,q,H,E)}}function D(E,...z){if(t.apply(this,arguments)){var M=E.touches,H=M.length,R=C(this,z,E.changedTouches.length===H).event(E),Y,q,L,I;for(fg(E),q=0;q<H;++q)L=M[q],I=en(L,this),I=[I,this.__zoom.invert(I),L.identifier],R.touch0?!R.touch1&&R.touch0[2]!==I[2]&&(R.touch1=I,R.taps=0):(R.touch0=I,Y=!0,R.taps=1+!!s);s&&(s=clearTimeout(s)),Y&&(R.taps<2&&(d=I[0],s=setTimeout(function(){s=null},m)),Lu(this),R.start())}}function A(E,...z){if(this.__zooming){var M=C(this,z).event(E),H=E.changedTouches,R=H.length,Y,q,L,I;for(ku(E),Y=0;Y<R;++Y)q=H[Y],L=en(q,this),M.touch0&&M.touch0[2]===q.identifier?M.touch0[0]=L:M.touch1&&M.touch1[2]===q.identifier&&(M.touch1[0]=L);if(q=M.that.__zoom,M.touch1){var U=M.touch0[0],B=M.touch0[1],X=M.touch1[0],V=M.touch1[1],j=(j=X[0]-U[0])*j+(j=X[1]-U[1])*j,Z=(Z=V[0]-B[0])*Z+(Z=V[1]-B[1])*Z;q=p(q,Math.sqrt(j/Z)),L=[(U[0]+X[0])/2,(U[1]+X[1])/2],I=[(B[0]+V[0])/2,(B[1]+V[1])/2]}else if(M.touch0)L=M.touch0[0],I=M.touch0[1];else return;M.zoom("touch",n(v(q,L,I),M.extent,i))}}function O(E,...z){if(this.__zooming){var M=C(this,z).event(E),H=E.changedTouches,R=H.length,Y,q;for(fg(E),f&&clearTimeout(f),f=setTimeout(function(){f=null},m),Y=0;Y<R;++Y)q=H[Y],M.touch0&&M.touch0[2]===q.identifier?delete M.touch0:M.touch1&&M.touch1[2]===q.identifier&&delete M.touch1;if(M.touch1&&!M.touch0&&(M.touch0=M.touch1,delete M.touch1),M.touch0)M.touch0[1]=this.__zoom.invert(M.touch0[0]);else if(M.end(),M.taps===2&&(q=en(q,this),Math.hypot(d[0]-q[0],d[1]-q[1])<S)){var L=kt(this).on("dblclick.zoom");L&&L.apply(this,arguments)}}}return h.wheelDelta=function(E){return arguments.length?(l=typeof E=="function"?E:mf(+E),h):l},h.filter=function(E){return arguments.length?(t=typeof E=="function"?E:mf(!!E),h):t},h.touchable=function(E){return arguments.length?(o=typeof E=="function"?E:mf(!!E),h):o},h.extent=function(E){return arguments.length?(e=typeof E=="function"?E:mf([[+E[0][0],+E[0][1]],[+E[1][0],+E[1][1]]]),h):e},h.scaleExtent=function(E){return arguments.length?(a[0]=+E[0],a[1]=+E[1],h):[a[0],a[1]]},h.translateExtent=function(E){return arguments.length?(i[0][0]=+E[0][0],i[1][0]=+E[1][0],i[0][1]=+E[0][1],i[1][1]=+E[1][1],h):[[i[0][0],i[0][1]],[i[1][0],i[1][1]]]},h.constrain=function(E){return arguments.length?(n=E,h):n},h.duration=function(E){return arguments.length?(r=+E,h):r},h.interpolate=function(E){return arguments.length?(u=E,h):u},h.on=function(){var E=c.on.apply(c,arguments);return E===c?h:E},h.clickDistance=function(E){return arguments.length?(y=(E=+E)*E,h):Math.sqrt(y)},h.tapDistance=function(E){return arguments.length?(S=+E,h):S},h}var mf,Xu,B3=wt(()=>{Gs();k1();of();Mu();R3();mf=t=>()=>t;Ml.prototype={constructor:Ml,scale:function(t){return t===1?this:new Ml(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new Ml(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Xu=new Ml(1,0,0);dg.prototype=Ml.prototype});function YC(t,e){let n=new Map,l=e?.nodes?new Set(e.nodes.map(o=>o.id)):null;return t.forEach(o=>{let a;if(e?.includeHiddenNodes){let{width:i,height:r}=zn(o);a=i>0&&r>0}else a=!!(o.measured.width&&o.measured.height&&!o.hidden);a&&(!l||l.has(o.id))&&n.set(o.id,o)}),n}async function W3({nodes:t,width:e,height:n,panZoom:l,minZoom:o,maxZoom:a},i){if(t.size===0)return!0;let r=YC(t,i);if(r.size===0)return!0;let u=Li(r),c=Iu(u,e,n,i?.minZoom??o,i?.maxZoom??a,i?.padding??"5%");return l.setViewport(c,{duration:i?.duration,ease:i?.ease,interpolate:i?.interpolate})}function Cg({nodeId:t,nextPosition:e,nodeLookup:n,nodeOrigin:l=[0,0],nodeExtent:o,onError:a}){let i=n.get(t),r=i.parentId?n.get(i.parentId):void 0,{x:u,y:c}=r?r.internals.positionAbsolute:{x:0,y:0},s=i.origin??l,d=i.extent||o;if(i.extent==="parent"&&!i.expandParent)if(!r)a?.("005",mn.error005());else{let{width:m,height:b}=zn(r);m&&b&&(d=[[u,c],[u+m,c+b]])}else r&&Zu(i.extent)&&(d=[[i.extent[0][0]+u,i.extent[0][1]+c],[i.extent[1][0]+u,i.extent[1][1]+c]]);let f=Zu(d)?qu(e,d,i.measured):e;return(i.measured.width===void 0||i.measured.height===void 0)&&a?.("015",mn.error015()),{position:{x:f.x-u+(i.measured.width??0)*s[0],y:f.y-c+(i.measured.height??0)*s[1]},positionAbsolute:f}}async function eS({nodesToRemove:t=[],edgesToRemove:e=[],nodes:n,edges:l,onBeforeDelete:o}){let a=new Set(t.map(b=>b.id)),i=new Map,r=new Map;for(let b of n)if(b.deletable!==!1&&(a.has(b.id)&&i.set(b.id,b),b.parentId)){let y=r.get(b.parentId)??[];y.push(b),r.set(b.parentId,y)}let u=[...i.keys()];for(let b=0;b<u.length;b++)for(let y of r.get(u[b])??[])i.has(y.id)||(i.set(y.id,y),u.push(y.id));let c=new Set(e.map(b=>b.id)),s=new Map;for(let b of l)b.deletable!==!1&&(i.has(b.source)||i.has(b.target))&&s.set(b.id,b);for(let b of l)b.deletable!==!1&&c.has(b.id)&&!s.has(b.id)&&s.set(b.id,b);let d=n.filter(b=>i.has(b.id)),f=Array.from(s.values());if(!o)return{edges:f,nodes:d};let m=await o({nodes:d,edges:f});return typeof m=="boolean"?m?{edges:f,nodes:d}:{edges:[],nodes:[]}:m}function LC(t,e,n){let{width:l,height:o}=zn(n),{x:a,y:i}=n.internals.positionAbsolute;return qu(t,[[a,i],[a+l,i+o]],e)}function Hi(t,e){if(typeof t=="number")return Math.floor(t);if(typeof t=="string"&&t.endsWith("px")){let n=parseFloat(t);if(!Number.isNaN(n))return Math.floor(n)}if(typeof t=="string"&&t.endsWith("%")){let n=parseFloat(t);if(!Number.isNaN(n))return Math.floor(e*n*.01)}return console.error(`The padding value "${t}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function kC(t,e,n){if(typeof t=="string"||typeof t=="number"){let l=Hi(t,n),o=Hi(t,e);return{top:l,right:o,bottom:l,left:o,x:o*2,y:l*2}}if(typeof t=="object"){let l=Hi(t.top??t.y??0,n),o=Hi(t.bottom??t.y??0,n),a=Hi(t.left??t.x??0,e),i=Hi(t.right??t.x??0,e);return{top:l,right:i,bottom:o,left:a,x:a+i,y:l+o}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function XC(t,e,n,l,o,a){let{x:i,y:r}=oa(t,[e,n,l]),{x:u,y:c}=oa({x:t.x+t.width,y:t.y+t.height},[e,n,l]),s=o-u,d=a-c;return{left:Math.floor(i),top:Math.floor(r),right:Math.floor(s),bottom:Math.floor(d)}}function Zu(t){return t!=null&&t!=="parent"}function zn(t){return{width:t.measured?.width??t.width??t.initialWidth??0,height:t.measured?.height??t.height??t.initialHeight??0}}function nS(t){return(t.measured?.width??t.width??t.initialWidth)!==void 0&&(t.measured?.height??t.height??t.initialHeight)!==void 0}function Og(t,e={width:0,height:0},n,l,o){let a={...t},i=l.get(n);if(i){let r=i.origin||o;a.x+=i.internals.positionAbsolute.x-(e.width??0)*r[0],a.y+=i.internals.positionAbsolute.y-(e.height??0)*r[1]}return a}function Ag(t,e){if(t.size!==e.size)return!1;for(let n of t)if(!e.has(n))return!1;return!0}function lS(){let t,e;return{promise:new Promise((n,l)=>{t=n,e=l}),resolve:t,reject:e}}function oS(t){return{...xg,...t||{}}}function aS(t,e,n){return e?n?`${t}-${e}-${n}`:`${t}-${e}`:t}function iS(t,{nodeId:e,type:n,handleId:l}){return Array.from(t.get(aS(e,n,l))?.values()??[])}function Dg(t){return t===null?null:t?"valid":"invalid"}function L3(t){return t instanceof MouseEvent||Mf(t)}function k3(t){return t instanceof WheelEvent}function Mf(t){return typeof TouchEvent<"u"&&t instanceof TouchEvent}function Bi(t){return t instanceof MouseEvent}function X3(t){if(Mf(t)){let e=t.touches[0]??t.changedTouches[0];return[e?.clientX??0,e?.clientY??0]}return[t.clientX,t.clientY]}function Vu(t,{snapGrid:e=[0,0],snapToGrid:n=!1,transform:l,containerBounds:o}){let{x:a,y:i}=Mn(t),r=la({x:a-(o?.left??0),y:i-(o?.top??0)},l),{x:u,y:c}=n?Xi(r,e):r;return{xSnapped:u,ySnapped:c,...r}}function Hg(t){let e=t.composedPath?.()?.[0]||t.target;return e?.nodeType!==1?!1:VC.includes(e.nodeName)||e.hasAttribute("contenteditable")||!!e.closest(".nokey")}function Tf({sourceX:t,sourceY:e,targetX:n,targetY:l,sourceControlX:o,sourceControlY:a,targetControlX:i,targetControlY:r}){let u=t*.125+o*.375+i*.375+n*.125,c=e*.125+a*.375+r*.375+l*.125;return[u,c,Math.abs(u-t),Math.abs(c-e)]}function yf(t,e){return t>=0?.5*t:e*25*Math.sqrt(-t)}function q3({pos:t,x1:e,y1:n,x2:l,y2:o,c:a}){switch(t){case"left":return[e-yf(e-l,a),n];case"right":return[e+yf(l-e,a),n];case"top":return[e,n-yf(n-o,a)];case"bottom":return[e,n+yf(o-n,a)]}}function Of({sourceX:t,sourceY:e,sourcePosition:n="bottom",targetX:l,targetY:o,targetPosition:a="top",curvature:i=.25}){let[r,u]=q3({pos:n,x1:t,y1:e,x2:l,y2:o,c:i}),[c,s]=q3({pos:a,x1:l,y1:o,x2:t,y2:e,c:i}),[d,f,m,b]=Tf({sourceX:t,sourceY:e,targetX:l,targetY:o,sourceControlX:r,sourceControlY:u,targetControlX:c,targetControlY:s});return[`M${t},${e} C${r},${u} ${c},${s} ${l},${o}`,d,f,m,b]}function Bg({sourceX:t,sourceY:e,targetX:n,targetY:l}){let o=Math.abs(n-t)/2,a=n<t?n+o:n-o,i=Math.abs(l-e)/2;return[a,l<e?l+i:l-i,o,i]}function rS({sourceNode:t,targetNode:e,selected:n=!1,zIndex:l=0,elevateOnSelect:o=!1,zIndexMode:a="basic"}){return a==="manual"?l:(o&&n?l+1e3:l)+Math.max(t.parentId||o&&t.selected?t.internals.z:0,e.parentId||o&&e.selected?e.internals.z:0)}function uS({sourceNode:t,targetNode:e,width:n,height:l,transform:o}){let a=Nf(vf(t),vf(e));a.x===a.x2&&(a.x2+=1),a.y===a.y2&&(a.y2+=1);let i={x:-o[0]/o[2],y:-o[1]/o[2],width:n/o[2],height:l/o[2]};return Ku(i,Cf(a))>0}function Af({sourceX:t,sourceY:e,targetX:n,targetY:l}){let[o,a,i,r]=Bg({sourceX:t,sourceY:e,targetX:n,targetY:l});return[`M ${t},${e}L ${n},${l}`,o,a,i,r]}function QC({source:t,sourcePosition:e="bottom",target:n,targetPosition:l="top",center:o,offset:a,stepPosition:i}){let r=Z3[e],u=Z3[l],c={x:t.x+r.x*a,y:t.y+r.y*a},s={x:n.x+u.x*a,y:n.y+u.y*a},d=GC({source:c,sourcePosition:e,target:s}),f=d.x!==0?"x":"y",m=d[f],b,y,S,h={x:0,y:0},p={x:0,y:0},[,,v,g]=Bg({sourceX:t.x,sourceY:t.y,targetX:n.x,targetY:n.y});if(r[f]*u[f]===-1){f==="x"?(y=o.x??c.x+(s.x-c.x)*i,S=o.y??(c.y+s.y)/2):(y=o.x??(c.x+s.x)/2,S=o.y??c.y+(s.y-c.y)*i);let N=[{x:y,y:c.y},{x:y,y:s.y}],x=[{x:c.x,y:S},{x:s.x,y:S}];r[f]===m?b=f==="x"?N:x:b=f==="x"?x:N}else{let N=[{x:c.x,y:s.y}],x=[{x:s.x,y:c.y}];if(f==="x"?b=r.x===m?x:N:b=r.y===m?N:x,e===l){let A=Math.abs(t[f]-n[f]);if(A<=a){let O=Math.min(a-1,a-A);r[f]===m?h[f]=(c[f]>t[f]?-1:1)*O:p[f]=(s[f]>n[f]?-1:1)*O}}if(e!==l){let A=f==="x"?"y":"x",O=r[f]===u[A],E=c[A]>s[A],z=c[A]<s[A];(r[f]===1&&(!O&&E||O&&z)||r[f]!==1&&(!O&&z||O&&E))&&(b=f==="x"?N:x)}let T={x:c.x+h.x,y:c.y+h.y},D={x:s.x+p.x,y:s.y+p.y};Math.max(Math.abs(T.x-b[0].x),Math.abs(D.x-b[0].x))>=Math.max(Math.abs(T.y-b[0].y),Math.abs(D.y-b[0].y))?(y=(T.x+D.x)/2,S=b[0].y):(y=b[0].x,S=(T.y+D.y)/2)}let _={x:c.x+h.x,y:c.y+h.y},C={x:s.x+p.x,y:s.y+p.y},w=[];for(let N of[t,_,...b,C,n]){let[x,T]=w.slice(-2);T&&jC(x,T,N)&&w.pop(),w.push(N)}return[w,y,S,v,g]}function KC(t,e,n,l){let o=Math.min(G3(t,e)/2,G3(e,n)/2,l),{x:a,y:i}=e;if(t.x===a&&a===n.x||t.y===i&&i===n.y)return`L${a} ${i}`;if(t.y===i){let u=t.x<n.x?-1:1,c=t.y<n.y?1:-1;return`L ${a+o*u},${i}Q ${a},${i} ${a},${i+o*c}`}let r=t.x<n.x?1:-1;return`L ${a},${i+o*(t.y<n.y?-1:1)}Q ${a},${i} ${a+o*r},${i}`}function $u({sourceX:t,sourceY:e,sourcePosition:n="bottom",targetX:l,targetY:o,targetPosition:a="top",borderRadius:i=5,centerX:r,centerY:u,offset:c=20,stepPosition:s=.5}){let[d,f,m,b,y]=QC({source:{x:t,y:e},sourcePosition:n,target:{x:l,y:o},targetPosition:a,center:{x:r,y:u},offset:c,stepPosition:s}),S=`M${d[0].x} ${d[0].y}`;for(let h=1;h<d.length-1;h++)S+=KC(d[h-1],d[h],d[h+1],i);return S+=`L${d[d.length-1].x} ${d[d.length-1].y}`,[S,f,m,b,y]}function j3(t){return t&&!!(t.internals.handleBounds||t.handles?.length)&&!!(t.measured.width||t.width||t.initialWidth)}function sS(t){let{sourceNode:e,targetNode:n}=t;if(!j3(e)||!j3(n))return null;let l=e.internals.handleBounds,o=n.internals.handleBounds,a=Q3(l?.source??[],t.sourceHandle),i=Q3(t.connectionMode==="strict"?o?.target??[]:(o?.target??[]).concat(o?.source??[]),t.targetHandle);if(!a||!i)return t.onError?.("008",mn.error008(a?"target":"source",{id:t.id,sourceHandle:t.sourceHandle,targetHandle:t.targetHandle})),null;let r=a?.position||"bottom",u=i?.position||"top",c=po(e,a,r),s=po(n,i,u);return{sourceX:c.x,sourceY:c.y,targetX:s.x,targetY:s.y,sourcePosition:r,targetPosition:u}}function po(t,e,n="left",l=!1){let o=(e?.x??0)+t.internals.positionAbsolute.x,a=(e?.y??0)+t.internals.positionAbsolute.y,{width:i,height:r}=e??zn(t);if(l)return{x:o+i/2,y:a+r/2};switch(e?.position??n){case"top":return{x:o+i/2,y:a};case"right":return{x:o+i,y:a+r/2};case"bottom":return{x:o+i/2,y:a+r};case"left":return{x:o,y:a+r/2}}}function Q3(t,e){return t&&(e?t.find(n=>n.id===e):t[0])||null}function Df(t,e){return t?typeof t=="string"?t:`${e?`${e}__`:""}${Object.keys(t).sort().map(n=>`${n}=${t[n]}`).join("&")}`:""}function fS(t,{id:e,defaultColor:n,defaultMarkerStart:l,defaultMarkerEnd:o}){let a=new Set;return t.reduce((i,r)=>([r.markerStart||l,r.markerEnd||o].forEach(u=>{if(u&&typeof u=="object"){let c=Df(u,e);a.has(c)||(i.push({id:c,color:u.color||n,...u}),a.add(c))}}),i),[]).sort((i,r)=>i.id.localeCompare(r.id))}function gS(t,e){let n={...t};for(let l in e)e[l]!==void 0&&(n[l]=e[l]);return n}function mS(t,e,n=aa){let l=xf(t,e),o=Zu(t.extent)?t.extent:n;return qu(l,o,zn(t))}function JC(t,e){if(!t.handles)return t.measured?e?.internals.handleBounds:void 0;let n=[],l=[];for(let o of t.handles){let a={id:o.id,width:o.width??1,height:o.height??1,nodeId:t.id,x:o.x,y:o.y,position:o.position,type:o.type};o.type==="source"?n.push(a):o.type==="target"&&l.push(a)}return{source:n,target:l}}function Ug(t){return t==="manual"}function Rf(t,e,n,l={}){let o=gS(hS,l),a={i:0},i=new Map(e),r=!!l.defaults?.parentId||t.some(S=>!!S.parentId),u=o?.elevateNodesOnSelect&&!Ug(o.zIndexMode)?dS:0,c=new Set,s=new Map,d=t.length>0,f=!1,m=new Set;function b(S){if(m.has(S.id)){let h=e.get(S.id);h&&Object.assign(h,S)}else m.add(S.id),e.set(S.id,S)}e.clear(),n.clear();let y={nodeLookup:e,parentLookup:n,options:l,rootParentIndex:a,processedNodes:c,deferredChildNodes:s,updateNode:b};for(let S of t){let h=i.get(S.id);o.checkEquality&&S===h?.internals.userNode?e.set(S.id,h):(h={...o.defaults,...S,measured:{width:S.measured?.width,height:S.measured?.height},internals:{positionAbsolute:mS(S,o.nodeOrigin,o.nodeExtent),handleBounds:JC(S,h),z:vS(S,u,o.zIndexMode),userNode:S,isParent:!1}},b(h)),(h.measured===void 0||h.measured.width===void 0||h.measured.height===void 0)&&!h.hidden&&(d=!1),r&&yS(h,y),f||(f=S.selected??!1)}for(let S of i.keys()){let h=e.get(S);h?h.internals.isParent&&!n.has(S)&&b({...h,internals:{...h.internals,isParent:!1}}):m.add(S)}return{nodesInitialized:d,hasSelectedNodes:f,updatedNodes:m}}function yS(t,e){let{nodeLookup:n,parentLookup:l,options:o,rootParentIndex:a,processedNodes:i,deferredChildNodes:r,updateNode:u}=e;if(t.parentId&&!i.has(t.parentId)){let s=r.get(t.parentId)??[];s.push(t),r.set(t.parentId,s);return}t.parentId&&pS(t,n,l,o,a,u),i.add(t.id);let c=r.get(t.id);c&&(r.delete(t.id),c.forEach(s=>yS(s,e)))}function PC(t,e,n,l){if(!t.parentId)return;let o=e.get(t.parentId);o?o.set(t.id,t):e.set(t.parentId,new Map([[t.id,t]])),n.internals.isParent||l({...n,internals:{...n.internals,isParent:!0}})}function pS(t,e,n,l,o,a=i=>{e.set(i.id,i)}){let i=gS(hS,l),{zIndexMode:r}=i,u=t.parentId,c=e.get(u);if(!c){console.warn(`Parent node ${u} not found.`);return}o&&!c.parentId&&c.internals.rootParentIndex===void 0&&r==="auto"&&(c.internals.rootParentIndex=++o.i,c.internals.z=c.internals.z+o.i*IC),o&&c.internals.rootParentIndex!==void 0&&(o.i=c.internals.rootParentIndex),PC(FC(t,c,{nodeLookup:e,options:i,updateNode:a}),n,c,a)}function FC(t,e,n){let{elevateNodesOnSelect:l,nodeOrigin:o,nodeExtent:a,zIndexMode:i}=n.options,{x:r,y:u,z:c}=WC(t,e,o,a,l&&!Ug(i)?dS:0,i),{positionAbsolute:s}=t.internals,d=r!==s.x||u!==s.y;if(d||c!==t.internals.z){let f={...t,internals:{...t.internals,positionAbsolute:d?{x:r,y:u}:s,z:c}};return n.updateNode(f),f}return t}function vS(t,e,n){let l=Ln(t.zIndex)?t.zIndex:0;return Ug(n)?l:l+(t.selected?e:0)}function WC(t,e,n,l,o,a){let{x:i,y:r}=e.internals.positionAbsolute,u=zn(t),c=xf(t,n),s=Zu(t.extent)?qu(c,t.extent,u):c,d=qu({x:i+s.x,y:r+s.y},l,u);t.extent==="parent"&&(d=LC(d,u,e));let f=vS(t,o,a),m=e.internals.z??0;return{x:d.x,y:d.y,z:m>=f?m+1:f}}function Hf(t,e,n,l=[0,0]){let o=[],a=new Map;for(let i of t){let r=e.get(i.parentId);if(!r)continue;let u=a.get(i.parentId)?.expandedRect??ki(r),c=Mg(u,i.rect);a.set(i.parentId,{expandedRect:c,parent:r})}return a.size>0&&a.forEach(({expandedRect:i,parent:r},u)=>{let c=r.internals.positionAbsolute,s=zn(r),d=r.origin??l,f=i.x<c.x?Math.round(Math.abs(c.x-i.x)):0,m=i.y<c.y?Math.round(Math.abs(c.y-i.y)):0,b=Math.max(s.width,Math.round(i.width)),y=Math.max(s.height,Math.round(i.height)),S=(b-s.width)*d[0],h=(y-s.height)*d[1];(f>0||m>0||S||h)&&(o.push(bf(u,{x:r.position.x-f+S,y:r.position.y-m+h})),n.get(u)?.forEach(p=>{t.some(v=>v.id===p.id)||o.push(bf(p.id,{x:p.position.x+f,y:p.position.y+m}))})),(s.width<i.width||s.height<i.height||f||m)&&o.push({id:u,type:"dimensions",setAttributes:!0,dimensions:{width:b+(f?d[0]*f-S:0),height:y+(m?d[1]*m-h:0)}})}),o}function bS(t,e,n,l,o,a,i){let r=new Set,u=S=>{e.set(S.id,S),r.add(S.id)},c=l?.querySelector(".xyflow__viewport"),s=!1;if(!c)return{changes:[],updatedInternals:s,updatedNodes:r};let d=[],f=window.getComputedStyle(c),{m22:m}=new window.DOMMatrixReadOnly(f.transform),b=[],y=[];for(let S of t.values()){let h=e.get(S.id);if(!h)continue;if(h.hidden){u({...h,internals:{...h.internals,handleBounds:void 0}}),s=!0;continue}let p=zf(S.nodeElement),v=h.measured.width!==p.width||h.measured.height!==p.height;if(p.width&&p.height&&(v||!h.internals.handleBounds||S.force)){let g=S.nodeElement.getBoundingClientRect(),_={...h,measured:p};u({..._,internals:{...h.internals,positionAbsolute:h.parentId?h.internals.positionAbsolute:mS(_,o,a),handleBounds:{source:V3("source",S.nodeElement,g,m,h.id),target:V3("target",S.nodeElement,g,m,h.id)}}}),s=!0,v&&(d.push(N8(h.id,p)),h.expandParent&&h.parentId&&y.push(h.id))}}if(s){let S={nodeOrigin:o,nodeExtent:a,zIndexMode:i};for(let h of n.values())for(let p of h.keys()){let v=e.get(p);v&&pS(v,e,n,S,void 0,g=>u(g))}}for(let S of y){let h=e.get(S);b.push({id:S,parentId:h.parentId,rect:ki(h,o)})}if(b.length>0){let S=Hf(b,e,n,o);d.push(...S)}return{changes:d,updatedInternals:s,updatedNodes:r}}async function SS({delta:t,panZoom:e,transform:n,translateExtent:l,width:o,height:a}){if(!e||!t.x&&!t.y)return!1;let i=await e.setViewportConstrained({x:n[0]+t.x,y:n[1]+t.y,zoom:n[2]},[[0,0],[o,a]],l);return!!i&&(i.x!==n[0]||i.y!==n[1]||i.k!==n[2])}function K3(t,e,n,l,o,a,i){let r=o,u=l.get(r);(!u||!i.has(r))&&(u=new Map(u),i.add(r),l.set(r,u)),u.set(n,e),r=`${o}-${t}`;let c=l.get(r);if((!c||!i.has(r))&&(c=new Map(c),i.add(r),l.set(r,c)),c.set(n,e),a){r=`${o}-${t}-${a}`;let s=l.get(r);(!s||!i.has(r))&&(s=new Map(s),i.add(r),l.set(r,s)),s.set(n,e)}}function I3(t,e,n,l,o,a){let i=[l,`${l}-${t}`];o&&i.push(`${l}-${t}-${o}`);for(let r of i){let u=n.get(r);u&&(a.has(r)||(u=new Map(u),n.set(r,u),a.add(r)),u.delete(e),u.size===0&&n.delete(r))}}function gg(t,e,n,l){let{source:o,target:a,sourceHandle:i=null,targetHandle:r=null}=e,u={edgeId:e.id,source:o,target:a,sourceHandle:i,targetHandle:r},c=`${o}-${i}--${a}-${r}`,s=`${a}-${r}--${o}-${i}`;n==="add"?(K3("source",u,s,t,o,i,l),K3("target",u,c,t,a,r,l)):(I3("source",s,t,o,i,l),I3("target",c,t,a,r,l))}function Yg(t,e,n){let l=new Map(e),o=new Set,a=new Set,i=[];e.clear();for(let r of n){let u=l.get(r.id);if(u===r){e.set(r.id,r);continue}(!u||u.source!==r.source||u.target!==r.target||u.sourceHandle!=r.sourceHandle||u.targetHandle!=r.targetHandle)&&(u&&gg(t,u,"remove",a),i.push(r)),e.set(r.id,r),o.add(r.id)}for(let r of l.values())e.has(r.id)||(gg(t,r,"remove",a),o.add(r.id));for(let r of i)gg(t,r,"add",a);return{updatedEdges:o}}function _S(t,e,n,l,o){let a=e.get(t);if(!a){console.warn(`changeParent: Node "${t}" does not exists`);return}if(n===t)return;let i=a.internals.positionAbsolute,r=a.origin??l,u=zn(a),c={x:r[0]*u.width,y:r[1]*u.height};if(n===null){o({nodeId:t,parentId:n,x:i.x+c.x,y:i.y+c.y});return}let s=e.get(n);if(!s){console.warn(`changeParent: Parent node "${n}" does not exists`);return}let d=s.internals.positionAbsolute;o({nodeId:t,parentId:n,x:i.x+c.x-d.x,y:i.y+c.y-d.y})}function xS(t,e){if(!t.parentId)return!1;let n=e.get(t.parentId);return n?n.selected?!0:xS(n,e):!1}function $3(t,e,n){let l=t;do{if(l?.matches?.(e))return!0;if(l===n)return!1;l=l?.parentElement}while(l);return!1}function e8(t,e,n,l,o){let a=new Map;for(let[i,r]of t)if((o?r.id===l:r.selected||r.id===l)&&(o||!r.parentId||!xS(r,t))&&(r.draggable||e&&typeof r.draggable>"u")){let u=t.get(i);u&&a.set(i,{id:i,position:u.position||{x:0,y:0},distance:{x:n.x-u.internals.positionAbsolute.x,y:n.y-u.internals.positionAbsolute.y},extent:u.extent,parentId:u.parentId,origin:u.origin,expandParent:u.expandParent,internals:{positionAbsolute:u.internals.positionAbsolute||{x:0,y:0}},measured:{width:u.measured.width??0,height:u.measured.height??0}})}return a}function mg({nodeId:t,dragItems:e,nodeLookup:n,dragging:l=!0}){let o=[];for(let[i,r]of e){let u=n.get(i)?.internals.userNode;u&&o.push({...u,position:r.position,dragging:l})}if(!t)return[o[0],o];let a=n.get(t)?.internals.userNode;return[a?{...a,position:e.get(t)?.position||a.position,dragging:l}:o[0],o]}function t8({dragItems:t,snapGrid:e,x:n,y:l}){let o=t.values().next().value;if(!o)return null;let a={x:n-o.distance.x,y:l-o.distance.y},i=Xi(a,e);return{x:i.x-a.x,y:i.y-a.y}}function wS({onNodeMouseDown:t,getStoreItems:e,onDragStart:n,onDrag:l,onDragStop:o}){let a={x:null,y:null},i=0,r=new Map,u=!1,c={x:0,y:0},s={x:0,y:0},d=null,f=!1,m=null,b=!1,y=!1,S=null,h,p,v,g,_;function C(O){let E=O.view??window,z=M=>{M.preventDefault(),M.stopImmediatePropagation()};E.addEventListener("click",z,{capture:!0}),setTimeout(()=>E.removeEventListener("click",z,{capture:!0}),0)}function w({x:O,y:E}){let{nodeLookup:z,nodeExtent:M,snapGrid:H,snapToGrid:R,nodeOrigin:Y,onNodeDrag:q,onSelectionDrag:L,onError:I,updateNodePositions:U}=e();a={x:O,y:E};let B=!1,X=r.size>1,V=X&&M?bg(Li(r)):null,j=X&&R?t8({dragItems:r,snapGrid:H,x:O,y:E}):null;for(let[Z,G]of r){if(!z.has(Z))continue;let $={x:O-G.distance.x,y:E-G.distance.y};R&&($=j?{x:Math.round($.x+j.x),y:Math.round($.y+j.y)}:Xi($,H));let J=null;if(X&&M&&!G.extent&&V){let{positionAbsolute:W}=G.internals,ee=W.x-V.x+M[0][0],le=W.x+G.measured.width-V.x2+M[1][0],ae=W.y-V.y+M[0][1],oe=W.y+G.measured.height-V.y2+M[1][1];J=[[ee,ae],[le,oe]]}let{position:P,positionAbsolute:ne}=Cg({nodeId:Z,nextPosition:$,nodeLookup:z,nodeExtent:J||M,nodeOrigin:Y,onError:I});B=B||G.position.x!==P.x||G.position.y!==P.y,G.position=P,G.internals.positionAbsolute=ne}if(y=y||B,!!B&&(U(r,!0),S&&(l||q||!g&&L))){let[Z,G]=mg({nodeId:g,dragItems:r,nodeLookup:z});l?.(S,r,Z,G),q?.(S,Z,G),g||L?.(S,G)}}async function N(){if(!d)return;let{transform:O,panBy:E,autoPanSpeed:z,autoPanOnNodeDrag:M}=e();if(!M){u=!1,cancelAnimationFrame(i);return}let[H,R]=Ef(c,d,z);(H!==0||R!==0)&&(a.x=(a.x??0)-H/O[2],a.y=(a.y??0)-R/O[2],await E({x:H,y:R})&&w(a)),i=requestAnimationFrame(()=>{N()})}function x(O){let{nodeLookup:E,multiSelectionActive:z,nodesDraggable:M,transform:H,snapGrid:R,snapToGrid:Y,selectNodesOnDrag:q,onNodeDragStart:L,onSelectionDragStart:I,unselectNodesAndEdges:U}=e();f=!0;let B=!!g&&!z&&!E.get(g)?.selected;(!q||!v)&&!z&&g&&(E.get(g)?.selected||U()),v&&q&&g&&t?.(g);let X=Vu(O.sourceEvent,{transform:H,snapGrid:R,snapToGrid:Y,containerBounds:d});if(a=X,r=e8(E,M,X,g,B),r.size>0&&(n||L||!g&&I)){let[V,j]=mg({nodeId:g,dragItems:r,nodeLookup:E});n?.(O.sourceEvent,r,V,j),L?.(O.sourceEvent,V,j),g||I?.(O.sourceEvent,j)}}let T=L1().clickDistance(1/0).on("start",O=>{let{domNode:E,nodeDragThreshold:z,transform:M,snapGrid:H,snapToGrid:R}=e();d=E?.getBoundingClientRect()||null,f=!1,u=!1,b=!1,y=!1,S=O.sourceEvent,z===0&&x(O),a=Vu(O.sourceEvent,{transform:M,snapGrid:H,snapToGrid:R,containerBounds:d}),c=Mn(O.sourceEvent,d),s=c}).on("drag",O=>{let{autoPanOnNodeDrag:E,transform:z,snapGrid:M,snapToGrid:H,nodeDragThreshold:R,nodeLookup:Y}=e();S=O.sourceEvent;let q=Vu(S,{transform:z,snapGrid:M,snapToGrid:H,containerBounds:d});if((Mf(S)&&S.type==="touchmove"&&S.touches.length>1||g&&!Y.has(g))&&(b=!0),!b){if(!u&&E&&f&&(u=!0,N()),!f){let L=Mn(O.sourceEvent,d),I=L.x-s.x,U=L.y-s.y;Math.hypot(I,U)>R&&x(O)}(a.x!==q.xSnapped||a.y!==q.ySnapped)&&r&&f&&(c=Mn(S,d),w(q))}}).on("end",O=>{if((!_?.contains(O.sourceEvent.target)||y)&&C(O.sourceEvent),!f||b){b&&r.size>0&&e().updateNodePositions(r,!1);return}if(cancelAnimationFrame(i),r.size>0){let{nodeLookup:E,updateNodePositions:z,onNodeDragStop:M,onSelectionDragStop:H}=e();if(y&&(z(r,!1),y=!1),o||M||!g&&H){let[R,Y]=mg({nodeId:g,dragItems:r,nodeLookup:E,dragging:!1});o?.(O.sourceEvent,r,R,Y),M?.(O.sourceEvent,R,Y),g||H?.(O.sourceEvent,Y)}}}).filter(O=>{let E=O.target,z=_;return z?!O.button&&(!h||!$3(E,`.${h}`,z))&&(!p||$3(E,p,z)):!1});function D(O){h=O.noDragClassName,p=O.handleSelector,v=O.isSelectable,g=O.nodeId,O.domNode!==_&&(_=O.domNode,m?.on(".drag",null),m=kt(_),m.call(T))}function A(){m?.on(".drag",null),m=null,_=void 0}return{update:D,destroy:A}}function n8(t,e,n){let l=[],o={x:t.x-n,y:t.y-n,width:n*2,height:n*2};for(let a of e.values())Ku(o,ki(a))>0&&l.push(a);return l}function o8(t,e,n,l){let o=[],a=1/0,i=n8(t,n,e+l8);for(let r of i){let u=[...r.internals.handleBounds?.source??[],...r.internals.handleBounds?.target??[]];for(let c of u){if(l.nodeId===c.nodeId&&l.type===c.type&&l.id===c.id)continue;let{x:s,y:d}=po(r,c,c.position,!0),f=Math.sqrt(Math.pow(s-t.x,2)+Math.pow(d-t.y,2));f>e||(f<a?(o=[{...c,x:s,y:d}],a=f):f===a&&o.push({...c,x:s,y:d}))}}if(!o.length)return null;if(o.length>1){let r=l.type==="source"?"target":"source";return o.find(u=>u.type===r)??o[0]}return o[0]}function ES(t,e,n,l,o,a=!1){let i=l.get(t);if(!i)return null;let r=o==="strict"?i.internals.handleBounds?.[e]:[...i.internals.handleBounds?.source??[],...i.internals.handleBounds?.target??[]],u=(n?r?.find(c=>c.id===n):r?.[0])??null;return u&&a?{...u,...po(i,u,u.position,!0)}:u}function NS(t,e){return t||(e?.classList.contains("target")?"target":e?.classList.contains("source")?"source":null)}function a8(t,e){let n=null;return e?n=!0:t&&!e&&(n=!1),n}function i8(t,{connectionMode:e,connectionRadius:n,handleId:l,nodeId:o,edgeUpdaterType:a,isTarget:i,domNode:r,nodeLookup:u,lib:c,autoPanOnConnect:s,flowId:d,panBy:f,cancelConnection:m,onConnectStart:b,onConnect:y,onConnectEnd:S,isValidConnection:h=CS,onReconnectEnd:p,updateConnection:v,getTransform:g,getFromHandle:_,autoPanSpeed:C,dragThreshold:w=1,handleDomNode:N}){let x=Rg(t.target),T=0,D,{x:A,y:O}=Mn(t),E=NS(a,N),z=r?.getBoundingClientRect(),M=!1;if(!z||!E)return;let H=ES(o,E,l,u,e);if(!H)return;let R=Mn(t,z),Y=!1,q=null,L=!1,I=null;function U(){if(!s||!z)return;let[$,J]=Ef(R,z,C);f({x:$,y:J}),T=requestAnimationFrame(U)}let B={...H,nodeId:o,type:E,position:H.position},X=u.get(o),V={inProgress:!0,isValid:null,from:po(X,B,"left",!0),fromHandle:B,fromPosition:B.position,fromNode:X,to:R,toHandle:null,toPosition:U3[B.position],toNode:null,pointer:R};function j(){M=!0,v(V),b?.(t,{nodeId:o,handleId:l,handleType:E})}w===0&&j();function Z($){if(!M){let{x:le,y:ae}=Mn($),oe=le-A,ie=ae-O;if(!(oe*oe+ie*ie>w*w))return;j()}if(!_()||!B){G($);return}let J=g();R=Mn($,z),D=o8(la(R,J,!1,[1,1]),n,u,B),Y||(U(),Y=!0);let P=MS($,{handle:D,connectionMode:e,fromNodeId:o,fromHandleId:l,fromType:i?"target":"source",isValidConnection:h,doc:x,lib:c,flowId:d,nodeLookup:u});I=P.handleDomNode,q=P.connection,L=a8(!!D,P.isValid);let ne=u.get(o),W=ne?po(ne,B,"left",!0):V.from,ee={...V,from:W,isValid:L,to:P.toHandle&&L?oa({x:P.toHandle.x,y:P.toHandle.y},J):R,toHandle:P.toHandle,toPosition:L&&P.toHandle?P.toHandle.position:U3[B.position],toNode:P.toHandle?u.get(P.toHandle.nodeId):null,pointer:R};v(ee),V=ee}function G($){if(!("touches"in $&&$.touches.length>0)){if(M){(D||I)&&q&&L&&y?.(q);let{inProgress:J,...P}=V,ne={...P,to:la(V.to,g()),toPosition:V.toHandle?V.toPosition:null};S?.($,ne),a&&p?.($,ne)}m(),cancelAnimationFrame(T),Y=!1,L=!1,q=null,I=null,x.removeEventListener("mousemove",Z),x.removeEventListener("mouseup",G),x.removeEventListener("touchmove",Z),x.removeEventListener("touchend",G)}}x.addEventListener("mousemove",Z),x.addEventListener("mouseup",G),x.addEventListener("touchmove",Z),x.addEventListener("touchend",G)}function MS(t,{handle:e,connectionMode:n,fromNodeId:l,fromHandleId:o,fromType:a,doc:i,lib:r,flowId:u,isValidConnection:c=CS,nodeLookup:s}){let d=a==="target",f=e?i.querySelector(`.${r}-flow__handle[data-id="${u}-${e?.nodeId}-${e?.id}-${e?.type}"]`):null,{x:m,y:b}=Mn(t),y=i.elementFromPoint(m,b),S=y?.classList.contains(`${r}-flow__handle`)?y:f,h={handleDomNode:S,isValid:!1,connection:null,toHandle:null};if(S){let p=NS(void 0,S),v=S.getAttribute("data-nodeid"),g=S.getAttribute("data-handleid"),_=S.classList.contains("connectable"),C=S.classList.contains("connectableend");if(!v||!p)return h;let w={source:d?v:l,sourceHandle:d?g:o,target:d?l:v,targetHandle:d?o:g};h.connection=w,h.isValid=_&&C&&(n==="strict"?d&&p==="source"||!d&&p==="target":v!==l||g!==o)&&c(w),h.toHandle=ES(v,p,g,s,n,!0)}return h}function zS({domNode:t,panZoom:e,getTransform:n,getViewScale:l}){let o=kt(t);function a({translateExtent:r,width:u,height:c,zoomStep:s=1,pannable:d=!0,zoomable:f=!0,inversePan:m=!1}){let b=v=>{let g=v.sourceEvent;if(!k3(g)||!e)return;let _=n(),C=g.ctrlKey&&Vi()?10:1,w=-g.deltaY*(g.deltaMode===1?.05:g.deltaMode?1:.002)*s,N=_[2]*Math.pow(2,w*C);e.scaleTo(N)},y=[0,0],S=v=>{let g=v.sourceEvent;L3(g)&&(g.type==="mousedown"||g.type==="touchstart")&&(y=X3(g))},h=v=>{let g=n(),_=v.sourceEvent;if(!L3(_)||k3(_)||!e)return;let C=X3(_),w=[C[0]-y[0],C[1]-y[1]];y=C;let N=l()*Math.max(g[2],Math.log(g[2]))*(m?-1:1),x={x:g[0]-w[0]*N,y:g[1]-w[1]*N},T=[[0,0],[u,c]];e.setViewportConstrained({x:x.x,y:x.y,zoom:g[2]},T,r)},p=hg().on("start",S).on("zoom",d?h:null).on("zoom.wheel",f?b:null);o.call(p,{})}function i(){o.on("zoom",null)}return{update:a,destroy:i,pointer:en}}function c8({zoomPanValues:t,noWheelClassName:e,d3Selection:n,d3Zoom:l,panOnScrollMode:o,panOnScrollSpeed:a,zoomOnPinch:i,onPanZoomStart:r,onPanZoom:u,onPanZoomEnd:c}){return s=>{if(yo(s,e))return s.ctrlKey&&s.preventDefault(),!1;s.preventDefault(),s.stopImmediatePropagation();let d=n.property("__zoom").k||1;if(s.ctrlKey&&i){let S=en(s),h=OS(s),p=d*Math.pow(2,h);l.scaleTo(n,p,S,s);return}let f=s.deltaMode===1?20:1,m=o==="vertical"?0:s.deltaX*f,b=o==="horizontal"?0:s.deltaY*f;!Vi()&&s.shiftKey&&o!=="vertical"&&(m=s.deltaY*f,b=0),l.translateBy(n,-(m/d)*a,-(b/d)*a,{internal:!0});let y=Uf(n.property("__zoom"));clearTimeout(t.panScrollTimeout),t.isPanScrolling?u?.(s,y):(t.isPanScrolling=!0,r?.(s,y)),t.panScrollTimeout=setTimeout(()=>{c?.(s,y),t.isPanScrolling=!1},150)}}function s8({noWheelClassName:t,preventScrolling:e,d3ZoomHandler:n}){return function(l,o){let a=l.type==="wheel",i=!e&&a&&!l.ctrlKey,r=yo(l,t);if(l.ctrlKey&&a&&r&&l.preventDefault(),i||r)return null;l.preventDefault(),n.call(this,l,o)}}function AS(t,e,n){let l=t.pointerDrag;!l||l.moveStarted||(l.moveStarted=!0,n?.(e,t.prevViewport))}function DS(t,e,n,l){let o=t.pointerDrag;o&&(AS(t,e,l),o.dragging=!0,o.isTouch||n(!0))}function f8(t){return t?.type==="mousemove"||t?.type==="touchmove"}function d8(t,e){return"touches"in t?Array.from(t.touches).find(n=>n.identifier===e)??null:t}function h8({zoomPanValues:t,paneDragThreshold:e,onDraggingChange:n,onPanZoomStart:l}){return o=>{let a=o.sourceEvent;if(!a||a.internal)return;let i=Uf(o.transform);t.mouseButton="button"in a?a.button:0,t.isZoomingOrPanning=!0,t.prevViewport=i,t.pointerDrag=null;let r=a.type==="touchstart";if(a.type==="mousedown"||r){let u=r?a.touches[0]:null,{clientX:c,clientY:s}=u??a;t.pointerDrag={isTouch:r,touchId:u?.identifier??null,startX:c,startY:s,startTransform:o.transform,thresholdCrossed:!1,lastMove:null,moveStarted:!1,dragging:!1},e===0&&DS(t,a,n,l);return}l?.(a,i)}}function g8({zoomPanValues:t,d3Selection:e,paneDragThreshold:n,onDraggingChange:l,onTransformChange:o,onPanZoomStart:a,onPanZoom:i}){return r=>{let u=r.sourceEvent,c=t.pointerDrag;if(c){let s=f8(u)&&u!==c.lastMove;if(s&&(c.lastMove=u),s&&!c.thresholdCrossed){let d=d8(u,c.touchId),f="touches"in u&&u.touches.length>1;if(!d||f)c.thresholdCrossed=!0;else{let m=d.clientX-c.startX,b=d.clientY-c.startY;c.thresholdCrossed=m*m+b*b>n*n}}if(!c.dragging)if(!s)c.startTransform=r.transform,u?.internal||AS(t,u,a);else if(c.thresholdCrossed)DS(t,u,l,a);else{e.property("__zoom",c.startTransform);return}}u?.sync||o([r.transform.x,r.transform.y,r.transform.k]),i&&!u?.internal&&(!c||c.moveStarted)&&i?.(r.sourceEvent,Uf(r.transform))}}function m8({zoomPanValues:t,panOnDrag:e,panOnScroll:n,onDraggingChange:l,onPanZoomEnd:o,onPaneContextMenu:a}){return i=>{if(i.sourceEvent?.internal)return;t.isZoomingOrPanning=!1;let r=t.pointerDrag;if(t.pointerDrag=null,a&&r8(e,t.mouseButton??0)&&!r?.thresholdCrossed&&i.sourceEvent&&a(i.sourceEvent),!(r&&!r.moveStarted)&&(l(!1),o)){let u=Uf(i.transform);t.prevViewport=u,clearTimeout(t.timerId),t.timerId=setTimeout(()=>{o?.(i.sourceEvent,u)},n?150:0)}}}function y8({panActivationKeyPressed:t,zoomActivationKeyPressed:e,zoomOnScroll:n,zoomOnPinch:l,panOnDrag:o,panOnScroll:a,zoomOnDoubleClick:i,userSelectionActive:r,noWheelClassName:u,noPanClassName:c,lib:s,connectionInProgress:d}){return f=>{let m=e||n,b=l&&f.ctrlKey,y=f.type==="wheel";if((o===!0||Array.isArray(o)&&o.includes(1))&&Bi(f)&&f.button===1&&f.type==="mousedown"&&(yo(f,`${s}-flow__node`)||yo(f,`${s}-flow__edge`)||yo(f,`${s}-flow__selection`)||yo(f,`${s}-flow__nodesselection`)))return!0;if(!o&&!m&&!a&&!i&&!l||r||d&&!y||yo(f,u)&&y||yo(f,c)&&(!y||a&&y&&!e)||!l&&f.ctrlKey&&y)return!1;if(!l&&Mf(f)&&f.type==="touchstart"&&f.touches.length>1)return f.preventDefault(),!1;if(!m&&!a&&!b&&y||!o&&(f.type==="mousedown"||f.type==="touchstart")||Array.isArray(o)&&Bi(f)&&f.type==="mousedown"&&!o.includes(f.button))return!1;let S=Bi(f)?f.button:0,h=Array.isArray(o)&&o.includes(S)||S<=1;return(!f.ctrlKey||y||t)&&h}}function RS({domNode:t,minZoom:e,maxZoom:n,translateExtent:l,viewport:o,onPanZoom:a,onPanZoomStart:i,onPanZoomEnd:r,onDraggingChange:u}){let c={isZoomingOrPanning:!1,prevViewport:{x:0,y:0,zoom:0},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1,pointerDrag:null},s=t.getBoundingClientRect(),d=[[0,0],[s.width,s.height]],f=typeof ResizeObserver<"u"?new ResizeObserver(A=>{let O=A[0];O?.contentRect&&(d=[[0,0],[O.contentRect.width,O.contentRect.height]])}):null;f?.observe(t);let m=hg().extent(()=>d).scaleExtent([e,n]).translateExtent(l),b=kt(t).call(m);g({x:o.x,y:o.y,zoom:Ui(o.zoom,e,n)},[[0,0],[s.width,s.height]],l);let y=b.on("wheel.zoom"),S=b.on("dblclick.zoom");m.wheelDelta(OS);async function h(A,O){return b?new Promise(E=>{m?.interpolate(O?.interpolate==="linear"?Oi:Ai).transform(pg(b,O?.duration,O?.ease,E),A)}):!1}function p({noWheelClassName:A,noPanClassName:O,onPaneContextMenu:E,userSelectionActive:z,panOnScroll:M,panOnDrag:H,panOnScrollMode:R,panOnScrollSpeed:Y,preventScrolling:q,zoomOnPinch:L,zoomOnScroll:I,zoomOnDoubleClick:U,panActivationKeyPressed:B=!1,zoomActivationKeyPressed:X,lib:V,onTransformChange:j,connectionInProgress:Z,paneDragThreshold:G}){z&&!c.isZoomingOrPanning&&m.on("zoom",null);let $=M&&!X&&!z,J=Ln(G)&&G>0?G:0;m.clickDistance(J);let P=$?c8({zoomPanValues:c,noWheelClassName:A,d3Selection:b,d3Zoom:m,panOnScrollMode:R,panOnScrollSpeed:Y,zoomOnPinch:L,onPanZoomStart:i,onPanZoom:a,onPanZoomEnd:r}):s8({noWheelClassName:A,preventScrolling:q,d3ZoomHandler:y});b.on("wheel.zoom",P,{passive:!1});let ne=h8({zoomPanValues:c,paneDragThreshold:J,onDraggingChange:u,onPanZoomStart:i});m.on("start",ne);let W=g8({zoomPanValues:c,d3Selection:b,paneDragThreshold:J,onPanZoomStart:i,onPanZoom:a,onDraggingChange:u,onTransformChange:j});m.on("zoom",W);let ee=m8({zoomPanValues:c,panOnDrag:H,panOnScroll:M,onPaneContextMenu:E,onPanZoomEnd:r,onDraggingChange:u});m.on("end",ee);let le=y8({panActivationKeyPressed:B,zoomActivationKeyPressed:X,panOnDrag:H,zoomOnScroll:I,panOnScroll:M,zoomOnDoubleClick:U,zoomOnPinch:L,userSelectionActive:z,noPanClassName:O,noWheelClassName:A,lib:V,connectionInProgress:Z});m.filter(le),U?b.on("dblclick.zoom",S):b.on("dblclick.zoom",null)}function v(){m.on("zoom",null),f?.disconnect()}async function g(A,O,E){let z=yg(A),M=m?.constrain()(z,O,E);return M&&await h(M),M}async function _(A,O){return h(yg(A),O)}function C(A){if(b){let O=yg(A),E=b.property("__zoom");(E.k!==A.zoom||E.x!==A.x||E.y!==A.y)&&m?.transform(b,O,null,{sync:!0})}}function w(){let A=b?dg(b.node()):{x:0,y:0,k:1};return{x:A.x,y:A.y,zoom:A.k}}async function N(A,O){return b?new Promise(E=>{m?.interpolate(O?.interpolate==="linear"?Oi:Ai).scaleTo(pg(b,O?.duration,O?.ease,E),A)}):!1}async function x(A,O){return b?new Promise(E=>{m?.interpolate(O?.interpolate==="linear"?Oi:Ai).scaleBy(pg(b,O?.duration,O?.ease,E),A)}):!1}function T(A){m?.scaleExtent(A)}function D(A){m?.translateExtent(A)}return{update:p,destroy:v,setViewport:_,setViewportConstrained:g,getViewport:w,scaleTo:N,scaleBy:x,setScaleExtent:T,setTranslateExtent:D,syncViewport:C}}function p8({width:t,prevWidth:e,height:n,prevHeight:l,affectsX:o,affectsY:a}){let i=t-e,r=n-l,u=[i>0?1:i<0?-1:0,r>0?1:r<0?-1:0];return i&&o&&(u[0]=u[0]*-1),r&&a&&(u[1]=u[1]*-1),u}function J3(t){return{isHorizontal:t.includes("right")||t.includes("left"),isVertical:t.includes("bottom")||t.includes("top"),affectsX:t.includes("left"),affectsY:t.includes("top")}}function go(t,e){return Math.max(0,e-t)}function mo(t,e){return Math.max(0,t-e)}function pf(t,e,n){return Math.max(0,e-t,t-n)}function P3(t,e){return t?!e:e}function v8(t,e,n,l,o,a,i,r){let{affectsX:u,affectsY:c}=e,{isHorizontal:s,isVertical:d}=e,f=s&&d,{xSnapped:m,ySnapped:b}=n,{minWidth:y,maxWidth:S,minHeight:h,maxHeight:p}=l,{x:v,y:g,width:_,height:C,aspectRatio:w}=t,N=Math.floor(s?m-t.pointerX:0),x=Math.floor(d?b-t.pointerY:0),T=_+(u?-N:N),D=C+(c?-x:x),A=-a[0]*_,O=-a[1]*C,E=pf(T,y,S),z=pf(D,h,p);if(i){let R=0,Y=0;u&&N<0?R=go(v+N+A,i[0][0]):!u&&N>0&&(R=mo(v+T+A,i[1][0])),c&&x<0?Y=go(g+x+O,i[0][1]):!c&&x>0&&(Y=mo(g+D+O,i[1][1])),E=Math.max(E,R),z=Math.max(z,Y)}if(r){let R=0,Y=0;u&&N>0?R=mo(v+N,r[0][0]):!u&&N<0&&(R=go(v+T,r[1][0])),c&&x>0?Y=mo(g+x,r[0][1]):!c&&x<0&&(Y=go(g+D,r[1][1])),E=Math.max(E,R),z=Math.max(z,Y)}if(o){if(s){let R=pf(T/w,h,p)*w;if(E=Math.max(E,R),i){let Y=!u&&!c||u&&!c&&f?mo(g+O+T/w,i[1][1])*w:go(g+O+(u?N:-N)/w,i[0][1])*w;E=Math.max(E,Y)}if(r){let Y=!u&&!c||u&&!c&&f?go(g+T/w,r[1][1])*w:mo(g+(u?N:-N)/w,r[0][1])*w;E=Math.max(E,Y)}}if(d){let R=pf(D*w,y,S)/w;if(z=Math.max(z,R),i){let Y=!u&&!c||c&&!u&&f?mo(v+D*w+A,i[1][0])/w:go(v+(c?x:-x)*w+A,i[0][0])/w;z=Math.max(z,Y)}if(r){let Y=!u&&!c||c&&!u&&f?go(v+D*w,r[1][0])/w:mo(v+(c?x:-x)*w,r[0][0])/w;z=Math.max(z,Y)}}}x=x+(x<0?z:-z),N=N+(N<0?E:-E),o&&(f?T>D*w?x=(P3(u,c)?-N:N)/w:N=(P3(u,c)?-x:x)*w:s?(x=N/w,c=u):(N=x*w,u=c));let M=u?v+N:v,H=c?g+x:g;return{width:_+(u?-N:N),height:C+(c?-x:x),x:a[0]*N*(u?-1:1)+M,y:a[1]*x*(c?-1:1)+H}}function S8(t,e,n){let l=n.x+t.internals.positionAbsolute.x-e.internals.positionAbsolute.x,o=n.y+t.internals.positionAbsolute.y-e.internals.positionAbsolute.y,a=t.measured.width??0,i=t.measured.height??0;return[[l,o],[l+a,o+i]]}function BS({domNode:t,nodeId:e,getStoreItems:n,onChange:l,onEnd:o}){let a=kt(t),i={controlDirection:J3("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function r({controlPosition:c,boundaries:s,keepAspectRatio:d,resizeDirection:f,onResizeStart:m,onResize:b,onResizeEnd:y,shouldResize:S}){let h={...HS},p={...b8};i={boundaries:s,resizeDirection:f,keepAspectRatio:d,controlDirection:J3(c)};let v,g=null,_=[],C,w,N,x=L1().on("start",T=>{let{nodeLookup:D,transform:A,snapGrid:O,snapToGrid:E,nodeOrigin:z,paneDomNode:M}=n();if(v=D.get(e),!v)return;g=M?.getBoundingClientRect()??null;let{xSnapped:H,ySnapped:R}=Vu(T.sourceEvent,{transform:A,snapGrid:O,snapToGrid:E,containerBounds:g}),Y=v.measured.width??0,q=v.measured.height??0,L=v.origin??z,I=v.parentId?D.get(v.parentId)?.internals.positionAbsolute:void 0;h={width:Y,height:q,x:v.internals.positionAbsolute.x-(I?.x??0)+L[0]*Y,y:v.internals.positionAbsolute.y-(I?.y??0)+L[1]*q},p={...h,pointerX:H,pointerY:R,aspectRatio:h.width/h.height},C=void 0,w=Zu(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(C=D.get(v.parentId)),C&&v.extent==="parent"&&(w=[[0,0],[C.measured.width,C.measured.height]]),_=[],N=void 0;for(let[U,B]of D)if(B.parentId===e&&(_.push({id:U,position:{...B.position},extent:B.extent}),B.extent==="parent"||B.expandParent)){let X=S8(B,v,h);N?N=[[Math.min(X[0][0],N[0][0]),Math.min(X[0][1],N[0][1])],[Math.max(X[1][0],N[1][0]),Math.max(X[1][1],N[1][1])]]:N=X}m?.(T,{...h})}).on("drag",T=>{let{transform:D,snapGrid:A,snapToGrid:O,nodeOrigin:E}=n(),z=Vu(T.sourceEvent,{transform:D,snapGrid:A,snapToGrid:O,containerBounds:g}),M=[];if(!v)return;let{x:H,y:R,width:Y,height:q}=h,L={},I=v.origin??E,{width:U,height:B,x:X,y:V}=v8(p,i.controlDirection,z,i.boundaries,i.keepAspectRatio,I,w,N),j=U!==Y,Z=B!==q,G=X!==H&&j,$=V!==R&&Z;if(!G&&!$&&!j&&!Z)return;let J={prevValues:{...h},startX:p.x,startY:p.y,childNodes:_.map(W=>({...W,position:{...W.position}}))};if((G||$||I[0]===1||I[1]===1)&&(L.x=G?X:h.x,L.y=$?V:h.y,h.x=L.x,h.y=L.y,_.length>0)){let W=X-H,ee=V-R;for(let le of _)le.position={x:le.position.x-W+I[0]*(U-Y),y:le.position.y-ee+I[1]*(B-q)},M.push(le)}if((j||Z)&&(L.width=j&&(!i.resizeDirection||i.resizeDirection==="horizontal")?U:h.width,L.height=Z&&(!i.resizeDirection||i.resizeDirection==="vertical")?B:h.height,h.width=L.width,h.height=L.height),C&&v.expandParent){let W=I[0]*(L.width??0);L.x&&L.x<W&&(h.x=W,p.x=p.x-(L.x-W));let ee=I[1]*(L.height??0);L.y&&L.y<ee&&(h.y=ee,p.y=p.y-(L.y-ee))}let P=p8({width:h.width,prevWidth:Y,height:h.height,prevHeight:q,affectsX:i.controlDirection.affectsX,affectsY:i.controlDirection.affectsY}),ne={...h,direction:P};if(S?.(T,ne)===!1){h=J.prevValues,p.x=J.startX,p.y=J.startY,_.forEach((W,ee)=>{W.position=J.childNodes[ee].position});return}b?.(T,ne),l(L,M)}).on("end",T=>{y?.(T,{...h}),o?.({...h})});a.call(x)}function u(){a.on(".drag",null)}return{update:r,destroy:u}}function _8(t,e){return US(t,e,w8)}function x8(t,e){return US(t,e,E8)}function US(t,e,n){let l=[],o=e.getNewElements(),a=new Set(o.map(r=>r.id)),i;for(let r of[t,o]){i=!i;e:for(let u of r){if(!i&&!a.has(u.id))continue;let c=e.getForElement(u.id);if(!c.length){l.push(u),a.delete(u.id);continue}let s={...u};for(let d of c)switch(d.type){case"remove":a.delete(u.id);continue e;case"replace":s={...d.item};continue;default:n(s,d)}l.push(s),a.delete(u.id)}}return l}function w8(t,e){switch(e.type){case"select":t.selected=e.selected;break;case"position":typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break;case"dimensions":typeof e.dimensions<"u"&&(t.measured={...e.dimensions},(e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height)),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break;case"update":Object.assign(t,e.item);break;case"data":t.data=e.replace?e.data:{...t.data,...e.data};break;default:return}}function E8(t,e){switch(e.type){case"select":t.selected=e.selected;break;case"update":Object.assign(t,e.item);break;case"data":t.data=e.replace?e.data:{...t.data,...e.data};break;default:return}}function bo(t,e){return{id:t,type:"select",selected:e}}function bf(t,e){return{id:t,type:"position",position:e}}function N8(t,e){return{id:t,type:"dimensions",dimensions:e}}function Yf(t){return{id:t,type:"remove"}}function YS(t){return{id:t.id,item:t,type:"add"}}function LS(t){return{id:t.id,item:t,type:"replace"}}function Gu(t){"@babel/helpers - typeof";return Gu=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Gu(t)}function C8(t,e){if(Gu(t)!="object"||!t)return t;var n;if(typeof Symbol<"u"&&(n=t[Symbol.toPrimitive])!==void 0){var l=n.call(t,e||"default");if(Gu(l)!="object")return l;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function M8(t){var e=C8(t,"string");return Gu(e)=="symbol"?e:e+""}function vg(t,e,n){return(e=M8(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function ia(t,e=new Set){let n=[];for(let[,l]of t){let o=e.has(l.id);!(l.selected===void 0&&!o)&&l.selected!==o&&n.push(bo(l.id,o))}return n}var mn,aa,Sg,_g,xg,Sf,_f,ju,Qu,vo,Yi,ot,U3,wg,F3,Eg,xf,Ng,Li,wf,Ui,qu,Y3,Ef,Nf,bg,Cf,ki,vf,Mg,tS,Ku,zg,Ln,Tg,Xi,la,oa,Iu,Vi,zf,Rg,VC,Mn,V3,qC,ZC,cS,Z3,GC,G3,jC,dS,IC,$C,hS,l8,CS,Bf,Uf,yg,yo,TS,r8,u8,pg,OS,qi,HS,b8,kS,XS,Lf,kf,VS=wt(()=>{k1();Mu();B3();of();mn={error001:(t="react")=>`Seems like you have not used ${t==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${t}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:t=>`Node type "${t}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:t=>`The old edge with id=${t} does not exist.`,error009:t=>`Marker type "${t}" doesn't exist.`,error008:(t,{id:e,sourceHandle:n,targetHandle:l})=>`Couldn't create edge for ${t} handle id: "${t==="source"?n:l}", edge id: ${e}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:t=>`Edge type "${t}" not found. Using fallback type "default".`,error012:t=>`Node with id "${t}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(t="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${t}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:t=>`Edge with id "${t}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},aa=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Sg="5%",_g=["Enter"," ","Escape"],xg={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:t,x:e,y:n})=>`Moved selected node ${t}. New position, x: ${e}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Sf=(function(t){return t.Strict="strict",t.Loose="loose",t})({}),_f=(function(t){return t.Free="free",t.Vertical="vertical",t.Horizontal="horizontal",t})({}),ju=(function(t){return t.Partial="partial",t.Full="full",t})({}),Qu={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},vo=(function(t){return t.Bezier="default",t.Straight="straight",t.Step="step",t.SmoothStep="smoothstep",t.SimpleBezier="simplebezier",t})({}),Yi=(function(t){return t.Arrow="arrow",t.ArrowClosed="arrowclosed",t})({}),ot=(function(t){return t.Left="left",t.Top="top",t.Right="right",t.Bottom="bottom",t})({}),U3={left:"right",right:"left",top:"bottom",bottom:"top"},wg=t=>!!t&&typeof t=="object"&&"id"in t&&"source"in t&&"target"in t,F3=t=>!!t&&typeof t=="object"&&"id"in t&&"position"in t&&!("source"in t)&&!("target"in t),Eg=t=>!!t&&typeof t=="object"&&"id"in t&&"internals"in t&&!("source"in t)&&!("target"in t),xf=(t,e=[0,0])=>{let{width:n,height:l}=zn(t),o=t.origin??e,a=n*o[0],i=l*o[1];return{x:t.position.x-a,y:t.position.y-i}},Ng=(t,e={nodeOrigin:[0,0]})=>{if(t.length===0)return{x:0,y:0,width:0,height:0};let n=!1,l=t.reduce((o,a)=>{let i=typeof a=="string",r=!e.nodeLookup&&!i?a:void 0;return e.nodeLookup&&(r=i?e.nodeLookup.get(a):Eg(a)?a:e.nodeLookup.get(a.id)),r?(n=!0,Nf(o,vf(r,e.nodeOrigin))):o},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?Cf(l):{x:0,y:0,width:0,height:0}},Li=(t,e={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},l=!1;return t.forEach(o=>{(e.filter===void 0||e.filter(o))&&(n=Nf(n,vf(o)),l=!0)}),l?Cf(n):{x:0,y:0,width:0,height:0}},wf=(t,e,[n,l,o]=[0,0,1],a=!1,i=!1)=>{let r=(e.x-n)/o,u=(e.y-l)/o,c=e.width/o,s=e.height/o,d=[];for(let f of t.values()){let{measured:m,selectable:b=!0,hidden:y=!1}=f;if(i&&!b||y)continue;let S=m.width??f.width??f.initialWidth??0,h=m.height??f.height??f.initialHeight??0,{x:p,y:v}=f.internals.positionAbsolute,g=tS(r,u,c,s,p,v,S,h),_=S*h,C=a&&g>0;(!f.internals.handleBounds||C||g>=_||f.dragging)&&d.push(f)}return d};Ui=(t,e=0,n=1)=>Math.min(Math.max(t,e),n),qu=(t={x:0,y:0},e,n)=>({x:Ui(t.x,e[0][0],e[1][0]-(n?.width??0)),y:Ui(t.y,e[0][1],e[1][1]-(n?.height??0))});Y3=(t,e,n)=>t<e?Ui(Math.abs(t-e),1,e)/e:t>n?-Ui(Math.abs(t-n),1,e)/e:0,Ef=(t,e,n=15,l=40)=>[Y3(t.x,l,e.width-l)*n,Y3(t.y,l,e.height-l)*n],Nf=(t,e)=>({x:Math.min(t.x,e.x),y:Math.min(t.y,e.y),x2:Math.max(t.x2,e.x2),y2:Math.max(t.y2,e.y2)}),bg=({x:t,y:e,width:n,height:l})=>({x:t,y:e,x2:t+n,y2:e+l}),Cf=({x:t,y:e,x2:n,y2:l})=>({x:t,y:e,width:n-t,height:l-e}),ki=(t,e=[0,0])=>{let{x:n,y:l}=Eg(t)?t.internals.positionAbsolute:xf(t,e);return{x:n,y:l,width:t.measured?.width??t.width??t.initialWidth??0,height:t.measured?.height??t.height??t.initialHeight??0}},vf=(t,e=[0,0])=>{let{x:n,y:l}=Eg(t)?t.internals.positionAbsolute:xf(t,e);return{x:n,y:l,x2:n+(t.measured?.width??t.width??t.initialWidth??0),y2:l+(t.measured?.height??t.height??t.initialHeight??0)}},Mg=(t,e)=>Cf(Nf(bg(t),bg(e))),tS=(t,e,n,l,o,a,i,r)=>{let u=Math.max(0,Math.min(t+n,o+i)-Math.max(t,o)),c=Math.max(0,Math.min(e+l,a+r)-Math.max(e,a));return Math.ceil(u*c)},Ku=(t,e)=>tS(t.x,t.y,t.width,t.height,e.x,e.y,e.width,e.height),zg=t=>{if(typeof t!="object"||t===null)return!1;let e=t;return Ln(e.width)&&Ln(e.height)&&Ln(e.x)&&Ln(e.y)},Ln=t=>typeof t=="number"&&!isNaN(t)&&isFinite(t),Tg=(t,e)=>(n,l)=>{},Xi=(t,e=[1,1])=>({x:e[0]*Math.round(t.x/e[0]),y:e[1]*Math.round(t.y/e[1])}),la=({x:t,y:e},[n,l,o],a=!1,i=[1,1])=>{let r={x:(t-n)/o,y:(e-l)/o};return a?Xi(r,i):r},oa=({x:t,y:e},[n,l,o])=>({x:t*o+n,y:e*o+l});Iu=(t,e,n,l=0,o=1/0,a=0)=>{let i=kC(a,e,n),r=(e-i.x)/t.width,u=(n-i.y)/t.height,c=Ui(Math.min(r,u),l,o),s=t.x+t.width/2,d=t.y+t.height/2,f=e/2-s*c,m=n/2-d*c,b=XC(t,f,m,c,e,n),y={left:Math.min(b.left-i.left,0),top:Math.min(b.top-i.top,0),right:Math.min(b.right-i.right,0),bottom:Math.min(b.bottom-i.bottom,0)};return{x:f-y.left+y.right,y:m-y.top+y.bottom,zoom:c}},Vi=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;zf=t=>({width:t.offsetWidth,height:t.offsetHeight}),Rg=t=>t?.getRootNode?.()||window?.document,VC=["INPUT","SELECT","TEXTAREA"];Mn=(t,e)=>{let n=Bi(t),l=n?t.clientX:t.touches?.[0].clientX,o=n?t.clientY:t.touches?.[0].clientY;return{x:l-(e?.left??0),y:o-(e?.top??0)}},V3=(t,e,n,l,o)=>{let a=e.querySelectorAll(`.${t}`);return!a||!a.length?null:Array.from(a).map(i=>{let r=i.getBoundingClientRect();return{id:i.getAttribute("data-handleid"),type:t,nodeId:o,position:i.getAttribute("data-handlepos"),x:(r.left-n.left)/l,y:(r.top-n.top)/l,...zf(i)}})};qC=({source:t,sourceHandle:e,target:n,targetHandle:l})=>`xy-edge__${t}${e||""}-${n}${l||""}`,ZC=(t,e)=>e.some(n=>n.source===t.source&&n.target===t.target&&(n.sourceHandle===t.sourceHandle||!n.sourceHandle&&!t.sourceHandle)&&(n.targetHandle===t.targetHandle||!n.targetHandle&&!t.targetHandle)),cS=(t,e,n={})=>{if(!t.source||!t.target)return n.onError?.("006",mn.error006()),e;let l=n.getEdgeId||qC,o;return wg(t)?o={...t}:o={...t,id:l(t)},ZC(o,e)?e:(o.sourceHandle===null&&delete o.sourceHandle,o.targetHandle===null&&delete o.targetHandle,e.concat(o))};Z3={left:{x:-1,y:0},right:{x:1,y:0},top:{x:0,y:-1},bottom:{x:0,y:1}},GC=({source:t,sourcePosition:e="bottom",target:n})=>e==="left"||e==="right"?t.x<n.x?{x:1,y:0}:{x:-1,y:0}:t.y<n.y?{x:0,y:1}:{x:0,y:-1},G3=(t,e)=>Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2)),jC=(t,e,n)=>t.x===e.x&&e.x===n.x&&(e.y-t.y)*(n.y-e.y)>=0||t.y===e.y&&e.y===n.y&&(e.x-t.x)*(n.x-e.x)>=0;dS=1e3,IC=10,$C={nodeOrigin:[0,0],nodeExtent:aa,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},hS={...$C,checkEquality:!0};l8=250;CS=()=>!0;Bf={onPointerDown:i8,isValid:MS};Uf=t=>({x:t.x,y:t.y,zoom:t.k}),yg=({x:t,y:e,zoom:n})=>Xu.translate(t,e).scale(n),yo=(t,e)=>{if(!e)return!1;let n=t.target;return n instanceof Element&&!!n.closest(`.${e}`)},TS=t=>t===!0||Array.isArray(t)&&t.includes(0),r8=(t,e)=>e===2&&Array.isArray(t)&&t.includes(2),u8=t=>((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2,pg=(t,e=0,n=u8,l=()=>{})=>{let o=typeof e=="number"&&e>0;return o||l(!0),o?t.transition().duration(e).ease(n).on("end",()=>l(!0)).on("interrupt cancel",()=>l(!1)):t},OS=t=>{let e=t.ctrlKey&&Vi()?10:1;return-t.deltaY*(t.deltaMode===1?.05:t.deltaMode?1:.002)*e};qi=(function(t){return t.Line="line",t.Handle="handle",t})({});HS={width:0,height:0,x:0,y:0},b8={...HS,pointerX:0,pointerY:0,aspectRatio:1};kS=Symbol.iterator;XS=class{constructor(t){this.applyChanges=t,vg(this,"changeTypes",{}),vg(this,"changeMap",new Map),vg(this,"addChanges",new Map)}add(t){let e=Array.isArray(t)?t:[t];for(let n of e){if(this.changeTypes[n.type]=!0,n.type==="add"){this.addChanges.set(n.id,n);continue}let l=this.changeMap.get(n.id);l?l.push(n):this.changeMap.set(n.id,[n])}}remove(t){if(t.type==="add"){this.addChanges.get(t.id)===t&&this.addChanges.delete(t.id);return}let e=this.changeMap.get(t.id);if(!e)return;let n=e.indexOf(t);if(!(n<0)){if(e.length===1){this.changeMap.delete(t.id);return}e.splice(n,1)}}getForElement(t){return this.changeMap.get(t)||[]}removeForElement(t){this.changeMap.delete(t),this.addChanges.delete(t)}clear(){this.changeTypes={},this.changeMap.clear(),this.addChanges.clear()}isEmpty(){return this.changeMap.size===0&&this.addChanges.size===0}*[kS](){yield*this.addChanges.values();for(let t of this.changeMap.values())yield*t}getNewElements(){let t=[];for(let e of this.addChanges.values())t.push(e.item);return t}toArray(){let t=[];for(let e of this.addChanges.values())t.push(e);for(let e of this.changeMap.values())for(let n of e)t.push(n);return t}getByType(t){if(this.changeTypes[t]){if(t==="add")return Array.from(this.addChanges.values());let e=[];for(let n of this.changeMap.values())for(let l of n)l.type===t&&e.push(l);return e}return[]}applyTo(t){return this.applyChanges(t,this)}},Lf=class extends XS{constructor(t){super(_8),t&&this.add(t)}getForNode(t){return this.getForElement(t)}removeForNode(t){this.removeForElement(t)}getNewNodes(){return this.getNewElements()}},kf=class extends XS{constructor(t){super(x8),t&&this.add(t)}getForEdge(t){return this.getForElement(t)}removeForEdge(t){this.removeForElement(t)}getNewEdges(){return this.getNewElements()}}});var qS,ra,Lg=wt(()=>{qS=t=>{let e,n=new Set,l=(c,s)=>{let d=typeof c=="function"?c(e):c;if(!Object.is(d,e)){let f=e;e=s??(typeof d!="object"||d===null)?d:Object.assign({},e,d),n.forEach(m=>m(e,f))}},o=()=>e,r={setState:l,getState:o,getInitialState:()=>u,subscribe:c=>(n.add(c),()=>n.delete(c))},u=e=t(l,o,r);return r},ra=(t=>t?qS(t):qS)});function ua(t,e=z8){let n=Xf.default.useSyncExternalStore(t.subscribe,Xf.default.useCallback(()=>e(t.getState()),[t,e]),()=>e(t.getInitialState()));return Xf.default.useDebugValue(n),n}var Xf,z8,ZS=wt(()=>{Xf=xo(wo(),1),z8=t=>t});var GS=wt(()=>{Lg();ZS()});var QS=yn(Vf=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T8=Symbol.for("react.transitional.element"),O8=Symbol.for("react.fragment");function jS(t,e,n){var l=null;if(n!==void 0&&(l=""+n),e.key!==void 0&&(l=""+e.key),"key"in e){n={};for(var o in e)o!=="key"&&(n[o]=e[o])}else n=e;return e=n.ref,{$$typeof:T8,type:t,key:l,ref:e!==void 0?e:null,props:n}}Vf.Fragment=O8;Vf.jsx=jS;Vf.jsxs=jS});var IS=yn((u9,KS)=>{"use strict";KS.exports=QS()});function kg(t,e){return Object.is(t,e)?!0:typeof t!="object"||t===null||typeof e!="object"||e===null||Object.getPrototypeOf(t)!==Object.getPrototypeOf(e)?!1:$S(t)&&$S(e)?JS(t)&&JS(e)?PS(t,e):A8(t,e):PS({entries:()=>Object.entries(t)},{entries:()=>Object.entries(e)})}var $S,JS,PS,A8,FS=wt(()=>{$S=t=>Symbol.iterator in t,JS=t=>"entries"in t,PS=(t,e)=>{let n=t instanceof Map?t:new Map(t.entries()),l=e instanceof Map?e:new Map(e.entries());if(n.size!==l.size)return!1;for(let[o,a]of n)if(!l.has(o)||!Object.is(a,l.get(o)))return!1;return!0},A8=(t,e)=>{let n=t[Symbol.iterator](),l=e[Symbol.iterator](),o=n.next(),a=l.next();for(;!o.done&&!a.done;){if(!Object.is(o.value,a.value))return!1;o=n.next(),a=l.next()}return!!o.done&&!!a.done}});var WS=wt(()=>{FS()});function H8(t,e){if(Object.is(t,e))return!0;if(typeof t!="object"||!t||typeof e!="object"||!e)return!1;if(t instanceof Map&&e instanceof Map){if(t.size!==e.size)return!1;for(let[l,o]of t)if(!e.has(l)||!Object.is(o,e.get(l)))return!1;return!0}if(t instanceof Set&&e instanceof Set){if(t.size!==e.size)return!1;for(let l of t)if(!e.has(l))return!1;return!0}let n=Object.keys(t);if(n.length!==Object.keys(e).length)return!1;for(let l of n)if(!Object.prototype.hasOwnProperty.call(e,l)||!Object.is(t[l],e[l]))return!1;return!0}function So(t){let e=(0,te.c)(2),n=(0,K.useRef)(void 0),l;return e[0]===t?l=e[1]:(l=o=>{let a=t(o);return H8(n.current,a)?n.current:n.current=a},e[0]=t,e[1]=l),l}function he(t){let e=t===void 0?Gi:t,{optionsStore:n}=Ee();return ua(n,e)}function Ee(){let t=(0,K.useContext)(jg);if(t===null)throw Error(B8);return t}function kn(t){let e=t===void 0?Gi:t;return ua(Ee().viewportStore,e)}function Qg(t){let e=t===void 0?Gi:t;return ua(Ee().connectionStore,e)}function ji(t){let e=t===void 0?Gi:t;return ua(Ee().nodesStore,e)}function Kg(t){let e=t===void 0?Gi:t;return ua(Ee().edgesStore,e)}function U8(t){let e=t===void 0?Gi:t;return ua(Ee().selectionStore,e)}function Zg(t,e){let n=(0,te.c)(3),l=(0,K.useRef)(),o;return n[0]!==e||n[1]!==t?(o=a=>{let i=t(a);return l.current!==void 0&&e(l.current,i)?l.current:(l.current=i,i)},n[0]=e,n[1]=t,n[2]=o):o=n[2],o}function L8(t){let e=(0,te.c)(3),{rfId:n}=t,l=he(k8),o=`react-flow__aria-live-${n}`,a;return e[0]!==l||e[1]!==o?(a=(0,k.jsx)("div",{id:o,"aria-live":"assertive","aria-atomic":"true",style:Y8,children:l}),e[0]=l,e[1]=o,e[2]=a):a=e[2],a}function k8(t){return t.ariaLiveMessage}function X8(t){let e=(0,te.c)(13),{rfId:n,disableKeyboardA11y:l}=t,o=he(V8),a=`${M4}-${n}`,i=l?o["node.a11yDescription.default"]:o["node.a11yDescription.keyboardDisabled"],r;e[0]!==a||e[1]!==i?(r=(0,k.jsx)("div",{id:a,style:e4,children:i}),e[0]=a,e[1]=i,e[2]=r):r=e[2];let u=`${z4}-${n}`,c=o["edge.a11yDescription.default"],s;e[3]!==u||e[4]!==c?(s=(0,k.jsx)("div",{id:u,style:e4,children:c}),e[3]=u,e[4]=c,e[5]=s):s=e[5];let d;e[6]!==l||e[7]!==n?(d=!l&&(0,k.jsx)(L8,{rfId:n}),e[6]=l,e[7]=n,e[8]=d):d=e[8];let f;return e[9]!==r||e[10]!==s||e[11]!==d?(f=(0,k.jsxs)(k.Fragment,{children:[r,s,d]}),e[9]=r,e[10]=s,e[11]=d,e[12]=f):f=e[12],f}function V8(t){return t.ariaLabelConfig}function q8(t){let e=(0,te.c)(4),{proOptions:n,position:l}=t,o=l===void 0?"bottom-right":l,a;if(e[0]===Symbol.for("react.memo_cache_sentinel")?(a=[],e[0]=a):a=e[0],(0,K.useEffect)(Z8,a),n?.hideAttribution)return null;let i;e[1]===Symbol.for("react.memo_cache_sentinel")?(i=(0,k.jsx)("a",{href:t4,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"}),e[1]=i):i=e[1];let r;return e[2]===o?r=e[3]:(r=(0,k.jsx)(jf,{position:o,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${t4}`,children:i}),e[2]=o,e[3]=r),r}function Z8(){}function a4(t,e){return kg(t.map(o4),e.map(o4))}function G8(t){let e=(0,te.c)(12),{onSelectionChange:n}=t,{optionsStore:l,nodesStore:o,edgesStore:a}=Ee(),i=ji(Zg(n4,a4)),r=Kg(Zg(l4,a4)),u;e[0]!==a||e[1]!==o||e[2]!==n||e[3]!==l?(u=()=>{let s={nodes:n4(o.getState()),edges:l4(a.getState())};n?.(s),l.getState().onSelectionChangeHandlers.forEach(d=>d(s))},e[0]=a,e[1]=o,e[2]=n,e[3]=l,e[4]=u):u=e[4];let c;return e[5]!==a||e[6]!==o||e[7]!==n||e[8]!==l||e[9]!==r||e[10]!==i?(c=[i,r,n,l,o,a],e[5]=a,e[6]=o,e[7]=n,e[8]=l,e[9]=r,e[10]=i,e[11]=c):c=e[11],(0,K.useEffect)(u,c),null}function Q8(t){let e=(0,te.c)(2),{onSelectionChange:n}=t,l=he(j8);if(n||l){let o;return e[0]===n?o=e[1]:(o=(0,k.jsx)(G8,{onSelectionChange:n}),e[0]=n,e[1]=o),o}return null}function I8(t){let{optionsStore:e}=Ee(),n=(0,K.useRef)(r4);return(0,K.useEffect)(()=>{let{setDefaultNodesAndEdges:l,reset:o}=e.getState();return l(t.defaultNodes,t.defaultEdges),()=>{n.current=r4,o()}},[]),(0,K.useEffect)(()=>{let{setNodes:l,setEdges:o,setMinZoom:a,setMaxZoom:i,setTranslateExtent:r,setNodeExtent:u}=e.getState();for(let c of i4){let s=t[c];s!==n.current[c]&&t[c]!==void 0&&(c==="nodes"?l(s):c==="edges"?o(s):c==="minZoom"?a(s):c==="maxZoom"?i(s):c==="translateExtent"?r(s):c==="nodeExtent"?u(s):c==="ariaLabelConfig"?e.setState({ariaLabelConfig:oS(s)}):c==="fitView"?e.setState({fitViewQueued:s}):c==="fitViewOptions"?e.setState({fitViewOptions:s}):e.setState({[c]:s}))}n.current=t},i4.map(l=>t[l])),null}function Ju(t,e){let n=(0,te.c)(12),l=t===void 0?null:t,o;n[0]===e?o=n[1]:(o=e===void 0?{target:u4,actInsideInputWithModifier:!0}:e,n[0]=e,n[1]=o);let a=o,[i,r]=(0,K.useState)(!1),u=(0,K.useRef)(!1),c;n[2]===Symbol.for("react.memo_cache_sentinel")?(c=new Set([]),n[2]=c):c=n[2];let s=(0,K.useRef)(c),d;n[3]===l?d=n[4]:(d=$8(l),n[3]=l,n[4]=d);let[f,m]=d,b;n[5]!==l||n[6]!==f||n[7]!==m||n[8]!==a?(b=()=>{let S=a?.target??u4,h=a?.actInsideInputWithModifier??!0;if(l!==null){let p=_=>{if(u.current=_.ctrlKey||_.metaKey||_.shiftKey||_.altKey,(!u.current||u.current&&!h)&&Hg(_))return!1;let C=s4(_.code,m);if(s.current.add(_[C]),c4(f,s.current,!1)){let w=_.composedPath?.()?.[0]||_.target,N=w?.nodeName==="BUTTON"||w?.nodeName==="A";a.preventDefault!==!1&&(u.current||!N)&&_.preventDefault(),r(!0)}},v=_=>{let C=s4(_.code,m);c4(f,s.current,!0)?(r(!1),s.current.clear()):s.current.delete(_[C]),_.key==="Meta"&&s.current.clear(),u.current=!1},g=()=>{s.current.clear(),r(!1)};return S?.addEventListener("keydown",p),S?.addEventListener("keyup",v),window.addEventListener("blur",g),window.addEventListener("contextmenu",g),()=>{S?.removeEventListener("keydown",p),S?.removeEventListener("keyup",v),window.removeEventListener("blur",g),window.removeEventListener("contextmenu",g)}}},n[5]=l,n[6]=f,n[7]=m,n[8]=a,n[9]=b):b=n[9];let y;return n[10]===l?y=n[11]:(y=[l,r],n[10]=l,n[11]=y),(0,K.useEffect)(b,y),i}function $8(t){if(t!==null){let e=(Array.isArray(t)?t:[t]).filter(n=>typeof n=="string").map(n=>n.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`));return[e,e.reduce((n,l)=>n.concat(...l),[])]}return[[],[]]}function c4(t,e,n){return t.filter(l=>n||l.length===e.size).some(l=>l.every(o=>e.has(o)))}function s4(t,e){return e.includes(t)?"code":"key"}function f4({items:t=[],lookup:e}){let n=[],l=new Map(t.map(o=>[o.id,o]));for(let[,o]of t.entries()){let a=e.get(o.id),i=a?.internals?.userNode??a;i!==void 0&&i!==o&&n.push(LS({...o})),i===void 0&&n.push(YS({...o}))}for(let[o]of e)l.get(o)===void 0&&n.push(Yf(o));return n}function F8(t,e,n={}){return cS(t,e,{...n,onError:n.onError??P8})}function O4(t){return(0,K.forwardRef)(t)}function h4(t){let e=(0,te.c)(7),n;e[0]===Symbol.for("react.memo_cache_sentinel")?(n=BigInt(0),e[0]=n):n=e[0];let[l,o]=(0,K.useState)(n),a;e[1]===Symbol.for("react.memo_cache_sentinel")?(a=()=>t7(()=>o(e7)),e[1]=a):a=e[1];let[i]=(0,K.useState)(a),r;e[2]!==i||e[3]!==t?(r=()=>{let c=i.get();c.length&&(t(c),i.reset())},e[2]=i,e[3]=t,e[4]=r):r=e[4];let u;return e[5]===l?u=e[6]:(u=[l],e[5]=l,e[6]=u),Ig(r,u),i}function e7(t){return t+BigInt(1)}function t7(t){let e=[];return{get:()=>e,reset:()=>{e=[]},push:n=>{e.push(n),t()}}}function n7(t){let e=(0,te.c)(12),{children:n}=t,{optionsStore:l,nodesStore:o,edgesStore:a}=Ee(),i;e[0]!==o||e[1]!==l?(i=m=>{let{nodes:b,nodeLookup:y}=o.getState(),S=b===void 0?[]:b,{onNodesChange:h,fitViewQueued:p,onNodesChangeMiddlewareMap:v,setNodes:g,hasDefaultNodes:_}=l.getState(),C=S;for(let N of m)C=typeof N=="function"?N(C):N;let w=f4({items:C,lookup:y});for(let N of v.values())w=N(w);_&&g(C),w.length>0?h?.(new Lf(w)):p&&window.requestAnimationFrame(()=>{let{fitViewQueued:N,setNodes:x}=l.getState(),{nodes:T}=o.getState();N&&x(T)})},e[0]=o,e[1]=l,e[2]=i):i=e[2];let r=h4(i),u;e[3]!==a||e[4]!==l?(u=m=>{let{edges:b,edgeLookup:y}=a.getState(),S=b===void 0?[]:b,{setEdges:h,hasDefaultEdges:p,onEdgesChange:v}=l.getState(),g=S;for(let _ of m)g=typeof _=="function"?_(g):_;if(p)h(g);else if(v){let _=f4({items:g,lookup:y});v?.(new kf(_))}},e[3]=a,e[4]=l,e[5]=u):u=e[5];let c=h4(u),s;e[6]!==c||e[7]!==r?(s={nodeQueue:r,edgeQueue:c},e[6]=c,e[7]=r,e[8]=s):s=e[8];let d=s,f;return e[9]!==n||e[10]!==d?(f=(0,k.jsx)(A4.Provider,{value:d,children:n}),e[9]=n,e[10]=d,e[11]=f):f=e[11],f}function l7(){let t=(0,K.useContext)(A4);if(!t)throw Error("useBatchContext must be used within a BatchProvider");return t}function $g(){let t=(0,te.c)(79),e=J8(),{optionsStore:n,viewportStore:l,nodesStore:o,edgesStore:a}=Ee(),i=l7(),r=he(o7),u;t[0]===o?u=t[1]:(u=U=>o.getState().nodeLookup.get(U),t[0]=o,t[1]=u);let c=u,s;t[2]===i?s=t[3]:(s=U=>{i.nodeQueue.push(U)},t[2]=i,t[3]=s);let d=s,f;t[4]===i?f=t[5]:(f=U=>{i.edgeQueue.push(U)},t[4]=i,t[5]=f);let m=f,b;t[6]!==o||t[7]!==n?(b=U=>{let{nodeLookup:B}=o.getState(),{nodeOrigin:X}=n.getState(),V=d4(U)?U:B.get(U.id),j=V.parentId?Og(V.position,V.measured,V.parentId,B,X):V.position,Z={...V,position:j,width:V.measured?.width??V.width,height:V.measured?.height??V.height};return ki(Z,V.parentId?void 0:X)},t[6]=o,t[7]=n,t[8]=b):b=t[8];let y=b,S;t[9]===d?S=t[10]:(S=(U,B,X)=>{let V=X===void 0?{replace:!1}:X;d(j=>j.map(Z=>{if(Z.id===U){let G=typeof B=="function"?B(Z):B;return V.replace&&d4(G)?G:{...Z,...G}}return Z}))},t[9]=d,t[10]=S);let h=S,p;t[11]===m?p=t[12]:(p=(U,B,X)=>{let V=X===void 0?{replace:!1}:X;m(j=>j.map(Z=>{if(Z.id===U){let G=typeof B=="function"?B(Z):B;return V.replace&&W8(G)?G:{...Z,...G}}return Z}))},t[11]=m,t[12]=p);let v=p,g;t[13]===o?g=t[14]:(g=()=>o.getState().nodes.map(f7),t[13]=o,t[14]=g);let _;t[15]===c?_=t[16]:(_=U=>c(U)?.internals.userNode,t[15]=c,t[16]=_);let C,w;t[17]===a?(C=t[18],w=t[19]):(C=()=>{let{edges:U}=a.getState();return(U===void 0?[]:U).map(s7)},w=U=>a.getState().edgeLookup.get(U),t[17]=a,t[18]=C,t[19]=w);let N,x;t[20]===i?(N=t[21],x=t[22]):(N=U=>{let B=Array.isArray(U)?U:[U];i.nodeQueue.push(X=>[...X,...B])},x=U=>{let B=Array.isArray(U)?U:[U];i.edgeQueue.push(X=>[...X,...B])},t[20]=i,t[21]=N,t[22]=x);let T;t[23]!==a||t[24]!==o||t[25]!==l?(T=()=>{let{nodes:U}=o.getState(),B=U===void 0?[]:U,{edges:X}=a.getState(),V=X===void 0?[]:X,{transform:j}=l.getState(),[Z,G,$]=j;return{nodes:B.map(c7),edges:V.map(u7),viewport:{x:Z,y:G,zoom:$}}},t[23]=a,t[24]=o,t[25]=l,t[26]=T):T=t[26];let D;t[27]!==a||t[28]!==o||t[29]!==n?(D=async U=>{let{nodes:B,edges:X}=U,V=B===void 0?[]:B,j=X===void 0?[]:X,{nodes:Z}=o.getState(),{edges:G}=a.getState(),{onNodesDelete:$,onEdgesDelete:J,emitNodeChanges:P,emitEdgeChanges:ne,onDelete:W,onBeforeDelete:ee}=n.getState(),{nodes:le,edges:ae}=await eS({nodesToRemove:V,edgesToRemove:j,nodes:Z,edges:G,onBeforeDelete:ee}),oe=ae.length>0,ie=le.length>0;if(oe){let ce=ae.map(r7);J?.(ae),ne(ce)}if(ie){let ce=le.map(i7);$?.(le),P(ce)}return(ie||oe)&&W?.({nodes:le,edges:ae}),{deletedNodes:le,deletedEdges:ae}},t[27]=a,t[28]=o,t[29]=n,t[30]=D):D=t[30];let A;t[31]!==y||t[32]!==o||t[33]!==n?(A=(U,B,X)=>{let V=B===void 0||B,j=zg(U),Z=j?U:y(U),G=X!==void 0;if(!Z)return[];let{nodeOrigin:$}=n.getState();return(X||o.getState().nodes).filter(J=>{let P=o.getState().nodeLookup.get(J.id);if(P&&!j&&(J.id===U.id||!P.internals.positionAbsolute))return!1;let ne=ki(G?J:P,$),W=Ku(ne,Z);return V&&W>0||W>=ne.width*ne.height||W>=Z.width*Z.height})},t[31]=y,t[32]=o,t[33]=n,t[34]=A):A=t[34];let O;t[35]===y?O=t[36]:(O=(U,B,X)=>{let V=X===void 0||X,j=zg(U)?U:y(U);if(!j)return!1;let Z=Ku(j,B);return V&&Z>0||Z>=B.width*B.height||Z>=j.width*j.height},t[35]=y,t[36]=O);let E;t[37]===h?E=t[38]:(E=(U,B,X)=>{let V=X===void 0?{replace:!1}:X;h(U,j=>{let Z=typeof B=="function"?B(j):B;return V.replace?{...j,data:Z}:{...j,data:{...j.data,...Z}}},V)},t[37]=h,t[38]=E);let z;t[39]!==o||t[40]!==n||t[41]!==h?(z=(U,B)=>{_S(U,o.getState().nodeLookup,B,n.getState().nodeOrigin,X=>{let{nodeId:V,parentId:j,x:Z,y:G}=X;h(V,{parentId:j??void 0,position:{x:Z,y:G}})})},t[39]=o,t[40]=n,t[41]=h,t[42]=z):z=t[42];let M;t[43]===v?M=t[44]:(M=(U,B,X)=>{let V=X===void 0?{replace:!1}:X;v(U,j=>{let Z=typeof B=="function"?B(j):B;return V.replace?{...j,data:Z}:{...j,data:{...j.data,...Z}}},V)},t[43]=v,t[44]=M);let H;t[45]!==o||t[46]!==n?(H=U=>{let{nodeLookup:B}=o.getState(),{nodeOrigin:X}=n.getState();return Ng(U,{nodeLookup:B,nodeOrigin:X})},t[45]=o,t[46]=n,t[47]=H):H=t[47];let R;t[48]===a?R=t[49]:(R=U=>{let{type:B,handleId:X,nodeId:V}=U;return iS(a.getState().connectionLookup,{nodeId:V,type:B,handleId:X})},t[48]=a,t[49]=R);let Y;t[50]!==i||t[51]!==n?(Y=async U=>{let B=n.getState().fitViewResolver??lS();return n.setState({fitViewQueued:!0,fitViewOptions:U,fitViewResolver:B}),i.nodeQueue.push(a7),B.promise},t[50]=i,t[51]=n,t[52]=Y):Y=t[52];let q;t[53]!==c||t[54]!==m||t[55]!==d||t[56]!==N||t[57]!==x||t[58]!==T||t[59]!==D||t[60]!==A||t[61]!==O||t[62]!==E||t[63]!==z||t[64]!==M||t[65]!==H||t[66]!==R||t[67]!==Y||t[68]!==g||t[69]!==_||t[70]!==C||t[71]!==w||t[72]!==v||t[73]!==h?(q={getNodes:g,getNode:_,getInternalNode:c,getEdges:C,getEdge:w,setNodes:d,setEdges:m,addNodes:N,addEdges:x,toObject:T,deleteElements:D,getIntersectingNodes:A,isNodeIntersecting:O,updateNode:h,updateNodeData:E,changeParent:z,updateEdge:v,updateEdgeData:M,getNodesBounds:H,getNodeConnections:R,fitView:Y},t[53]=c,t[54]=m,t[55]=d,t[56]=N,t[57]=x,t[58]=T,t[59]=D,t[60]=A,t[61]=O,t[62]=E,t[63]=z,t[64]=M,t[65]=H,t[66]=R,t[67]=Y,t[68]=g,t[69]=_,t[70]=C,t[71]=w,t[72]=v,t[73]=h,t[74]=q):q=t[74];let L=q,I;return t[75]!==L||t[76]!==e||t[77]!==r?(I={...L,...e,viewportInitialized:r},t[75]=L,t[76]=e,t[77]=r,t[78]=I):I=t[78],I}function a7(t){return[...t]}function i7(t){return Yf(t.id)}function r7(t){return Yf(t.id)}function u7(t){return{...t}}function c7(t){return{...t}}function s7(t){return{...t}}function f7(t){return{...t}}function h7(t){let e=(0,te.c)(15),{deleteKeyCode:n,multiSelectionKeyCode:l}=t,{optionsStore:o,nodesStore:a,edgesStore:i}=Ee(),{deleteElements:r}=$g(),u;e[0]===Symbol.for("react.memo_cache_sentinel")?(u={actInsideInputWithModifier:!1},e[0]=u):u=e[0];let c=Ju(n,u),s;e[1]===Symbol.for("react.memo_cache_sentinel")?(s={target:d7},e[1]=s):s=e[1];let d=Ju(l,s),f;e[2]!==r||e[3]!==c||e[4]!==i||e[5]!==a||e[6]!==o?(f=()=>{if(c){let{edges:S}=i.getState(),{nodes:h}=a.getState();r({nodes:h.filter(g4),edges:S.filter(g4)}),o.getState().nodesSelectionActive&&o.setState({nodesSelectionActive:!1})}},e[2]=r,e[3]=c,e[4]=i,e[5]=a,e[6]=o,e[7]=f):f=e[7];let m;e[8]===c?m=e[9]:(m=[c],e[8]=c,e[9]=m),(0,K.useEffect)(f,m);let b;e[10]!==d||e[11]!==o?(b=()=>{o.setState({multiSelectionActive:d})},e[10]=d,e[11]=o,e[12]=b):b=e[12];let y;e[13]===d?y=e[14]:(y=[d],e[13]=d,e[14]=y),(0,K.useEffect)(b,y)}function g7(t){let e=(0,te.c)(5),{optionsStore:n,viewportStore:l}=Ee(),o;e[0]!==t.current||e[1]!==n||e[2]!==l?(o=()=>{let i=()=>{if(!t.current||!(t.current.checkVisibility?.()??!0))return!1;let r=zf(t.current);(r.height===0||r.width===0)&&n.getState().onError?.("004",mn.error004()),l.setState({width:r.width||500,height:r.height||500})};if(t.current){i(),window.addEventListener("resize",i);let r=new ResizeObserver(()=>i());return r.observe(t.current),()=>{window.removeEventListener("resize",i),r.disconnect()}}},e[0]=t.current,e[1]=n,e[2]=l,e[3]=o):o=e[3];let a;e[4]===Symbol.for("react.memo_cache_sentinel")?(a=[],e[4]=a):a=e[4],(0,K.useEffect)(o,a)}function m7(t){let e=(0,te.c)(35),{onPaneContextMenu:n,zoomOnScroll:l,zoomOnPinch:o,panOnScroll:a,panActivationKeyPressed:i,panOnScrollSpeed:r,panOnScrollMode:u,zoomOnDoubleClick:c,panOnDrag:s,defaultViewport:d,translateExtent:f,minZoom:m,maxZoom:b,zoomActivationKeyCode:y,preventScrolling:S,children:h,noWheelClassName:p,noPanClassName:v,onViewportChange:g,isControlledViewport:_,paneDragThreshold:C}=t,w=l===void 0||l,N=o===void 0||o,x=a!==void 0&&a,T=r===void 0?.5:r,D=u===void 0?_f.Free:u,A=c===void 0||c,O=s===void 0||s,E=S===void 0||S,{optionsStore:z,viewportStore:M}=Ee(),H=he(p7),R=Qg(y7),Y=Ju(y),q=(0,K.useRef)(null),L=(0,K.useRef)(),I;e[0]!==d||e[1]!==b||e[2]!==m||e[3]!==f?(I=()=>({minZoom:m,maxZoom:b,translateExtent:f,defaultViewport:d}),e[0]=d,e[1]=b,e[2]=m,e[3]=f,e[4]=I):I=e[4];let[U]=(0,K.useState)(I);g7(q);let B;e[5]!==_||e[6]!==g||e[7]!==M?(B=J=>{g?.({x:J[0],y:J[1],zoom:J[2]}),_||M.setState({transform:J})},e[5]=_,e[6]=g,e[7]=M,e[8]=B):B=e[8];let X=B,V,j;e[9]!==z||e[10]!==U||e[11]!==M?(V=()=>{if(q.current){L.current=RS({domNode:q.current,minZoom:U.minZoom,maxZoom:U.maxZoom,translateExtent:U.translateExtent,viewport:U.defaultViewport,onDraggingChange:W=>M.setState(ee=>ee.paneDragging===W?ee:{paneDragging:W}),onPanZoomStart:(W,ee)=>{let{onViewportChangeStart:le,onMoveStart:ae}=z.getState();ae?.(W,ee),le?.(ee)},onPanZoom:(W,ee)=>{let{onViewportChange:le,onMove:ae}=z.getState();ae?.(W,ee),le?.(ee)},onPanZoomEnd:(W,ee)=>{let{onViewportChangeEnd:le,onMoveEnd:ae}=z.getState();ae?.(W,ee),le?.(ee)}});let{x:J,y:P,zoom:ne}=L.current.getViewport();return z.setState({panZoom:L.current,domNode:q.current.closest(".react-flow")}),M.setState({transform:[J,P,ne]}),()=>{L.current?.destroy()}}},j=[U,z,M],e[9]=z,e[10]=U,e[11]=M,e[12]=V,e[13]=j):(V=e[12],j=e[13]),(0,K.useEffect)(V,j);let Z,G;e[14]!==R||e[15]!==v||e[16]!==p||e[17]!==n||e[18]!==X||e[19]!==i||e[20]!==O||e[21]!==x||e[22]!==D||e[23]!==T||e[24]!==C||e[25]!==E||e[26]!==H||e[27]!==Y||e[28]!==A||e[29]!==N||e[30]!==w?(Z=()=>{L.current?.update({onPaneContextMenu:n,zoomOnScroll:w,zoomOnPinch:N,panOnScroll:x,panActivationKeyPressed:i,panOnScrollSpeed:T,panOnScrollMode:D,zoomOnDoubleClick:A,panOnDrag:O,zoomActivationKeyPressed:Y,preventScrolling:E,noPanClassName:v,userSelectionActive:H,noWheelClassName:p,lib:"react",onTransformChange:X,connectionInProgress:R,paneDragThreshold:C})},G=[n,w,N,x,i,T,D,A,O,Y,E,v,H,p,X,R,C],e[14]=R,e[15]=v,e[16]=p,e[17]=n,e[18]=X,e[19]=i,e[20]=O,e[21]=x,e[22]=D,e[23]=T,e[24]=C,e[25]=E,e[26]=H,e[27]=Y,e[28]=A,e[29]=N,e[30]=w,e[31]=Z,e[32]=G):(Z=e[31],G=e[32]),(0,K.useEffect)(Z,G);let $;return e[33]===h?$=e[34]:($=(0,k.jsx)("div",{className:"react-flow__renderer",ref:q,style:Qf,children:h}),e[33]=h,e[34]=$),$}function y7(t){return t.connection.inProgress}function p7(t){return t.userSelectionActive}function v7(){let t=(0,te.c)(4),e=he(S7),n=U8(So(b7));if(!(e&&n))return null;let l=`translate(${n.x}px, ${n.y}px)`,o;return t[0]!==l||t[1]!==n.height||t[2]!==n.width?(o=(0,k.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:l}}),t[0]=l,t[1]=n.height,t[2]=n.width,t[3]=o):o=t[3],o}function b7(t){return t.userSelectionRect}function S7(t){return t.userSelectionActive}function _7(t){let e=(0,te.c)(79),{isSelecting:n,selectionKeyPressed:l,selectionMode:o,panOnDrag:a,autoPanOnSelection:i,paneDragThreshold:r,selectionOnDrag:u,onSelectionStart:c,onSelectionEnd:s,onPaneClick:d,onPaneContextMenu:f,onPaneScroll:m,onPaneMouseEnter:b,onPaneMouseMove:y,onPaneMouseLeave:S,children:h}=t,p=o===void 0?ju.Full:o,v=(0,K.useRef)(0),{optionsStore:g,viewportStore:_,connectionStore:C,nodesStore:w,edgesStore:N,selectionStore:x}=Ee(),T=he(z7),D=he(M7),A=he(C7),O=he(N7),E=kn(E7),z=D&&(n||T),M=(0,K.useRef)(null),H=(0,K.useRef)(),R;e[0]===Symbol.for("react.memo_cache_sentinel")?(R=new Set,e[0]=R):R=e[0];let Y=(0,K.useRef)(R),q;e[1]===Symbol.for("react.memo_cache_sentinel")?(q=new Set,e[1]=q):q=e[1];let L=(0,K.useRef)(q),I=(0,K.useRef)(!1),U=(0,K.useRef)(!1),B;e[2]===Symbol.for("react.memo_cache_sentinel")?(B={x:0,y:0},e[2]=B):B=e[2];let X=(0,K.useRef)(B),V=(0,K.useRef)(!1),j;e[3]!==C||e[4]!==d||e[5]!==g?(j=F=>{if(U.current||I.current||C.getState().connection.inProgress){U.current=!1,I.current=!1;return}let{nodesSelectionActive:fe,onClickConnectEnd:ye,resetSelectedElements:Te}=g.getState(),{connectionClickStartHandle:re,connection:Le}=C.getState();if(re){let _e=structuredClone(Le);delete _e.inProgress,_e.toPosition=_e.toHandle?_e.toHandle.position:null,ye?.(F.nativeEvent,_e),g.getState().updateConnectionClickStart(null)}d?.(F),Te(),fe&&g.setState({nodesSelectionActive:!1})},e[3]=C,e[4]=d,e[5]=g,e[6]=j):j=e[6];let Z=j,G;e[7]!==f||e[8]!==a?(G=F=>{Array.isArray(a)&&a?.includes(2)?F.preventDefault():f?.(F)},e[7]=f,e[8]=a,e[9]=G):G=e[9];let $=G,J;e[10]===m?J=e[11]:(J=m?F=>m(F):void 0,e[10]=m,e[11]=J);let P=J,ne;e[12]===Symbol.for("react.memo_cache_sentinel")?(ne=F=>{U.current&&(F.stopPropagation(),U.current=!1)},e[12]=ne):ne=e[12];let W=ne,ee;e[13]!==n||e[14]!==g||e[15]!==a||e[16]!==l||e[17]!==u||e[18]!==x||e[19]!==_?(ee=F=>{if(F.pointerType==="touch"&&a!==!1&&!l)return;let{domNode:fe}=g.getState(),{transform:ye}=_.getState();if(H.current=fe?.getBoundingClientRect(),!H.current)return;let Te=F.target===M.current;if(!Te&&F.target.closest(".nokey")||!n||!(u&&Te||l)||F.button!==0||!F.isPrimary)return;F.target?.setPointerCapture?.(F.pointerId),U.current=!1;let{x:re,y:Le}=Mn(F.nativeEvent,H.current),_e=la({x:re,y:Le},ye);x.setState({userSelectionRect:{width:0,height:0,startX:_e.x,startY:_e.y,x:re,y:Le}}),Te||(F.stopPropagation(),F.preventDefault())},e[13]=n,e[14]=g,e[15]=a,e[16]=l,e[17]=u,e[18]=x,e[19]=_,e[20]=ee):ee=e[20];let le=ee,ae;e[21]!==N||e[22]!==w||e[23]!==g||e[24]!==p||e[25]!==x||e[26]!==_?(ae=function(F,fe){let{userSelectionRect:ye}=x.getState();if(!ye)return;let{transform:Te}=_.getState(),{nodeLookup:re}=w.getState(),{edgeLookup:Le,connectionLookup:_e}=N.getState(),{emitNodeChanges:xt,emitEdgeChanges:ct,defaultEdgeOptions:pt}=g.getState(),vt={x:ye.startX,y:ye.startY},{x:lt,y:jt}=oa(vt,Te),Qt={startX:vt.x,startY:vt.y,x:F<lt?F:lt,y:fe<jt?fe:jt,width:Math.abs(F-lt),height:Math.abs(fe-jt)},Tl=Y.current,Ol=L.current;Y.current=new Set(wf(re,Qt,Te,p===ju.Partial,!0).map(w7)),L.current=new Set;let Al=pt?.selectable??!0;for(let _o of Y.current){let Dl=_e.get(_o);if(Dl)for(let{edgeId:Rl}of Dl.values()){let Hl=Le.get(Rl);Hl&&(Hl.selectable??Al)&&L.current.add(Rl)}}Ag(Tl,Y.current)||xt(ia(re,Y.current)),Ag(Ol,L.current)||ct(ia(Le,L.current)),x.setState({userSelectionRect:Qt}),g.setState(x7)},e[21]=N,e[22]=w,e[23]=g,e[24]=p,e[25]=x,e[26]=_,e[27]=ae):ae=e[27];let oe=ae,ie;e[28]!==i||e[29]!==O||e[30]!==oe||e[31]!==A?(ie=()=>{if(!i||!H.current)return;let[F,fe]=Ef(X.current,H.current,O);A({x:F,y:fe}).then(ye=>{if(!U.current||!ye){v.current=requestAnimationFrame(ie);return}let{x:Te,y:re}=X.current;oe(Te,re),v.current=requestAnimationFrame(ie)})},e[28]=i,e[29]=O,e[30]=oe,e[31]=A,e[32]=ie):ie=e[32];let ce;e[33]===Symbol.for("react.memo_cache_sentinel")?(ce=()=>{cancelAnimationFrame(v.current),v.current=0,V.current=!1},e[33]=ce):ce=e[33];let me=ce,we,Ae;e[34]===Symbol.for("react.memo_cache_sentinel")?(we=()=>()=>me(),Ae=[],e[34]=we,e[35]=Ae):(we=e[34],Ae=e[35]),(0,K.useEffect)(we,Ae);let Se;e[36]!==ie||e[37]!==oe||e[38]!==c||e[39]!==g||e[40]!==r||e[41]!==l||e[42]!==x||e[43]!==_?(Se=F=>{let{userSelectionRect:fe}=x.getState(),{transform:ye}=_.getState(),{resetSelectedElements:Te}=g.getState();if(!H.current||!fe)return;let{x:re,y:Le}=Mn(F.nativeEvent,H.current);X.current={x:re,y:Le};let _e=oa({x:fe.startX,y:fe.startY},ye);if(!U.current){let xt=l?0:r;if(Math.hypot(re-_e.x,Le-_e.y)<=xt)return;Te(),c?.(F)}U.current=!0,V.current||(ie(),V.current=!0),oe(re,Le)},e[36]=ie,e[37]=oe,e[38]=c,e[39]=g,e[40]=r,e[41]=l,e[42]=x,e[43]=_,e[44]=Se):Se=e[44];let pe=Se,De;e[45]!==C||e[46]!==z||e[47]!==Z||e[48]!==s||e[49]!==g||e[50]!==x||e[51]!==T?(De=F=>{if(!z)F.target===M.current&&C.getState().connection.inProgress&&(I.current=!0);else if(F.button===0){if(F.target?.releasePointerCapture?.(F.pointerId),!T&&F.target===M.current&&x.getState().userSelectionRect&&Z?.(F),g.setState({userSelectionActive:!1}),x.setState({userSelectionRect:null}),U.current){s?.(F);let fe=Y.current.size>0;g.getState().nodesSelectionActive!==fe&&g.setState({nodesSelectionActive:fe})}me()}},e[45]=C,e[46]=z,e[47]=Z,e[48]=s,e[49]=g,e[50]=x,e[51]=T,e[52]=De):De=e[52];let Ne=De,Ce;e[53]===Symbol.for("react.memo_cache_sentinel")?(Ce=F=>{F.target?.releasePointerCapture?.(F.pointerId),me()},e[53]=Ce):Ce=e[53];let Xe=Ce,Ke;if(e[54]!==E||e[55]!==n||e[56]!==a){let F=a===!0||Array.isArray(a)&&a.includes(0);Ke=dt(["react-flow__pane",{draggable:F,dragging:E,selection:n}]),e[54]=E,e[55]=n,e[56]=a,e[57]=Ke}else Ke=e[57];let Me;e[58]!==z||e[59]!==Z?(Me=z?void 0:F=>Xg(F,Z,M),e[58]=z,e[59]=Z,e[60]=Me):Me=e[60];let Be;e[61]===$?Be=e[62]:(Be=F=>Xg(F,$,M),e[61]=$,e[62]=Be);let ze;e[63]===P?ze=e[64]:(ze=F=>Xg(F,P,M),e[63]=P,e[64]=ze);let Ue=z?void 0:b,Ve=z?pe:y,Ie=z?Xe:void 0,qe=z?le:void 0,Ye=z?W:void 0,Pe;e[65]===Symbol.for("react.memo_cache_sentinel")?(Pe=(0,k.jsx)(v7,{}),e[65]=Pe):Pe=e[65];let at;return e[66]!==h||e[67]!==S||e[68]!==Ne||e[69]!==Ke||e[70]!==Me||e[71]!==Be||e[72]!==ze||e[73]!==Ue||e[74]!==Ve||e[75]!==Ie||e[76]!==qe||e[77]!==Ye?(at=(0,k.jsxs)("div",{className:Ke,onClick:Me,onContextMenu:Be,onWheel:ze,onPointerEnter:Ue,onPointerMove:Ve,onPointerUp:Ne,onPointerCancel:Ie,onPointerDownCapture:qe,onClickCapture:Ye,onPointerLeave:S,ref:M,style:Qf,children:[h,Pe]}),e[66]=h,e[67]=S,e[68]=Ne,e[69]=Ke,e[70]=Me,e[71]=Be,e[72]=ze,e[73]=Ue,e[74]=Ve,e[75]=Ie,e[76]=qe,e[77]=Ye,e[78]=at):at=e[78],at}function x7(t){return t.userSelectionActive&&!t.nodesSelectionActive?t:{userSelectionActive:!0,nodesSelectionActive:!1}}function w7(t){return t.id}function E7(t){return t.paneDragging}function N7(t){return t.autoPanSpeed}function C7(t){return t.panBy}function M7(t){return t.elementsSelectable}function z7(t){return t.userSelectionActive}function Gg({id:t,optionsStore:e,nodesStore:n,unselect:l=!1,nodeRef:o}){let{addSelectedNodes:a,unselectNodesAndEdges:i,multiSelectionActive:r,onError:u,nodesSelectionActive:c}=e.getState(),{nodeLookup:s}=n.getState(),d=s.get(t);d?(c&&e.setState({nodesSelectionActive:!1}),d.selected?(l||d.selected&&r)&&(i({nodes:[d],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):a([t])):u?.("012",mn.error012(t))}function D4(t){let e=(0,te.c)(16),{nodeRef:n,disabled:l,noDragClassName:o,handleSelector:a,nodeId:i,isSelectable:r}=t,u=l!==void 0&&l,{optionsStore:c,viewportStore:s,nodesStore:d,edgesStore:f}=Ee(),[m,b]=(0,K.useState)(!1),y=(0,K.useRef)(),S,h;e[0]!==u||e[1]!==f||e[2]!==n||e[3]!==d||e[4]!==c||e[5]!==s?(S=()=>{if(!u)return y.current=wS({getStoreItems:()=>{let{nodes:g,nodeLookup:_}=d.getState(),{edges:C}=f.getState(),{transform:w}=s.getState();return{...c.getState(),nodes:g,nodeLookup:_,edges:C,transform:w}},onNodeMouseDown:g=>{Gg({id:g,optionsStore:c,nodesStore:d,nodeRef:n})},onDragStart:()=>{b(!0)},onDragStop:()=>{b(!1)}}),()=>{y.current?.destroy(),y.current=void 0}},h=[u,c,s,d,f,n],e[0]=u,e[1]=f,e[2]=n,e[3]=d,e[4]=c,e[5]=s,e[6]=S,e[7]=h):(S=e[6],h=e[7]),(0,K.useEffect)(S,h);let p,v;return e[8]!==u||e[9]!==a||e[10]!==r||e[11]!==o||e[12]!==i||e[13]!==n?(p=()=>{!u&&n.current&&y.current&&y.current.update({noDragClassName:o,handleSelector:a,domNode:n.current,isSelectable:r,nodeId:i})},v=[o,a,u,r,n,i],e[8]=u,e[9]=a,e[10]=r,e[11]=o,e[12]=i,e[13]=n,e[14]=p,e[15]=v):(p=e[14],v=e[15]),(0,K.useEffect)(p,v),m}function R4(){let t=(0,te.c)(3),{optionsStore:e,nodesStore:n}=Ee(),l;return t[0]!==n||t[1]!==e?(l=o=>{let{nodeExtent:a,snapToGrid:i,snapGrid:r,nodesDraggable:u,onError:c,updateNodePositions:s,nodeOrigin:d}=e.getState(),{nodeLookup:f}=n.getState(),m=new Map,b=T7(u),y=i?r[0]:5,S=i?r[1]:5,h=o.direction.x*y*o.factor,p=o.direction.y*S*o.factor;for(let[,v]of f){if(!b(v))continue;let g={x:v.internals.positionAbsolute.x+h,y:v.internals.positionAbsolute.y+p};i&&(g=Xi(g,r));let{position:_,positionAbsolute:C}=Cg({nodeId:v.id,nextPosition:g,nodeLookup:f,nodeExtent:a,nodeOrigin:d,onError:c});v.position=_,v.internals.positionAbsolute=C,m.set(v.id,v)}s(m)},t[0]=n,t[1]=e,t[2]=l):l=t[2],l}function A7(t){let e=(0,te.c)(3),{children:n}=t,l=he(So(D7)),o;return e[0]!==n||e[1]!==l?(o=(0,k.jsx)(B4.Provider,{value:l,children:n}),e[0]=n,e[1]=l,e[2]=o):o=e[2],o}function D7(t){return{connectOnClick:t.connectOnClick,noPanClassName:t.noPanClassName,rfId:t.rfId,connectionMode:t.connectionMode}}function R7(){let t=(0,K.useContext)(B4);if(!t)throw Error("useHandleConfig must be used within a HandleConfigProvider");return t}function H7(t){let e=(0,te.c)(2),n;return e[0]===t?n=e[1]:(n=l=>{let{connection:o}=l;return t?t(o):o},e[0]=t,e[1]=n),Qg(So(n))}function B7(t){let e=(0,te.c)(5),{optionsStore:n,connectionStore:l}=Ee(),o;e[0]!==t||e[1]!==n?(o=u=>n.getState().pubSub.subscribeToConnectionForHandle(t,u),e[0]=t,e[1]=n,e[2]=o):o=e[2];let a=o,i;e[3]===l?i=e[4]:(i=()=>l.getState(),e[3]=l,e[4]=i);let r=i;return(0,K.useSyncExternalStore)(a,r,r)}function L7(t,e){let n=(0,te.c)(85),l,o,a,i,r,u,c,s,d,f,m,b,y;n[0]===t?(l=n[1],o=n[2],a=n[3],i=n[4],r=n[5],u=n[6],c=n[7],s=n[8],d=n[9],f=n[10],m=n[11],b=n[12],y=n[13]):({type:d,position:f,isValidConnection:i,isConnectable:m,isConnectableStart:b,isConnectableEnd:y,id:a,onConnect:r,children:l,className:o,onMouseDown:u,onTouchStart:c,...s}=t,n[0]=t,n[1]=l,n[2]=o,n[3]=a,n[4]=i,n[5]=r,n[6]=u,n[7]=c,n[8]=s,n[9]=d,n[10]=f,n[11]=m,n[12]=b,n[13]=y);let S=d===void 0?"source":d,h=f===void 0?ot.Top:f,p=m===void 0||m,v=b===void 0||b,g=y===void 0||y,_=a||null,C=S==="target",{optionsStore:w,viewportStore:N,connectionStore:x,nodesStore:T,edgesStore:D}=Ee(),{connectOnClick:A,noPanClassName:O,rfId:E,connectionMode:z}=R7(),M=H4();M||w.getState().onError?.("010",mn.error010());let H=M||"",R;n[14]!==_||n[15]!==H||n[16]!==S?(R={nodeId:H,type:S,id:_},n[14]=_,n[15]=H,n[16]=S,n[17]=R):R=n[17];let Y=B7(R),q,L,I,U,B,X,V;if(n[18]!==o||n[19]!==Y||n[20]!==z||n[21]!==x||n[22]!==D||n[23]!==_||n[24]!==p||n[25]!==g||n[26]!==v||n[27]!==C||n[28]!==i||n[29]!==O||n[30]!==M||n[31]!==T||n[32]!==r||n[33]!==u||n[34]!==c||n[35]!==w||n[36]!==h||n[37]!==E||n[38]!==S||n[39]!==N){let G=Y7(Y,M,_,S,z),$;n[47]!==D||n[48]!==r||n[49]!==w?($=W=>{let{defaultEdgeOptions:ee,onConnect:le,hasDefaultEdges:ae}=w.getState(),oe={...ee,...W};if(ae){let{edges:ie}=D.getState(),{setEdges:ce,onError:me}=w.getState();ce(F8(oe,ie,{onError:me}))}le?.(oe),r?.(oe)},n[47]=D,n[48]=r,n[49]=w,n[50]=$):$=n[50];let J=$,P;n[51]!==x||n[52]!==_||n[53]!==v||n[54]!==C||n[55]!==i||n[56]!==M||n[57]!==T||n[58]!==J||n[59]!==u||n[60]!==c||n[61]!==w||n[62]!==N?(P=W=>{if(!M)return;let ee=Bi(W.nativeEvent);if(v&&(ee&&W.button===0||!ee)){let le=w.getState();Bf.onPointerDown(W.nativeEvent,{handleDomNode:W.currentTarget,autoPanOnConnect:le.autoPanOnConnect,connectionMode:le.connectionMode,connectionRadius:le.connectionRadius,domNode:le.domNode,nodeLookup:T.getState().nodeLookup,lib:"react",isTarget:C,handleId:_,nodeId:M,flowId:le.rfId,panBy:le.panBy,cancelConnection:le.cancelConnection,onConnectStart:le.onConnectStart,onConnectEnd:(...ae)=>{let oe=ae;return w.getState().onConnectEnd?.(...oe)},updateConnection:le.updateConnection,onConnect:J,isValidConnection:i||((...ae)=>{let oe=ae;return w.getState().isValidConnection?.(...oe)??!0}),getTransform:()=>N.getState().transform,getFromHandle:()=>x.getState().connection.fromHandle,autoPanSpeed:le.autoPanSpeed,dragThreshold:le.connectionDragThreshold})}ee?u?.(W):c?.(W)},n[51]=x,n[52]=_,n[53]=v,n[54]=C,n[55]=i,n[56]=M,n[57]=T,n[58]=J,n[59]=u,n[60]=c,n[61]=w,n[62]=N,n[63]=P):P=n[63],L=P;let ne;n[64]!==x||n[65]!==_||n[66]!==v||n[67]!==i||n[68]!==M||n[69]!==T||n[70]!==J||n[71]!==w||n[72]!==S?(ne=W=>{let{onClickConnectStart:ee,onClickConnectEnd:le,updateConnectionClickStart:ae,connectionMode:oe,isValidConnection:ie,rfId:ce}=w.getState(),{connectionClickStartHandle:me,connection:we}=x.getState(),{nodeLookup:Ae}=T.getState();if(!M||!me&&!v)return;if(!me){ee?.(W.nativeEvent,{nodeId:M,handleId:_,handleType:S}),ae({nodeId:M,type:S,id:_});return}let Se=Rg(W.target),pe=i||ie,{connection:De,isValid:Ne}=Bf.isValid(W.nativeEvent,{handle:{nodeId:M,id:_,type:S},connectionMode:oe,fromNodeId:me.nodeId,fromHandleId:me.id||null,fromType:me.type,isValidConnection:pe,flowId:ce,doc:Se,lib:"react",nodeLookup:Ae});Ne&&De&&J(De);let Ce=structuredClone(we);delete Ce.inProgress,Ce.toPosition=Ce.toHandle?Ce.toHandle.position:null,le?.(W,Ce),ae(null)},n[64]=x,n[65]=_,n[66]=v,n[67]=i,n[68]=M,n[69]=T,n[70]=J,n[71]=w,n[72]=S,n[73]=ne):ne=n[73],q=ne,X=_,V=M,I=h,U=`${E}-${M}-${_}-${S}`,B=dt(["react-flow__handle",`react-flow__handle-${h}`,"nodrag",O,o,{source:!C,target:C,connectable:p,connectablestart:v,connectableend:g,clickconnecting:G.clickConnecting,connectingfrom:G.connectingFrom,connectingto:G.connectingTo,valid:G.valid,connectionindicator:p&&(!G.connectionInProgress||G.isPossibleEndHandle)&&(G.connectionInProgress||G.clickConnecting?g:v)}]),n[18]=o,n[19]=Y,n[20]=z,n[21]=x,n[22]=D,n[23]=_,n[24]=p,n[25]=g,n[26]=v,n[27]=C,n[28]=i,n[29]=O,n[30]=M,n[31]=T,n[32]=r,n[33]=u,n[34]=c,n[35]=w,n[36]=h,n[37]=E,n[38]=S,n[39]=N,n[40]=q,n[41]=L,n[42]=I,n[43]=U,n[44]=B,n[45]=X,n[46]=V}else q=n[40],L=n[41],I=n[42],U=n[43],B=n[44],X=n[45],V=n[46];let j=A?q:void 0,Z;return n[74]!==l||n[75]!==L||n[76]!==e||n[77]!==s||n[78]!==I||n[79]!==U||n[80]!==B||n[81]!==j||n[82]!==X||n[83]!==V?(Z=(0,k.jsx)("div",{"data-handleid":X,"data-nodeid":V,"data-handlepos":I,"data-id":U,className:B,onMouseDown:L,onTouchStart:L,onClick:j,ref:e,...s,children:l}),n[74]=l,n[75]=L,n[76]=e,n[77]=s,n[78]=I,n[79]=U,n[80]=B,n[81]=j,n[82]=X,n[83]=V,n[84]=Z):Z=n[84],Z}function k7(t){let e=(0,te.c)(6),{data:n,isConnectable:l,sourcePosition:o}=t,a=o===void 0?ot.Bottom:o,i=n?.label,r;e[0]!==l||e[1]!==a?(r=(0,k.jsx)(zl,{type:"source",position:a,isConnectable:l}),e[0]=l,e[1]=a,e[2]=r):r=e[2];let u;return e[3]!==i||e[4]!==r?(u=(0,k.jsxs)(k.Fragment,{children:[i,r]}),e[3]=i,e[4]=r,e[5]=u):u=e[5],u}function X7(t){let e=(0,te.c)(10),{data:n,isConnectable:l,targetPosition:o,sourcePosition:a}=t,i=o===void 0?ot.Top:o,r=a===void 0?ot.Bottom:a,u;e[0]!==l||e[1]!==i?(u=(0,k.jsx)(zl,{type:"target",position:i,isConnectable:l}),e[0]=l,e[1]=i,e[2]=u):u=e[2];let c=n?.label,s;e[3]!==l||e[4]!==r?(s=(0,k.jsx)(zl,{type:"source",position:r,isConnectable:l}),e[3]=l,e[4]=r,e[5]=s):s=e[5];let d;return e[6]!==u||e[7]!==c||e[8]!==s?(d=(0,k.jsxs)(k.Fragment,{children:[u,c,s]}),e[6]=u,e[7]=c,e[8]=s,e[9]=d):d=e[9],d}function V7(){return null}function q7(t){let e=(0,te.c)(6),{data:n,isConnectable:l,targetPosition:o}=t,a=o===void 0?ot.Top:o,i;e[0]!==l||e[1]!==a?(i=(0,k.jsx)(zl,{type:"target",position:a,isConnectable:l}),e[0]=l,e[1]=a,e[2]=i):i=e[2];let r=n?.label,u;return e[3]!==i||e[4]!==r?(u=(0,k.jsxs)(k.Fragment,{children:[i,r]}),e[3]=i,e[4]=r,e[5]=u):u=e[5],u}function Z7(t){return t.internals.handleBounds===void 0?{width:t.width??t.initialWidth??t.style?.width,height:t.height??t.initialHeight??t.style?.height}:{width:t.width??t.style?.width,height:t.height??t.style?.height}}function j7(t){let e=(0,te.c)(26),{onSelectionContextMenu:n,noPanClassName:l,disableKeyboardA11y:o}=t,{nodesStore:a}=Ee(),{width:i,height:r,x:u,y:c}=ji(So(G7)),s=he(K7),{transform:d}=kn(),f=`translate(${d[0]}px,${d[1]}px) scale(${d[2]}) translate(${u}px,${c}px)`,m=R4(),b=(0,K.useRef)(null),y,S;e[0]===o?(y=e[1],S=e[2]):(y=()=>{o||b.current?.focus({preventScroll:!0})},S=[o],e[0]=o,e[1]=y,e[2]=S),(0,K.useEffect)(y,S);let h=!s&&i!==null&&r!==null,p=!h,v;if(e[3]===p?v=e[4]:(v={nodeRef:b,disabled:p},e[3]=p,e[4]=v),D4(v),!h)return null;let g;e[5]!==a||e[6]!==n?(g=n?z=>{let M=a.getState().nodes.filter(Q7);n(z,M)}:void 0,e[5]=a,e[6]=n,e[7]=g):g=e[7];let _=g,C;e[8]===m?C=e[9]:(C=z=>{Object.prototype.hasOwnProperty.call(Zf,z.key)&&(z.preventDefault(),m({direction:Zf[z.key],factor:z.shiftKey?4:1}))},e[8]=m,e[9]=C);let w=C,N;e[10]===l?N=e[11]:(N=dt(["react-flow__nodesselection","react-flow__container",l]),e[10]=l,e[11]=N);let x;e[12]===f?x=e[13]:(x={transform:f},e[12]=f,e[13]=x);let T=o?void 0:-1,D=o?void 0:w,A;e[14]!==r||e[15]!==i?(A={width:i,height:r},e[14]=r,e[15]=i,e[16]=A):A=e[16];let O;e[17]!==_||e[18]!==D||e[19]!==A||e[20]!==T?(O=(0,k.jsx)("div",{ref:b,className:"react-flow__nodesselection-rect",onContextMenu:_,tabIndex:T,onKeyDown:D,style:A}),e[17]=_,e[18]=D,e[19]=A,e[20]=T,e[21]=O):O=e[21];let E;return e[22]!==O||e[23]!==N||e[24]!==x?(E=(0,k.jsx)("div",{className:N,style:x,children:O}),e[22]=O,e[23]=N,e[24]=x,e[25]=E):E=e[25],E}function Q7(t){return t.selected}function K7(t){return t.userSelectionActive}function U4(t){let e=(0,te.c)(54),{children:n,onPaneClick:l,onPaneMouseEnter:o,onPaneMouseMove:a,onPaneMouseLeave:i,onPaneContextMenu:r,onPaneScroll:u,paneDragThreshold:c,deleteKeyCode:s,selectionKeyCode:d,selectionOnDrag:f,selectionMode:m,onSelectionStart:b,onSelectionEnd:y,multiSelectionKeyCode:S,panActivationKeyCode:h,zoomActivationKeyCode:p,elementsSelectable:v,zoomOnScroll:g,zoomOnPinch:_,panOnScroll:C,panOnScrollSpeed:w,panOnScrollMode:N,zoomOnDoubleClick:x,panOnDrag:T,autoPanOnSelection:D,defaultViewport:A,translateExtent:O,minZoom:E,maxZoom:z,preventScrolling:M,onSelectionContextMenu:H,noWheelClassName:R,noPanClassName:Y,disableKeyboardA11y:q,onViewportChange:L,isControlledViewport:I}=t,U=he($7),B=he(I7),X;e[0]===Symbol.for("react.memo_cache_sentinel")?(X={target:y4},e[0]=X):X=e[0];let V=Ju(d,X),j;e[1]===Symbol.for("react.memo_cache_sentinel")?(j={target:y4},e[1]=j):j=e[1];let Z=Ju(h,j),G=Z||T,$=Z||C,J;e[2]!==G||e[3]!==f?(J=f&&!TS(G??!0),e[2]=G,e[3]=f,e[4]=J):J=e[4];let P=J,ne=V||B||P,W;e[5]!==s||e[6]!==S?(W={deleteKeyCode:s,multiSelectionKeyCode:S},e[5]=s,e[6]=S,e[7]=W):W=e[7],h7(W);let ee=!V&&G,le=!!ne,ae;e[8]!==q||e[9]!==Y||e[10]!==U||e[11]!==H?(ae=U&&(0,k.jsx)(j7,{onSelectionContextMenu:H,noPanClassName:Y,disableKeyboardA11y:q}),e[8]=q,e[9]=Y,e[10]=U,e[11]=H,e[12]=ae):ae=e[12];let oe;e[13]!==P||e[14]!==D||e[15]!==n||e[16]!==l||e[17]!==r||e[18]!==o||e[19]!==i||e[20]!==a||e[21]!==u||e[22]!==y||e[23]!==b||e[24]!==G||e[25]!==c||e[26]!==V||e[27]!==m||e[28]!==le||e[29]!==ae?(oe=(0,k.jsxs)(_7,{onSelectionStart:b,onSelectionEnd:y,onPaneClick:l,onPaneMouseEnter:o,onPaneMouseMove:a,onPaneMouseLeave:i,onPaneContextMenu:r,onPaneScroll:u,panOnDrag:G,autoPanOnSelection:D,isSelecting:le,selectionMode:m,selectionKeyPressed:V,paneDragThreshold:c,selectionOnDrag:P,children:[n,ae]}),e[13]=P,e[14]=D,e[15]=n,e[16]=l,e[17]=r,e[18]=o,e[19]=i,e[20]=a,e[21]=u,e[22]=y,e[23]=b,e[24]=G,e[25]=c,e[26]=V,e[27]=m,e[28]=le,e[29]=ae,e[30]=oe):oe=e[30];let ie;return e[31]!==A||e[32]!==v||e[33]!==I||e[34]!==z||e[35]!==E||e[36]!==Y||e[37]!==R||e[38]!==r||e[39]!==L||e[40]!==Z||e[41]!==$||e[42]!==N||e[43]!==w||e[44]!==c||e[45]!==M||e[46]!==ee||e[47]!==oe||e[48]!==O||e[49]!==p||e[50]!==x||e[51]!==_||e[52]!==g?(ie=(0,k.jsx)(m7,{onPaneContextMenu:r,elementsSelectable:v,zoomOnScroll:g,zoomOnPinch:_,panOnScroll:$,panActivationKeyPressed:Z,panOnScrollSpeed:w,panOnScrollMode:N,zoomOnDoubleClick:x,panOnDrag:ee,defaultViewport:A,translateExtent:O,minZoom:E,maxZoom:z,zoomActivationKeyCode:p,preventScrolling:M,noWheelClassName:R,noPanClassName:Y,onViewportChange:L,isControlledViewport:I,paneDragThreshold:c,children:oe}),e[31]=A,e[32]=v,e[33]=I,e[34]=z,e[35]=E,e[36]=Y,e[37]=R,e[38]=r,e[39]=L,e[40]=Z,e[41]=$,e[42]=N,e[43]=w,e[44]=c,e[45]=M,e[46]=ee,e[47]=oe,e[48]=O,e[49]=p,e[50]=x,e[51]=_,e[52]=g,e[53]=ie):ie=e[53],ie}function I7(t){return t.userSelectionActive}function $7(t){return t.nodesSelectionActive}function F7(t){let e=(0,te.c)(5),n;e[0]===t?n=e[1]:(n=a=>t?a:void 0,e[0]=t,e[1]=n);let l=kn(n),o;return e[2]!==t||e[3]!==l?(o=P7(t,l),e[2]=t,e[3]=l,e[4]=o):o=e[4],ji(So(o))}function W7(){let t=(0,te.c)(5),{optionsStore:e}=Ee(),n;t[0]===e?n=t[1]:(n=()=>typeof ResizeObserver>"u"?null:new ResizeObserver(i=>{let r=new Map;i.forEach(u=>{let c=u.target.getAttribute("data-id");r.set(c,{id:c,nodeElement:u.target,force:!0})}),e.getState().updateNodeInternals(r)}),t[0]=e,t[1]=n);let[l]=(0,K.useState)(n),o,a;return t[2]===l?(o=t[3],a=t[4]):(o=()=>()=>{l?.disconnect()},a=[l],t[2]=l,t[3]=o,t[4]=a),(0,K.useEffect)(o,a),l}function Gf(t){let e=(0,te.c)(6),{optionsStore:n,nodesStore:l}=Ee(),o;e[0]!==t||e[1]!==n?(o=u=>n.getState().pubSub.subscribeToNode(t,u),e[0]=t,e[1]=n,e[2]=o):o=e[2];let a=o,i;e[3]!==t||e[4]!==l?(i=()=>l.getState().nodeLookup.get(t),e[3]=t,e[4]=l,e[5]=i):i=e[5];let r=i;return(0,K.useSyncExternalStore)(a,r,r)}function eM(t){let e=(0,te.c)(23),{node:n,nodeType:l,hasDimensions:o,resizeObserver:a}=t,{optionsStore:i}=Ee(),r=(0,K.useRef)(null),u=(0,K.useRef)(null),c=(0,K.useRef)(n.sourcePosition),s=(0,K.useRef)(n.targetPosition),d=(0,K.useRef)(l),f=o&&!!n.internals.handleBounds,m;e[0]!==f||e[1]!==n.hidden||e[2]!==a?(m=()=>{!r.current||n.hidden||f&&u.current===r.current||(u.current&&a?.unobserve(u.current),a?.observe(r.current),u.current=r.current)},e[0]=f,e[1]=n.hidden,e[2]=a,e[3]=m):m=e[3];let b;e[4]!==f||e[5]!==n.hidden||e[6]!==n.measured.height||e[7]!==n.measured.width?(b=[f,n.hidden,n.measured.width,n.measured.height],e[4]=f,e[5]=n.hidden,e[6]=n.measured.height,e[7]=n.measured.width,e[8]=b):b=e[8],(0,K.useEffect)(m,b);let y;e[9]===a?y=e[10]:(y=()=>()=>{u.current&&(a?.unobserve(u.current),u.current=null)},e[9]=a,e[10]=y);let S;e[11]===Symbol.for("react.memo_cache_sentinel")?(S=[],e[11]=S):S=e[11],(0,K.useEffect)(y,S);let h;e[12]!==n.id||e[13]!==n.sourcePosition||e[14]!==n.targetPosition||e[15]!==l||e[16]!==i?(h=()=>{if(r.current){let v=d.current!==l,g=c.current!==n.sourcePosition,_=s.current!==n.targetPosition;(v||g||_)&&(d.current=l,c.current=n.sourcePosition,s.current=n.targetPosition,i.getState().updateNodeInternals(new Map([[n.id,{id:n.id,nodeElement:r.current,force:!0}]])))}},e[12]=n.id,e[13]=n.sourcePosition,e[14]=n.targetPosition,e[15]=l,e[16]=i,e[17]=h):h=e[17];let p;return e[18]!==n.id||e[19]!==n.sourcePosition||e[20]!==n.targetPosition||e[21]!==l?(p=[n.id,l,n.sourcePosition,n.targetPosition],e[18]=n.id,e[19]=n.sourcePosition,e[20]=n.targetPosition,e[21]=l,e[22]=p):p=e[22],(0,K.useEffect)(h,p),r}function tM(t){let e=(0,te.c)(119),{id:n,onClick:l,onMouseEnter:o,onMouseMove:a,onMouseLeave:i,onContextMenu:r,onDoubleClick:u,nodesDraggable:c,elementsSelectable:s,nodesConnectable:d,nodesFocusable:f,resizeObserver:m,noDragClassName:b,noPanClassName:y,disableKeyboardA11y:S,rfId:h,nodeTypes:p,onError:v}=t,g=Gf(n),{internals:_}=g,C=g.type||"default",w=p?.[C]||m4[C];w===void 0&&(v?.("003",mn.error003(C)),C="default",w=p?.default||m4.default);let N=!!(g.draggable||c&&g.draggable===void 0),x=!!(g.selectable||s&&g.selectable===void 0),T=!!(g.connectable||d&&g.connectable===void 0),D=!!(g.focusable||f&&g.focusable===void 0),{optionsStore:A,viewportStore:O,nodesStore:E}=Ee(),z;e[0]===g?z=e[1]:(z=nS(g),e[0]=g,e[1]=z);let M=z,H;e[2]!==M||e[3]!==g||e[4]!==C||e[5]!==m?(H={node:g,nodeType:C,hasDimensions:M,resizeObserver:m},e[2]=M,e[3]=g,e[4]=C,e[5]=m,e[6]=H):H=e[6];let R=eM(H),Y=g.hidden||!N,q;e[7]!==n||e[8]!==x||e[9]!==b||e[10]!==g.dragHandle||e[11]!==R||e[12]!==Y?(q={nodeRef:R,disabled:Y,noDragClassName:b,handleSelector:g.dragHandle,nodeId:n,isSelectable:x},e[7]=n,e[8]=x,e[9]=b,e[10]=g.dragHandle,e[11]=R,e[12]=Y,e[13]=q):q=e[13];let L=D4(q),I=R4();if(g.hidden)return null;let U;e[14]===g?U=e[15]:(U=zn(g),e[14]=g,e[15]=U);let B=U,X;e[16]===g?X=e[17]:(X=Z7(g),e[16]=g,e[17]=X);let V=X,j=x||N||l||o||a||i,Z;e[18]!==_.userNode||e[19]!==o?(Z=o?F=>o(F,{..._.userNode}):void 0,e[18]=_.userNode,e[19]=o,e[20]=Z):Z=e[20];let G=Z,$;e[21]!==_.userNode||e[22]!==a?($=a?F=>a(F,{..._.userNode}):void 0,e[21]=_.userNode,e[22]=a,e[23]=$):$=e[23];let J=$,P;e[24]!==_.userNode||e[25]!==i?(P=i?F=>i(F,{..._.userNode}):void 0,e[24]=_.userNode,e[25]=i,e[26]=P):P=e[26];let ne=P,W;e[27]!==_.userNode||e[28]!==r?(W=r?F=>r(F,{..._.userNode}):void 0,e[27]=_.userNode,e[28]=r,e[29]=W):W=e[29];let ee=W,le;e[30]!==_.userNode||e[31]!==u?(le=u?F=>u(F,{..._.userNode}):void 0,e[30]=_.userNode,e[31]=u,e[32]=le):le=e[32];let ae=le,oe;e[33]!==n||e[34]!==_.userNode||e[35]!==N||e[36]!==x||e[37]!==R||e[38]!==E||e[39]!==l||e[40]!==A?(oe=F=>{let{selectNodesOnDrag:fe,nodeDragThreshold:ye}=A.getState();x&&(!fe||!N||ye>0)&&Gg({id:n,optionsStore:A,nodesStore:E,nodeRef:R}),l&&l(F,{..._.userNode})},e[33]=n,e[34]=_.userNode,e[35]=N,e[36]=x,e[37]=R,e[38]=E,e[39]=l,e[40]=A,e[41]=oe):oe=e[41];let ie=oe,ce;e[42]!==S||e[43]!==n||e[44]!==_.positionAbsolute||e[45]!==N||e[46]!==x||e[47]!==I||e[48]!==g.selected||e[49]!==R||e[50]!==E||e[51]!==A?(ce=F=>{if(!(Hg(F.nativeEvent)||S)){if(_g.includes(F.key)&&x){let fe=F.key==="Escape";Gg({id:n,optionsStore:A,nodesStore:E,unselect:fe,nodeRef:R})}else if(N&&g.selected&&Object.prototype.hasOwnProperty.call(Zf,F.key)){F.preventDefault(),I({direction:Zf[F.key],factor:F.shiftKey?4:1});let{ariaLabelConfig:fe}=A.getState(),{nodeLookup:ye}=E.getState(),Te=ye.get(n)?.internals.positionAbsolute??_.positionAbsolute;A.setState({ariaLiveMessage:fe["node.a11yDescription.ariaLiveMessage"]({direction:F.key.replace("Arrow","").toLowerCase(),x:~~Te.x,y:~~Te.y})})}}},e[42]=S,e[43]=n,e[44]=_.positionAbsolute,e[45]=N,e[46]=x,e[47]=I,e[48]=g.selected,e[49]=R,e[50]=E,e[51]=A,e[52]=ce):ce=e[52];let me=ce,we;e[53]!==S||e[54]!==n||e[55]!==g||e[56]!==B||e[57]!==R||e[58]!==A||e[59]!==O?(we=()=>{if(S||!R.current?.matches(":focus-visible"))return;let{transform:F,width:fe,height:ye}=O.getState(),{autoPanOnNodeFocus:Te,setCenter:re}=A.getState();Te&&(wf(new Map([[n,g]]),{x:0,y:0,width:fe,height:ye},F,!0).length>0||re(g.position.x+B.width/2,g.position.y+B.height/2,{zoom:F[2]}))},e[53]=S,e[54]=n,e[55]=g,e[56]=B,e[57]=R,e[58]=A,e[59]=O,e[60]=we):we=e[60];let Ae=we,Se=`react-flow__node-${C}`,pe;e[61]!==L||e[62]!==_.isParent||e[63]!==N||e[64]!==x||e[65]!==y||e[66]!==g.className||e[67]!==g.selected||e[68]!==Se?(pe=dt(["react-flow__node",Se,{[y]:N},g.className,{selected:g.selected,selectable:x,parent:_.isParent,draggable:N,dragging:L}]),e[61]=L,e[62]=_.isParent,e[63]=N,e[64]=x,e[65]=y,e[66]=g.className,e[67]=g.selected,e[68]=Se,e[69]=pe):pe=e[69];let De=`translate(${_.positionAbsolute.x}px,${_.positionAbsolute.y}px)`,Ne=j?"all":"none",Ce=M?"visible":"hidden",Xe;e[70]!==V||e[71]!==_.z||e[72]!==g.style||e[73]!==De||e[74]!==Ne||e[75]!==Ce?(Xe={zIndex:_.z,transform:De,pointerEvents:Ne,visibility:Ce,...g.style,...V},e[70]=V,e[71]=_.z,e[72]=g.style,e[73]=De,e[74]=Ne,e[75]=Ce,e[76]=Xe):Xe=e[76];let Ke=`rf__node-${n}`,Me=D?me:void 0,Be=D?0:void 0,ze=D?Ae:void 0,Ue=g.ariaRole??(D?"group":void 0),Ve=S?void 0:`${M4}-${h}`,Ie=g.selected??!1,qe=g.deletable??!0,Ye;e[77]!==w||e[78]!==L||e[79]!==n||e[80]!==_.positionAbsolute.x||e[81]!==_.positionAbsolute.y||e[82]!==_.z||e[83]!==T||e[84]!==N||e[85]!==x||e[86]!==g.data||e[87]!==g.dragHandle||e[88]!==g.parentId||e[89]!==g.sourcePosition||e[90]!==g.targetPosition||e[91]!==B||e[92]!==C||e[93]!==Ie||e[94]!==qe?(Ye=(0,k.jsx)(w,{id:n,data:g.data,type:C,positionAbsoluteX:_.positionAbsolute.x,positionAbsoluteY:_.positionAbsolute.y,selected:Ie,selectable:x,draggable:N,deletable:qe,isConnectable:T,sourcePosition:g.sourcePosition,targetPosition:g.targetPosition,dragging:L,dragHandle:g.dragHandle,zIndex:_.z,parentId:g.parentId,...B}),e[77]=w,e[78]=L,e[79]=n,e[80]=_.positionAbsolute.x,e[81]=_.positionAbsolute.y,e[82]=_.z,e[83]=T,e[84]=N,e[85]=x,e[86]=g.data,e[87]=g.dragHandle,e[88]=g.parentId,e[89]=g.sourcePosition,e[90]=g.targetPosition,e[91]=B,e[92]=C,e[93]=Ie,e[94]=qe,e[95]=Ye):Ye=e[95];let Pe;e[96]!==n||e[97]!==Ye?(Pe=(0,k.jsx)(O7,{value:n,children:Ye}),e[96]=n,e[97]=Ye,e[98]=Pe):Pe=e[98];let at;return e[99]!==n||e[100]!==g.ariaLabel||e[101]!==g.domAttributes||e[102]!==R||e[103]!==ee||e[104]!==ae||e[105]!==G||e[106]!==ne||e[107]!==J||e[108]!==ie||e[109]!==pe||e[110]!==Xe||e[111]!==Ke||e[112]!==Me||e[113]!==Be||e[114]!==ze||e[115]!==Ue||e[116]!==Ve||e[117]!==Pe?(at=(0,k.jsx)("div",{className:pe,ref:R,style:Xe,"data-id":n,"data-testid":Ke,onMouseEnter:G,onMouseMove:J,onMouseLeave:ne,onContextMenu:ee,onClick:ie,onDoubleClick:ae,onKeyDown:Me,tabIndex:Be,onFocus:ze,role:Ue,"aria-roledescription":"node","aria-describedby":Ve,"aria-label":g.ariaLabel,...g.domAttributes,children:Pe}),e[99]=n,e[100]=g.ariaLabel,e[101]=g.domAttributes,e[102]=R,e[103]=ee,e[104]=ae,e[105]=G,e[106]=ne,e[107]=J,e[108]=ie,e[109]=pe,e[110]=Xe,e[111]=Ke,e[112]=Me,e[113]=Be,e[114]=ze,e[115]=Ue,e[116]=Ve,e[117]=Pe,e[118]=at):at=e[118],at}function Y4(t){let e=(0,te.c)(41),n=he(iM),l=he(aM),o=he(oM),a=he(lM),i=F7(t.onlyRenderVisibleElements),r=W7(),u;if(e[0]!==o||e[1]!==i||e[2]!==n||e[3]!==l||e[4]!==a||e[5]!==t.disableKeyboardA11y||e[6]!==t.noDragClassName||e[7]!==t.noPanClassName||e[8]!==t.nodeExtent||e[9]!==t.nodeTypes||e[10]!==t.nodesDraggable||e[11]!==t.onNodeClick||e[12]!==t.onNodeContextMenu||e[13]!==t.onNodeDoubleClick||e[14]!==t.onNodeMouseEnter||e[15]!==t.onNodeMouseLeave||e[16]!==t.onNodeMouseMove||e[17]!==t.rfId||e[18]!==r){let s;e[20]!==o||e[21]!==n||e[22]!==l||e[23]!==a||e[24]!==t.disableKeyboardA11y||e[25]!==t.noDragClassName||e[26]!==t.noPanClassName||e[27]!==t.nodeExtent||e[28]!==t.nodeTypes||e[29]!==t.nodesDraggable||e[30]!==t.onNodeClick||e[31]!==t.onNodeContextMenu||e[32]!==t.onNodeDoubleClick||e[33]!==t.onNodeMouseEnter||e[34]!==t.onNodeMouseLeave||e[35]!==t.onNodeMouseMove||e[36]!==t.rfId||e[37]!==r?(s=d=>(0,k.jsx)(nM,{id:d,nodeTypes:t.nodeTypes,nodeExtent:t.nodeExtent,onClick:t.onNodeClick,onMouseEnter:t.onNodeMouseEnter,onMouseMove:t.onNodeMouseMove,onMouseLeave:t.onNodeMouseLeave,onContextMenu:t.onNodeContextMenu,onDoubleClick:t.onNodeDoubleClick,noDragClassName:t.noDragClassName,noPanClassName:t.noPanClassName,rfId:t.rfId,disableKeyboardA11y:t.disableKeyboardA11y,resizeObserver:r,nodesDraggable:t.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:l,elementsSelectable:o,onError:a},d),e[20]=o,e[21]=n,e[22]=l,e[23]=a,e[24]=t.disableKeyboardA11y,e[25]=t.noDragClassName,e[26]=t.noPanClassName,e[27]=t.nodeExtent,e[28]=t.nodeTypes,e[29]=t.nodesDraggable,e[30]=t.onNodeClick,e[31]=t.onNodeContextMenu,e[32]=t.onNodeDoubleClick,e[33]=t.onNodeMouseEnter,e[34]=t.onNodeMouseLeave,e[35]=t.onNodeMouseMove,e[36]=t.rfId,e[37]=r,e[38]=s):s=e[38],u=i.map(s),e[0]=o,e[1]=i,e[2]=n,e[3]=l,e[4]=a,e[5]=t.disableKeyboardA11y,e[6]=t.noDragClassName,e[7]=t.noPanClassName,e[8]=t.nodeExtent,e[9]=t.nodeTypes,e[10]=t.nodesDraggable,e[11]=t.onNodeClick,e[12]=t.onNodeContextMenu,e[13]=t.onNodeDoubleClick,e[14]=t.onNodeMouseEnter,e[15]=t.onNodeMouseLeave,e[16]=t.onNodeMouseMove,e[17]=t.rfId,e[18]=r,e[19]=u}else u=e[19];let c;return e[39]===u?c=e[40]:(c=(0,k.jsx)("div",{className:"react-flow__nodes",style:Qf,children:u}),e[39]=u,e[40]=c),c}function lM(t){return t.onError}function oM(t){return t.elementsSelectable}function aM(t){return t.nodesFocusable}function iM(t){return t.nodesConnectable}function uM(t){let e=(0,te.c)(8),n;e[0]===t?n=e[1]:(n=r=>t?r:void 0,e[0]=t,e[1]=n);let l=kn(n),o;e[2]===t?o=e[3]:(o=r=>t?r:void 0,e[2]=t,e[3]=o);let a=ji(o),i;return e[4]!==a||e[5]!==t||e[6]!==l?(i=r=>{if(!t)return r.edges.map(cM);let u=[];if(l.width&&l.height)for(let c of r.edges){let s=a.nodeLookup.get(c.source),d=a.nodeLookup.get(c.target);s&&d&&uS({sourceNode:s,targetNode:d,width:l.width,height:l.height,transform:l.transform})&&u.push(c.id)}return u},e[4]=a,e[5]=t,e[6]=l,e[7]=i):i=e[7],Kg(So(i))}function cM(t){return t.id}function gM(t){return t.defaultEdgeOptions}function mM(t){let e=(0,te.c)(6),{optionsStore:n,edgesStore:l}=Ee(),o;e[0]!==t||e[1]!==n?(o=u=>n.getState().pubSub.subscribeToEdge(t,u),e[0]=t,e[1]=n,e[2]=o):o=e[2];let a=o,i;e[3]!==l||e[4]!==t?(i=()=>l.getState().edgeLookup.get(t),e[3]=l,e[4]=t,e[5]=i):i=e[5];let r=i;return(0,K.useSyncExternalStore)(a,r,r)}function k4(t){let e=(0,te.c)(37),n,l,o,a,i,r,u,c,s,d,f;e[0]===t?(n=e[1],l=e[2],o=e[3],a=e[4],i=e[5],r=e[6],u=e[7],c=e[8],s=e[9],d=e[10],f=e[11]):({x:d,y:f,label:o,labelStyle:i,labelShowBg:u,labelBgStyle:a,labelBgPadding:c,labelBgBorderRadius:s,children:n,className:l,...r}=t,e[0]=t,e[1]=n,e[2]=l,e[3]=o,e[4]=a,e[5]=i,e[6]=r,e[7]=u,e[8]=c,e[9]=s,e[10]=d,e[11]=f);let m=u===void 0||u,b=c===void 0?yM:c,y=s===void 0?2:s,S;e[12]===Symbol.for("react.memo_cache_sentinel")?(S={x:1,y:0,width:0,height:0},e[12]=S):S=e[12];let[h,p]=(0,K.useState)(S),v;e[13]===l?v=e[14]:(v=dt(["react-flow__edge-textwrapper",l]),e[13]=l,e[14]=v);let g=v,_=(0,K.useRef)(null),C;e[15]===Symbol.for("react.memo_cache_sentinel")?(C=()=>{if(_.current){let E=_.current.getBBox();p({x:E.x,y:E.y,width:E.width,height:E.height})}},e[15]=C):C=e[15];let w;if(e[16]===o?w=e[17]:(w=[o],e[16]=o,e[17]=w),(0,K.useEffect)(C,w),!o)return null;let N=`translate(${d-h.width/2} ${f-h.height/2})`,x=h.width?"visible":"hidden",T;e[18]!==h.height||e[19]!==h.width||e[20]!==y||e[21]!==b||e[22]!==a||e[23]!==m?(T=m&&(0,k.jsx)("rect",{width:h.width+2*b[0],x:-b[0],y:-b[1],height:h.height+2*b[1],className:"react-flow__edge-textbg",style:a,rx:y,ry:y}),e[18]=h.height,e[19]=h.width,e[20]=y,e[21]=b,e[22]=a,e[23]=m,e[24]=T):T=e[24];let D=h.height/2,A;e[25]!==o||e[26]!==i||e[27]!==D?(A=(0,k.jsx)("text",{className:"react-flow__edge-text",y:D,dy:"0.3em",ref:_,style:i,children:o}),e[25]=o,e[26]=i,e[27]=D,e[28]=A):A=e[28];let O;return e[29]!==n||e[30]!==g||e[31]!==r||e[32]!==T||e[33]!==A||e[34]!==N||e[35]!==x?(O=(0,k.jsxs)("g",{transform:N,className:g,visibility:x,...r,children:[T,A,n]}),e[29]=n,e[30]=g,e[31]=r,e[32]=T,e[33]=A,e[34]=N,e[35]=x,e[36]=O):O=e[36],O}function Kf(t){let e=(0,te.c)(36),n,l,o,a,i,r,u,c,s,d,f,m,b,y;if(e[0]!==t){let{path:g,labelX:_,labelY:C,label:w,labelStyle:N,labelShowBg:x,labelBgStyle:T,labelBgPadding:D,labelBgBorderRadius:A,interactionWidth:O,...E}=t;d=g,c=_,s=C,l=w,u=N,r=x,i=T,a=D,o=A,n=O===void 0?20:O,f=E,m=d,b="none",y=dt(["react-flow__edge-path",E.className]),e[0]=t,e[1]=n,e[2]=l,e[3]=o,e[4]=a,e[5]=i,e[6]=r,e[7]=u,e[8]=c,e[9]=s,e[10]=d,e[11]=f,e[12]=m,e[13]=b,e[14]=y}else n=e[1],l=e[2],o=e[3],a=e[4],i=e[5],r=e[6],u=e[7],c=e[8],s=e[9],d=e[10],f=e[11],m=e[12],b=e[13],y=e[14];let S;e[15]!==f||e[16]!==m||e[17]!==b||e[18]!==y?(S=(0,k.jsx)("path",{...f,d:m,fill:b,className:y}),e[15]=f,e[16]=m,e[17]=b,e[18]=y,e[19]=S):S=e[19];let h;e[20]!==n||e[21]!==d?(h=n?(0,k.jsx)("path",{d,fill:"none",strokeOpacity:0,strokeWidth:n,className:"react-flow__edge-interaction"}):null,e[20]=n,e[21]=d,e[22]=h):h=e[22];let p;e[23]!==l||e[24]!==o||e[25]!==a||e[26]!==i||e[27]!==r||e[28]!==u||e[29]!==c||e[30]!==s?(p=l&&Ln(c)&&Ln(s)?(0,k.jsx)(pM,{x:c,y:s,label:l,labelStyle:u,labelShowBg:r,labelBgStyle:i,labelBgPadding:a,labelBgBorderRadius:o}):null,e[23]=l,e[24]=o,e[25]=a,e[26]=i,e[27]=r,e[28]=u,e[29]=c,e[30]=s,e[31]=p):p=e[31];let v;return e[32]!==S||e[33]!==h||e[34]!==p?(v=(0,k.jsxs)(k.Fragment,{children:[S,h,p]}),e[32]=S,e[33]=h,e[34]=p,e[35]=v):v=e[35],v}function v4({pos:t,x1:e,y1:n,x2:l,y2:o}){return t===ot.Left||t===ot.Right?[.5*(e+l),n]:[e,.5*(n+o)]}function X4({sourceX:t,sourceY:e,sourcePosition:n=ot.Bottom,targetX:l,targetY:o,targetPosition:a=ot.Top}){let[i,r]=v4({pos:n,x1:t,y1:e,x2:l,y2:o}),[u,c]=v4({pos:a,x1:l,y1:o,x2:t,y2:e}),[s,d,f,m]=Tf({sourceX:t,sourceY:e,targetX:l,targetY:o,sourceControlX:i,sourceControlY:r,targetControlX:u,targetControlY:c});return[`M${t},${e} C${i},${r} ${u},${c} ${l},${o}`,s,d,f,m]}function V4(t){function e(n){let l=(0,te.c)(22),{id:o,sourceX:a,sourceY:i,targetX:r,targetY:u,sourcePosition:c,targetPosition:s,label:d,labelStyle:f,labelShowBg:m,labelBgStyle:b,labelBgPadding:y,labelBgBorderRadius:S,style:h,markerEnd:p,markerStart:v,interactionWidth:g}=n,_;l[0]!==c||l[1]!==a||l[2]!==i||l[3]!==s||l[4]!==r||l[5]!==u?(_=X4({sourceX:a,sourceY:i,sourcePosition:c,targetX:r,targetY:u,targetPosition:s}),l[0]=c,l[1]=a,l[2]=i,l[3]=s,l[4]=r,l[5]=u,l[6]=_):_=l[6];let[C,w,N]=_,x=t.isInternal?void 0:o,T;return l[7]!==x||l[8]!==g||l[9]!==d||l[10]!==S||l[11]!==y||l[12]!==b||l[13]!==m||l[14]!==f||l[15]!==w||l[16]!==N||l[17]!==p||l[18]!==v||l[19]!==C||l[20]!==h?(T=(0,k.jsx)(Kf,{id:x,path:C,labelX:w,labelY:N,label:d,labelStyle:f,labelShowBg:m,labelBgStyle:b,labelBgPadding:y,labelBgBorderRadius:S,style:h,markerEnd:p,markerStart:v,interactionWidth:g}),l[7]=x,l[8]=g,l[9]=d,l[10]=S,l[11]=y,l[12]=b,l[13]=m,l[14]=f,l[15]=w,l[16]=N,l[17]=p,l[18]=v,l[19]=C,l[20]=h,l[21]=T):T=l[21],T}return e.displayName=t.isInternal?"SimpleBezierEdgeInternal":"SimpleBezierEdge",(0,K.memo)(e)}function q4(t){function e(n){let l=(0,te.c)(25),{id:o,sourceX:a,sourceY:i,targetX:r,targetY:u,label:c,labelStyle:s,labelShowBg:d,labelBgStyle:f,labelBgPadding:m,labelBgBorderRadius:b,style:y,sourcePosition:S,targetPosition:h,markerEnd:p,markerStart:v,pathOptions:g,interactionWidth:_}=n,C=S===void 0?ot.Bottom:S,w=h===void 0?ot.Top:h,N=g?.borderRadius,x=g?.offset,T=g?.stepPosition,D;l[0]!==C||l[1]!==a||l[2]!==i||l[3]!==N||l[4]!==x||l[5]!==T||l[6]!==w||l[7]!==r||l[8]!==u?(D=$u({sourceX:a,sourceY:i,sourcePosition:C,targetX:r,targetY:u,targetPosition:w,borderRadius:N,offset:x,stepPosition:T}),l[0]=C,l[1]=a,l[2]=i,l[3]=N,l[4]=x,l[5]=T,l[6]=w,l[7]=r,l[8]=u,l[9]=D):D=l[9];let[A,O,E]=D,z=t.isInternal?void 0:o,M;return l[10]!==z||l[11]!==_||l[12]!==c||l[13]!==b||l[14]!==m||l[15]!==f||l[16]!==d||l[17]!==s||l[18]!==O||l[19]!==E||l[20]!==p||l[21]!==v||l[22]!==A||l[23]!==y?(M=(0,k.jsx)(Kf,{id:z,path:A,labelX:O,labelY:E,label:c,labelStyle:s,labelShowBg:d,labelBgStyle:f,labelBgPadding:m,labelBgBorderRadius:b,style:y,markerEnd:p,markerStart:v,interactionWidth:_}),l[10]=z,l[11]=_,l[12]=c,l[13]=b,l[14]=m,l[15]=f,l[16]=d,l[17]=s,l[18]=O,l[19]=E,l[20]=p,l[21]=v,l[22]=A,l[23]=y,l[24]=M):M=l[24],M}return e.displayName=t.isInternal?"SmoothStepEdgeInternal":"SmoothStepEdge",(0,K.memo)(e)}function Z4(t){function e(n){let l=(0,te.c)(9),o,a;l[0]===n?(o=l[1],a=l[2]):({id:o,...a}=n,l[0]=n,l[1]=o,l[2]=a);let i=t.isInternal?void 0:o,r=a.pathOptions?.offset,u;l[3]===r?u=l[4]:(u={borderRadius:0,offset:r},l[3]=r,l[4]=u);let c;return l[5]!==i||l[6]!==a||l[7]!==u?(c=(0,k.jsx)(bM,{...a,id:i,pathOptions:u}),l[5]=i,l[6]=a,l[7]=u,l[8]=c):c=l[8],c}return e.displayName=t.isInternal?"StepEdgeInternal":"StepEdge",(0,K.memo)(e)}function G4(t){function e(n){let l=(0,te.c)(20),{id:o,sourceX:a,sourceY:i,targetX:r,targetY:u,label:c,labelStyle:s,labelShowBg:d,labelBgStyle:f,labelBgPadding:m,labelBgBorderRadius:b,style:y,markerEnd:S,markerStart:h,interactionWidth:p}=n,v;l[0]!==a||l[1]!==i||l[2]!==r||l[3]!==u?(v=Af({sourceX:a,sourceY:i,targetX:r,targetY:u}),l[0]=a,l[1]=i,l[2]=r,l[3]=u,l[4]=v):v=l[4];let[g,_,C]=v,w=t.isInternal?void 0:o,N;return l[5]!==w||l[6]!==p||l[7]!==c||l[8]!==b||l[9]!==m||l[10]!==f||l[11]!==d||l[12]!==s||l[13]!==_||l[14]!==C||l[15]!==S||l[16]!==h||l[17]!==g||l[18]!==y?(N=(0,k.jsx)(Kf,{id:w,path:g,labelX:_,labelY:C,label:c,labelStyle:s,labelShowBg:d,labelBgStyle:f,labelBgPadding:m,labelBgBorderRadius:b,style:y,markerEnd:S,markerStart:h,interactionWidth:p}),l[5]=w,l[6]=p,l[7]=c,l[8]=b,l[9]=m,l[10]=f,l[11]=d,l[12]=s,l[13]=_,l[14]=C,l[15]=S,l[16]=h,l[17]=g,l[18]=y,l[19]=N):N=l[19],N}return e.displayName=t.isInternal?"StraightEdgeInternal":"StraightEdge",(0,K.memo)(e)}function j4(t){function e(n){let l=(0,te.c)(23),{id:o,sourceX:a,sourceY:i,targetX:r,targetY:u,sourcePosition:c,targetPosition:s,label:d,labelStyle:f,labelShowBg:m,labelBgStyle:b,labelBgPadding:y,labelBgBorderRadius:S,style:h,markerEnd:p,markerStart:v,pathOptions:g,interactionWidth:_}=n,C=c===void 0?ot.Bottom:c,w=s===void 0?ot.Top:s,N=g?.curvature,x;l[0]!==C||l[1]!==a||l[2]!==i||l[3]!==N||l[4]!==w||l[5]!==r||l[6]!==u?(x=Of({sourceX:a,sourceY:i,sourcePosition:C,targetX:r,targetY:u,targetPosition:w,curvature:N}),l[0]=C,l[1]=a,l[2]=i,l[3]=N,l[4]=w,l[5]=r,l[6]=u,l[7]=x):x=l[7];let[T,D,A]=x,O=t.isInternal?void 0:o,E;return l[8]!==O||l[9]!==_||l[10]!==d||l[11]!==S||l[12]!==y||l[13]!==b||l[14]!==m||l[15]!==f||l[16]!==D||l[17]!==A||l[18]!==p||l[19]!==v||l[20]!==T||l[21]!==h?(E=(0,k.jsx)(Kf,{id:O,path:T,labelX:D,labelY:A,label:d,labelStyle:f,labelShowBg:m,labelBgStyle:b,labelBgPadding:y,labelBgBorderRadius:S,style:h,markerEnd:p,markerStart:v,interactionWidth:_}),l[8]=O,l[9]=_,l[10]=d,l[11]=S,l[12]=y,l[13]=b,l[14]=m,l[15]=f,l[16]=D,l[17]=A,l[18]=p,l[19]=v,l[20]=T,l[21]=h,l[22]=E):E=l[22],E}return e.displayName=t.isInternal?"BezierEdgeInternal":"BezierEdge",(0,K.memo)(e)}function x4(t){let e=(0,te.c)(18),{position:n,centerX:l,centerY:o,radius:a,onMouseDown:i,onMouseEnter:r,onMouseOut:u,type:c}=t,s=a===void 0?10:a,d=`${_4}-${c}`,f;e[0]===d?f=e[1]:(f=dt([_4,d]),e[0]=d,e[1]=f);let m;e[2]!==l||e[3]!==n||e[4]!==s?(m=wM(l,s,n),e[2]=l,e[3]=n,e[4]=s,e[5]=m):m=e[5];let b;e[6]!==o||e[7]!==n||e[8]!==s?(b=EM(o,s,n),e[6]=o,e[7]=n,e[8]=s,e[9]=b):b=e[9];let y;return e[10]!==i||e[11]!==r||e[12]!==u||e[13]!==s||e[14]!==f||e[15]!==m||e[16]!==b?(y=(0,k.jsx)("circle",{onMouseDown:i,onMouseEnter:r,onMouseOut:u,className:f,cx:m,cy:b,r:s,stroke:"transparent",fill:"transparent"}),e[10]=i,e[11]=r,e[12]=u,e[13]=s,e[14]=f,e[15]=m,e[16]=b,e[17]=y):y=e[17],y}function NM(t){let e=(0,te.c)(43),{isReconnectable:n,reconnectRadius:l,edge:o,sourceX:a,sourceY:i,targetX:r,targetY:u,sourcePosition:c,targetPosition:s,onReconnect:d,onReconnectStart:f,onReconnectEnd:m,setReconnecting:b,setUpdateHover:y}=t,{optionsStore:S,viewportStore:h,connectionStore:p,nodesStore:v}=Ee(),g;e[0]!==p||e[1]!==o||e[2]!==v||e[3]!==d||e[4]!==m||e[5]!==f||e[6]!==S||e[7]!==b||e[8]!==h?(g=(H,R)=>{if(H.button!==0)return;let{autoPanOnConnect:Y,domNode:q,connectionMode:L,connectionRadius:I,onConnectStart:U,cancelConnection:B,rfId:X,panBy:V,updateConnection:j}=S.getState(),{nodeLookup:Z}=v.getState(),G=R.type==="target";Bf.onPointerDown(H.nativeEvent,{autoPanOnConnect:Y,connectionMode:L,connectionRadius:I,domNode:q,handleId:R.id,nodeId:R.nodeId,nodeLookup:Z,isTarget:G,edgeUpdaterType:R.type,lib:"react",flowId:X,cancelConnection:B,panBy:V,isValidConnection:(...$)=>{let J=$;return S.getState().isValidConnection?.(...J)??!0},onConnect:$=>d?.(o,$),onConnectStart:($,J)=>{b(!0),f?.(H,o,R.type),U?.($,J)},onConnectEnd:(...$)=>{let J=$;return S.getState().onConnectEnd?.(...J)},onReconnectEnd:($,J)=>{b(!1),m?.($,o,R.type,J)},updateConnection:j,getTransform:()=>h.getState().transform,getFromHandle:()=>p.getState().connection.fromHandle,dragThreshold:S.getState().connectionDragThreshold,handleDomNode:H.currentTarget})},e[0]=p,e[1]=o,e[2]=v,e[3]=d,e[4]=m,e[5]=f,e[6]=S,e[7]=b,e[8]=h,e[9]=g):g=e[9];let _=g,C;e[10]!==o.target||e[11]!==o.targetHandle||e[12]!==_?(C=H=>_(H,{nodeId:o.target,id:o.targetHandle??null,type:"target"}),e[10]=o.target,e[11]=o.targetHandle,e[12]=_,e[13]=C):C=e[13];let w=C,N;e[14]!==o.source||e[15]!==o.sourceHandle||e[16]!==_?(N=H=>_(H,{nodeId:o.source,id:o.sourceHandle??null,type:"source"}),e[14]=o.source,e[15]=o.sourceHandle,e[16]=_,e[17]=N):N=e[17];let x=N,T;e[18]===y?T=e[19]:(T=()=>y(!0),e[18]=y,e[19]=T);let D=T,A;e[20]===y?A=e[21]:(A=()=>y(!1),e[20]=y,e[21]=A);let O=A,E;e[22]!==n||e[23]!==D||e[24]!==O||e[25]!==w||e[26]!==l||e[27]!==c||e[28]!==a||e[29]!==i?(E=(n===!0||n==="source")&&(0,k.jsx)(x4,{position:c,centerX:a,centerY:i,radius:l,onMouseDown:w,onMouseEnter:D,onMouseOut:O,type:"source"}),e[22]=n,e[23]=D,e[24]=O,e[25]=w,e[26]=l,e[27]=c,e[28]=a,e[29]=i,e[30]=E):E=e[30];let z;e[31]!==n||e[32]!==D||e[33]!==O||e[34]!==x||e[35]!==l||e[36]!==s||e[37]!==r||e[38]!==u?(z=(n===!0||n==="target")&&(0,k.jsx)(x4,{position:s,centerX:r,centerY:u,radius:l,onMouseDown:x,onMouseEnter:D,onMouseOut:O,type:"target"}),e[31]=n,e[32]=D,e[33]=O,e[34]=x,e[35]=l,e[36]=s,e[37]=r,e[38]=u,e[39]=z):z=e[39];let M;return e[40]!==E||e[41]!==z?(M=(0,k.jsxs)(k.Fragment,{children:[E,z]}),e[40]=E,e[41]=z,e[42]=M):M=e[42],M}function CM(t){let e=(0,te.c)(110),{id:n,edgesFocusable:l,edgesReconnectable:o,elementsSelectable:a,onClick:i,onDoubleClick:r,onContextMenu:u,onMouseEnter:c,onMouseMove:s,onMouseLeave:d,reconnectRadius:f,onReconnect:m,onReconnectStart:b,onReconnectEnd:y,rfId:S,edgeTypes:h,noPanClassName:p,onError:v,disableKeyboardA11y:g,connectionMode:_,elevateEdgesOnSelect:C,zIndexMode:w,defaultEdgeOptions:N}=t,x=mM(n);x=N?{...N,...x}:x;let T=x.type||"default",D=h?.[T]||b4[T];D===void 0&&(v?.("011",mn.error011(T)),T="default",D=h?.default||b4.default);let A=!!(x.focusable||l&&x.focusable===void 0),O=m!==void 0&&(x.reconnectable||o&&x.reconnectable===void 0),E=!!(x.selectable||a&&x.selectable===void 0),z=(0,K.useRef)(null),[M,H]=(0,K.useState)(!1),[R,Y]=(0,K.useState)(!1),{optionsStore:q}=Ee(),L=Gf(x.source),I=Gf(x.target),U=x.zIndex,B;e:{if(!L||!I){B=S4;break e}let re=x.sourceHandle||null,Le=x.targetHandle||null,_e;e[0]!==_||e[1]!==n||e[2]!==v||e[3]!==L||e[4]!==re||e[5]!==Le||e[6]!==I?(_e=sS({id:n,sourceNode:L,targetNode:I,sourceHandle:re,targetHandle:Le,connectionMode:_,onError:v}),e[0]=_,e[1]=n,e[2]=v,e[3]=L,e[4]=re,e[5]=Le,e[6]=I,e[7]=_e):_e=e[7];let xt=_e,ct;e[8]!==x.selected||e[9]!==x.zIndex||e[10]!==C||e[11]!==L||e[12]!==I||e[13]!==w?(ct=rS({selected:x.selected,zIndex:x.zIndex,sourceNode:L,targetNode:I,elevateOnSelect:C,zIndexMode:w}),e[8]=x.selected,e[9]=x.zIndex,e[10]=C,e[11]=L,e[12]=I,e[13]=w,e[14]=ct):ct=e[14];let pt=ct,vt=xt||S4,lt;e[15]!==vt||e[16]!==pt?(lt={...vt,zIndex:pt},e[15]=vt,e[16]=pt,e[17]=lt):lt=e[17],B=lt}let{zIndex:X,sourceX:V,sourceY:j,targetX:Z,targetY:G,sourcePosition:$,targetPosition:J}=B,P=X===void 0?U:X,ne;e[18]!==x.markerStart||e[19]!==S?(ne=x.markerStart?`url('#${Df(x.markerStart,S)}')`:void 0,e[18]=x.markerStart,e[19]=S,e[20]=ne):ne=e[20];let W=ne,ee;e[21]!==x.markerEnd||e[22]!==S?(ee=x.markerEnd?`url('#${Df(x.markerEnd,S)}')`:void 0,e[21]=x.markerEnd,e[22]=S,e[23]=ee):ee=e[23];let le=ee;if(x.hidden||V===null||j===null||Z===null||G===null)return null;let ae;e[24]!==x||e[25]!==n||e[26]!==E||e[27]!==i||e[28]!==q?(ae=re=>{let{addSelectedEdges:Le,unselectNodesAndEdges:_e,multiSelectionActive:xt,nodesSelectionActive:ct}=q.getState();E&&(ct&&q.setState({nodesSelectionActive:!1}),x.selected&&xt?(_e({nodes:[],edges:[x]}),z.current?.blur()):Le([n])),i&&i(re,x)},e[24]=x,e[25]=n,e[26]=E,e[27]=i,e[28]=q,e[29]=ae):ae=e[29];let oe=ae,ie;e[30]!==x||e[31]!==r?(ie=r?re=>{r(re,{...x})}:void 0,e[30]=x,e[31]=r,e[32]=ie):ie=e[32];let ce=ie,me;e[33]!==x||e[34]!==u?(me=u?re=>{u(re,{...x})}:void 0,e[33]=x,e[34]=u,e[35]=me):me=e[35];let we=me,Ae;e[36]!==x||e[37]!==c?(Ae=c?re=>{c(re,{...x})}:void 0,e[36]=x,e[37]=c,e[38]=Ae):Ae=e[38];let Se=Ae,pe;e[39]!==x||e[40]!==s?(pe=s?re=>{s(re,{...x})}:void 0,e[39]=x,e[40]=s,e[41]=pe):pe=e[41];let De=pe,Ne;e[42]!==x||e[43]!==d?(Ne=d?re=>{d(re,{...x})}:void 0,e[42]=x,e[43]=d,e[44]=Ne):Ne=e[44];let Ce=Ne,Xe;e[45]!==g||e[46]!==x||e[47]!==n||e[48]!==E||e[49]!==q?(Xe=re=>{if(!g&&_g.includes(re.key)&&E){let{unselectNodesAndEdges:Le,addSelectedEdges:_e}=q.getState();re.key==="Escape"?(z.current?.blur(),Le({edges:[x]})):_e([n])}},e[45]=g,e[46]=x,e[47]=n,e[48]=E,e[49]=q,e[50]=Xe):Xe=e[50];let Ke=Xe,Me;e[51]===P?Me=e[52]:(Me={zIndex:P},e[51]=P,e[52]=Me);let Be=`react-flow__edge-${T}`,ze=!E&&!i,Ue;e[53]!==x.animated||e[54]!==x.className||e[55]!==x.selected||e[56]!==E||e[57]!==p||e[58]!==Be||e[59]!==ze||e[60]!==M?(Ue=dt(["react-flow__edge",Be,x.className,p,{selected:x.selected,animated:x.animated,inactive:ze,updating:M,selectable:E}]),e[53]=x.animated,e[54]=x.className,e[55]=x.selected,e[56]=E,e[57]=p,e[58]=Be,e[59]=ze,e[60]=M,e[61]=Ue):Ue=e[61];let Ve=A?Ke:void 0,Ie=A?0:void 0,qe=x.ariaRole??(A?"group":"img"),Ye=`rf__edge-${n}`,Pe=x.ariaLabel===null?void 0:x.ariaLabel||`Edge from ${x.source} to ${x.target}`,at=A?`${z4}-${S}`:void 0,F;e[62]!==D||e[63]!==x||e[64]!==n||e[65]!==E||e[66]!==le||e[67]!==W||e[68]!==R||e[69]!==$||e[70]!==V||e[71]!==j||e[72]!==J||e[73]!==Z||e[74]!==G?(F=!R&&(0,k.jsx)(D,{id:n,source:x.source,target:x.target,type:x.type,selected:x.selected,animated:x.animated,selectable:E,deletable:x.deletable??!0,label:x.label,labelStyle:x.labelStyle,labelShowBg:x.labelShowBg,labelBgStyle:x.labelBgStyle,labelBgPadding:x.labelBgPadding,labelBgBorderRadius:x.labelBgBorderRadius,sourceX:V,sourceY:j,targetX:Z,targetY:G,sourcePosition:$,targetPosition:J,data:x.data,style:x.style,sourceHandleId:x.sourceHandle,targetHandleId:x.targetHandle,markerStart:W,markerEnd:le,pathOptions:"pathOptions"in x?x.pathOptions:void 0,interactionWidth:x.interactionWidth}),e[62]=D,e[63]=x,e[64]=n,e[65]=E,e[66]=le,e[67]=W,e[68]=R,e[69]=$,e[70]=V,e[71]=j,e[72]=J,e[73]=Z,e[74]=G,e[75]=F):F=e[75];let fe;e[76]!==x||e[77]!==O||e[78]!==m||e[79]!==y||e[80]!==b||e[81]!==f||e[82]!==$||e[83]!==V||e[84]!==j||e[85]!==J||e[86]!==Z||e[87]!==G?(fe=O&&(0,k.jsx)(NM,{edge:x,isReconnectable:O,reconnectRadius:f,onReconnect:m,onReconnectStart:b,onReconnectEnd:y,sourceX:V,sourceY:j,targetX:Z,targetY:G,sourcePosition:$,targetPosition:J,setUpdateHover:H,setReconnecting:Y}),e[76]=x,e[77]=O,e[78]=m,e[79]=y,e[80]=b,e[81]=f,e[82]=$,e[83]=V,e[84]=j,e[85]=J,e[86]=Z,e[87]=G,e[88]=fe):fe=e[88];let ye;e[89]!==x.domAttributes||e[90]!==n||e[91]!==oe||e[92]!==we||e[93]!==ce||e[94]!==Se||e[95]!==Ce||e[96]!==De||e[97]!==Ue||e[98]!==Ve||e[99]!==Ie||e[100]!==qe||e[101]!==Ye||e[102]!==Pe||e[103]!==at||e[104]!==F||e[105]!==fe?(ye=(0,k.jsxs)("g",{className:Ue,onClick:oe,onDoubleClick:ce,onContextMenu:we,onMouseEnter:Se,onMouseMove:De,onMouseLeave:Ce,onKeyDown:Ve,tabIndex:Ie,role:qe,"aria-roledescription":"edge","data-id":n,"data-testid":Ye,"aria-label":Pe,"aria-describedby":at,ref:z,...x.domAttributes,children:[F,fe]}),e[89]=x.domAttributes,e[90]=n,e[91]=oe,e[92]=we,e[93]=ce,e[94]=Se,e[95]=Ce,e[96]=De,e[97]=Ue,e[98]=Ve,e[99]=Ie,e[100]=qe,e[101]=Ye,e[102]=Pe,e[103]=at,e[104]=F,e[105]=fe,e[106]=ye):ye=e[106];let Te;return e[107]!==Me||e[108]!==ye?(Te=(0,k.jsx)("svg",{style:Me,children:ye}),e[107]=Me,e[108]=ye,e[109]=Te):Te=e[109],Te}function Q4(t){let e=(0,te.c)(54),{defaultMarkerColor:n,onlyRenderVisibleElements:l,rfId:o,edgeTypes:a,noPanClassName:i,onReconnect:r,onEdgeContextMenu:u,onEdgeMouseEnter:c,onEdgeMouseMove:s,onEdgeMouseLeave:d,onEdgeClick:f,reconnectRadius:m,onEdgeDoubleClick:b,onReconnectStart:y,onReconnectEnd:S,disableKeyboardA11y:h}=t,p=he(BM),v=he(HM),g=he(RM),_=he(DM),C=he(AM),w=he(OM),N=he(TM),x=he(zM),T=uM(l),D;e[0]!==n||e[1]!==_||e[2]!==o?(D=(0,k.jsx)(hM,{defaultColor:n,rfId:o,onError:_}),e[0]=n,e[1]=_,e[2]=o,e[3]=D):D=e[3];let A;if(e[4]!==C||e[5]!==x||e[6]!==h||e[7]!==T||e[8]!==a||e[9]!==p||e[10]!==v||e[11]!==g||e[12]!==w||e[13]!==i||e[14]!==f||e[15]!==u||e[16]!==b||e[17]!==c||e[18]!==d||e[19]!==s||e[20]!==_||e[21]!==r||e[22]!==S||e[23]!==y||e[24]!==m||e[25]!==o||e[26]!==N){let E;e[28]!==C||e[29]!==x||e[30]!==h||e[31]!==a||e[32]!==p||e[33]!==v||e[34]!==g||e[35]!==w||e[36]!==i||e[37]!==f||e[38]!==u||e[39]!==b||e[40]!==c||e[41]!==d||e[42]!==s||e[43]!==_||e[44]!==r||e[45]!==S||e[46]!==y||e[47]!==m||e[48]!==o||e[49]!==N?(E=z=>(0,k.jsx)(MM,{id:z,edgesFocusable:p,edgesReconnectable:v,elementsSelectable:g,noPanClassName:i,onReconnect:r,onContextMenu:u,onMouseEnter:c,onMouseMove:s,onMouseLeave:d,onClick:f,reconnectRadius:m,onDoubleClick:b,onReconnectStart:y,onReconnectEnd:S,rfId:o,onError:_,edgeTypes:a,disableKeyboardA11y:h,connectionMode:C,elevateEdgesOnSelect:w,zIndexMode:N,defaultEdgeOptions:x},z),e[28]=C,e[29]=x,e[30]=h,e[31]=a,e[32]=p,e[33]=v,e[34]=g,e[35]=w,e[36]=i,e[37]=f,e[38]=u,e[39]=b,e[40]=c,e[41]=d,e[42]=s,e[43]=_,e[44]=r,e[45]=S,e[46]=y,e[47]=m,e[48]=o,e[49]=N,e[50]=E):E=e[50],A=T.map(E),e[4]=C,e[5]=x,e[6]=h,e[7]=T,e[8]=a,e[9]=p,e[10]=v,e[11]=g,e[12]=w,e[13]=i,e[14]=f,e[15]=u,e[16]=b,e[17]=c,e[18]=d,e[19]=s,e[20]=_,e[21]=r,e[22]=S,e[23]=y,e[24]=m,e[25]=o,e[26]=N,e[27]=A}else A=e[27];let O;return e[51]!==D||e[52]!==A?(O=(0,k.jsxs)("div",{className:"react-flow__edges",children:[D,A]}),e[51]=D,e[52]=A,e[53]=O):O=e[53],O}function zM(t){return t.defaultEdgeOptions}function TM(t){return t.zIndexMode}function OM(t){return t.elevateEdgesOnSelect}function AM(t){return t.connectionMode}function DM(t){return t.onError}function RM(t){return t.elementsSelectable}function HM(t){return t.edgesReconnectable}function BM(t){return t.edgesFocusable}function YM(t){let e=(0,te.c)(12),{children:n}=t,{viewportStore:l}=Ee(),o=(0,K.useRef)(null),a;e[0]===l?a=e[1]:(a=()=>l.getState().transform,e[0]=l,e[1]=a);let[i]=(0,K.useState)(a),r,u;e[2]===l?(r=e[3],u=e[4]):(r=()=>{let f=null,m=()=>{let b=l.getState().transform;f&&b[0]===f[0]&&b[1]===f[1]&&b[2]===f[2]||(f=b,o.current&&(o.current.style.transform=w4(b)))};return m(),l.subscribe(m)},u=[l],e[2]=l,e[3]=r,e[4]=u),Ig(r,u);let c;e[5]===i?c=e[6]:(c=w4(i),e[5]=i,e[6]=c);let s;e[7]===c?s=e[8]:(s={transform:c},e[7]=c,e[8]=s);let d;return e[9]!==n||e[10]!==s?(d=(0,k.jsx)("div",{ref:o,className:"react-flow__viewport xyflow__viewport react-flow__container",style:s,children:n}),e[9]=n,e[10]=s,e[11]=d):d=e[11],d}function LM(t){let e=(0,te.c)(6),n=$g(),l=(0,K.useRef)(!1),o;e[0]!==t||e[1]!==n?(o=()=>{!l.current&&n.viewportInitialized&&t&&(setTimeout(()=>t(n),1),l.current=!0)},e[0]=t,e[1]=n,e[2]=o):o=e[2];let a;e[3]!==t||e[4]!==n.viewportInitialized?(a=[t,n.viewportInitialized],e[3]=t,e[4]=n.viewportInitialized,e[5]=a):a=e[5],(0,K.useEffect)(o,a)}function kM(t){let e=(0,te.c)(5),n=he(XM)?.syncViewport,{viewportStore:l}=Ee(),o,a;return e[0]!==n||e[1]!==t||e[2]!==l?(o=()=>{t&&(n?.(t),l.setState({transform:[t.x,t.y,t.zoom]}))},a=[t,n,l],e[0]=n,e[1]=t,e[2]=l,e[3]=o,e[4]=a):(o=e[3],a=e[4]),(0,K.useEffect)(o,a),null}function XM(t){return t.panZoom}function VM(t){let e=(0,te.c)(15),{containerStyle:n,style:l,type:o,component:a}=t,i=he(GM),r=kn(ZM),u=kn(qM),{connection:c}=Qg(),{isValid:s,inProgress:d}=c;if(!(r&&i&&d))return null;let f;e[0]===s?f=e[1]:(f=dt(["react-flow__connection",Dg(s)]),e[0]=s,e[1]=f);let m;e[2]!==a||e[3]!==s||e[4]!==l||e[5]!==o?(m=(0,k.jsx)(K4,{style:l,type:o,CustomComponent:a,isValid:s}),e[2]=a,e[3]=s,e[4]=l,e[5]=o,e[6]=m):m=e[6];let b;e[7]!==f||e[8]!==m?(b=(0,k.jsx)("g",{className:f,children:m}),e[7]=f,e[8]=m,e[9]=b):b=e[9];let y;return e[10]!==n||e[11]!==u||e[12]!==b||e[13]!==r?(y=(0,k.jsx)("svg",{style:n,width:r,height:u,className:"react-flow__connectionline react-flow__container",children:b}),e[10]=n,e[11]=u,e[12]=b,e[13]=r,e[14]=y):y=e[14],y}function qM(t){return t.height}function ZM(t){return t.width}function GM(t){return t.nodesConnectable}function E4(t){let e=(0,te.c)(5),n=t===void 0?jM:t,l=(0,K.useRef)(n),{optionsStore:o}=Ee(),a;e[0]!==n||e[1]!==o?(a=()=>{},e[0]=n,e[1]=o,e[2]=a):a=e[2];let i;e[3]===n?i=e[4]:(i=[n],e[3]=n,e[4]=i),(0,K.useEffect)(a,i)}function QM(){let t=(0,te.c)(3),{optionsStore:e}=Ee(),n=(0,K.useRef)(!1),l;t[0]===e?l=t[1]:(l=()=>{},t[0]=e,t[1]=l);let o;t[2]===Symbol.for("react.memo_cache_sentinel")?(o=[],t[2]=o):o=t[2],(0,K.useEffect)(l,o)}function I4(t){let e=(0,te.c)(82),{nodeTypes:n,edgeTypes:l,onInit:o,onNodeClick:a,onEdgeClick:i,onNodeDoubleClick:r,onEdgeDoubleClick:u,onNodeMouseEnter:c,onNodeMouseMove:s,onNodeMouseLeave:d,onNodeContextMenu:f,onSelectionContextMenu:m,onSelectionStart:b,onSelectionEnd:y,connectionLineType:S,connectionLineStyle:h,connectionLineComponent:p,connectionLineContainerStyle:v,selectionKeyCode:g,selectionOnDrag:_,selectionMode:C,multiSelectionKeyCode:w,panActivationKeyCode:N,zoomActivationKeyCode:x,deleteKeyCode:T,onlyRenderVisibleElements:D,elementsSelectable:A,defaultViewport:O,translateExtent:E,minZoom:z,maxZoom:M,preventScrolling:H,defaultMarkerColor:R,zoomOnScroll:Y,zoomOnPinch:q,panOnScroll:L,panOnScrollSpeed:I,panOnScrollMode:U,zoomOnDoubleClick:B,panOnDrag:X,autoPanOnSelection:V,onPaneClick:j,onPaneMouseEnter:Z,onPaneMouseMove:G,onPaneMouseLeave:$,onPaneScroll:J,onPaneContextMenu:P,paneDragThreshold:ne,onEdgeContextMenu:W,onEdgeMouseEnter:ee,onEdgeMouseMove:le,onEdgeMouseLeave:ae,reconnectRadius:oe,onReconnect:ie,onReconnectStart:ce,onReconnectEnd:me,noDragClassName:we,noWheelClassName:Ae,noPanClassName:Se,disableKeyboardA11y:pe,nodeExtent:De,rfId:Ne,viewport:Ce,onViewportChange:Xe,nodesDraggable:Ke}=t;E4(n),E4(l),QM(),LM(o),kM(Ce);let Me=!!Ce,Be;e[0]!==R||e[1]!==pe||e[2]!==l||e[3]!==Se||e[4]!==i||e[5]!==W||e[6]!==u||e[7]!==ee||e[8]!==ae||e[9]!==le||e[10]!==ie||e[11]!==me||e[12]!==ce||e[13]!==D||e[14]!==oe||e[15]!==Ne?(Be=(0,k.jsx)(UM,{edgeTypes:l,onEdgeClick:i,onEdgeDoubleClick:u,onReconnect:ie,onReconnectStart:ce,onReconnectEnd:me,onlyRenderVisibleElements:D,onEdgeContextMenu:W,onEdgeMouseEnter:ee,onEdgeMouseMove:le,onEdgeMouseLeave:ae,reconnectRadius:oe,defaultMarkerColor:R,noPanClassName:Se,disableKeyboardA11y:pe,rfId:Ne}),e[0]=R,e[1]=pe,e[2]=l,e[3]=Se,e[4]=i,e[5]=W,e[6]=u,e[7]=ee,e[8]=ae,e[9]=le,e[10]=ie,e[11]=me,e[12]=ce,e[13]=D,e[14]=oe,e[15]=Ne,e[16]=Be):Be=e[16];let ze;e[17]!==p||e[18]!==v||e[19]!==h||e[20]!==S?(ze=(0,k.jsx)(VM,{style:h,type:S,component:p,containerStyle:v}),e[17]=p,e[18]=v,e[19]=h,e[20]=S,e[21]=ze):ze=e[21];let Ue;e[22]===Symbol.for("react.memo_cache_sentinel")?(Ue=(0,k.jsx)("div",{className:"react-flow__edgelabel-renderer"}),e[22]=Ue):Ue=e[22];let Ve;e[23]!==pe||e[24]!==we||e[25]!==Se||e[26]!==De||e[27]!==n||e[28]!==Ke||e[29]!==a||e[30]!==f||e[31]!==r||e[32]!==c||e[33]!==d||e[34]!==s||e[35]!==D||e[36]!==Ne?(Ve=(0,k.jsx)(rM,{nodeTypes:n,onNodeClick:a,onNodeDoubleClick:r,onNodeMouseEnter:c,onNodeMouseMove:s,onNodeMouseLeave:d,onNodeContextMenu:f,onlyRenderVisibleElements:D,noPanClassName:Se,noDragClassName:we,disableKeyboardA11y:pe,nodeExtent:De,rfId:Ne,nodesDraggable:Ke}),e[23]=pe,e[24]=we,e[25]=Se,e[26]=De,e[27]=n,e[28]=Ke,e[29]=a,e[30]=f,e[31]=r,e[32]=c,e[33]=d,e[34]=s,e[35]=D,e[36]=Ne,e[37]=Ve):Ve=e[37];let Ie;e[38]===Symbol.for("react.memo_cache_sentinel")?(Ie=(0,k.jsx)("div",{className:"react-flow__viewport-portal"}),e[38]=Ie):Ie=e[38];let qe;e[39]!==Be||e[40]!==ze||e[41]!==Ve?(qe=(0,k.jsxs)(YM,{children:[Be,ze,Ue,Ve,Ie]}),e[39]=Be,e[40]=ze,e[41]=Ve,e[42]=qe):qe=e[42];let Ye;return e[43]!==V||e[44]!==O||e[45]!==T||e[46]!==pe||e[47]!==A||e[48]!==M||e[49]!==z||e[50]!==w||e[51]!==we||e[52]!==Se||e[53]!==Ae||e[54]!==j||e[55]!==P||e[56]!==Z||e[57]!==$||e[58]!==G||e[59]!==J||e[60]!==m||e[61]!==y||e[62]!==b||e[63]!==Xe||e[64]!==N||e[65]!==X||e[66]!==L||e[67]!==U||e[68]!==I||e[69]!==ne||e[70]!==H||e[71]!==g||e[72]!==C||e[73]!==_||e[74]!==Me||e[75]!==qe||e[76]!==E||e[77]!==x||e[78]!==B||e[79]!==q||e[80]!==Y?(Ye=(0,k.jsx)(J7,{onPaneClick:j,onPaneMouseEnter:Z,onPaneMouseMove:G,onPaneMouseLeave:$,onPaneContextMenu:P,onPaneScroll:J,paneDragThreshold:ne,deleteKeyCode:T,selectionKeyCode:g,selectionOnDrag:_,selectionMode:C,onSelectionStart:b,onSelectionEnd:y,multiSelectionKeyCode:w,panActivationKeyCode:N,zoomActivationKeyCode:x,elementsSelectable:A,zoomOnScroll:Y,zoomOnPinch:q,zoomOnDoubleClick:B,panOnScroll:L,panOnScrollSpeed:I,panOnScrollMode:U,panOnDrag:X,autoPanOnSelection:V,defaultViewport:O,translateExtent:E,minZoom:z,maxZoom:M,onSelectionContextMenu:m,preventScrolling:H,noDragClassName:we,noWheelClassName:Ae,noPanClassName:Se,disableKeyboardA11y:pe,onViewportChange:Xe,isControlledViewport:Me,children:qe}),e[43]=V,e[44]=O,e[45]=T,e[46]=pe,e[47]=A,e[48]=M,e[49]=z,e[50]=w,e[51]=we,e[52]=Se,e[53]=Ae,e[54]=j,e[55]=P,e[56]=Z,e[57]=$,e[58]=G,e[59]=J,e[60]=m,e[61]=y,e[62]=b,e[63]=Xe,e[64]=N,e[65]=X,e[66]=L,e[67]=U,e[68]=I,e[69]=ne,e[70]=H,e[71]=g,e[72]=C,e[73]=_,e[74]=Me,e[75]=qe,e[76]=E,e[77]=x,e[78]=B,e[79]=q,e[80]=Y,e[81]=Ye):Ye=e[81],Ye}function Pu(t){"@babel/helpers - typeof";return Pu=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Pu(t)}function IM(t,e){if(Pu(t)!="object"||!t)return t;var n;if(typeof Symbol<"u"&&(n=t[Symbol.toPrimitive])!==void 0){var l=n.call(t,e||"default");if(Pu(l)!="object")return l;throw TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function $M(t){var e=IM(t,"string");return Pu(e)=="symbol"?e:e+""}function Vg(t,e,n){return(e=$M(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function Zi(t){return t?`${t.nodeId}-${t.id}-${t.type}`:""}function JM(t,e){return t===e||t&&e&&t.nodeId===e.nodeId&&t.id===e.id&&t.type===e.type}function ez(t){let e=(0,te.c)(19),{initialNodes:n,initialEdges:l,defaultNodes:o,defaultEdges:a,initialWidth:i,initialHeight:r,initialMinZoom:u,initialMaxZoom:c,initialFitViewOptions:s,fitView:d,nodeOrigin:f,nodeExtent:m,zIndexMode:b,children:y}=t,S;e[0]!==a||e[1]!==o||e[2]!==l||e[3]!==d||e[4]!==s||e[5]!==r||e[6]!==c||e[7]!==u||e[8]!==m||e[9]!==f||e[10]!==n||e[11]!==i||e[12]!==b?(S=()=>WM({nodes:n,edges:l,defaultNodes:o,defaultEdges:a,width:i,height:r,fitView:d,minZoom:u,maxZoom:c,fitViewOptions:s,nodeOrigin:f,nodeExtent:m,zIndexMode:b}),e[0]=a,e[1]=o,e[2]=l,e[3]=d,e[4]=s,e[5]=r,e[6]=c,e[7]=u,e[8]=m,e[9]=f,e[10]=n,e[11]=i,e[12]=b,e[13]=S):S=e[13];let[h]=(0,K.useState)(S),p;e[14]===y?p=e[15]:(p=(0,k.jsx)(n7,{children:(0,k.jsx)(A7,{children:y})}),e[14]=y,e[15]=p);let v;return e[16]!==h||e[17]!==p?(v=(0,k.jsx)(R8,{value:h,children:p}),e[16]=h,e[17]=p,e[18]=v):v=e[18],v}function tz(t){let e=(0,te.c)(17),{children:n,nodes:l,edges:o,defaultNodes:a,defaultEdges:i,width:r,height:u,fitView:c,fitViewOptions:s,minZoom:d,maxZoom:f,nodeOrigin:m,nodeExtent:b,zIndexMode:y}=t;if((0,K.useContext)(jg)){let h;return e[0]===n?h=e[1]:(h=(0,k.jsx)(k.Fragment,{children:n}),e[0]=n,e[1]=h),h}let S;return e[2]!==n||e[3]!==i||e[4]!==a||e[5]!==o||e[6]!==c||e[7]!==s||e[8]!==u||e[9]!==f||e[10]!==d||e[11]!==b||e[12]!==m||e[13]!==l||e[14]!==r||e[15]!==y?(S=(0,k.jsx)(ez,{initialNodes:l,initialEdges:o,defaultNodes:a,defaultEdges:i,initialWidth:r,initialHeight:u,fitView:c,initialFitViewOptions:s,initialMinZoom:d,initialMaxZoom:f,nodeOrigin:m,nodeExtent:b,zIndexMode:y,children:n}),e[2]=n,e[3]=i,e[4]=a,e[5]=o,e[6]=c,e[7]=s,e[8]=u,e[9]=f,e[10]=d,e[11]=b,e[12]=m,e[13]=l,e[14]=r,e[15]=y,e[16]=S):S=e[16],S}function lz(t,e){let n=(0,te.c)(294),l,o,a,i,r,u,c,s,d,f,m,b,y,S,h,p,v,g,_,C,w,N,x,T,D,A,O,E,z,M,H,R,Y,q,L,I,U,B,X,V,j,Z,G,$,J,P,ne,W,ee,le,ae,oe,ie,ce,me,we,Ae,Se,pe,De,Ne,Ce,Xe,Ke,Me,Be,ze,Ue,Ve,Ie,qe,Ye,Pe,at,F,fe,ye,Te,re,Le,_e,xt,ct,pt,vt,lt,jt,Qt,Tl,Ol,Al,_o,Dl,Rl,Hl,Qi,Ki,Ii,$i,Ji,Pi,Fi,Wi,er,tr,nr,lr,or,ar,ir,rr,ur,cr,sr,fr,dr,hr,gr,mr,yr,pr,vr,br,Sr,_r,ca,sa;n[0]===t?(l=n[1],o=n[2],a=n[3],i=n[4],r=n[5],u=n[6],c=n[7],s=n[8],d=n[9],f=n[10],m=n[11],b=n[12],y=n[13],S=n[14],h=n[15],p=n[16],v=n[17],g=n[18],_=n[19],C=n[20],w=n[21],N=n[22],x=n[23],T=n[24],D=n[25],A=n[26],O=n[27],E=n[28],z=n[29],M=n[30],H=n[31],R=n[32],Y=n[33],q=n[34],L=n[35],I=n[36],U=n[37],B=n[38],X=n[39],V=n[40],j=n[41],Z=n[42],G=n[43],$=n[44],J=n[45],P=n[46],ne=n[47],W=n[48],ee=n[49],le=n[50],ae=n[51],oe=n[52],ie=n[53],ce=n[54],me=n[55],we=n[56],Ae=n[57],Se=n[58],pe=n[59],De=n[60],Ne=n[61],Ce=n[62],Xe=n[63],Ke=n[64],Me=n[65],Be=n[66],ze=n[67],Ue=n[68],Ve=n[69],Ie=n[70],qe=n[71],Ye=n[72],Pe=n[73],at=n[74],F=n[75],fe=n[76],ye=n[77],Te=n[78],re=n[79],Le=n[80],_e=n[81],xt=n[82],ct=n[83],pt=n[84],vt=n[85],lt=n[86],jt=n[87],Qt=n[88],Tl=n[89],Ol=n[90],Al=n[91],_o=n[92],Dl=n[93],Rl=n[94],Hl=n[95],Qi=n[96],Ki=n[97],Ii=n[98],$i=n[99],Ji=n[100],Pi=n[101],Fi=n[102],Wi=n[103],er=n[104],tr=n[105],nr=n[106],lr=n[107],or=n[108],ar=n[109],ir=n[110],rr=n[111],ur=n[112],cr=n[113],sr=n[114],fr=n[115],dr=n[116],hr=n[117],gr=n[118],mr=n[119],yr=n[120],pr=n[121],vr=n[122],br=n[123],Sr=n[124],_r=n[125],ca=n[126],sa=n[127]):({nodes:Y,edges:w,defaultNodes:_,defaultEdges:g,className:s,nodeTypes:R,edgeTypes:C,onNodeClick:Ae,onEdgeClick:$,onInit:ie,onMove:ce,onMoveStart:we,onMoveEnd:me,onConnect:V,onConnectStart:Z,onConnectEnd:j,onClickConnectStart:X,onClickConnectEnd:B,onNodeMouseEnter:Xe,onNodeMouseMove:Me,onNodeMouseLeave:Ke,onNodeContextMenu:Se,onNodeDoubleClick:pe,onNodeDragStart:Ne,onNodeDrag:De,onNodeDragStop:Ce,onNodesDelete:ze,onEdgesDelete:ae,onDelete:G,onSelectionChange:Te,onSelectionDragStart:_e,onSelectionDrag:Le,onSelectionDragStop:xt,onSelectionContextMenu:re,onSelectionStart:pt,onSelectionEnd:ct,onBeforeDelete:U,connectionMode:S,connectionLineType:_o,connectionLineStyle:y,connectionLineComponent:m,connectionLineContainerStyle:b,deleteKeyCode:Wi,selectionKeyCode:sr,selectionOnDrag:yr,selectionMode:pr,panActivationKeyCode:vr,multiSelectionKeyCode:br,zoomActivationKeyCode:Sr,snapToGrid:Ol,snapGrid:Tl,onlyRenderVisibleElements:_r,selectNodesOnDrag:Qt,nodesDraggable:L,autoPanOnNodeFocus:r,nodesConnectable:q,nodesFocusable:I,nodeOrigin:Dl,edgesFocusable:N,edgesReconnectable:x,elementsSelectable:Rl,defaultViewport:Hl,minZoom:Qi,maxZoom:Ki,translateExtent:Ii,preventScrolling:$i,nodeExtent:H,defaultMarkerColor:Ji,zoomOnScroll:Pi,zoomOnPinch:Fi,panOnScroll:er,panOnScrollSpeed:tr,panOnScrollMode:nr,zoomOnDoubleClick:lr,panOnDrag:or,onPaneClick:Ue,onPaneMouseEnter:Ie,onPaneMouseMove:Ye,onPaneMouseLeave:qe,onPaneScroll:Pe,onPaneContextMenu:Ve,paneDragThreshold:ar,children:c,onReconnect:at,onReconnectStart:fe,onReconnectEnd:F,onEdgeContextMenu:J,onEdgeDoubleClick:P,onEdgeMouseEnter:ne,onEdgeMouseMove:ee,onEdgeMouseLeave:W,reconnectRadius:ir,onNodesChange:Be,onEdgesChange:le,noDragClassName:rr,noWheelClassName:ur,noPanClassName:cr,fitView:T,fitViewOptions:D,connectOnClick:d,attributionPosition:o,proOptions:lt,defaultEdgeOptions:v,elevateNodesOnSelect:fr,elevateEdgesOnSelect:dr,disableKeyboardA11y:hr,autoPanOnConnect:a,autoPanOnNodeDrag:i,autoPanOnSelection:gr,autoPanSpeed:u,connectionRadius:h,isValidConnection:z,onError:oe,style:Al,id:E,nodeDragThreshold:M,connectionDragThreshold:f,viewport:ca,onViewportChange:vt,width:sa,height:O,forceColorMode:A,debug:p,onScroll:ye,ariaLabelConfig:l,zIndexMode:mr,...jt}=t,n[0]=t,n[1]=l,n[2]=o,n[3]=a,n[4]=i,n[5]=r,n[6]=u,n[7]=c,n[8]=s,n[9]=d,n[10]=f,n[11]=m,n[12]=b,n[13]=y,n[14]=S,n[15]=h,n[16]=p,n[17]=v,n[18]=g,n[19]=_,n[20]=C,n[21]=w,n[22]=N,n[23]=x,n[24]=T,n[25]=D,n[26]=A,n[27]=O,n[28]=E,n[29]=z,n[30]=M,n[31]=H,n[32]=R,n[33]=Y,n[34]=q,n[35]=L,n[36]=I,n[37]=U,n[38]=B,n[39]=X,n[40]=V,n[41]=j,n[42]=Z,n[43]=G,n[44]=$,n[45]=J,n[46]=P,n[47]=ne,n[48]=W,n[49]=ee,n[50]=le,n[51]=ae,n[52]=oe,n[53]=ie,n[54]=ce,n[55]=me,n[56]=we,n[57]=Ae,n[58]=Se,n[59]=pe,n[60]=De,n[61]=Ne,n[62]=Ce,n[63]=Xe,n[64]=Ke,n[65]=Me,n[66]=Be,n[67]=ze,n[68]=Ue,n[69]=Ve,n[70]=Ie,n[71]=qe,n[72]=Ye,n[73]=Pe,n[74]=at,n[75]=F,n[76]=fe,n[77]=ye,n[78]=Te,n[79]=re,n[80]=Le,n[81]=_e,n[82]=xt,n[83]=ct,n[84]=pt,n[85]=vt,n[86]=lt,n[87]=jt,n[88]=Qt,n[89]=Tl,n[90]=Ol,n[91]=Al,n[92]=_o,n[93]=Dl,n[94]=Rl,n[95]=Hl,n[96]=Qi,n[97]=Ki,n[98]=Ii,n[99]=$i,n[100]=Ji,n[101]=Pi,n[102]=Fi,n[103]=Wi,n[104]=er,n[105]=tr,n[106]=nr,n[107]=lr,n[108]=or,n[109]=ar,n[110]=ir,n[111]=rr,n[112]=ur,n[113]=cr,n[114]=sr,n[115]=fr,n[116]=dr,n[117]=hr,n[118]=gr,n[119]=mr,n[120]=yr,n[121]=pr,n[122]=vr,n[123]=br,n[124]=Sr,n[125]=_r,n[126]=ca,n[127]=sa);let $f=_o===void 0?vo.Bezier:_o,Jf=Wi===void 0?"Backspace":Wi,Pf=sr===void 0?"Shift":sr,Ff=yr!==void 0&&yr,Wf=pr===void 0?ju.Full:pr,ed=vr===void 0?"Space":vr,td=br===void 0?Vi()?"Meta":"Control":br,nd=Sr===void 0?Vi()?"Meta":"Control":Sr,ld=_r!==void 0&&_r,fa=Dl===void 0?T4:Dl,od=Rl===void 0||Rl,ad=Hl===void 0?K8:Hl,ol=Qi===void 0?.5:Qi,al=Ki===void 0?2:Ki,da=Ii===void 0?aa:Ii,id=$i===void 0||$i,rd=Ji===void 0?"#b1b1b7":Ji,ud=Pi===void 0||Pi,cd=Fi===void 0||Fi,sd=er!==void 0&&er,fd=tr===void 0?.5:tr,dd=nr===void 0?_f.Free:nr,hd=lr===void 0||lr,gd=or===void 0||or,md=ar===void 0?1:ar,yd=ir===void 0?10:ir,pd=rr===void 0?"nodrag":rr,vd=ur===void 0?"nowheel":ur,ha=cr===void 0?"nopan":cr,bd=fr===void 0||fr,Sd=dr===void 0||dr,ga=hr!==void 0&&hr,_d=gr===void 0||gr,ma=mr===void 0?"basic":mr,il=E||"1",Fu;n[128]===ye?Fu=n[129]:(Fu=Pg=>{Pg.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),ye?.(Pg)},n[128]=ye,n[129]=Fu);let xd=Fu,ya;n[130]===Al?ya=n[131]:(ya={...Al,...nz},n[130]=Al,n[131]=ya);let pa;n[132]!==s||n[133]!==A?(pa=dt(["react-flow",A,s]),n[132]=s,n[133]=A,n[134]=pa):pa=n[134];let va;n[135]!==l||n[136]!==a||n[137]!==i||n[138]!==r||n[139]!==u||n[140]!==d||n[141]!==f||n[142]!==S||n[143]!==h||n[144]!==p||n[145]!==v||n[146]!==g||n[147]!==_||n[148]!==w||n[149]!==N||n[150]!==x||n[151]!==od||n[152]!==Sd||n[153]!==bd||n[154]!==T||n[155]!==D||n[156]!==z||n[157]!==al||n[158]!==ol||n[159]!==ha||n[160]!==M||n[161]!==H||n[162]!==fa||n[163]!==Y||n[164]!==q||n[165]!==L||n[166]!==I||n[167]!==U||n[168]!==B||n[169]!==X||n[170]!==V||n[171]!==j||n[172]!==Z||n[173]!==G||n[174]!==le||n[175]!==ae||n[176]!==oe||n[177]!==ce||n[178]!==me||n[179]!==we||n[180]!==De||n[181]!==Ne||n[182]!==Ce||n[183]!==Be||n[184]!==ze||n[185]!==Le||n[186]!==_e||n[187]!==xt||n[188]!==il||n[189]!==Qt||n[190]!==Tl||n[191]!==Ol||n[192]!==da||n[193]!==ma?(va=(0,k.jsx)(I8,{nodes:Y,edges:w,defaultNodes:_,defaultEdges:g,onConnect:V,onConnectStart:Z,onConnectEnd:j,onClickConnectStart:X,onClickConnectEnd:B,nodesDraggable:L,autoPanOnNodeFocus:r,nodesConnectable:q,nodesFocusable:I,edgesFocusable:N,edgesReconnectable:x,elementsSelectable:od,elevateNodesOnSelect:bd,elevateEdgesOnSelect:Sd,minZoom:ol,maxZoom:al,nodeExtent:H,onNodesChange:Be,onEdgesChange:le,snapToGrid:Ol,snapGrid:Tl,connectionMode:S,translateExtent:da,connectOnClick:d,defaultEdgeOptions:v,fitView:T,fitViewOptions:D,onNodesDelete:ze,onEdgesDelete:ae,onDelete:G,onNodeDragStart:Ne,onNodeDrag:De,onNodeDragStop:Ce,onSelectionDrag:Le,onSelectionDragStart:_e,onSelectionDragStop:xt,onMove:ce,onMoveStart:we,onMoveEnd:me,noPanClassName:ha,nodeOrigin:fa,rfId:il,autoPanOnConnect:a,autoPanOnNodeDrag:i,autoPanSpeed:u,onError:oe,connectionRadius:h,isValidConnection:z,selectNodesOnDrag:Qt,nodeDragThreshold:M,connectionDragThreshold:f,onBeforeDelete:U,debug:p,ariaLabelConfig:l,zIndexMode:ma}),n[135]=l,n[136]=a,n[137]=i,n[138]=r,n[139]=u,n[140]=d,n[141]=f,n[142]=S,n[143]=h,n[144]=p,n[145]=v,n[146]=g,n[147]=_,n[148]=w,n[149]=N,n[150]=x,n[151]=od,n[152]=Sd,n[153]=bd,n[154]=T,n[155]=D,n[156]=z,n[157]=al,n[158]=ol,n[159]=ha,n[160]=M,n[161]=H,n[162]=fa,n[163]=Y,n[164]=q,n[165]=L,n[166]=I,n[167]=U,n[168]=B,n[169]=X,n[170]=V,n[171]=j,n[172]=Z,n[173]=G,n[174]=le,n[175]=ae,n[176]=oe,n[177]=ce,n[178]=me,n[179]=we,n[180]=De,n[181]=Ne,n[182]=Ce,n[183]=Be,n[184]=ze,n[185]=Le,n[186]=_e,n[187]=xt,n[188]=il,n[189]=Qt,n[190]=Tl,n[191]=Ol,n[192]=da,n[193]=ma,n[194]=va):va=n[194];let ba;n[195]!==_d||n[196]!==m||n[197]!==b||n[198]!==y||n[199]!==$f||n[200]!==rd||n[201]!==ad||n[202]!==Jf||n[203]!==ga||n[204]!==C||n[205]!==al||n[206]!==ol||n[207]!==td||n[208]!==pd||n[209]!==ha||n[210]!==vd||n[211]!==H||n[212]!==R||n[213]!==L||n[214]!==$||n[215]!==J||n[216]!==P||n[217]!==ne||n[218]!==W||n[219]!==ee||n[220]!==ie||n[221]!==Ae||n[222]!==Se||n[223]!==pe||n[224]!==Xe||n[225]!==Ke||n[226]!==Me||n[227]!==Ue||n[228]!==Ve||n[229]!==Ie||n[230]!==qe||n[231]!==Ye||n[232]!==Pe||n[233]!==at||n[234]!==F||n[235]!==fe||n[236]!==re||n[237]!==ct||n[238]!==pt||n[239]!==vt||n[240]!==ld||n[241]!==ed||n[242]!==gd||n[243]!==sd||n[244]!==dd||n[245]!==fd||n[246]!==md||n[247]!==id||n[248]!==yd||n[249]!==il||n[250]!==Pf||n[251]!==Wf||n[252]!==Ff||n[253]!==da||n[254]!==ca||n[255]!==nd||n[256]!==hd||n[257]!==cd||n[258]!==ud?(ba=(0,k.jsx)(KM,{onInit:ie,onNodeClick:Ae,onEdgeClick:$,onNodeMouseEnter:Xe,onNodeMouseMove:Me,onNodeMouseLeave:Ke,onNodeContextMenu:Se,onNodeDoubleClick:pe,nodeTypes:R,edgeTypes:C,connectionLineType:$f,connectionLineStyle:y,connectionLineComponent:m,connectionLineContainerStyle:b,selectionKeyCode:Pf,selectionOnDrag:Ff,selectionMode:Wf,deleteKeyCode:Jf,multiSelectionKeyCode:td,panActivationKeyCode:ed,zoomActivationKeyCode:nd,onlyRenderVisibleElements:ld,defaultViewport:ad,translateExtent:da,minZoom:ol,maxZoom:al,preventScrolling:id,zoomOnScroll:ud,zoomOnPinch:cd,zoomOnDoubleClick:hd,panOnScroll:sd,panOnScrollSpeed:fd,panOnScrollMode:dd,panOnDrag:gd,autoPanOnSelection:_d,onPaneClick:Ue,onPaneMouseEnter:Ie,onPaneMouseMove:Ye,onPaneMouseLeave:qe,onPaneScroll:Pe,onPaneContextMenu:Ve,paneDragThreshold:md,onSelectionContextMenu:re,onSelectionStart:pt,onSelectionEnd:ct,onReconnect:at,onReconnectStart:fe,onReconnectEnd:F,onEdgeContextMenu:J,onEdgeDoubleClick:P,onEdgeMouseEnter:ne,onEdgeMouseMove:ee,onEdgeMouseLeave:W,reconnectRadius:yd,defaultMarkerColor:rd,noDragClassName:pd,noWheelClassName:vd,noPanClassName:ha,rfId:il,disableKeyboardA11y:ga,nodeExtent:H,viewport:ca,onViewportChange:vt,nodesDraggable:L}),n[195]=_d,n[196]=m,n[197]=b,n[198]=y,n[199]=$f,n[200]=rd,n[201]=ad,n[202]=Jf,n[203]=ga,n[204]=C,n[205]=al,n[206]=ol,n[207]=td,n[208]=pd,n[209]=ha,n[210]=vd,n[211]=H,n[212]=R,n[213]=L,n[214]=$,n[215]=J,n[216]=P,n[217]=ne,n[218]=W,n[219]=ee,n[220]=ie,n[221]=Ae,n[222]=Se,n[223]=pe,n[224]=Xe,n[225]=Ke,n[226]=Me,n[227]=Ue,n[228]=Ve,n[229]=Ie,n[230]=qe,n[231]=Ye,n[232]=Pe,n[233]=at,n[234]=F,n[235]=fe,n[236]=re,n[237]=ct,n[238]=pt,n[239]=vt,n[240]=ld,n[241]=ed,n[242]=gd,n[243]=sd,n[244]=dd,n[245]=fd,n[246]=md,n[247]=id,n[248]=yd,n[249]=il,n[250]=Pf,n[251]=Wf,n[252]=Ff,n[253]=da,n[254]=ca,n[255]=nd,n[256]=hd,n[257]=cd,n[258]=ud,n[259]=ba):ba=n[259];let Sa;n[260]===Te?Sa=n[261]:(Sa=(0,k.jsx)(Q8,{onSelectionChange:Te}),n[260]=Te,n[261]=Sa);let _a;n[262]!==o||n[263]!==lt?(_a=(0,k.jsx)(q8,{proOptions:lt,position:o}),n[262]=o,n[263]=lt,n[264]=_a):_a=n[264];let xa;n[265]!==ga||n[266]!==il?(xa=(0,k.jsx)(X8,{rfId:il,disableKeyboardA11y:ga}),n[265]=ga,n[266]=il,n[267]=xa):xa=n[267];let wa;n[268]!==c||n[269]!==w||n[270]!==T||n[271]!==D||n[272]!==O||n[273]!==al||n[274]!==ol||n[275]!==H||n[276]!==fa||n[277]!==Y||n[278]!==va||n[279]!==ba||n[280]!==Sa||n[281]!==_a||n[282]!==xa||n[283]!==sa||n[284]!==ma?(wa=(0,k.jsxs)(tz,{nodes:Y,edges:w,width:sa,height:O,fitView:T,fitViewOptions:D,minZoom:ol,maxZoom:al,nodeOrigin:fa,nodeExtent:H,zIndexMode:ma,children:[va,ba,Sa,c,_a,xa]}),n[268]=c,n[269]=w,n[270]=T,n[271]=D,n[272]=O,n[273]=al,n[274]=ol,n[275]=H,n[276]=fa,n[277]=Y,n[278]=va,n[279]=ba,n[280]=Sa,n[281]=_a,n[282]=xa,n[283]=sa,n[284]=ma,n[285]=wa):wa=n[285];let Wu;return n[286]!==E||n[287]!==e||n[288]!==jt||n[289]!==ya||n[290]!==pa||n[291]!==wa||n[292]!==xd?(Wu=(0,k.jsx)("div",{"data-testid":"rf__wrapper",...jt,onScroll:xd,style:ya,ref:e,className:pa,id:E,role:"application",children:wa}),n[286]=E,n[287]=e,n[288]=jt,n[289]=ya,n[290]=pa,n[291]=wa,n[292]=xd,n[293]=Wu):Wu=n[293],Wu}function J4(t){let e=(0,te.c)(3),[n,l]=(0,K.useState)(t),o;e[0]===Symbol.for("react.memo_cache_sentinel")?(o=r=>l(u=>r.applyTo(u)),e[0]=o):o=e[0];let a=o,i;return e[1]===n?i=e[2]:(i=[n,l,a],e[1]=n,e[2]=i),i}function oz(t){let e=(0,te.c)(7),{dimensions:n,lineWidth:l,variant:o,className:a}=t,i=`M${n[0]/2} 0 V${n[1]} M0 ${n[1]/2} H${n[0]}`,r;e[0]!==a||e[1]!==o?(r=dt(["react-flow__background-pattern",o,a]),e[0]=a,e[1]=o,e[2]=r):r=e[2];let u;return e[3]!==l||e[4]!==i||e[5]!==r?(u=(0,k.jsx)("path",{strokeWidth:l,d:i,className:r}),e[3]=l,e[4]=i,e[5]=r,e[6]=u):u=e[6],u}function az(t){let e=(0,te.c)(5),{radius:n,className:l}=t,o;e[0]===l?o=e[1]:(o=dt(["react-flow__background-pattern","dots",l]),e[0]=l,e[1]=o);let a;return e[2]!==n||e[3]!==o?(a=(0,k.jsx)("circle",{cx:n,cy:n,r:n,className:o}),e[2]=n,e[3]=o,e[4]=a):a=e[4],a}function P4(t){let e=(0,te.c)(42),{id:n,variant:l,gap:o,size:a,lineWidth:i,offset:r,color:u,bgColor:c,style:s,className:d,patternClassName:f}=t,m=l===void 0?"dots":l,b=o===void 0?20:o,y=i===void 0?1:i,S=r===void 0?0:r,h=(0,K.useRef)(null),p=`pattern-${he(uz)}`,v=kn(rz),g=a||iz[m],_=m==="dots",C=m==="cross",w;e[0]===b?w=e[1]:(w=Array.isArray(b)?b:[b,b],e[0]=b,e[1]=w);let N=w,x=N[0]*v[2]||1,T=N[1]*v[2]||1,D;e[2]!==x||e[3]!==T?(D=[x,T],e[2]=x,e[3]=T,e[4]=D):D=e[4];let A=D,O=g*v[2],E;e[5]===S?E=e[6]:(E=Array.isArray(S)?S:[S,S],e[5]=S,e[6]=E);let z=E,M;e[7]!==C||e[8]!==A||e[9]!==O?(M=C?[O,O]:A,e[7]=C,e[8]=A,e[9]=O,e[10]=M):M=e[10];let H=M,R=z[0]*v[2]+H[0]/2,Y=z[1]*v[2]+H[1]/2,q;e[11]!==R||e[12]!==Y?(q=[R,Y],e[11]=R,e[12]=Y,e[13]=q):q=e[13];let L=q,I=`${p}${n||""}`,U;e[14]===d?U=e[15]:(U=dt(["react-flow__background",d]),e[14]=d,e[15]=U);let B;e[16]!==c||e[17]!==u||e[18]!==s?(B={...s,...Qf,"--xy-background-color-props":c,"--xy-background-pattern-color-props":u},e[16]=c,e[17]=u,e[18]=s,e[19]=B):B=e[19];let X=B,V=v[0]%A[0],j=v[1]%A[1],Z=`translate(-${L[0]},-${L[1]})`,G;e[20]!==_||e[21]!==y||e[22]!==f||e[23]!==H||e[24]!==O||e[25]!==m?(G=_?(0,k.jsx)(az,{radius:O/2,className:f}):(0,k.jsx)(oz,{dimensions:H,lineWidth:y,variant:m,className:f}),e[20]=_,e[21]=y,e[22]=f,e[23]=H,e[24]=O,e[25]=m,e[26]=G):G=e[26];let $;e[27]!==I||e[28]!==A[0]||e[29]!==A[1]||e[30]!==V||e[31]!==j||e[32]!==Z||e[33]!==G?($=(0,k.jsx)("pattern",{id:I,x:V,y:j,width:A[0],height:A[1],patternUnits:"userSpaceOnUse",patternTransform:Z,children:G}),e[27]=I,e[28]=A[0],e[29]=A[1],e[30]=V,e[31]=j,e[32]=Z,e[33]=G,e[34]=$):$=e[34];let J=`url(#${I})`,P;e[35]===J?P=e[36]:(P=(0,k.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:J}),e[35]=J,e[36]=P);let ne;return e[37]!==U||e[38]!==X||e[39]!==$||e[40]!==P?(ne=(0,k.jsxs)("svg",{className:U,style:X,ref:h,"data-testid":"rf__background",children:[$,P]}),e[37]=U,e[38]=X,e[39]=$,e[40]=P,e[41]=ne):ne=e[41],ne}function rz(t){return t.transform}function uz(t){return t.rfId}function cz(){let t=(0,te.c)(1),e;return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,k.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,k.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})}),t[0]=e):e=t[0],e}function sz(){let t=(0,te.c)(1),e;return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,k.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,k.jsx)("path",{d:"M0 0h32v4.2H0z"})}),t[0]=e):e=t[0],e}function fz(){let t=(0,te.c)(1),e;return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,k.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,k.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})}),t[0]=e):e=t[0],e}function dz(){let t=(0,te.c)(1),e;return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,k.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,k.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})}),t[0]=e):e=t[0],e}function hz(){let t=(0,te.c)(1),e;return t[0]===Symbol.for("react.memo_cache_sentinel")?(e=(0,k.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,k.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})}),t[0]=e):e=t[0],e}function qf(t){let e=(0,te.c)(10),n,l,o;e[0]===t?(n=e[1],l=e[2],o=e[3]):({children:n,className:l,...o}=t,e[0]=t,e[1]=n,e[2]=l,e[3]=o);let a;e[4]===l?a=e[5]:(a=dt(["react-flow__controls-button",l]),e[4]=l,e[5]=a);let i;return e[6]!==n||e[7]!==o||e[8]!==a?(i=(0,k.jsx)("button",{type:"button",className:a,...o,children:n}),e[6]=n,e[7]=o,e[8]=a,e[9]=i):i=e[9],i}function W4(t){let e=(0,te.c)(46),{style:n,showZoom:l,showFitView:o,showInteractive:a,fitViewOptions:i,onZoomIn:r,onZoomOut:u,onFitView:c,onInteractiveChange:s,className:d,children:f,position:m,orientation:b,"aria-label":y}=t,S=l===void 0||l,h=o===void 0||o,p=a===void 0||a,v=m===void 0?"bottom-left":m,g=b===void 0?"vertical":b,{optionsStore:_}=Ee(),C=he(bz),w=he(vz),N=he(pz),x=he(yz),T=he(mz),D=he(gz),A=C||w||N,O;e[0]===x?O=e[1]:(O=ee=>ee.transform[2]<=x,e[0]=x,e[1]=O);let E=kn(O),z;e[2]===T?z=e[3]:(z=ee=>ee.transform[2]>=T,e[2]=T,e[3]=z);let M=kn(z),{zoomIn:H,zoomOut:R,fitView:Y}=$g(),q;e[4]!==r||e[5]!==H?(q=()=>{H(),r?.()},e[4]=r,e[5]=H,e[6]=q):q=e[6];let L=q,I;e[7]!==u||e[8]!==R?(I=()=>{R(),u?.()},e[7]=u,e[8]=R,e[9]=I):I=e[9];let U=I,B;e[10]!==Y||e[11]!==i||e[12]!==c?(B=()=>{Y(i),c?.()},e[10]=Y,e[11]=i,e[12]=c,e[13]=B):B=e[13];let X=B,V;e[14]!==A||e[15]!==s||e[16]!==_?(V=()=>{_.setState({nodesDraggable:!A,nodesConnectable:!A,elementsSelectable:!A}),s?.(!A)},e[14]=A,e[15]=s,e[16]=_,e[17]=V):V=e[17];let j=V,Z=g==="horizontal"?"horizontal":"vertical",G;e[18]!==d||e[19]!==Z?(G=dt(["react-flow__controls",Z,d]),e[18]=d,e[19]=Z,e[20]=G):G=e[20];let $=y??D["controls.ariaLabel"],J;e[21]!==D||e[22]!==M||e[23]!==E||e[24]!==L||e[25]!==U||e[26]!==S?(J=S&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(qf,{onClick:L,className:"react-flow__controls-zoomin",title:D["controls.zoomIn.ariaLabel"],"aria-label":D["controls.zoomIn.ariaLabel"],disabled:M,children:(0,k.jsx)(cz,{})}),(0,k.jsx)(qf,{onClick:U,className:"react-flow__controls-zoomout",title:D["controls.zoomOut.ariaLabel"],"aria-label":D["controls.zoomOut.ariaLabel"],disabled:E,children:(0,k.jsx)(sz,{})})]}),e[21]=D,e[22]=M,e[23]=E,e[24]=L,e[25]=U,e[26]=S,e[27]=J):J=e[27];let P;e[28]!==D||e[29]!==X||e[30]!==h?(P=h&&(0,k.jsx)(qf,{className:"react-flow__controls-fitview",onClick:X,title:D["controls.fitView.ariaLabel"],"aria-label":D["controls.fitView.ariaLabel"],children:(0,k.jsx)(fz,{})}),e[28]=D,e[29]=X,e[30]=h,e[31]=P):P=e[31];let ne;e[32]!==D||e[33]!==A||e[34]!==j||e[35]!==p?(ne=p&&(0,k.jsx)(qf,{className:"react-flow__controls-interactive",onClick:j,title:D["controls.interactive.ariaLabel"],"aria-label":D["controls.interactive.ariaLabel"],children:(0,k.jsx)(A?hz:dz,{})}),e[32]=D,e[33]=A,e[34]=j,e[35]=p,e[36]=ne):ne=e[36];let W;return e[37]!==f||e[38]!==v||e[39]!==n||e[40]!==G||e[41]!==$||e[42]!==J||e[43]!==P||e[44]!==ne?(W=(0,k.jsxs)(jf,{className:G,position:v,style:n,"data-testid":"rf__controls","aria-label":$,children:[J,P,ne,f]}),e[37]=f,e[38]=v,e[39]=n,e[40]=G,e[41]=$,e[42]=J,e[43]=P,e[44]=ne,e[45]=W):W=e[45],W}function gz(t){return t.ariaLabelConfig}function mz(t){return t.maxZoom}function yz(t){return t.minZoom}function pz(t){return t.elementsSelectable}function vz(t){return t.nodesConnectable}function bz(t){return t.nodesDraggable}function Sz(t){let e=(0,te.c)(22),{id:n,x:l,y:o,width:a,height:i,style:r,color:u,strokeColor:c,strokeWidth:s,className:d,borderRadius:f,shapeRendering:m,selected:b,onClick:y}=t,S;e[0]===r?S=e[1]:(S=r||{},e[0]=r,e[1]=S);let{background:h,backgroundColor:p}=S,v=u||h||p,g;e[2]!==d||e[3]!==b?(g=dt(["react-flow__minimap-node",{selected:b},d]),e[2]=d,e[3]=b,e[4]=g):g=e[4];let _;e[5]!==v||e[6]!==c||e[7]!==s?(_={fill:v,stroke:c,strokeWidth:s},e[5]=v,e[6]=c,e[7]=s,e[8]=_):_=e[8];let C;e[9]!==n||e[10]!==y?(C=y?N=>y(N,n):void 0,e[9]=n,e[10]=y,e[11]=C):C=e[11];let w;return e[12]!==f||e[13]!==i||e[14]!==m||e[15]!==g||e[16]!==_||e[17]!==C||e[18]!==a||e[19]!==l||e[20]!==o?(w=(0,k.jsx)("rect",{className:g,x:l,y:o,rx:f,ry:f,width:a,height:i,style:_,shapeRendering:m,onClick:C}),e[12]=f,e[13]=i,e[14]=m,e[15]=g,e[16]=_,e[17]=C,e[18]=a,e[19]=l,e[20]=o,e[21]=w):w=e[21],w}function wz(t){let e=(0,te.c)(25),{nodeStrokeColor:n,nodeColor:l,nodeClassName:o,nodeBorderRadius:a,nodeStrokeWidth:i,nodeComponent:r,onClick:u}=t,c=o===void 0?"":o,s=a===void 0?5:a,d=r===void 0?_z:r,f=ji(So(xz)),m;e[0]===l?m=e[1]:(m=qg(l),e[0]=l,e[1]=m);let b=m,y;e[2]===n?y=e[3]:(y=qg(n),e[2]=n,e[3]=y);let S=y,h;e[4]===c?h=e[5]:(h=qg(c),e[4]=c,e[5]=h);let p=h,v=typeof window>"u"||"chrome"in window&&window.chrome?"crispEdges":"geometricPrecision",g;if(e[6]!==d||e[7]!==s||e[8]!==p||e[9]!==b||e[10]!==f||e[11]!==S||e[12]!==i||e[13]!==u){let C;e[15]!==d||e[16]!==s||e[17]!==p||e[18]!==b||e[19]!==S||e[20]!==i||e[21]!==u?(C=w=>(0,k.jsx)(Nz,{id:w,nodeColorFunc:b,nodeStrokeColorFunc:S,nodeClassNameFunc:p,nodeBorderRadius:s,nodeStrokeWidth:i,NodeComponent:d,onClick:u,shapeRendering:v},w),e[15]=d,e[16]=s,e[17]=p,e[18]=b,e[19]=S,e[20]=i,e[21]=u,e[22]=C):C=e[22],g=f.map(C),e[6]=d,e[7]=s,e[8]=p,e[9]=b,e[10]=f,e[11]=S,e[12]=i,e[13]=u,e[14]=g}else g=e[14];let _;return e[23]===g?_=e[24]:(_=(0,k.jsx)(k.Fragment,{children:g}),e[23]=g,e[24]=_),_}function Ez(t){let e=(0,te.c)(27),{id:n,nodeColorFunc:l,nodeStrokeColorFunc:o,nodeClassNameFunc:a,nodeBorderRadius:i,nodeStrokeWidth:r,shapeRendering:u,NodeComponent:c,onClick:s}=t,d=Gf(n);if(!d||d.hidden)return null;let f;e[0]===d?f=e[1]:(f=zn(d),e[0]=d,e[1]=f);let{width:m,height:b}=f;if(m===0||b===0)return null;let y=d.internals.userNode,{x:S,y:h}=d.internals.positionAbsolute,p=y.style,v=!!y.selected,g;e[2]!==y||e[3]!==a?(g=a(y),e[2]=y,e[3]=a,e[4]=g):g=e[4];let _;e[5]!==y||e[6]!==l?(_=l(y),e[5]=y,e[6]=l,e[7]=_):_=e[7];let C;e[8]!==y||e[9]!==o?(C=o(y),e[8]=y,e[9]=o,e[10]=C):C=e[10];let w;return e[11]!==c||e[12]!==b||e[13]!==y.id||e[14]!==y.style||e[15]!==i||e[16]!==r||e[17]!==s||e[18]!==u||e[19]!==v||e[20]!==g||e[21]!==_||e[22]!==C||e[23]!==m||e[24]!==S||e[25]!==h?(w=(0,k.jsx)(c,{x:S,y:h,width:m,height:b,style:p,selected:v,className:g,color:_,borderRadius:i,strokeColor:C,strokeWidth:r,shapeRendering:u,onClick:s,id:y.id}),e[11]=c,e[12]=b,e[13]=y.id,e[14]=y.style,e[15]=i,e[16]=r,e[17]=s,e[18]=u,e[19]=v,e[20]=g,e[21]=_,e[22]=C,e[23]=m,e[24]=S,e[25]=h,e[26]=w):w=e[26],w}function t_(t){let e=(0,te.c)(64),{style:n,className:l,nodeStrokeColor:o,nodeColor:a,nodeClassName:i,nodeBorderRadius:r,nodeStrokeWidth:u,nodeComponent:c,bgColor:s,maskColor:d,maskStrokeColor:f,maskStrokeWidth:m,position:b,onClick:y,onNodeClick:S,pannable:h,zoomable:p,ariaLabel:v,inversePan:g,zoomStep:_,offsetScale:C}=t,w=i===void 0?"":i,N=r===void 0?5:r,x=b===void 0?"bottom-right":b,T=h!==void 0&&h,D=p!==void 0&&p,A=_===void 0?1:_,O=C===void 0?5:C,{optionsStore:E,viewportStore:z,nodesStore:M}=Ee(),H=(0,K.useRef)(null),R=he(Hz),Y=he(Rz),q=he(Dz),L=he(Az),I=kn(So(zz)),U;e[0]===I?U=e[1]:(U=lt=>Tz(lt,I),e[0]=I,e[1]=U);let{viewBB:B,boundingRect:X,flowWidth:V,flowHeight:j}=ji(Zg(U,Oz)),Z=n?.width??200,G=n?.height??150,$=X.width/Z,J=X.height/G,P=Math.max($,J),ne=P*Z,W=P*G,ee=O*P,le=X.x-(ne-X.width)/2-ee,ae=X.y-(W-X.height)/2-ee,oe=ne+ee*2,ie=W+ee*2,ce=`react-flow__minimap-desc-${R}`,me=(0,K.useRef)(),we=(0,K.useRef)(P),Ae,Se;e[2]===P?(Ae=e[3],Se=e[4]):(Se=()=>{we.current=P},Ae=[P],e[2]=P,e[3]=Ae,e[4]=Se),Ig(Se,Ae);let pe;e[5]!==E||e[6]!==z?(pe=()=>{let lt=E.getState().panZoom;if(H.current&&lt)return me.current=zS({domNode:H.current,panZoom:lt,getTransform:()=>z.getState().transform,getViewScale:()=>we.current}),()=>{me.current?.destroy()}},e[5]=E,e[6]=z,e[7]=pe):pe=e[7];let De;e[8]!==E||e[9]!==Y||e[10]!==z?(De=[Y,E,z],e[8]=E,e[9]=Y,e[10]=z,e[11]=De):De=e[11],(0,K.useEffect)(pe,De);let Ne,Ce;e[12]!==j||e[13]!==V||e[14]!==g||e[15]!==T||e[16]!==q||e[17]!==A||e[18]!==D?(Ne=()=>{me.current?.update({translateExtent:q,width:V,height:j,inversePan:g,pannable:T,zoomStep:A,zoomable:D})},Ce=[T,D,g,A,q,V,j],e[12]=j,e[13]=V,e[14]=g,e[15]=T,e[16]=q,e[17]=A,e[18]=D,e[19]=Ne,e[20]=Ce):(Ne=e[19],Ce=e[20]),(0,K.useEffect)(Ne,Ce);let Xe;e[21]===y?Xe=e[22]:(Xe=y?lt=>{let[jt,Qt]=me.current?.pointer(lt)||[0,0];y(lt,{x:jt,y:Qt})}:void 0,e[21]=y,e[22]=Xe);let Ke=Xe,Me;e[23]!==M||e[24]!==S?(Me=(lt,jt)=>{let Qt=M.getState().nodeLookup.get(jt);Qt&&S&&S(lt,Qt.internals.userNode)},e[23]=M,e[24]=S,e[25]=Me):Me=e[25];let Be=S?Me:void 0,ze=v??L["minimap.ariaLabel"],Ue=typeof s=="string"?s:void 0,Ve=typeof d=="string"?d:void 0,Ie=typeof f=="string"?f:void 0,qe=typeof m=="number"?m*P:void 0,Ye=typeof a=="string"?a:void 0,Pe=typeof o=="string"?o:void 0,at=typeof u=="number"?u:void 0,F;e[26]!==n||e[27]!==Ue||e[28]!==Ve||e[29]!==Ie||e[30]!==qe||e[31]!==Ye||e[32]!==Pe||e[33]!==at?(F={...n,"--xy-minimap-background-color-props":Ue,"--xy-minimap-mask-background-color-props":Ve,"--xy-minimap-mask-stroke-color-props":Ie,"--xy-minimap-mask-stroke-width-props":qe,"--xy-minimap-node-background-color-props":Ye,"--xy-minimap-node-stroke-color-props":Pe,"--xy-minimap-node-stroke-width-props":at},e[26]=n,e[27]=Ue,e[28]=Ve,e[29]=Ie,e[30]=qe,e[31]=Ye,e[32]=Pe,e[33]=at,e[34]=F):F=e[34];let fe=F,ye;e[35]===l?ye=e[36]:(ye=dt(["react-flow__minimap",l]),e[35]=l,e[36]=ye);let Te=`${le} ${ae} ${oe} ${ie}`,re;e[37]!==ze||e[38]!==ce?(re=ze&&(0,k.jsx)("title",{id:ce,children:ze}),e[37]=ze,e[38]=ce,e[39]=re):re=e[39];let Le=S?Be:void 0,_e;e[40]!==N||e[41]!==w||e[42]!==a||e[43]!==c||e[44]!==o||e[45]!==u||e[46]!==Le?(_e=(0,k.jsx)(Cz,{onClick:Le,nodeColor:a,nodeStrokeColor:o,nodeBorderRadius:N,nodeClassName:w,nodeStrokeWidth:u,nodeComponent:c}),e[40]=N,e[41]=w,e[42]=a,e[43]=c,e[44]=o,e[45]=u,e[46]=Le,e[47]=_e):_e=e[47];let xt=`M${le-ee},${ae-ee}h${oe+ee*2}v${ie+ee*2}h${-oe-ee*2}z
        M${B.x},${B.y}h${B.width}v${B.height}h${-B.width}z`,ct;e[48]===xt?ct=e[49]:(ct=(0,k.jsx)("path",{className:"react-flow__minimap-mask",d:xt,fillRule:"evenodd",pointerEvents:"none"}),e[48]=xt,e[49]=ct);let pt;e[50]!==G||e[51]!==Z||e[52]!==ce||e[53]!==Ke||e[54]!==Te||e[55]!==re||e[56]!==_e||e[57]!==ct?(pt=(0,k.jsxs)("svg",{width:Z,height:G,viewBox:Te,className:"react-flow__minimap-svg",role:"img","aria-labelledby":ce,ref:H,onClick:Ke,children:[re,_e,ct]}),e[50]=G,e[51]=Z,e[52]=ce,e[53]=Ke,e[54]=Te,e[55]=re,e[56]=_e,e[57]=ct,e[58]=pt):pt=e[58];let vt;return e[59]!==x||e[60]!==fe||e[61]!==ye||e[62]!==pt?(vt=(0,k.jsx)(jf,{position:x,style:fe,className:ye,"data-testid":"rf__minimap",children:pt}),e[59]=x,e[60]=fe,e[61]=ye,e[62]=pt,e[63]=vt):vt=e[63],vt}function Az(t){return t.ariaLabelConfig}function Dz(t){return t.translateExtent}function Rz(t){return t.panZoom}function Hz(t){return t.rfId}function Uz(t){let e=(0,te.c)(37),{nodeId:n,position:l,variant:o,className:a,style:i,children:r,color:u,minWidth:c,minHeight:s,maxWidth:d,maxHeight:f,keepAspectRatio:m,resizeDirection:b,autoScale:y,shouldResize:S,onResizeStart:h,onResize:p,onResizeEnd:v}=t,g=o===void 0?qi.Handle:o,_=i===void 0?void 0:i,C=c===void 0?10:c,w=s===void 0?10:s,N=d===void 0?Number.MAX_VALUE:d,x=f===void 0?Number.MAX_VALUE:f,T=m!==void 0&&m,D=y===void 0||y,A=H4(),O=typeof n=="string"?n:A,{optionsStore:E,viewportStore:z,nodesStore:M}=Ee(),H=(0,K.useRef)(null),R=g===qi.Handle,Y;e[0]!==D||e[1]!==R?(Y=$=>R&&D?`${Math.max(1/$.transform[2],1)}`:void 0,e[0]=D,e[1]=R,e[2]=Y):Y=e[2];let q=kn(Y),L=(0,K.useRef)(null),I=l??Bz[g],U,B;e[3]!==I||e[4]!==O||e[5]!==T||e[6]!==x||e[7]!==N||e[8]!==w||e[9]!==C||e[10]!==M||e[11]!==p||e[12]!==v||e[13]!==h||e[14]!==E||e[15]!==b||e[16]!==S||e[17]!==z?(U=()=>{if(H.current&&O)return L.current||(L.current=BS({domNode:H.current,nodeId:O,getStoreItems:()=>{let{nodeLookup:$}=M.getState(),{transform:J}=z.getState(),{snapGrid:P,snapToGrid:ne,nodeOrigin:W,domNode:ee}=E.getState();return{nodeLookup:$,transform:J,snapGrid:P,snapToGrid:ne,nodeOrigin:W,paneDomNode:ee}},onChange:($,J)=>{let{emitNodeChanges:P,nodeOrigin:ne}=E.getState(),{nodeLookup:W,parentLookup:ee}=M.getState(),le=[],ae={x:$.x,y:$.y},oe=W.get(O);if(oe&&oe.expandParent&&oe.parentId){let ie=oe.origin??ne,ce=$.width??oe.measured.width??0,me=$.height??oe.measured.height??0,we={id:oe.id,parentId:oe.parentId,rect:{width:ce,height:me,...Og({x:$.x??oe.position.x,y:$.y??oe.position.y},{width:ce,height:me},oe.parentId,W,ie)}},Ae=Hf([we],W,ee,ne);le.push(...Ae),ae.x=$.x?Math.max(ie[0]*ce,$.x):void 0,ae.y=$.y?Math.max(ie[1]*me,$.y):void 0}if(ae.x!==void 0&&ae.y!==void 0&&le.push(bf(O,ae)),$.width!==void 0&&$.height!==void 0){let ie={id:O,type:"dimensions",resizing:!0,setAttributes:b?b==="horizontal"?"width":"height":!0,dimensions:{width:$.width,height:$.height}};le.push(ie)}for(let ie of J){let ce={...ie,type:"position"};le.push(ce)}P(le)},onEnd:$=>{let{width:J,height:P}=$,ne={id:O,type:"dimensions",resizing:!1,dimensions:{width:J,height:P}};E.getState().emitNodeChanges([ne])}})),L.current.update({controlPosition:I,boundaries:{minWidth:C,minHeight:w,maxWidth:N,maxHeight:x},keepAspectRatio:T,resizeDirection:b,onResizeStart:h,onResize:p,onResizeEnd:v,shouldResize:S}),()=>{L.current?.destroy()}},B=[I,C,w,N,x,T,h,p,v,S,O,b,E,M,z],e[3]=I,e[4]=O,e[5]=T,e[6]=x,e[7]=N,e[8]=w,e[9]=C,e[10]=M,e[11]=p,e[12]=v,e[13]=h,e[14]=E,e[15]=b,e[16]=S,e[17]=z,e[18]=U,e[19]=B):(U=e[18],B=e[19]),(0,K.useEffect)(U,B);let X,V;if(e[20]!==a||e[21]!==I||e[22]!==R||e[23]!==g){let $=I.split("-");X=R?"backgroundColor":"borderColor",V=dt(["react-flow__resize-control","nodrag",...$,g,a]),e[20]=a,e[21]=I,e[22]=R,e[23]=g,e[24]=X,e[25]=V}else X=e[24],V=e[25];let j;e[26]!==u||e[27]!==X?(j=u&&{[X]:u},e[26]=u,e[27]=X,e[28]=j):j=e[28];let Z;e[29]!==q||e[30]!==_||e[31]!==j?(Z={..._,scale:q,...j},e[29]=q,e[30]=_,e[31]=j,e[32]=Z):Z=e[32];let G;return e[33]!==r||e[34]!==V||e[35]!==Z?(G=(0,k.jsx)("div",{className:V,ref:H,style:Z,children:r}),e[33]=r,e[34]=V,e[35]=Z,e[36]=G):G=e[36],G}var te,K,k,D8,jg,R8,Gi,B8,e4,Y8,M4,z4,jf,t4,n4,l4,o4,j8,T4,K8,i4,r4,u4,J8,P8,d4,W8,Ig,A4,o7,g4,d7,Qf,Xg,T7,Jg,O7,H4,B4,U7,Y7,zl,Zf,m4,G7,y4,J7,P7,nM,rM,sM,fM,p4,dM,L4,hM,yM,pM,T9,vM,bM,SM,O9,_M,A9,xM,D9,b4,S4,wM,EM,_4,MM,UM,w4,K4,jM,KM,PM,FM,N4,WM,nz,$4,R9,iz,F4,e_,_z,xz,qg,Nz,Cz,Mz,zz,Tz,C4,Oz,H9,Bz,B9,n_=wt(()=>{"use client";te=xo(Nb(),1);Cb();VS();K=xo(wo(),1);GS();k=xo(IS(),1);WS();Lg();D8=xo(Ld(),1),jg=(0,K.createContext)(null),R8=jg.Provider;Gi=t=>t,B8=mn.error001("react");e4={display:"none"},Y8={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},M4="react-flow__node-desc",z4="react-flow__edge-desc";jf=(0,K.forwardRef)((t,e)=>{let n=(0,te.c)(15),l,o,a,i,r;n[0]===t?(l=n[1],o=n[2],a=n[3],i=n[4],r=n[5]):({position:r,children:l,className:o,style:i,...a}=t,n[0]=t,n[1]=l,n[2]=o,n[3]=a,n[4]=i,n[5]=r);let u=r===void 0?"top-left":r,c;if(n[6]!==o||n[7]!==u){let d=`${u}`.split("-");c=dt(["react-flow__panel",o,...d]),n[6]=o,n[7]=u,n[8]=c}else c=n[8];let s;return n[9]!==l||n[10]!==e||n[11]!==a||n[12]!==i||n[13]!==c?(s=(0,k.jsx)("div",{className:c,style:i,ref:e,...a,children:l}),n[9]=l,n[10]=e,n[11]=a,n[12]=i,n[13]=c,n[14]=s):s=n[14],s});jf.displayName="Panel";t4="https://reactflow.dev?utm_source=attribution";n4=t=>{let e=[];for(let[,n]of t.nodeLookup)n.selected&&e.push(n.internals.userNode);return e},l4=t=>{let e=[];for(let[,n]of t.edgeLookup)n.selected&&e.push(n);return e},o4=t=>t.id;j8=t=>t.onSelectionChangeHandlers.length>0;T4=[0,0],K8={x:0,y:0,zoom:1},i4=[..."nodes.edges.defaultNodes.defaultEdges.onConnect.onConnectStart.onConnectEnd.onClickConnectStart.onClickConnectEnd.nodesDraggable.autoPanOnNodeFocus.nodesConnectable.nodesFocusable.edgesFocusable.edgesReconnectable.elevateNodesOnSelect.elevateEdgesOnSelect.minZoom.maxZoom.nodeExtent.onNodesChange.onEdgesChange.elementsSelectable.connectionMode.snapGrid.snapToGrid.translateExtent.connectOnClick.defaultEdgeOptions.fitView.fitViewOptions.onNodesDelete.onEdgesDelete.onDelete.onNodeDrag.onNodeDragStart.onNodeDragStop.onSelectionDrag.onSelectionDragStart.onSelectionDragStop.onMoveStart.onMove.onMoveEnd.noPanClassName.nodeOrigin.autoPanOnConnect.autoPanOnNodeDrag.onError.connectionRadius.isValidConnection.selectNodesOnDrag.nodeDragThreshold.connectionDragThreshold.onBeforeDelete.debug.autoPanSpeed.ariaLabelConfig.zIndexMode".split("."),"rfId"],r4={translateExtent:aa,nodeOrigin:T4,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};u4=typeof document<"u"?document:null;J8=()=>{let t=(0,te.c)(29),{optionsStore:e,viewportStore:n}=Ee(),l,o,a;t[0]===e?(l=t[1],o=t[2],a=t[3]):(l=async b=>{let{panZoom:y}=e.getState();return y?y.scaleBy(1.2,b):!1},o=async b=>{let{panZoom:y}=e.getState();return y?y.scaleBy(.8333333333333334,b):!1},a=async(b,y)=>{let{panZoom:S}=e.getState();return S?S.scaleTo(b,y):!1},t[0]=e,t[1]=l,t[2]=o,t[3]=a);let i;t[4]===n?i=t[5]:(i=()=>n.getState().transform[2],t[4]=n,t[5]=i);let r;t[6]!==e||t[7]!==n?(r=async(b,y)=>{let{transform:S}=n.getState(),[h,p,v]=S,{panZoom:g}=e.getState();return g?g.setViewport({x:b.x??h,y:b.y??p,zoom:b.zoom??v},y):!1},t[6]=e,t[7]=n,t[8]=r):r=t[8];let u;t[9]===n?u=t[10]:(u=()=>{let[b,y,S]=n.getState().transform;return{x:b,y,zoom:S}},t[9]=n,t[10]=u);let c;t[11]===e?c=t[12]:(c=async(b,y,S)=>e.getState().setCenter(b,y,S),t[11]=e,t[12]=c);let s,d,f;t[13]!==e||t[14]!==n?(s=async(b,y)=>{let{width:S,height:h}=n.getState(),{minZoom:p,maxZoom:v,panZoom:g}=e.getState(),_=Iu(b,S,h,p,v,y?.padding??Sg);return g?g.setViewport(_,y):!1},d=(b,y)=>{let S=y===void 0?{}:y,{transform:h}=n.getState(),{snapGrid:p,snapToGrid:v,domNode:g}=e.getState();if(!g)return b;let{x:_,y:C}=g.getBoundingClientRect(),w={x:b.x-_,y:b.y-C},N=S.snapGrid??p,x=S.snapToGrid??v;return la(w,h,x,N)},f=b=>{let{transform:y}=n.getState(),{domNode:S}=e.getState();if(!S)return b;let{x:h,y:p}=S.getBoundingClientRect(),v=oa(b,y);return{x:v.x+h,y:v.y+p}},t[13]=e,t[14]=n,t[15]=s,t[16]=d,t[17]=f):(s=t[15],d=t[16],f=t[17]);let m;return t[18]!==l||t[19]!==o||t[20]!==a||t[21]!==i||t[22]!==r||t[23]!==u||t[24]!==c||t[25]!==s||t[26]!==d||t[27]!==f?(m={zoomIn:l,zoomOut:o,zoomTo:a,getZoom:i,setViewport:r,getViewport:u,setCenter:c,fitBounds:s,screenToFlowPosition:d,flowToScreenPosition:f},t[18]=l,t[19]=o,t[20]=a,t[21]=i,t[22]=r,t[23]=u,t[24]=c,t[25]=s,t[26]=d,t[27]=f,t[28]=m):m=t[28],m};P8=Tg("React Flow","https://reactflow.dev/");d4=t=>F3(t),W8=t=>wg(t);Ig=typeof window<"u"?K.useLayoutEffect:K.useEffect;A4=(0,K.createContext)(null);o7=t=>!!t.panZoom;g4=t=>t.selected,d7=typeof window<"u"?window:void 0;Qf={position:"absolute",width:"100%",height:"100%",top:0,left:0};Xg=(t,e,n)=>{t.target===n.current&&e?.(t)};T7=t=>e=>e.selected&&(e.draggable||t&&e.draggable===void 0);Jg=(0,K.createContext)(null),O7=Jg.Provider;Jg.Consumer;H4=()=>(0,K.useContext)(Jg),B4=(0,K.createContext)(null);U7={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProgress:!1,clickConnectionInProgress:!1,valid:!1},Y7=(t,e,n,l,o)=>{let{connectionClickStartHandle:a,connection:i}=t,{fromHandle:r,toHandle:u,isValid:c}=i;if(!r&&!a)return U7;let s=u?.nodeId===e&&u?.id===n&&u?.type===l;return{connectingFrom:r?.nodeId===e&&r?.id===n&&r?.type===l,connectingTo:s,clickConnecting:a?.nodeId===e&&a?.id===n&&a?.type===l,isPossibleEndHandle:o===Sf.Strict?r?.type!==l:e!==r?.nodeId||n!==r?.id,connectionInProgress:i.inProgress,clickConnectionInProgress:!!a,valid:s&&c}};zl=(0,K.memo)(O4(L7));Zf={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},m4={input:k7,default:X7,output:q7,group:V7};G7=t=>{let{width:e,height:n,x:l,y:o}=Li(t.nodeLookup,{filter:a=>!!a.selected});return{width:Ln(e)?e:null,height:Ln(n)?n:null,x:l,y:o}};y4=typeof window<"u"?window:void 0;U4.displayName="FlowRenderer";J7=U4,P7=(t,e)=>n=>t?wf(n.nodeLookup,{x:0,y:0,width:e.width,height:e.height},e.transform,!0).map(l=>l.id):Array.from(n.nodeLookup.keys());nM=(0,K.memo)(tM);Y4.displayName="NodeRenderer";rM=(0,K.memo)(Y4);sM=t=>{let e=(0,te.c)(5),{color:n,strokeWidth:l}=t,o=n===void 0?"none":n,a=l===void 0?1:l,i;e[0]===o?i=e[1]:(i=o&&{stroke:o},e[0]=o,e[1]=i);let r;if(e[2]!==a||e[3]!==i){let u={strokeWidth:a,...i};r=(0,k.jsx)("polyline",{className:"arrow",style:u,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"}),e[2]=a,e[3]=i,e[4]=r}else r=e[4];return r},fM=t=>{let e=(0,te.c)(5),{color:n,strokeWidth:l}=t,o=n===void 0?"none":n,a=l===void 0?1:l,i;e[0]===o?i=e[1]:(i=o&&{stroke:o,fill:o},e[0]=o,e[1]=i);let r;if(e[2]!==a||e[3]!==i){let u={strokeWidth:a,...i};r=(0,k.jsx)("polyline",{className:"arrowclosed",style:u,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"}),e[2]=a,e[3]=i,e[4]=r}else r=e[4];return r},p4={[Yi.Arrow]:sM,[Yi.ArrowClosed]:fM},dM=t=>{let e=(0,te.c)(11),{id:n,type:l,color:o,width:a,height:i,markerUnits:r,strokeWidth:u,orient:c,onError:s}=t,d=a===void 0?12.5:a,f=i===void 0?12.5:i,m=r===void 0?"strokeWidth":r,b=c===void 0?"auto-start-reverse":c;if(!Object.hasOwn(p4,l))return s?.("009",mn.error009(l)),null;let y=p4[l],S=`${d}`,h=`${f}`,p;e[0]!==y||e[1]!==o||e[2]!==u?(p=(0,k.jsx)(y,{color:o,strokeWidth:u}),e[0]=y,e[1]=o,e[2]=u,e[3]=p):p=e[3];let v;return e[4]!==n||e[5]!==m||e[6]!==b||e[7]!==S||e[8]!==h||e[9]!==p?(v=(0,k.jsx)("marker",{className:"react-flow__arrowhead",id:n,markerWidth:S,markerHeight:h,viewBox:"-10 -10 20 20",markerUnits:m,orient:b,refX:"0",refY:"0",children:p}),e[4]=n,e[5]=m,e[6]=b,e[7]=S,e[8]=h,e[9]=p,e[10]=v):v=e[10],v},L4=t=>{let e=(0,te.c)(18),{defaultColor:n,rfId:l,onError:o}=t,a=he(gM),{edges:i}=Kg(),r,u,c,s;if(e[0]!==n||e[1]!==a?.markerEnd||e[2]!==a?.markerStart||e[3]!==i||e[4]!==o||e[5]!==l){s=Symbol.for("react.early_return_sentinel");e:{let m=fS(i,{id:l,defaultColor:n,defaultMarkerStart:a?.markerStart,defaultMarkerEnd:a?.markerEnd});if(!m.length){s=null;break e}u="react-flow__marker",c="true";let b;e[10]===o?b=e[11]:(b=y=>(0,k.jsx)(dM,{id:y.id,type:y.type,color:y.color,width:y.width,height:y.height,markerUnits:y.markerUnits,strokeWidth:y.strokeWidth,orient:y.orient,onError:o},y.id),e[10]=o,e[11]=b),r=m.map(b)}e[0]=n,e[1]=a?.markerEnd,e[2]=a?.markerStart,e[3]=i,e[4]=o,e[5]=l,e[6]=r,e[7]=u,e[8]=c,e[9]=s}else r=e[6],u=e[7],c=e[8],s=e[9];if(s!==Symbol.for("react.early_return_sentinel"))return s;let d;e[12]===r?d=e[13]:(d=(0,k.jsx)("defs",{children:r}),e[12]=r,e[13]=d);let f;return e[14]!==u||e[15]!==c||e[16]!==d?(f=(0,k.jsx)("svg",{className:u,"aria-hidden":c,children:d}),e[14]=u,e[15]=c,e[16]=d,e[17]=f):f=e[17],f};L4.displayName="MarkerDefinitions";hM=(0,K.memo)(L4);yM=[2,4];k4.displayName="EdgeText";pM=(0,K.memo)(k4);T9=V4({isInternal:!1}),vM=V4({isInternal:!0});bM=q4({isInternal:!1}),SM=q4({isInternal:!0});O9=Z4({isInternal:!1}),_M=Z4({isInternal:!0});A9=G4({isInternal:!1}),xM=G4({isInternal:!0});D9=j4({isInternal:!1}),b4={default:j4({isInternal:!0}),straight:xM,step:_M,smoothstep:SM,simplebezier:vM},S4={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},wM=(t,e,n)=>n===ot.Left?t-e:n===ot.Right?t+e:t,EM=(t,e,n)=>n===ot.Top?t-e:n===ot.Bottom?t+e:t,_4="react-flow__edgeupdater";MM=(0,K.memo)(CM);Q4.displayName="EdgeRenderer";UM=(0,K.memo)(Q4),w4=t=>`translate(${t[0]}px,${t[1]}px) scale(${t[2]})`;K4=t=>{let e=(0,te.c)(29),{style:n,type:l,CustomComponent:o,isValid:a}=t,i=l===void 0?vo.Bezier:l,{inProgress:r,from:u,fromNode:c,fromHandle:s,fromPosition:d,to:f,toNode:m,toHandle:b,toPosition:y,pointer:S}=H7();if(!r)return;if(o){let v=u.x,g=u.y,_=f.x,C=f.y,w;e[0]===a?w=e[1]:(w=Dg(a),e[0]=a,e[1]=w);let N;return e[2]!==o||e[3]!==u.x||e[4]!==u.y||e[5]!==s||e[6]!==c||e[7]!==d||e[8]!==S||e[9]!==n||e[10]!==w||e[11]!==f.x||e[12]!==f.y||e[13]!==b||e[14]!==m||e[15]!==y||e[16]!==i?(N=(0,k.jsx)(o,{connectionLineType:i,connectionLineStyle:n,fromNode:c,fromHandle:s,fromX:v,fromY:g,toX:_,toY:C,fromPosition:d,toPosition:y,connectionStatus:w,toNode:m,toHandle:b,pointer:S}),e[2]=o,e[3]=u.x,e[4]=u.y,e[5]=s,e[6]=c,e[7]=d,e[8]=S,e[9]=n,e[10]=w,e[11]=f.x,e[12]=f.y,e[13]=b,e[14]=m,e[15]=y,e[16]=i,e[17]=N):N=e[17],N}let h;if(e[18]!==u.x||e[19]!==u.y||e[20]!==d||e[21]!==f.x||e[22]!==f.y||e[23]!==y||e[24]!==i){let v={sourceX:u.x,sourceY:u.y,sourcePosition:d,targetX:f.x,targetY:f.y,targetPosition:y};e:switch(i){case vo.Bezier:[h]=Of(v);break e;case vo.SimpleBezier:[h]=X4(v);break e;case vo.Step:[h]=$u({...v,borderRadius:0});break e;case vo.SmoothStep:[h]=$u(v);break e;default:[h]=Af(v)}e[18]=u.x,e[19]=u.y,e[20]=d,e[21]=f.x,e[22]=f.y,e[23]=y,e[24]=i,e[25]=h}else h=e[25];let p;return e[26]!==h||e[27]!==n?(p=(0,k.jsx)("path",{d:h,fill:"none",className:"react-flow__connection-path",style:n}),e[26]=h,e[27]=n,e[28]=p):p=e[28],p};K4.displayName="ConnectionLine";jM={};I4.displayName="GraphView";KM=(0,K.memo)(I4);PM=class{constructor(){Vg(this,"nodeListeners",new Map),Vg(this,"edgeListeners",new Map),Vg(this,"handleListeners",new Map)}subscribeToNode(t,e){return this.subscribe(this.nodeListeners,t,e)}subscribeToNodes(t,e){let n=Array.from(new Set(t),l=>this.subscribeToNode(l,e));return()=>n.forEach(l=>l())}publishNodes(t){this.notify(this.nodeListeners,t)}subscribeToEdge(t,e){return this.subscribe(this.edgeListeners,t,e)}subscribeToEdges(t,e){let n=Array.from(new Set(t),l=>this.subscribeToEdge(l,e));return()=>n.forEach(l=>l())}publishEdges(t){this.notify(this.edgeListeners,t)}subscribeToConnectionForHandle(t,e){return this.subscribe(this.handleListeners,Zi(t),e)}publishConnectionClickStart(){this.notifyAll(this.handleListeners)}publishConnection(t,e){let n=new Set;JM(t.fromHandle,e.fromHandle)?(n.add(Zi(t.fromHandle)),n.add(Zi(t.toHandle)),n.add(Zi(e.fromHandle)),n.add(Zi(e.toHandle)),n.delete(Zi(null)),this.notify(this.handleListeners,n)):this.notifyAll(this.handleListeners)}reset(){this.notifyAll(this.nodeListeners),this.notifyAll(this.edgeListeners),this.notifyAll(this.handleListeners)}subscribe(t,e,n){let l=t.get(e);return l||(l=new Set,t.set(e,l)),l.add(n),()=>{l.delete(n),l.size===0&&t.delete(e)}}notify(t,e){for(let n of e){let l=t.get(n);if(l)for(let o of l)o()}}notifyAll(t){for(let e of t.values())for(let n of e)n()}},FM=Tg("React Flow","https://reactflow.dev/"),N4=({nodes:t,edges:e,defaultNodes:n,defaultEdges:l,width:o,height:a,fitView:i,fitViewOptions:r,minZoom:u=.5,maxZoom:c=2,nodeOrigin:s,nodeExtent:d,zIndexMode:f="basic"}={})=>{let m=new Map,b=new Map,y=new Map,S=new Map,h=l??e??[],p=n??t??[],v=s??[0,0],g=d??aa;Yg(y,S,h);let{nodesInitialized:_}=Rf(p,m,b,{nodeOrigin:v,nodeExtent:g,zIndexMode:f}),C=[0,0,1];if(i&&o&&a){let w=Li(m,{filter:D=>!(!D.width&&!D.initialWidth||!D.height&&!D.initialHeight)}),{x:N,y:x,zoom:T}=Iu(w,o,a,u,c,r?.padding??Sg);C=[N,x,T]}return{optionsStore:{rfId:"1",onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:l!==void 0,panZoom:null,minZoom:u,maxZoom:c,translateExtent:aa,nodeExtent:g,nodesSelectionActive:!1,userSelectionActive:!1,connectionMode:Sf.Strict,domNode:null,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:i??!1,fitViewOptions:r,fitViewResolver:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:FM,isValidConnection:void 0,onSelectionChangeHandlers:[],debug:!1,ariaLabelConfig:xg,zIndexMode:f,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,pubSub:new PM,defaultEdgeOptions:void 0,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0},viewportStore:{paneDragging:!1,width:o??0,height:a??0,transform:C},connectionStore:{connection:{...Qu},connectionClickStartHandle:null},nodesStore:{nodes:p,nodesInitialized:_,nodeLookup:m,parentLookup:b},edgesStore:{edges:h,edgeLookup:S,connectionLookup:y},selectionStore:{userSelectionRect:null}}},WM=t=>{let e=N4(t),n=ra(()=>e.viewportStore),l=ra(()=>e.connectionStore),o=ra(()=>e.nodesStore),a=ra(()=>e.edgesStore),i=ra(()=>e.selectionStore),r=Qu;function u(d){return r.inProgress?{...r,to:la(r.to,d)}:r}function c(d){let{connection:f}=l.getState();r=d;let m=u(n.getState().transform);l.setState({connection:m}),s.getState().pubSub.publishConnection(f,m)}n.subscribe(({transform:d},f)=>{d!==f.transform&&r.inProgress&&l.setState({connection:u(d)})});let s=ra((d,f)=>{let m=0;async function b(){let{nodeLookup:y}=o.getState(),{panZoom:S,fitViewOptions:h,fitViewResolver:p,minZoom:v,maxZoom:g}=f(),{width:_,height:C}=n.getState();if(!S)return;let w=++m,N=await W3({nodes:y,width:_,height:C,panZoom:S,minZoom:v,maxZoom:g},h);w===m&&(p?.resolve(N),f().fitViewResolver===p&&d({fitViewResolver:null}))}return{...e.optionsStore,setNodes:y=>{let{nodeLookup:S,parentLookup:h}=o.getState(),{nodeOrigin:p,nodeExtent:v,elevateNodesOnSelect:g,fitViewQueued:_,zIndexMode:C,nodesSelectionActive:w,pubSub:N}=f(),{nodesInitialized:x,hasSelectedNodes:T,updatedNodes:D}=Rf(y,S,h,{nodeOrigin:p,nodeExtent:v,elevateNodesOnSelect:g,checkEquality:!0,zIndexMode:C}),A=w&&T;_&&x?(b(),d({fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:A})):w!==A&&d({nodesSelectionActive:A}),o.setState({nodes:y,nodesInitialized:x}),N.publishNodes(D)},setEdges:y=>{let{connectionLookup:S,edgeLookup:h}=a.getState(),{updatedEdges:p}=Yg(S,h,y);a.setState({edges:y}),f().pubSub.publishEdges(p)},setDefaultNodesAndEdges:(y,S)=>{if(y){let{setNodes:h}=f();h(y),d({hasDefaultNodes:!0})}if(S){let{setEdges:h}=f();h(S),d({hasDefaultEdges:!0})}},updateNodeInternals:y=>{let{emitNodeChanges:S,domNode:h,nodeOrigin:p,nodeExtent:v,fitViewQueued:g,zIndexMode:_,pubSub:C}=f(),{nodeLookup:w,parentLookup:N}=o.getState(),{changes:x,updatedInternals:T,updatedNodes:D}=bS(y,w,N,h,p,v,_);T&&(g&&(b(),d({fitViewQueued:!1,fitViewOptions:void 0})),o.setState({}),C.publishNodes(D),S(x))},updateNodePositions:(y,S=!1)=>{let h=[],p=[],{nodeLookup:v}=o.getState(),{emitNodeChanges:g,onNodesChangeMiddlewareMap:_}=f();for(let[C,w]of y){let N=v.get(C),x=!!(N?.expandParent&&N?.parentId&&w?.position),T={id:C,type:"position",position:x?{x:Math.max(0,w.position.x),y:Math.max(0,w.position.y)}:w.position,dragging:S};if(N&&r.inProgress&&r.fromNode.id===N.id){let D=po(N,r.fromHandle,ot.Left,!0);c({...r,from:D})}x&&N.parentId&&h.push({id:C,parentId:N.parentId,rect:{...w.internals.positionAbsolute,width:w.measured.width??0,height:w.measured.height??0}}),p.push(T)}if(h.length>0){let{parentLookup:C}=o.getState(),{nodeOrigin:w}=f(),N=Hf(h,v,C,w);p.push(...N)}for(let C of _.values())p=C(p);g(p)},emitNodeChanges:y=>{if(y.length===0)return;let{debug:S,onNodesChange:h,hasDefaultNodes:p}=f(),v=new Lf(y);if(S&&console.log("React Flow: queue node changes",y),p){let{nodes:g}=o.getState(),{setNodes:_}=f();_(v.applyTo(g))}h?.(v)},emitEdgeChanges:y=>{if(y.length===0)return;let{debug:S,hasDefaultEdges:h,onEdgesChange:p}=f(),v=new kf(y);if(S&&console.log("React Flow: queue edge changes",y),h){let{setEdges:g}=f(),{edges:_}=a.getState();g(v.applyTo(_))}p?.(v)},addSelectedNodes:y=>{let{multiSelectionActive:S,emitNodeChanges:h,emitEdgeChanges:p}=f(),{edgeLookup:v}=a.getState(),{nodeLookup:g}=o.getState();S?h(y.map(_=>bo(_,!0))):(h(ia(g,new Set([...y]))),p(ia(v)))},addSelectedEdges:y=>{let{multiSelectionActive:S,emitNodeChanges:h,emitEdgeChanges:p}=f(),{edgeLookup:v}=a.getState(),{nodeLookup:g}=o.getState();S?p(y.map(_=>bo(_,!0))):(p(ia(v,new Set([...y]))),h(ia(g,new Set)))},unselectNodesAndEdges:({nodes:y,edges:S}={})=>{let{edges:h}=a.getState(),{nodes:p}=o.getState(),{emitNodeChanges:v,emitEdgeChanges:g}=f(),_=y||p,C=S||h,w=[];for(let x of _)x.selected&&w.push(bo(x.id,!1));let N=[];for(let x of C)x.selected&&N.push(bo(x.id,!1));v(w),g(N)},setMinZoom:y=>{let{panZoom:S,maxZoom:h}=f();S?.setScaleExtent([y,h]),d({minZoom:y})},setMaxZoom:y=>{let{panZoom:S,minZoom:h}=f();S?.setScaleExtent([h,y]),d({maxZoom:y})},setTranslateExtent:y=>{f().panZoom?.setTranslateExtent(y),d({translateExtent:y})},resetSelectedElements:()=>{let{edges:y}=a.getState(),{nodes:S}=o.getState(),{emitNodeChanges:h,emitEdgeChanges:p,elementsSelectable:v}=f();if(!v)return;let g=S.reduce((C,w)=>w.selected?[...C,bo(w.id,!1)]:C,[]),_=y.reduce((C,w)=>w.selected?[...C,bo(w.id,!1)]:C,[]);h(g),p(_)},setNodeExtent:y=>{let{nodes:S,nodeLookup:h,parentLookup:p}=o.getState(),{nodeOrigin:v,elevateNodesOnSelect:g,nodeExtent:_,zIndexMode:C,pubSub:w}=f();if(y[0][0]===_[0][0]&&y[0][1]===_[0][1]&&y[1][0]===_[1][0]&&y[1][1]===_[1][1])return;let{updatedNodes:N}=Rf(S,h,p,{nodeOrigin:v,nodeExtent:y,elevateNodesOnSelect:g,checkEquality:!1,zIndexMode:C});d({nodeExtent:y}),o.setState({}),w.publishNodes(N)},panBy:y=>{let{transform:S,width:h,height:p}=n.getState(),{panZoom:v,translateExtent:g}=f();return SS({delta:y,panZoom:v,transform:S,translateExtent:g,width:h,height:p})},setCenter:async(y,S,h)=>{let{width:p,height:v}=n.getState(),{maxZoom:g,panZoom:_}=f();if(!_)return!1;let C=h?.zoom===void 0?g:h.zoom;return _.setViewport({x:p/2-y*C,y:v/2-S*C,zoom:C},{duration:h?.duration,ease:h?.ease,interpolate:h?.interpolate})},cancelConnection:()=>c(Qu),updateConnection:y=>c(y),updateConnectionClickStart:y=>{l.setState({connectionClickStartHandle:y}),f().pubSub.publishConnectionClickStart()},reset:()=>{let y=N4();n.setState(y.viewportStore),r=Qu,l.setState(y.connectionStore),o.setState(y.nodesStore),a.setState(y.edgesStore),i.setState(y.selectionStore);let{pubSub:S}=f();d({...y.optionsStore,pubSub:S}),S.reset()}}});return{optionsStore:s,viewportStore:n,connectionStore:l,nodesStore:o,edgesStore:a,selectionStore:i}};nz={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};$4=O4(lz);R9=mn.error014();iz={dots:1,lines:1,cross:6};P4.displayName="Background";F4=(0,K.memo)(P4);W4.displayName="Controls";e_=(0,K.memo)(W4);_z=(0,K.memo)(Sz),xz=t=>t.nodes.map(e=>e.id),qg=t=>t instanceof Function?t:()=>t;Nz=(0,K.memo)(Ez),Cz=(0,K.memo)(wz),Mz=t=>!t.hidden,zz=({transform:t,width:e,height:n})=>({transform:t,width:e,height:n}),Tz=(t,e)=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},l=!1;for(let o of t.nodeLookup.values())if(!o.hidden){l=!0;break}return{viewBB:n,boundingRect:l?Mg(Li(t.nodeLookup,{filter:Mz}),n):n,flowWidth:e.width,flowHeight:e.height}},C4=(t,e)=>t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height,Oz=(t,e)=>C4(t.viewBB,e.viewBB)&&C4(t.boundingRect,e.boundingRect)&&t.flowWidth===e.flowWidth&&t.flowHeight===e.flowHeight;t_.displayName="MiniMap";H9=(0,K.memo)(t_),Bz={[qi.Line]:"right",[qi.Handle]:"bottom-right"};B9=(0,K.memo)(Uz)});var l_=wt(()=>{});var Xz=yn(()=>{var nt=xo(wo()),o_=xo(vb());n_();l_();var a_={housing:{title:"\uC9D1\uC744 \uBC1B\uB294 \uB450 \uAC00\uC9C0 \uBC29\uBC95",desc:"\uC9D1\uC744 \uC0AC\uB294 \uACBD\uC6B0\uC640 \uBE4C\uB9AC\uB294 \uACBD\uC6B0\uB97C \uB098\uB204\uC5B4 \uBCF4\uC138\uC694.",height:350,nodes:[["root",260,0,"\uC8FC\uD0DD \uACF5\uAE09","\uC9D1\uC744 \uBC1B\uC744 \uAE30\uD68C\uB97C \uC2E0\uCCAD\uD569\uB2C8\uB2E4.","\uAD6C\uB9E4 \uB610\uB294 \uC784\uB300\uC5D0 \uB530\uB77C \uC2E0\uCCAD \uC870\uAC74\uACFC \uACC4\uC57D \uBC29\uC2DD\uC774 \uB2EC\uB77C\uC9D1\uB2C8\uB2E4."],["buy",70,120,"\uBD84\uC591","\uC9D1\uC744 \uC0AC\uB294 \uBC29\uC2DD","\uBBFC\uAC04\uBD84\uC591\uACFC \uACF5\uACF5\uBD84\uC591 \uB4F1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC9D1\uAC12, \uACF5\uAE09\uBCC4 \uC790\uACA9\uACFC \uACC4\uC57D \uC77C\uC815\uC744 \uD655\uC778\uD569\uB2C8\uB2E4."],["rent",450,120,"\uC784\uB300","\uC9D1\uC744 \uBE4C\uB824 \uC0AC\uB294 \uBC29\uC2DD","\uD589\uBCF5\uC8FC\uD0DD, \uAD6D\uBBFC\uC784\uB300, \uB9E4\uC785\uC784\uB300, \uC804\uC138\uC784\uB300 \uB4F1 \uC720\uD615\uC5D0 \uB530\uB77C \uB300\uC0C1\xB7\uC18C\uB4DD\xB7\uC790\uC0B0 \uC870\uAC74\uC774 \uB2E4\uB985\uB2C8\uB2E4."],["private",0,240,"\uBBFC\uAC04\uBD84\uC591","\uBBFC\uAC04 \uC0AC\uC5C5\uC790\uC758 \uACF5\uAE09","\uACF5\uACE0\uC5D0\uC11C \uC8FC\uD0DD \uBD84\uB958\uC640 \uC2E0\uCCAD \uAE30\uC900\uC744 \uD655\uC778\uD569\uB2C8\uB2E4."],["public",180,240,"\uACF5\uACF5\uBD84\uC591","\uACF5\uACF5\uAE30\uAD00\uC758 \uACF5\uAE09","\uBB34\uC8FC\uD0DD, \uD1B5\uC7A5 \uB0A9\uC785 \uB4F1 \uD574\uB2F9 \uACF5\uACE0 \uC870\uAC74\uC744 \uD655\uC778\uD569\uB2C8\uB2E4."],["rtypes",450,240,"\uC5EC\uB7EC \uC784\uB300 \uC720\uD615","\uD589\uBCF5\xB7\uAD6D\uBBFC\xB7\uB9E4\uC785\xB7\uC804\uC138","\uC784\uB300 \uC720\uD615\uBCC4\uB85C \uC2E0\uCCAD \uB300\uC0C1\uACFC \uACC4\uC57D \uC870\uAC74\uC774 \uB2E4\uB985\uB2C8\uB2E4."]],edges:[["root","buy"],["root","rent"],["buy","private"],["buy","public"],["rent","rtypes"]]},supply:{title:"\uACF5\uACE0 \uD558\uB098\uC5D0 \uC5F0\uACB0\uB418\uB294 \uC815\uBCF4",desc:"\uC9D1 \uC885\uB958\uC640 \uC2E0\uCCAD \uBB3C\uB7C9\uC744 \uB530\uB85C \uD655\uC778\uD574\uC57C \uD558\uB294 \uC774\uC720\uC785\uB2C8\uB2E4.",height:390,nodes:[["notice",260,0,"\uD55C\uBE5B\uC544\uD30C\uD2B8 \uACF5\uACE0","\uAC00\uC0C1 100\uC138\uB300","\uACF5\uACE0\uC77C, \uC8FC\uC18C, \uACF5\uC2DD \uC6D0\uBB38 \uB4F1 \uC804\uCCB4 \uC815\uBCF4\uB97C \uB2F4\uC2B5\uB2C8\uB2E4."],["model59",40,120,"59\u33A1 \uC9D1","50\uC138\uB300","\uBA74\uC801\uACFC \uAD6C\uC870, \uC9D1\uAC12, \uC77C\uBC18\xB7\uD2B9\uBCC4 \uBB3C\uB7C9\uC744 \uD655\uC778\uD569\uB2C8\uB2E4."],["model84",480,120,"84\u33A1 \uC9D1","50\uC138\uB300","\uAC19\uC740 \uACF5\uACE0\uB77C\uB3C4 \uC9D1 \uC885\uB958\uBCC4 \uAC00\uACA9\uACFC \uC2E0\uCCAD \uBB3C\uB7C9\uC774 \uB2E4\uB985\uB2C8\uB2E4."],["gen",40,245,"\uC77C\uBC18\uACF5\uAE09","59\u33A1 30 / 84\u33A1 25","\uD2B9\uC815 \uC9C0\uC6D0 \uB300\uC0C1\uC774 \uC544\uB2CC \uC77C\uBC18 \uC2E0\uCCAD \uBB3C\uB7C9\uC785\uB2C8\uB2E4. \uAE30\uBCF8 \uC790\uACA9\uACFC \uD1B5\uC7A5 \uAE30\uC900\uC744 \uD655\uC778\uD569\uB2C8\uB2E4."],["special",480,245,"\uD2B9\uBCC4\uACF5\uAE09","59\u33A1 20 / 84\u33A1 25","\uCC98\uC74C \uC9D1\uC744 \uC0AC\uB294 \uC0AC\uB78C \uB4F1 \uBCC4\uB3C4 \uB300\uC0C1\uACFC \uC870\uAC74\uC774 \uC788\uB294 \uBB3C\uB7C9\uC785\uB2C8\uB2E4."],["schedule",260,350,"\uC811\uC218 \uC77C\uC815","\uACF5\uAE09\xB7\uC9C0\uC5ED\xB7\uC21C\uC704\uBCC4","\uAC19\uC740 \uB0A0\uC9DC\uC5EC\uB3C4 \uC2E0\uCCAD \uB300\uC0C1\uC774 \uB2E4\uB978 \uC77C\uC815\uC740 \uAD6C\uBD84\uD569\uB2C8\uB2E4."]],edges:[["notice","model59"],["notice","model84"],["model59","gen"],["model59","special"],["model84","gen"],["model84","special"],["gen","schedule"],["special","schedule"]]},eligibility:{title:"\uB0B4 \uCCAD\uC57D \uC870\uAC74\uC740 \uC5B4\uB5BB\uAC8C \uD655\uC778\uD558\uB098\uC694?",desc:"\uAC01 \uC870\uAC74\uC740 \uBCC4\uB3C4\uB85C \uD310\uB2E8\uD558\uACE0, \uD655\uC778\uD560 \uC218 \uC5C6\uB294 \uC870\uAC74\uC744 \uD1B5\uACFC\uC2DC\uD0A4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",height:425,nodes:[["input",300,0,"\uACF5\uACE0 + \uB0B4 \uB2F5\uBCC0","\uAE30\uC900\uC77C\uACFC \uC9D1 \uC885\uB958 \uD655\uC778","\uACF5\uC2DD \uBAA8\uC9D1\uACF5\uACE0\uC640 \uC0AC\uC6A9\uC790\uAC00 \uC54C\uB824 \uC900 \uCD5C\uC2E0 \uC815\uBCF4\uB97C \uAC00\uC838\uC635\uB2C8\uB2E4."],["age",0,120,"\uAE30\uBCF8 \uC790\uACA9","\uC2E0\uCCAD\uD560 \uC218 \uC788\uB098\uC694?","\uB098\uC774, \uC2E0\uCCAD \uB300\uC0C1 \uC9C0\uC5ED \uB4F1 \uACF5\uACE0\uC5D0\uC11C \uC815\uD55C \uAE30\uBCF8 \uC870\uAC74\uC744 \uD655\uC778\uD569\uB2C8\uB2E4."],["rank",200,120,"\uC21C\uC704","\uC5B4\uB290 \uC21C\uC11C\uC778\uAC00\uC694?","\uCCAD\uC57D\uD1B5\uC7A5 \uAE30\uAC04 \uB4F1 \uAE30\uC900\uC5D0 \uB530\uB978 1\xB72\uC21C\uC704\uC785\uB2C8\uB2E4. \uCCAB \uC5F0\uACB0\uC5D0\uC11C\uB294 \uC21C\uC704\uB97C \uD655\uC815\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."],["area",400,120,"\uC9C0\uC5ED \uC6B0\uC120","\uBA3C\uC800 \uACE0\uB824\uB418\uB098\uC694?","\uC6B0\uC120 \uC9C0\uC5ED \uAC70\uC8FC \uC870\uAC74\uC5D0 \uD574\uB2F9\uD558\uB294\uC9C0 \uBCC4\uB3C4\uB85C \uD655\uC778\uD569\uB2C8\uB2E4. \uC2E0\uCCAD \uAC00\uB2A5 \uC5EC\uBD80\uC640 \uB2E4\uB985\uB2C8\uB2E4."],["points",600,120,"\uAC00\uC810\xB7\uCD94\uCCA8","\uC5B4\uB5BB\uAC8C \uC120\uC815\uD558\uB098\uC694?","\uC2E4\uC81C \uC120\uC815 \uAE30\uC900\uC785\uB2C8\uB2E4. \uCCAB \uC5F0\uACB0\uC5D0\uC11C\uB294 \uAC00\uC810\uC744 \uACC4\uC0B0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."],["review",300,265,"\uCD94\uAC00 \uD655\uC778 \uD544\uC694","\uC77C\uBD80 \uC870\uAC74\uB9CC \uD655\uC778","\uC911\uAC04 \uBC1C\uD45C\uC5D0\uC11C\uB294 \uAC80\uC99D\uB41C \uC77C\uBC18\uACF5\uAE09 \uC870\uAC74\uACFC \uD1B5\uC7A5\xB7\uC811\uC218 \uD6C4\uBCF4\uB9CC \uC548\uB0B4\uD558\uBA70 \uC804\uCCB4 \uC790\uACA9\uC744 \uD655\uC815\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."]],edges:[["input","age"],["input","rank"],["input","area"],["input","points"],["age","review"],["rank","review"],["area","review"],["points","review"]]},system:{title:"\uB9C8\uC774\uCCAD\uC57D \uC11C\uBC84 \uC548\uC5D0\uC11C \uC815\uBCF4\uAC00 \uC6C0\uC9C1\uC774\uB294 \uACFC\uC815",desc:"\uAC01 \uC0C1\uC790\uB97C \uB204\uB974\uBA74 \uC6B0\uB9AC \uD300\uC774 \uC5B4\uB5A4 \uC77C\uC744 \uAD6C\uD604\uD558\uB294\uC9C0 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",height:430,nodes:[["external",0,0,"\uCCAD\uC57D\uD648","\uACF5\uC2DD \uACF5\uACE0 \uC81C\uACF5","\uB2E4\uB978 \uAE30\uAD00\uC758 \uC11C\uBC84\uC5D0\uC11C \uACF5\uACE0\xB7\uC9D1 \uC885\uB958\xB7\uACF5\uAE09\xB7\uC77C\uC815\uC744 \uAC00\uC838\uC635\uB2C8\uB2E4."],["collect",230,0,"\uACF5\uACE0 \uC218\uC9D1","\uD655\uC778\uD558\uACE0 \uC800\uC7A5","\uAC00\uC838\uC628 \uC815\uBCF4\uB97C \uC815\uB9AC\uD558\uACE0 \uC911\uBCF5\uC744 \uB9C9\uC2B5\uB2C8\uB2E4. \uC678\uBD80 \uC7A5\uC560\uB85C \uAE30\uC874 \uC815\uBCF4\uB97C \uC9C0\uC6B0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."],["db",460,0,"\uC815\uBCF4 \uC800\uC7A5\uC18C","\uACF5\uACE0\xB7\uACF5\uAE09\xB7\uC77C\uC815","\uC815\uBCF4\uB97C \uC77C\uC815\uD55C \uADDC\uCE59\uC73C\uB85C \uC800\uC7A5\uD558\uACE0 \uC870\uD68C\uD560 \uC218 \uC788\uAC8C \uD569\uB2C8\uB2E4."],["user",0,190,"\uC0AC\uC6A9\uC790 \uD654\uBA74","\uACF5\uACE0 \uC120\uD0DD\xB7\uB2F5\uBCC0 \uC785\uB825","\uBE44\uD68C\uC6D0\uB3C4 \uACF5\uACE0\uB97C \uC120\uD0DD\uD558\uACE0 \uD544\uC694\uD55C \uC9C8\uBB38\uC5D0 \uB2F5\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],["api",230,190,"\uB9C8\uC774\uCCAD\uC57D \uC11C\uBC84","\uC694\uCCAD \uC811\uC218 \uBC0F \uCC98\uB9AC","\uACF5\uACE0 \uC870\uD68C\uC640 \uB2F5\uBCC0 \uC800\uC7A5, \uC790\uACA9 \uBD84\uC11D \uAE30\uB2A5\uC744 \uC5F0\uACB0\uD569\uB2C8\uB2E4."],["draft",460,190,"\uC784\uC2DC \uB2F5\uBCC0","\uCD5C\uCD08 \uC800\uC7A5 \uD6C4 7\uC77C","\uAC19\uC740 \uBE0C\uB77C\uC6B0\uC800\uC758 \uB2F5\uBCC0\uC778\uC9C0 \uD655\uC778\uD558\uACE0 \uAE30\uD55C\uC774 \uC9C0\uB098\uBA74 \uC811\uADFC\uC744 \uCC28\uB2E8\uD569\uB2C8\uB2E4."],["result",230,355,"\uBD84\uC11D \uACB0\uACFC","\uC870\uAC74\xB7\uC774\uC720\xB7\uACF5\uC2DD \uC6D0\uBB38","\uD655\uC778\uB41C \uADDC\uCE59\uB9CC \uC801\uC6A9\uD558\uACE0 \uC804\uCCB4 \uACB0\uACFC\uB294 \uCD94\uAC00 \uD655\uC778 \uD544\uC694\uB85C \uC548\uB0B4\uD569\uB2C8\uB2E4."]],edges:[["external","collect","right"],["collect","db","right"],["user","api","right"],["db","api"],["api","draft","right"],["api","result"]]}},Yz={lesson:Lz};function Lz({data:t,selected:e}){return nt.default.createElement("div",{className:"rf-lesson-node"+(e?" selected":"")},nt.default.createElement(zl,{type:"target",position:ot.Top,id:"top",isConnectable:!1}),nt.default.createElement(zl,{type:"target",position:ot.Left,id:"left",isConnectable:!1}),nt.default.createElement("strong",null,t.label),nt.default.createElement("small",null,t.sub),nt.default.createElement(zl,{type:"source",position:ot.Bottom,id:"bottom",isConnectable:!1}),nt.default.createElement(zl,{type:"source",position:ot.Right,id:"right",isConnectable:!1}))}function kz({kind:t}){let e=a_[t],[n,l]=(0,nt.useState)(e.nodes[0][0]),[o,a]=(0,nt.useState)(null),i=()=>e.nodes.map(([f,m,b,y,S,h])=>({id:f,type:"lesson",position:{x:m,y:b},data:{label:y,sub:S,detail:h},draggable:!0})),[r,u,c]=J4(i()),s=e.edges.map(([f,m,b],y)=>({id:"edge-"+y,source:f,target:m,sourceHandle:b==="right"?"right":"bottom",targetHandle:b==="right"?"left":"top",type:"smoothstep",markerEnd:{type:Yi.ArrowClosed},style:{stroke:"var(--muted)",strokeWidth:1.7}})),d=e.nodes.find(f=>f[0]===n)||e.nodes[0];return nt.default.createElement("section",{className:"rf-lesson","aria-label":e.title},nt.default.createElement("div",{className:"rf-lesson-heading"},nt.default.createElement("div",null,nt.default.createElement("h3",null,e.title),nt.default.createElement("p",null,e.desc)),nt.default.createElement("button",{type:"button",className:"btn sm",onClick:()=>{u(i()),l(e.nodes[0][0]),requestAnimationFrame(()=>o?.fitView({padding:.12,duration:250}))}},"\uCC98\uC74C \uC704\uCE58\uB85C")),nt.default.createElement("div",{className:"rf-lesson-canvas",style:{height:e.height}},nt.default.createElement($4,{nodes:r,edges:s,nodeTypes:Yz,onNodesChange:c,onNodeClick:(f,m)=>l(m.id),onInit:a,onNodeDragStart:(f,m)=>l(m.id),fitView:!0,fitViewOptions:{padding:.12},minZoom:.25,maxZoom:1.65,nodesConnectable:!1,edgesReconnectable:!1,deleteKeyCode:null,panOnDrag:!0,zoomOnScroll:!1,zoomOnPinch:!0,preventScrolling:!1,forceColorMode:document.documentElement.classList.contains("dark")?"dark":"light"},nt.default.createElement(F4,{gap:19,size:1,color:"var(--line)"}),nt.default.createElement(e_,{showInteractive:!1,position:"bottom-left"}))),nt.default.createElement("div",{className:"rf-lesson-details","aria-live":"polite"},nt.default.createElement("strong",null,d[3]),nt.default.createElement("p",null,d[5])),nt.default.createElement("p",{className:"rf-lesson-hint"},"\uC0C1\uC790\uB97C \uB204\uB974\uBA74 \uC790\uC138\uD55C \uC124\uBA85\uC774 \uB098\uC635\uB2C8\uB2E4. \uC0C1\uC790\uB97C \uB04C\uC5B4\uC11C \uC774\uB3D9\uD558\uACE0, \uC67C\uCABD \uC544\uB798 \uBC84\uD2BC\uC73C\uB85C \uD655\uB300\xB7\uCD95\uC18C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."))}var If=new Map;window.PortalReactDiagrams={mount(t,e){if(!a_[e]||If.has(t))return;let n=(0,o_.createRoot)(t);If.set(t,n),n.render(nt.default.createElement(kz,{kind:e}))},unmountAll(){for(let t of If.values())t.unmount();If.clear()}}});Xz();})();

(function () {
"use strict";
// --- icons.js ---
// 인라인 Lucide 스타일 SVG 아이콘 (오프라인 단일 HTML용, 외부 의존성 없음)
const ICONS = {
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  monitor: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>`,
  fileText: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  panel: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>`,
  alert: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  play: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  pause: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>`,
  rotate: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
  download: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
  upload: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
};


// --- storage.js ---
// file:// 및 브라우저 보안 정책 대응 로컬 저장소 + 메모리 폴백 + JSON 내보내기/가져오기
const STORAGE_KEY = "mycheongyak_portal_state_v1";

const DEFAULT_STATE = {
  theme: "system", // "light" | "dark" | "system"
  readDocs: {},
  checklists: {},
  quizAnswers: {},
  lastLocation: "#/",
  sidebarCollapsed: false,
};

let memoryFallback = null;
let persistentAvailable = true;

function readRaw() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      readDocs: parsed.readDocs || {},
      checklists: parsed.checklists || {},
      quizAnswers: parsed.quizAnswers || {},
    };
  } catch {
    persistentAvailable = false;
    if (!memoryFallback) memoryFallback = { ...DEFAULT_STATE };
    return memoryFallback;
  }
}

function writeRaw(next) {
  memoryFallback = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    persistentAvailable = true;
  } catch {
    persistentAvailable = false;
  }
}

function getState() {
  return readRaw();
}

function isPersistent() {
  return persistentAvailable;
}

function updateState(mutator) {
  const cur = readRaw();
  const next = mutator(cur) || cur;
  writeRaw(next);
  return next;
}

function exportStateJson() {
  const data = {
    schema: "mycheongyak-portal-progress-v1",
    exportedAt: new Date().toISOString(),
    state: readRaw(),
  };
  return JSON.stringify(data, null, 2);
}

function importStateJson(text) {
  const parsed = JSON.parse(text);
  const st = parsed && parsed.state ? parsed.state : parsed;
  if (!st || typeof st !== "object") throw new Error("올바른 학습 기록 JSON 형식이 아닙니다.");
  const merged = {
    ...DEFAULT_STATE,
    theme: ["light", "dark", "system"].includes(st.theme) ? st.theme : "system",
    readDocs: st.readDocs && typeof st.readDocs === "object" ? st.readDocs : {},
    checklists: st.checklists && typeof st.checklists === "object" ? st.checklists : {},
    quizAnswers: st.quizAnswers && typeof st.quizAnswers === "object" ? st.quizAnswers : {},
    lastLocation: typeof st.lastLocation === "string" ? st.lastLocation : "#/",
    sidebarCollapsed: Boolean(st.sidebarCollapsed),
  };
  writeRaw(merged);
  return merged;
}


// --- router.js ---
// 해시 기반 라우터 (http:// 와 file:// 양쪽 완벽 호환)
function parseRoute(rawHash) {
  const cleaned = (rawHash || "#/").replace(/^#/, "");
  const [pathAndQuery, anchorPart] = cleaned.split("#");
  const [pathOnly, queryStr] = (pathAndQuery || "/").split("?");
  const params = new URLSearchParams(queryStr || "");
  const path = pathOnly.startsWith("/") ? pathOnly : "/" + pathOnly;
  const parts = path.split("/").filter(Boolean);

  return {
    raw: rawHash || "#/",
    path,
    parts,
    query: Object.fromEntries(params.entries()),
    anchor: anchorPart ? decodeURIComponent(anchorPart) : null,
  };
}

function buildDocHref(docId, tab = "beginner", anchor = null) {
  const q = tab === "original" ? "?tab=original" : "";
  const a = anchor ? `#${encodeURIComponent(anchor)}` : "";
  return `#/docs/${encodeURIComponent(docId)}${q}${a}`;
}

function navigate(hash) {
  if (window.location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = hash;
  }
}


// --- visuals-render.js ---


function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function statusBadgeHtml(status) {
  const map = {
    MET: `<span class="badge ok">충족 (MET)</span>`,
    NOT_MET: `<span class="badge danger">미충족 (NOT_MET)</span>`,
    NOT_ANSWERED: `<span class="badge warn">미입력 (NOT_ANSWERED)</span>`,
    UNKNOWN: `<span class="badge">미확인 (UNKNOWN)</span>`,
  };
  return map[status] || `<span class="badge">${esc(status)}</span>`;
}

// ============================================================
// 1. 시스템 아키텍처 (05_시스템아키텍처_기술스택.md 기반)
// ============================================================
const ARCH_NODES = [
  { id: "client", label: "클라이언트", sub: "웹·지도 / Swagger / Postman", x: 16, y: 132, w: 136, h: 64, first: true, pkg: "외부 진입점", docId: "openapi-first", anchor: null, featureId: "announcement-api", resp: "HTTP 요청 전송. 기본 프로젝트는 백엔드 API와 Swagger·Postman E2E 시연을 우선하며, 쿠키 기반 변경 요청에는 Origin 헤더를 포함합니다." },
  { id: "api", label: "Security / REST", sub: "global · auth", x: 184, y: 132, w: 122, h: 64, first: true, pkg: "mycheongyak.global / auth", docId: "security", anchor: "2-첫-통합-임시-입력", featureId: "common-setup", resp: "입력 검증, Origin 출처 검사(403), Cache-Control: no-store, 요청량 제한(429), 공통 오류 응답 및 후속 회원 JWT 인증을 담당합니다." },
  { id: "housing", label: "공고·주택형", sub: "housing", x: 342, y: 40, w: 120, h: 52, first: true, pkg: "mycheongyak.housing", docId: "erd-schema", anchor: "2-테이블과-제약", featureId: "announcement-api", resp: "공고·단지·주택형·공급·일정 저장 및 목록/상세 조회, 자격 도메인에 같은 리비전의 EligibilitySource 스냅샷을 제공합니다." },
  { id: "member", label: "회원·임시입력", sub: "member / preference", x: 342, y: 108, w: 120, h: 52, first: true, pkg: "mycheongyak.member.guest", docId: "security", anchor: "2-첫-통합-임시-입력", featureId: "guest-draft", resp: "첫 통합에서 비회원 임시 입력(GUEST_DRAFT) 쿠키 소유·7일 만료 검증과 저장·수정·삭제를 맡습니다. 후속으로 회원 프로필·선호·이관을 확장합니다." },
  { id: "eligibility", label: "자격 분석", sub: "eligibility", x: 342, y: 176, w: 120, h: 52, first: true, pkg: "mycheongyak.eligibility", docId: "eligibility-rules", anchor: "첫-통합의-해석-범위", featureId: "eligibility", resp: "member.guest와 housing 조회 계약만 호출해 법령 공통·공고별 규칙 집합으로 조건을 순수 계산합니다(타 도메인 Repository 직접 호출 금지)." },
  { id: "followup", label: "후속 도메인", sub: "matching·finance·geo·notify", x: 342, y: 244, w: 120, h: 54, first: false, pkg: "matching / finance / neighborhood / interest / notification", docId: "service-plan", anchor: null, featureId: "followup-mvp", resp: "첫 통합 이후 순위·가점, 필요 자금(LTV), PostGIS 도보 10분 생활환경, 즐겨찾기·알림·대시보드를 점진 연결합니다." },
  { id: "collector", label: "수집 Scheduler", sub: "integration", x: 500, y: 40, w: 118, h: 52, first: true, pkg: "mycheongyak.integration", docId: "erd-schema", anchor: "4-조회수집-경계", featureId: "announcement-sync", resp: "청약홈 API 응답을 외부 통신으로 받아 검증·정규화한 뒤 AnnouncementImportService.apply로 공고 단위 트랜잭션 저장을 위임합니다." },
  { id: "db", label: "PostgreSQL", sub: "+ PostGIS (후속)", x: 500, y: 140, w: 118, h: 64, first: true, pkg: "Flyway · JPA · Testcontainers", docId: "erd-schema", anchor: "1-첫-통합-관계", featureId: "common-setup", resp: "첫 통합 7개 테이블과 UQ·복합 FK 제약을 보관합니다. 로컬 Docker Compose 또는 공용 Supabase를 사용하며 지도 단계에 PostGIS를 적용합니다." },
  { id: "ext-public", label: "공공 데이터", sub: "청약홈 · 마이홈 · 시설", x: 648, y: 38, w: 118, h: 58, first: true, pkg: "외부 원천 API / 파일", docId: "poc-summary-key", anchor: "2-실제-검증-결과", featureId: "announcement-sync", resp: "첫 통합은 청약홈 서울·경기 APT 분양·주택형 API를 수집합니다. 마이홈·학교·지하철·상권 파일은 후속 검증 대상입니다." },
  { id: "ext-map", label: "지도·경로 API", sub: "카카오 · 네이버 후보", x: 648, y: 240, w: 118, h: 58, first: false, pkg: "후속 외부 어댑터", docId: "poc-feasibility", anchor: "도보-필터와-상세-조회", featureId: "followup-mvp", resp: "후속 생활환경 단계에서 주소→좌표 변환 및 후보 축소 후 실제 도보 경로 확인에 사용합니다. 청약 프로필은 외부 제공자에 전송하지 않습니다." },
];

function renderArchDiagram(container) {
  let selected = ARCH_NODES[4]; // eligibility
  let firstOnly = false;

  function paint() {
    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="마이청약 시스템 아키텍처 다이어그램">
        <div class="viz-head">
          <div>
            <h2>시스템 아키텍처 · 도메인별 계층형 모놀리스</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>05_시스템아키텍처_기술스택.md</code> · <code>docs/TEAM_PREPARATION.md</code> (설계 예정 구조) · 노드를 클릭해 책임과 문서를 확인하세요.
            </p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="chip" data-arch-mode="all" aria-pressed="${!firstOnly}">전체 MVP 구조</button>
            <button type="button" class="chip" data-arch-mode="first" aria-pressed="${firstOnly}">첫 통합(C안)만 강조</button>
          </div>
        </div>
        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 782 320" role="group" aria-labelledby="arch-t arch-d">
            <title id="arch-t">마이청약 시스템 아키텍처</title>
            <desc id="arch-d">클라이언트 요청이 Spring Security REST API를 거쳐 공고·임시입력·자격분석 및 후속 도메인으로 전달되고, 수집 스케줄러가 청약홈 공공데이터를 정제해 PostgreSQL에 저장합니다.</desc>
            <defs>
              <marker id="arr-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
              </marker>
            </defs>
            <!-- Single Spring Boot Server Boundary -->
            <rect x="170" y="10" width="460" height="300" rx="8" fill="none" stroke="var(--line)" stroke-dasharray="5 4" stroke-width="1.3"/>
            <text x="184" y="27" font-size="10.5" font-family="var(--font-mono)" fill="var(--muted)">Spring Boot 4.1.3 · 단일 서버 (Java 21)</text>

            <g stroke="var(--line)" stroke-width="1.5" fill="none" style="color:var(--muted)">
              <line x1="152" y1="164" x2="184" y2="164" marker-end="url(#arr-a)"/>
              <path d="M 306 148 L 342 66" marker-end="url(#arr-a)"/>
              <line x1="306" y1="158" x2="342" y2="134" marker-end="url(#arr-a)"/>
              <line x1="306" y1="172" x2="342" y2="202" marker-end="url(#arr-a)"/>
              <path d="M 306 184 L 342 268" stroke-dasharray="4 3" marker-end="url(#arr-a)"/>
              <!-- Domain query contracts -->
              <path d="M 462 66 L 500 152" marker-end="url(#arr-a)"/>
              <path d="M 462 134 L 500 166" marker-end="url(#arr-a)"/>
              <path d="M 462 270 L 500 190" stroke-dasharray="4 3" marker-end="url(#arr-a)"/>
              <!-- Collector -> Housing -> External -->
              <line x1="648" y1="66" x2="618" y2="66" marker-end="url(#arr-a)"/>
              <line x1="500" y1="66" x2="462" y2="66" marker-end="url(#arr-a)"/>
              <!-- Followup <-> Map -->
              <line x1="462" y1="270" x2="648" y2="270" stroke-dasharray="4 3" marker-end="url(#arr-a)"/>
            </g>

            ${ARCH_NODES.map((n) => {
              const active = selected.id === n.id;
              const dimmed = firstOnly && !n.first;
              return `
                <g class="viz-node" data-arch-node="${n.id}" tabindex="0" role="button"
                  style="opacity:${dimmed ? 0.32 : 1}">
                  <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="6"
                    fill="${active ? "var(--accent-soft)" : "var(--surface)"}"
                    stroke="${active ? "var(--accent)" : n.first ? "var(--line)" : "var(--line)"}"
                    stroke-dasharray="${n.first ? "none" : "4 3"}"
                    stroke-width="${active ? "2.2" : "1.4"}"/>
                  <text x="${n.x + n.w / 2}" y="${n.y + 23}" text-anchor="middle" font-size="12" font-weight="650" fill="${active ? "var(--accent)" : "var(--ink)"}">${esc(n.label)}</text>
                  <text x="${n.x + n.w / 2}" y="${n.y + 40}" text-anchor="middle" font-size="9.8" fill="var(--muted)">${esc(n.sub)}</text>
                </g>`;
            }).join("")}
          </svg>
        </div>
        <div class="viz-detail" aria-live="polite">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong>${esc(selected.label)}</strong>
            <span class="badge ${selected.first ? "ok" : ""}">${selected.first ? "첫 통합 범위" : "후속 MVP 확장"}</span>
            <code class="muted" style="font-size:12px;">${esc(selected.pkg)}</code>
          </div>
          <p>${esc(selected.resp)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <a class="btn sm primary" href="${buildDocHref(selected.docId, "beginner")}">관련 설계문서 열기</a>
            <a class="btn sm" href="#/features/${esc(selected.featureId)}">담당 기능 가이드 ${ICONS.arrowRight}</a>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-arch-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        firstOnly = btn.dataset.archMode === "first";
        paint();
      });
    });
    container.querySelectorAll("[data-arch-node]").forEach((el) => {
      const pick = () => {
        const found = ARCH_NODES.find((x) => x.id === el.dataset.archNode);
        if (found) {
          selected = found;
          paint();
        }
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }
  paint();
}

// ============================================================
// 2. ERD 도메인별 탐색기 (02_ERD_스키마정의서.md 기반)
// ============================================================
const ERD_TABLES = [
  {
    id: "ANNOUNCEMENT", domain: "notice", x: 20, y: 28, w: 170, h: 72,
    card: "1 (기준 공고)",
    keys: "PK: id (BIGINT IDENTITY) · UQ(source, house_manage_no, notice_no)",
    cols: "title, region(SEOUL/GYEONGGI), source_status, revision, notice_fingerprint, updated_at, last_seen_at, missing_fields(JSONB), housing_classification(PRIVATE/NATIONAL/UNKNOWN)",
    relations: ["NOTICE_COMPLEX (1:N 포함)", "ANNOUNCEMENT_SUPPLY (1:N 공급)", "ANNOUNCEMENT_SCHEDULE (1:N 일정)"],
    sample: `{ "id": "1024", "source": "CHEONGYAKHOME", "house_manage_no": "2026000001", "notice_no": "2026000001", "region": "SEOUL", "housing_classification": "PRIVATE", "source_status": "ACTIVE", "revision": 1 }`,
  },
  {
    id: "NOTICE_COMPLEX", domain: "notice", x: 230, y: 28, w: 165, h: 72,
    card: "N (공고 소속 단지)",
    keys: "PK: id · FK: announcement_id · UQ(announcement_id, complex_key) · UQ(announcement_id, id)",
    cols: "complex_key, name(nullable), address(nullable) · 좌표는 후속 생활환경 단계 추가",
    relations: ["ANNOUNCEMENT (N:1)", "HOUSING_MODEL (1:N 포함)"],
    sample: `{ "id": "301", "announcement_id": "1024", "complex_key": "2026000001", "name": "(가상) 경희궁 에피트", "address": "서울특별시 종로구 ..." }`,
  },
  {
    id: "HOUSING_MODEL", domain: "notice", x: 435, y: 28, w: 175, h: 72,
    card: "N (단지 소속 주택형)",
    keys: "PK: id · 복합 FK(announcement_id, notice_complex_id) · UQ(notice_complex_id, model_no)",
    cols: "model_no, name, exclusive_area_m2(NUMERIC > 0), top_price_won(BIGINT >= 0), special_household_total(원천 총계)",
    relations: ["NOTICE_COMPLEX (N:1 복합 FK)", "HOUSING_MODEL_SUPPLY (1:N 수량)"],
    sample: `{ "id": "501", "announcement_id": "1024", "notice_complex_id": "301", "model_no": "059A", "exclusive_area_m2": 59.96, "top_price_won": 625000000 }`,
  },
  {
    id: "ANNOUNCEMENT_SUPPLY", domain: "supply", x: 20, y: 146, w: 185, h: 72,
    card: "N (공고 소속 공급 유형)",
    keys: "PK: id · FK: announcement_id · UQ(announcement_id, type) · UQ(announcement_id, id)",
    cols: "type (GENERAL, FIRST_TIME_BUYER, NEWLYWED, MULTI_CHILD 등 8종 SupplyType)",
    relations: ["ANNOUNCEMENT (N:1)", "HOUSING_MODEL_SUPPLY (1:N 수량)", "ANNOUNCEMENT_SCHEDULE (1:N 세부 일정)"],
    sample: `{ "id": "2050", "announcement_id": "1024", "type": "GENERAL" }`,
  },
  {
    id: "HOUSING_MODEL_SUPPLY", domain: "supply", x: 245, y: 146, w: 195, h: 72,
    card: "N:M 교차 (주택형×공급 수량)",
    keys: "PK(housing_model_id, supply_id) · 복합 FK(announcement_id, housing_model_id) & (announcement_id, supply_id)",
    cols: "status(CONFIRMED / SOURCE_EMPTY / UNVERIFIED_MAPPING), household_count(CONFIRMED일 때 >= 0 필수, 나머지 null)",
    relations: ["HOUSING_MODEL (N:1 복합 FK)", "ANNOUNCEMENT_SUPPLY (N:1 복합 FK)"],
    sample: `{ "announcement_id": "1024", "housing_model_id": "501", "supply_id": "2050", "status": "CONFIRMED", "household_count": 24 }`,
  },
  {
    id: "ANNOUNCEMENT_SCHEDULE", domain: "supply", x: 478, y: 146, w: 195, h: 72,
    card: "N (공고/공급 일정 슬롯)",
    keys: "PK: id · UQ(announcement_id, event_key) · 복합 FK(announcement_id, supply_id)",
    cols: "event_key, type(RECEIPT/PRIORITY_1_RECEIPT/WINNER 등), area(LOCAL/PROVINCE/OTHER_AREA/null), starts_on, ends_on(>= starts_on)",
    relations: ["ANNOUNCEMENT (N:1)", "ANNOUNCEMENT_SUPPLY (0..1:N, 공고 전체 일정은 supply_id null)"],
    sample: `{ "id": "8801", "announcement_id": "1024", "supply_id": "2050", "event_key": "GENERAL:GNRL_RNK1_CRSPAREA", "type": "PRIORITY_1_RECEIPT", "area": "LOCAL", "starts_on": "2026-11-23" }`,
  },
  {
    id: "GUEST_DRAFT", domain: "guest", x: 632, y: 28, w: 138, h: 72,
    card: "독립 (7일 만료)",
    keys: "PK: id · UQ(token_hash) · 인덱스(expires_at)",
    cols: "token_hash(쿠키 불투명 토큰 해시), answers(JSONB: birthDate/residence/subscriptionAccount), created_at, expires_at(최초+7일 고정)",
    relations: ["첫 통합에서는 타 테이블 FK 없음 (요청 시 자격 분석에 사본 전달)"],
    sample: `{ "id": 91, "token_hash": "sha256_opaque_...", "answers": { "birthDate": "1999-04-20", "residence": { "current": { "sidoCode": "41" } } }, "expires_at": "2026-12-11T15:00:00Z" }`,
  },
];

function renderErdExplorer(container) {
  let domainFilter = "notice";
  let selectedId = "ANNOUNCEMENT";

  const filters = [
    { id: "notice", label: "공고·단지·주택형 (3)" },
    { id: "supply", label: "공급·수량·일정 (4)" },
    { id: "guest", label: "비회원 임시 입력 (1)" },
    { id: "all", label: "첫 통합 전체 (7)" },
  ];

  function visibleIds(f) {
    if (f === "notice") return new Set(["ANNOUNCEMENT", "NOTICE_COMPLEX", "HOUSING_MODEL"]);
    if (f === "supply") return new Set(["ANNOUNCEMENT", "ANNOUNCEMENT_SUPPLY", "HOUSING_MODEL_SUPPLY", "ANNOUNCEMENT_SCHEDULE"]);
    if (f === "guest") return new Set(["GUEST_DRAFT"]);
    return new Set(ERD_TABLES.map((t) => t.id));
  }

  function paint() {
    const vis = visibleIds(domainFilter);
    if (!vis.has(selectedId)) selectedId = Array.from(vis)[0];
    const sel = ERD_TABLES.find((t) => t.id === selectedId) || ERD_TABLES[0];

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="ERD 도메인별 탐색기">
        <div class="viz-head">
          <div>
            <h2>ERD 도메인별 탐색기 (첫 통합 7개 테이블)</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>02_ERD_스키마정의서.md</code> · 영역별로 좁혀 보고 테이블을 클릭하면 PK·UQ·복합 FK 제약과 가상 레코드 예시를 확인할 수 있습니다.
            </p>
          </div>
          <span class="badge">후속 7도메인 초안은 02 ERD 5절 참조</span>
        </div>

        <div class="viz-controls">
          ${filters
            .map(
              (f) =>
                `<button type="button" class="chip" data-erd-filter="${f.id}" aria-pressed="${domainFilter === f.id}">${esc(f.label)}</button>`,
            )
            .join("")}
        </div>

        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 784 242" role="group" aria-labelledby="erd-t erd-d">
            <title id="erd-t">마이청약 첫 통합 ERD</title>
            <desc id="erd-d">ANNOUNCEMENT가 NOTICE_COMPLEX, ANNOUNCEMENT_SUPPLY, ANNOUNCEMENT_SCHEDULE을 포함하고, HOUSING_MODEL과 ANNOUNCEMENT_SUPPLY가 HOUSING_MODEL_SUPPLY로 연결되며 GUEST_DRAFT가 독립 존재합니다.</desc>
            <g stroke="var(--line)" stroke-width="1.6" fill="none">
              <line x1="190" y1="64" x2="230" y2="64" opacity="${vis.has("NOTICE_COMPLEX") ? 1 : 0.2}"/>
              <line x1="395" y1="64" x2="435" y2="64" opacity="${vis.has("HOUSING_MODEL") ? 1 : 0.2}"/>
              <line x1="105" y1="100" x2="105" y2="146" opacity="${vis.has("ANNOUNCEMENT_SUPPLY") ? 1 : 0.2}"/>
              <line x1="205" y1="182" x2="245" y2="182" opacity="${vis.has("HOUSING_MODEL_SUPPLY") ? 1 : 0.2}"/>
              <path d="M 522 100 L 365 146" opacity="${vis.has("HOUSING_MODEL") && vis.has("HOUSING_MODEL_SUPPLY") ? 1 : 0.2}"/>
              <path d="M 190 92 L 560 146" stroke-dasharray="4 3" opacity="${vis.has("ANNOUNCEMENT_SCHEDULE") ? 0.9 : 0.15}"/>
              <line x1="440" y1="194" x2="478" y2="194" stroke-dasharray="4 3" opacity="${vis.has("ANNOUNCEMENT_SCHEDULE") ? 0.9 : 0.15}"/>
            </g>
            ${ERD_TABLES.map((t) => {
              const show = vis.has(t.id);
              const active = t.id === selectedId;
              return `
                <g class="viz-node" data-erd-table="${t.id}" tabindex="0" role="button"
                  style="opacity:${show ? 1 : 0.25}">
                  <rect x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="6"
                    fill="${active ? "var(--accent-soft)" : "var(--surface)"}"
                    stroke="${active ? "var(--accent)" : "var(--line)"}"
                    stroke-width="${active ? "2.2" : "1.4"}"/>
                  <text x="${t.x + t.w / 2}" y="${t.y + 27}" text-anchor="middle" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="${active ? "var(--accent)" : "var(--ink)"}">${esc(t.id)}</text>
                  <text x="${t.x + t.w / 2}" y="${t.y + 49}" text-anchor="middle" font-size="10.2" fill="var(--muted)">${esc(t.card)}</text>
                </g>`;
            }).join("")}
          </svg>
        </div>

        <div class="viz-detail" aria-live="polite">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong class="mono">${esc(sel.id)}</strong>
            <span class="badge ok">복합 FK·UQ 무결성</span>
          </div>
          <p><strong>키·제약:</strong> <code style="font-size:12.5px;">${esc(sel.keys)}</code></p>
          <p style="margin-top:6px;"><strong>주요 컬럼:</strong> ${esc(sel.cols)}</p>
          <p style="margin-top:6px;"><strong>연관 관계:</strong> ${esc(sel.relations.join(" · "))}</p>
          <div style="margin-top:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--line);border-radius:4px;">
            <div style="font-size:11.5px;color:var(--muted);margin-bottom:4px;">가상 예시 레코드 (실제 운영 데이터 아님)</div>
            <code style="font-size:12px;word-break:break-all;">${esc(sel.sample)}</code>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-erd-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        domainFilter = btn.dataset.erdFilter;
        paint();
      });
    });
    container.querySelectorAll("[data-erd-table]").forEach((el) => {
      const pick = () => {
        selectedId = el.dataset.erdTable;
        if (!visibleIds(domainFilter).has(selectedId)) domainFilter = "all";
        paint();
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }
  paint();
}

// ============================================================
// 3. 시퀀스 단계별 재생기 (03 보안 · 05 아키텍처 · 02 ERD 기반)
// ============================================================
const SEQ_SCENARIOS = {
  guest: {
    title: "비회원 임시 입력 수명주기 (Origin·7일 만료·삭제)",
    source: "03_보안요구사항.md 2절 · openapi-first-integration.yaml",
    actors: ["브라우저", "Security / Origin", "GuestDraftService", "PostgreSQL"],
    steps: [
      { from: 0, to: 1, kind: "ok", label: "POST /api/v1/guest/draft + Origin", detail: "최초 답변 JSON 전송. 변경 요청이므로 Origin 헤더가 서버 허용 출처와 정확히 같은지 먼저 검사합니다." },
      { from: 1, to: 0, kind: "err", label: "[오류 분기] Origin 불일치 → 403", detail: "Origin 헤더 누락·불일치·'null' 문자열이면 서비스에 진입하지 않고 즉시 403 REQUEST_ORIGIN_REJECTED + no-store를 반환합니다." },
      { from: 1, to: 2, kind: "ok", label: "허용 필드·키 생략/null 검증", detail: "미등록 키나 경기 시·군 시작일 > 경기 전체 시작일 같은 모순 입력은 400 INVALID_REQUEST로 거절합니다." },
      { from: 2, to: 3, kind: "ok", label: "INSERT GUEST_DRAFT (token_hash, expires_at=+7일)", detail: "불투명 쿠키 토큰 원문이 아닌 해시만 DB에 저장합니다. 유효 쿠키가 이미 있으면 409 GUEST_DRAFT_EXISTS를 반환합니다." },
      { from: 2, to: 0, kind: "ok", label: "201 Created + Set-Cookie + no-store", detail: "HttpOnly·Secure·SameSite=Lax·Path=/api/v1 쿠키를 최초 1회 발행합니다. 이후 PUT 수정 시 expiresAt은 연장하지 않습니다." },
      { from: 0, to: 2, kind: "err", label: "[만료 경계] 서버 시각 >= expires_at → 404", detail: "만료 시각 정각부터 조회·수정·분석 모두 404 GUEST_DRAFT_NOT_FOUND로 차단합니다. 단 DELETE는 쿠키가 없거나 만료여도 204와 쿠키 만료 헤더를 반환합니다." },
    ],
  },
  eligibility: {
    title: "첫 통합 자격 분석 실행 흐름 (쿠키 우선 검사 · 지문 확인)",
    source: "05_시스템아키텍처_기술스택.md 3절 · 06_청약규칙.md",
    actors: ["브라우저", "EligibilityController", "member.guest", "housing", "RuleEngine"],
    steps: [
      { from: 0, to: 1, kind: "ok", label: "POST /announcements/{id}/supplies/{sid}/eligibility", detail: "Origin 헤더와 mycheongyak_draft 쿠키, 선택 housingModelId 쿼리를 담아 분석을 요청합니다." },
      { from: 1, to: 2, kind: "ok", label: "requireActiveAnswers(cookieToken)", detail: "공고 존재 확인보다 임시 쿠키 소유·만료 검사를 먼저 실행합니다. 무효·만료 시 404 GUEST_DRAFT_NOT_FOUND로 즉시 종료합니다." },
      { from: 1, to: 3, kind: "ok", label: "requireEligibilitySource(aid, sid, mid)", detail: "같은 공고 리비전 스냅샷에서 공급 소속·민영 여부·기준일·출처 상태·지문·주택형 수량을 한 번에 조회합니다. 다른 공고 공급/주택형은 404 RESOURCE_NOT_FOUND." },
      { from: 1, to: 4, kind: "err", label: "[보류 분기] 취소·출처 미확인·비민영 확인", detail: "CANCELED_CONFIRMED(NOTICE_CANCELED) → MISSING_UNCONFIRMED(빈 checks, MISSING_NOTICE_EVIDENCE) → 비민영(UNSUPPORTED_SUPPLY) 순으로 먼저 보류합니다." },
      { from: 1, to: 4, kind: "ok", label: "법령 키 + 공고 지문 검증 후 조건별 분리 판정", detail: "트랜잭션 밖에서 성년·신청 지역·해당지역 우선·선택 주택형 통장을 분리 평가합니다. 지문이 바뀌면 공고별 규칙(noticeRuleSetKey)을 null로 보류합니다." },
      { from: 1, to: 0, kind: "ok", label: "200 OK (status: NEEDS_REVIEW, no-store)", detail: "조건별 MET/NOT_MET/NOT_ANSWERED/UNKNOWN 근거, priorityGroup, 적용 규칙 키, 후보 접수 일정 ID를 반환하며 DB에 결과를 저장하지 않습니다." },
    ],
  },
  sync: {
    title: "외부 공고 수집 및 출처 상태 전이",
    source: "02_ERD_스키마정의서.md 4절 · 05_시스템아키텍처_기술스택.md 3절",
    actors: ["청약홈 API", "integration Scheduler", "AnnouncementImportService", "PostgreSQL"],
    steps: [
      { from: 1, to: 0, kind: "ok", label: "서울·경기 APT 목록·상세·주택형 조회", detail: "외부 HTTP 통신은 DB 트랜잭션 밖에서 수행하며 같은 원천 수집 실행이 겹치지 않게 제어합니다." },
      { from: 0, to: 1, kind: "err", label: "[장애 분기] 타임아웃·부분 응답 발생", detail: "부분 실패·장애 시 기존 DB 데이터를 절대 삭제하거나 MISSING_UNCONFIRMED로 바꾸지 않고 마지막 정상 공개본을 보존합니다(NFR-02)." },
      { from: 1, to: 2, kind: "ok", label: "정규화·검증 후 AnnouncementBatch 전달", detail: "HOUSE_DTL_SECD→housing_classification, 수량 7종, 일정 6종 슬롯을 검증하고 미확인 항목은 missing_fields에 기록합니다." },
      { from: 2, to: 3, kind: "ok", label: "공고 단위 트랜잭션 Upsert (UQ 기준)", detail: "동일 내용 재수집은 last_seen_at만 갱신하고, 의미 있는 변경 시 revision·updated_at·notice_fingerprint를 갱신합니다." },
      { from: 2, to: 3, kind: "ok", label: "전체 범위 정상 조회 후 누락/재등장 전이", detail: "같은 범위 전체 페이지 정상 조회에서 빠진 기존 건만 MISSING_UNCONFIRMED로 전이하고, 정상 재수신 시 ACTIVE 복귀(공식 취소 확정 건은 자동 복귀 금지)." },
    ],
  },
};

function renderSeqPlayer(container) {
  let scenarioKey = "guest";
  let stepIdx = 0;
  let playing = false;
  let timer = null;

  function stopPlay() {
    playing = false;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function paint() {
    const sc = SEQ_SCENARIOS[scenarioKey];
    const step = sc.steps[stepIdx];
    const colW = 760 / sc.actors.length;

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="핵심 시퀀스 단계별 재생기">
        <div class="viz-head">
          <div>
            <h2>시퀀스 단계별 재생기 · ${esc(sc.title)}</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">출처: <code>${esc(sc.source)}</code> (설계 기준 흐름 · 오류 분기 포함)</p>
          </div>
          <span class="badge ${step.kind === "err" ? "danger" : "ok"}">${step.kind === "err" ? "오류·보류 분기" : "정상 흐름"} · ${stepIdx + 1}/${sc.steps.length}</span>
        </div>

        <div class="viz-controls">
          <button type="button" class="chip" data-seq-sc="guest" aria-pressed="${scenarioKey === "guest"}">임시 입력·보안</button>
          <button type="button" class="chip" data-seq-sc="eligibility" aria-pressed="${scenarioKey === "eligibility"}">첫 통합 자격 분석</button>
          <button type="button" class="chip" data-seq-sc="sync" aria-pressed="${scenarioKey === "sync"}">공고 수집·상태 전이</button>
          <span style="flex:1;"></span>
          <button type="button" class="btn sm" data-seq-prev ${stepIdx === 0 ? "disabled" : ""}>이전</button>
          <button type="button" class="btn sm primary" data-seq-play>${playing ? `${ICONS.pause} 정지` : `${ICONS.play} 재생`}</button>
          <button type="button" class="btn sm" data-seq-next ${stepIdx === sc.steps.length - 1 ? "disabled" : ""}>다음</button>
          <button type="button" class="btn sm ghost" data-seq-reset aria-label="처음으로">${ICONS.rotate}</button>
        </div>

        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 760 ${80 + sc.steps.length * 38}" role="img" aria-labelledby="seq-t seq-d">
            <title id="seq-t">${esc(sc.title)}</title>
            <desc id="seq-d">${esc(step.label)}: ${esc(step.detail)}</desc>
            <defs>
              <marker id="arr-s-ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
              </marker>
              <marker id="arr-s-err" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--red)"/>
              </marker>
              <marker id="arr-s-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)"/>
              </marker>
            </defs>
            ${sc.actors
              .map((a, idx) => {
                const cx = colW * idx + colW / 2;
                return `
                  <rect x="${cx - 64}" y="12" width="128" height="32" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="1.4"/>
                  <text x="${cx}" y="32" text-anchor="middle" font-size="11.5" font-weight="650" fill="var(--ink)">${esc(a)}</text>
                  <line x1="${cx}" y1="44" x2="${cx}" y2="${66 + sc.steps.length * 38}" stroke="var(--line)" stroke-dasharray="4 4"/>
                `;
              })
              .join("")}

            ${sc.steps
              .map((s, i) => {
                const y = 78 + i * 38;
                const x1 = colW * s.from + colW / 2;
                const x2 = colW * s.to + colW / 2;
                const isCur = i === stepIdx;
                const isPast = i < stepIdx;
                const color = isCur
                  ? s.kind === "err"
                    ? "var(--red)"
                    : "var(--accent)"
                  : isPast
                    ? "var(--muted)"
                    : "var(--line)";
                const marker = isCur
                  ? s.kind === "err"
                    ? "url(#arr-s-err)"
                    : "url(#arr-s-ok)"
                  : "url(#arr-s-dim)";
                const mid = (x1 + x2) / 2;
                return `
                  <g data-seq-jump="${i}" style="cursor:pointer;opacity:${isCur ? 1 : isPast ? 0.65 : 0.35}">
                    <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${color}" stroke-width="${isCur ? 2.4 : 1.5}"
                      stroke-dasharray="${s.kind === "err" ? "5 3" : "none"}" marker-end="${marker}"/>
                    <rect x="${mid - 145}" y="${y - 21}" width="290" height="17" rx="3" fill="var(--bg)"/>
                    <text x="${mid}" y="${y - 9}" text-anchor="middle" font-size="10.8" font-weight="${isCur ? "700" : "500"}" fill="${isCur ? color : "var(--ink)"}">${i + 1}. ${esc(s.label)}</text>
                  </g>`;
              })
              .join("")}
          </svg>
        </div>

        <div class="viz-detail" aria-live="polite" style="border-left-color:${step.kind === "err" ? "var(--red)" : "var(--accent)"}">
          <strong>단계 ${stepIdx + 1}: ${esc(step.label)}</strong>
          <p style="margin-top:5px;">${esc(step.detail)}</p>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-seq-sc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopPlay();
        scenarioKey = btn.dataset.seqSc;
        stepIdx = 0;
        paint();
      });
    });
    container.querySelector("[data-seq-prev]")?.addEventListener("click", () => {
      stopPlay();
      stepIdx = Math.max(0, stepIdx - 1);
      paint();
    });
    container.querySelector("[data-seq-next]")?.addEventListener("click", () => {
      stopPlay();
      stepIdx = Math.min(sc.steps.length - 1, stepIdx + 1);
      paint();
    });
    container.querySelector("[data-seq-reset]")?.addEventListener("click", () => {
      stopPlay();
      stepIdx = 0;
      paint();
    });
    container.querySelector("[data-seq-play]")?.addEventListener("click", () => {
      if (playing) {
        stopPlay();
        paint();
        return;
      }
      playing = true;
      if (stepIdx >= sc.steps.length - 1) stepIdx = 0;
      paint();
      const delay = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 2200 : 1400;
      timer = setInterval(() => {
        if (!document.body.contains(container)) {
          stopPlay();
          return;
        }
        if (stepIdx < SEQ_SCENARIOS[scenarioKey].steps.length - 1) {
          stepIdx++;
          paint();
        } else {
          stopPlay();
          paint();
        }
      }, delay);
    });
    container.querySelectorAll("[data-seq-jump]").forEach((g) => {
      g.addEventListener("click", () => {
        stopPlay();
        stepIdx = Number(g.dataset.seqJump);
        paint();
      });
    });
  }

  paint();
}

// ============================================================
// 4. 청약 자격 규칙 흐름도 + 경희궁 에피트 가상 경계 시뮬레이터
// ============================================================
function evaluateEligibilitySample(input) {
  const refDate = "2026-11-13";
  if (input.sourceStatus === "CANCELED_CONFIRMED") {
    return {
      status: "NEEDS_REVIEW", reason: "NOTICE_CANCELED", priorityGroup: "UNKNOWN", rankGroup: "UNKNOWN",
      score: null, lawRuleSetKey: null, noticeRuleSetKey: null, checks: [],
      note: "공식 취소 확정 공고는 조건 평가를 수행하지 않고 NOTICE_CANCELED로 즉시 보류합니다.",
    };
  }
  if (input.sourceStatus === "MISSING_UNCONFIRMED") {
    return {
      status: "NEEDS_REVIEW", reason: "MISSING_NOTICE_EVIDENCE", priorityGroup: "UNKNOWN", rankGroup: "UNKNOWN",
      score: null, lawRuleSetKey: null, noticeRuleSetKey: null, checks: [],
      note: "출처가 미확인(MISSING_UNCONFIRMED)인 공고는 조건을 평가하지 않고 빈 checks와 MISSING_NOTICE_EVIDENCE를 반환합니다.",
    };
  }
  if (input.housingClass !== "PRIVATE") {
    return {
      status: "NEEDS_REVIEW", reason: "UNSUPPORTED_SUPPLY", priorityGroup: "UNKNOWN", rankGroup: "UNKNOWN",
      score: null, lawRuleSetKey: null, noticeRuleSetKey: null, checks: [],
      note: "민영 일반공급 규칙은 housing_classification=PRIVATE에만 적용합니다. NATIONAL·UNKNOWN은 UNSUPPORTED_SUPPLY로 보류합니다.",
    };
  }

  const fingerprintMatch = input.fingerprint === "MATCH";
  const lawRuleSetKey = "LAW:HSR:MOLIT-1592:PRIVATE_GENERAL";
  const noticeRuleSetKey = fingerprintMatch
    ? "NOTICE:CHEONGYAKHOME:2026000001:2026000001:GENERAL@v1"
    : null;
  const checks = [];

  if (input.birthState === "OMITTED") {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (기준일 2026-11-13)", scope: "APPLICATION", status: "NOT_ANSWERED", unknownCause: null, reason: "생년월일 키가 생략(미입력)되어 판정할 수 없습니다." });
  } else if (input.birthState === "NULL") {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (기준일 2026-11-13)", scope: "APPLICATION", status: "UNKNOWN", unknownCause: "USER_UNSURE", reason: "사용자가 생년월일을 모름(null)으로 선택해 미확인 처리합니다." });
  } else if (input.birthState === "ADULT_BOUNDARY") {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (2007-11-13 출생)", scope: "APPLICATION", status: "MET", unknownCause: null, reason: "2026-11-13 기준 만 19세 경계일(2007-11-13)에 해당해 성년 조건을 충족합니다." });
  } else {
    checks.push({ conditionCode: "MINIMUM_ADULT_AGE", label: "성인 연령 (2007-11-14 출생)", scope: "APPLICATION", status: "UNKNOWN", unknownCause: "RULE_NOT_VERIFIED", reason: "만 19세 미만이나 세대주 미성년자 예외가 첫 통합에서 미검증이므로 미충족이 아닌 UNKNOWN으로 보류합니다." });
  }

  if (input.residenceRegion === "NON_METRO") {
    checks.push({ conditionCode: "APPLICATION_REGION", label: "신청 대상 지역 (서울·경기·인천)", scope: "APPLICATION", status: "NOT_MET", unknownCause: null, reason: "수도권 외 거주자는 예시 공고(경희궁 에피트) 일반공급 신청 대상 지역 요건을 충족하지 않습니다." });
  } else if (input.residenceRegion === "OMITTED") {
    checks.push({ conditionCode: "APPLICATION_REGION", label: "신청 대상 지역 (서울·경기·인천)", scope: "APPLICATION", status: "NOT_ANSWERED", unknownCause: null, reason: "현재 거주 지역이 입력되지 않았습니다." });
  } else {
    checks.push({ conditionCode: "APPLICATION_REGION", label: "신청 대상 지역 (서울·경기·인천)", scope: "APPLICATION", status: "MET", unknownCause: null, reason: "수도권(서울·경기·인천) 거주자로 신청 대상 지역 조건을 충족합니다." });
  }

  let priorityGroup = "UNKNOWN";
  if (!fingerprintMatch) {
    checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "서울 2년 계속 거주 (공고별 규칙)", scope: "REGIONAL_PRIORITY", status: "UNKNOWN", unknownCause: "RULE_NOT_VERIFIED", reason: "공고 내용 지문(notice_fingerprint)이 변경되어 재검토 전까지 공고별 규칙 적용을 보류합니다." });
  } else if (input.residenceRegion === "GG_INCHEON") {
    priorityGroup = "METROPOLITAN_OTHER";
    checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (서울 2년 계속 거주)", scope: "REGIONAL_PRIORITY", status: "NOT_MET", unknownCause: null, reason: "경기·인천 거주자는 해당지역 우선은 아니지만 수도권 기타지역(METROPOLITAN_OTHER)으로 신청 대상에 포함됩니다." });
  } else if (input.residenceRegion === "SEOUL") {
    if (input.overseas === "YES" || input.overseas === "NULL") {
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (서울 2년 계속 거주)", scope: "REGIONAL_PRIORITY", status: "UNKNOWN", unknownCause: input.overseas === "NULL" ? "USER_UNSURE" : "RULE_NOT_VERIFIED", reason: "해외 체류 기준 초과(YES) 또는 미확인(null) 시 예외 검증 전까지 계속 거주 판정을 보류합니다." });
    } else if (input.seoulSince === "BEFORE_2024_11_13") {
      priorityGroup = "LOCAL";
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (2024-11-13부터 계속 거주)", scope: "REGIONAL_PRIORITY", status: "MET", unknownCause: null, reason: "공고일(2026-11-13) 기준 2년 경계일(2024-11-13) 포함 이전부터 서울 계속 거주하여 해당지역(LOCAL)입니다." });
    } else if (input.seoulSince === "AFTER_2024_11_14") {
      priorityGroup = "METROPOLITAN_OTHER";
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (2024-11-14부터 계속 거주)", scope: "REGIONAL_PRIORITY", status: "NOT_MET", unknownCause: null, reason: "2년 미만 거주이므로 해당지역 우선은 미충족이나, 신청 자격과 별개로 수도권 기타지역(METROPOLITAN_OTHER)에 해당합니다." });
    } else {
      checks.push({ conditionCode: "REGIONAL_PRIORITY_SEOUL_2Y", label: "해당지역 우선공급 (서울 2년 계속 거주)", scope: "REGIONAL_PRIORITY", status: "UNKNOWN", unknownCause: "USER_UNSURE", reason: "서울 계속 거주 시작일이 미확인(null)이므로 지역 그룹은 UNKNOWN입니다." });
    }
  }

  const hasNotAnswered = checks.some((c) => c.status === "NOT_ANSWERED");
  const reason = !fingerprintMatch ? "RULE_NOT_VERIFIED" : hasNotAnswered ? "MORE_INPUT_REQUIRED" : "PARTIAL_RULES";
  return {
    status: "NEEDS_REVIEW", reason, priorityGroup, rankGroup: "UNKNOWN", score: null,
    lawRuleSetKey, noticeRuleSetKey, referenceDate: refDate, checks,
    note: "첫 통합은 일부 조건(성년·거주·선택 주택형 통장)만 검증하며 무주택·당첨 이력 등은 미검증이므로 종합 status는 항상 NEEDS_REVIEW입니다.",
  };
}

function renderEligibilitySim(container) {
  const state = {
    sourceStatus: "ACTIVE",
    housingClass: "PRIVATE",
    fingerprint: "MATCH",
    birthState: "ADULT_BOUNDARY",
    residenceRegion: "SEOUL",
    seoulSince: "BEFORE_2024_11_13",
    overseas: "NO",
  };

  function paint() {
    const res = evaluateEligibilitySample(state);
    const activePath =
      state.sourceStatus !== "ACTIVE"
        ? "halt-source"
        : state.housingClass !== "PRIVATE"
          ? "halt-supply"
          : state.fingerprint !== "MATCH"
            ? "law-only"
            : "full-first";

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="청약 자격 규칙 흐름도와 가상 시뮬레이터">
        <div class="viz-head">
          <div>
            <h2>자격 분석 규칙 흐름도 · 경계 사례 시뮬레이터</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>06_청약규칙.md</code> (경희궁 에피트 기준일 2026-11-13 사례) · <code>openapi-first-integration.yaml</code>
            </p>
          </div>
          <span class="badge warn">교육용 가상 시뮬레이션 · 실제 자격 판정 아님</span>
        </div>

        <div class="viz-canvas" aria-label="규칙 판정 분기 다이어그램">
          <svg class="viz-svg" viewBox="0 0 760 215" role="img" aria-labelledby="elig-svg-title elig-svg-desc">
            <title id="elig-svg-title">첫 통합 자격 분석 판정 흐름도</title>
            <desc id="elig-svg-desc">출처 상태, 민영 일반공급 여부, 공고 내용 지문 일치 여부를 순서대로 확인한 뒤 신청 자격과 지역 우선공급을 분리 판정하고 종합 NEEDS_REVIEW를 반환합니다.</desc>
            <defs>
              <marker id="arr-e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
              </marker>
            </defs>
            <g stroke="var(--line)" stroke-width="1.5" fill="none" style="color:var(--muted)">
              <line x1="125" y1="68" x2="165" y2="68" marker-end="url(#arr-e)"/>
              <line x1="295" y1="68" x2="335" y2="68" marker-end="url(#arr-e)"/>
              <line x1="465" y1="68" x2="505" y2="68" marker-end="url(#arr-e)"/>
              <line x1="230" y1="98" x2="230" y2="142" marker-end="url(#arr-e)"/>
              <line x1="400" y1="98" x2="400" y2="142" marker-end="url(#arr-e)"/>
              <line x1="570" y1="98" x2="570" y2="142" marker-end="url(#arr-e)"/>
            </g>
            <rect x="12" y="38" width="113" height="60" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="68" y="63" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">분석 요청</text>
            <text x="68" y="81" text-anchor="middle" font-size="10.5" fill="var(--muted)">쿠키·공고·공급</text>

            <rect x="165" y="38" width="130" height="60" rx="6" fill="${activePath === "halt-source" ? "var(--red-soft)" : "var(--surface)"}" stroke="${activePath === "halt-source" ? "var(--red)" : "var(--accent)"}" stroke-width="1.8"/>
            <text x="230" y="62" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">1. 출처 상태</text>
            <text x="230" y="80" text-anchor="middle" font-size="10.5" fill="var(--muted)">ACTIVE인가?</text>
            <rect x="155" y="144" width="150" height="54" rx="6" fill="${activePath === "halt-source" ? "var(--red-soft)" : "var(--soft)"}" stroke="${activePath === "halt-source" ? "var(--red)" : "var(--line)"}" stroke-width="${activePath === "halt-source" ? "2" : "1.2"}"/>
            <text x="230" y="166" text-anchor="middle" font-size="11" font-weight="650" fill="var(--ink)">즉시 보류 (빈 checks)</text>
            <text x="230" y="183" text-anchor="middle" font-size="10" fill="var(--muted)">CANCELED / MISSING</text>

            <rect x="335" y="38" width="130" height="60" rx="6" fill="${activePath === "halt-supply" ? "var(--warn-soft)" : "var(--surface)"}" stroke="${activePath === "halt-supply" ? "var(--warn)" : activePath === "halt-source" ? "var(--line)" : "var(--accent)"}" stroke-width="1.8"/>
            <text x="400" y="62" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">2. 민영 일반?</text>
            <text x="400" y="80" text-anchor="middle" font-size="10.5" fill="var(--muted)">PRIVATE + GENERAL</text>
            <rect x="330" y="144" width="140" height="54" rx="6" fill="${activePath === "halt-supply" ? "var(--warn-soft)" : "var(--soft)"}" stroke="${activePath === "halt-supply" ? "var(--warn)" : "var(--line)"}" stroke-width="${activePath === "halt-supply" ? "2" : "1.2"}"/>
            <text x="400" y="166" text-anchor="middle" font-size="11" font-weight="650" fill="var(--ink)">미지원 보류</text>
            <text x="400" y="183" text-anchor="middle" font-size="10" fill="var(--muted)">UNSUPPORTED_SUPPLY</text>

            <rect x="505" y="38" width="130" height="60" rx="6" fill="${activePath === "law-only" ? "var(--warn-soft)" : activePath === "full-first" ? "var(--accent-soft)" : "var(--surface)"}" stroke="${activePath === "full-first" ? "var(--accent)" : activePath === "law-only" ? "var(--warn)" : "var(--line)"}" stroke-width="1.8"/>
            <text x="570" y="62" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink)">3. 공고 지문</text>
            <text x="570" y="80" text-anchor="middle" font-size="10.5" fill="var(--muted)">검증 지문 일치?</text>
            <rect x="495" y="144" width="150" height="54" rx="6" fill="${activePath === "law-only" ? "var(--warn-soft)" : "var(--soft)"}" stroke="${activePath === "law-only" ? "var(--warn)" : "var(--line)"}" stroke-width="${activePath === "law-only" ? "2" : "1.2"}"/>
            <text x="570" y="166" text-anchor="middle" font-size="11" font-weight="650" fill="var(--ink)">법령 공통만 평가</text>
            <text x="570" y="183" text-anchor="middle" font-size="10" fill="var(--muted)">noticeRuleSetKey: null</text>

            <rect x="655" y="38" width="95" height="160" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="702" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">종합 결과</text>
            <text x="702" y="98" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--ink)">NEEDS_REVIEW</text>
            <text x="702" y="124" text-anchor="middle" font-size="10" fill="var(--muted)">신청 자격</text>
            <text x="702" y="140" text-anchor="middle" font-size="10" fill="var(--muted)">+ 지역 그룹</text>
            <text x="702" y="156" text-anchor="middle" font-size="10" fill="var(--muted)">+ 공식 근거</text>
            <line x1="635" y1="68" x2="655" y2="68" stroke="var(--accent)" stroke-width="1.5"/>
          </svg>
        </div>

        <div class="sim-grid" style="margin-top:16px;">
          <div class="sim-field">
            <label for="sim-source">공고 출처 상태 (source_status)</label>
            <select id="sim-source">
              <option value="ACTIVE" ${state.sourceStatus === "ACTIVE" ? "selected" : ""}>ACTIVE (정상 수집)</option>
              <option value="MISSING_UNCONFIRMED" ${state.sourceStatus === "MISSING_UNCONFIRMED" ? "selected" : ""}>MISSING_UNCONFIRMED (원천 누락)</option>
              <option value="CANCELED_CONFIRMED" ${state.sourceStatus === "CANCELED_CONFIRMED" ? "selected" : ""}>CANCELED_CONFIRMED (공식 취소)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-class">주택 분류 (housing_classification)</label>
            <select id="sim-class">
              <option value="PRIVATE" ${state.housingClass === "PRIVATE" ? "selected" : ""}>PRIVATE (민영 · 코드 01)</option>
              <option value="NATIONAL" ${state.housingClass === "NATIONAL" ? "selected" : ""}>NATIONAL (국민 · 코드 03)</option>
              <option value="UNKNOWN" ${state.housingClass === "UNKNOWN" ? "selected" : ""}>UNKNOWN (미인식·누락)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-fp">공고 내용 지문 (notice_fingerprint)</label>
            <select id="sim-fp">
              <option value="MATCH" ${state.fingerprint === "MATCH" ? "selected" : ""}>검증된 지문과 일치</option>
              <option value="CHANGED" ${state.fingerprint === "CHANGED" ? "selected" : ""}>정정공고 등으로 지문 변경됨</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-birth">생년월일 (공고일 2026-11-13 경계)</label>
            <select id="sim-birth">
              <option value="ADULT_BOUNDARY" ${state.birthState === "ADULT_BOUNDARY" ? "selected" : ""}>2007-11-13 출생 (만 19세 경계일)</option>
              <option value="MINOR_BOUNDARY" ${state.birthState === "MINOR_BOUNDARY" ? "selected" : ""}>2007-11-14 출생 (만 19세 미만)</option>
              <option value="OMITTED" ${state.birthState === "OMITTED" ? "selected" : ""}>키 생략 (미입력)</option>
              <option value="NULL" ${state.birthState === "NULL" ? "selected" : ""}>JSON null (잘 모르겠어요)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-region">현재 거주 지역</label>
            <select id="sim-region">
              <option value="SEOUL" ${state.residenceRegion === "SEOUL" ? "selected" : ""}>서울특별시</option>
              <option value="GG_INCHEON" ${state.residenceRegion === "GG_INCHEON" ? "selected" : ""}>경기도 · 인천광역시</option>
              <option value="NON_METRO" ${state.residenceRegion === "NON_METRO" ? "selected" : ""}>수도권 외 지역</option>
              <option value="OMITTED" ${state.residenceRegion === "OMITTED" ? "selected" : ""}>미입력</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-since">서울 계속 거주 시작일</label>
            <select id="sim-since" ${state.residenceRegion !== "SEOUL" ? "disabled" : ""}>
              <option value="BEFORE_2024_11_13" ${state.seoulSince === "BEFORE_2024_11_13" ? "selected" : ""}>2024-11-13부터 (2년 경계일 포함)</option>
              <option value="AFTER_2024_11_14" ${state.seoulSince === "AFTER_2024_11_14" ? "selected" : ""}>2024-11-14부터 (2년 1일 부족)</option>
              <option value="NULL" ${state.seoulSince === "NULL" ? "selected" : ""}>시작일 null (미확인)</option>
            </select>
          </div>
          <div class="sim-field">
            <label for="sim-overseas">해외 체류 기준 초과 여부 (overseasStayExceeded)</label>
            <select id="sim-overseas" ${state.residenceRegion !== "SEOUL" ? "disabled" : ""}>
              <option value="NO" ${state.overseas === "NO" ? "selected" : ""}>NO (계속 국내 거주 확인)</option>
              <option value="YES" ${state.overseas === "YES" ? "selected" : ""}>YES (초과 — 예외 미검증 보류)</option>
              <option value="NULL" ${state.overseas === "NULL" ? "selected" : ""}>null (잘 모르겠어요)</option>
            </select>
          </div>
        </div>

        <div class="sim-result" aria-live="polite">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;">
            <span class="badge warn">종합 status: ${esc(res.status)}</span>
            <span class="badge role">reason: ${esc(res.reason)}</span>
            <span class="badge">priorityGroup: ${esc(res.priorityGroup)}</span>
            <span class="badge">rankGroup: ${esc(res.rankGroup)}</span>
            <span class="badge">score: null</span>
          </div>
          <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">${esc(res.note)}</p>
          <div style="font-size:12px;font-family:var(--font-mono);color:var(--muted);margin-bottom:12px;">
            lawRuleSetKey: <strong>${esc(res.lawRuleSetKey ?? "null")}</strong> ·
            noticeRuleSetKey: <strong>${esc(res.noticeRuleSetKey ?? "null")}</strong>
          </div>
          ${
            res.checks.length === 0
              ? `<p class="muted" style="font-size:13px;">checks: [] (조건 평가 보류)</p>`
              : `<div>${res.checks
                  .map(
                    (c) => `
                  <div class="check-row">
                    <div>
                      <div style="font-weight:650;">${esc(c.label)} <span class="mono muted" style="font-size:11.5px;">(${esc(c.conditionCode)} · ${esc(c.scope)})</span></div>
                      <div class="muted" style="font-size:13px;margin-top:3px;">${esc(c.reason)}${c.unknownCause ? ` <span class="mono">[unknownCause: ${esc(c.unknownCause)}]</span>` : ""}</div>
                    </div>
                    <div>${statusBadgeHtml(c.status)}</div>
                  </div>`,
                  )
                  .join("")}</div>`
          }
        </div>
      </div>
    `;

    const bind = (id, key) => {
      const el = container.querySelector(id);
      if (el) el.addEventListener("change", () => { state[key] = el.value; paint(); });
    };
    bind("#sim-source", "sourceStatus");
    bind("#sim-class", "housingClass");
    bind("#sim-fp", "fingerprint");
    bind("#sim-birth", "birthState");
    bind("#sim-region", "residenceRegion");
    bind("#sim-since", "seoulSince");
    bind("#sim-overseas", "overseas");
  }
  paint();
}

// ============================================================
// 5. 문서 관계 추적도 (산출물/README.md flowchart 기반)
// ============================================================
const DOC_GRAPH_NODES = [
  { id: "service-plan", label: "01 서비스 기획서", sub: "왜·무엇을", x: 18, y: 24, w: 145, h: 58, role: "서비스 목적·대상·전체 사용자 흐름·유형별 범위 기준", section: null },
  { id: "mvp-spec", label: "04 MVP 기능 정의서", sub: "FR · AC · NFR", x: 205, y: 24, w: 155, h: 58, role: "FR-01~14, 첫 통합 AC-01~06, NFR-01~04 기준", section: "2-필수-기능-및-완료-기준-p0-목표" },
  { id: "eligibility-rules", label: "06 청약 규칙", sub: "판정 기준·경계", x: 410, y: 12, w: 145, h: 52, role: "신청 자격·지역 우선공급 분리, 규칙 집합 키·지문", section: "규칙-집합과-버전" },
  { id: "openapi-first", label: "첫 통합 OpenAPI", sub: "7개 API 계약", x: 410, y: 84, w: 145, h: 52, role: "요청·응답·오류 코드 원본 계약 (v0.4.0)", section: "op-analyzeGuestEligibility" },
  { id: "erd-schema", label: "02 ERD·스키마", sub: "저장 구조·제약", x: 205, y: 158, w: 155, h: 54, role: "7개 첫 통합 테이블, UQ·복합 FK, 수집 상태 전이", section: "2-테이블과-제약" },
  { id: "security", label: "03 보안 요구사항", sub: "쿠키·Origin·권한", x: 410, y: 158, w: 145, h: 54, role: "GUEST_DRAFT 쿠키·7일 만료·Origin 403·오류 정책", section: "2-첫-통합-임시-입력" },
  { id: "architecture", label: "05 아키텍처", sub: "패키지·흐름", x: 600, y: 84, w: 145, h: 58, role: "도메인별 계층형 모놀리스, 패키지 경계, 기술 스택", section: null },
  { id: "team-prep", label: "3단계 개발 준비", sub: "작업 분리·테스트", x: 600, y: 158, w: 145, h: 54, role: "C안 작업 분리, 도메인 조회 계약, 5인 일정", section: null },
];

function renderDocGraph(container) {
  let selected = DOC_GRAPH_NODES[1];
  function paint() {
    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="설계문서 관계 추적도">
        <div class="viz-head">
          <div>
            <h2>설계문서 관계 추적도</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>산출물/README.md</code> · 노드를 클릭하면 문서 역할과 이동 링크가 표시됩니다.
            </p>
          </div>
          <span class="badge ok">클릭 가능한 인터랙티브 도식</span>
        </div>
        <div class="viz-canvas">
          <svg class="viz-svg" viewBox="0 0 764 230" role="group" aria-labelledby="dg-title dg-desc">
            <title id="dg-title">마이청약 설계문서 간 참조 관계</title>
            <desc id="dg-desc">01 서비스 기획서에서 04 MVP 기능 정의서로, 이어서 06 청약 규칙과 첫 통합 OpenAPI로 연결되며, OpenAPI에서 02 ERD와 03 보안으로, 최종적으로 05 아키텍처와 3단계 개발 준비로 이어집니다.</desc>
            <defs>
              <marker id="arr-dg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
              </marker>
            </defs>
            <g stroke="var(--line)" stroke-width="1.6" fill="none" style="color:var(--muted)">
              <line x1="163" y1="53" x2="205" y2="53" marker-end="url(#arr-dg)"/>
              <path d="M 360 44 L 410 38" marker-end="url(#arr-dg)"/>
              <path d="M 360 66 L 410 108" marker-end="url(#arr-dg)"/>
              <path d="M 410 120 L 340 158" marker-end="url(#arr-dg)"/>
              <line x1="482" y1="136" x2="482" y2="158" marker-end="url(#arr-dg)"/>
              <path d="M 555 38 L 600 102" marker-end="url(#arr-dg)"/>
              <line x1="555" y1="110" x2="600" y2="110" marker-end="url(#arr-dg)"/>
              <path d="M 555 182 L 600 126" marker-end="url(#arr-dg)"/>
              <line x1="672" y1="142" x2="672" y2="158" marker-end="url(#arr-dg)"/>
            </g>
            ${DOC_GRAPH_NODES.map((n) => {
              const active = selected.id === n.id;
              return `
                <g class="viz-node" data-doc-node="${n.id}" tabindex="0" role="button">
                  <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="6"
                    fill="${active ? "var(--accent-soft)" : "var(--surface)"}"
                    stroke="${active ? "var(--accent)" : "var(--line)"}"
                    stroke-width="${active ? "2.2" : "1.4"}"/>
                  <text x="${n.x + n.w / 2}" y="${n.y + 24}" text-anchor="middle" font-size="12" font-weight="650" fill="${active ? "var(--accent)" : "var(--ink)"}">${esc(n.label)}</text>
                  <text x="${n.x + n.w / 2}" y="${n.y + 42}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${esc(n.sub)}</text>
                </g>`;
            }).join("")}
          </svg>
        </div>
        <div class="viz-detail" aria-live="polite">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div>
              <strong>${esc(selected.label)}</strong>
              <span class="muted" style="margin-left:8px;">${esc(selected.role)}</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn sm primary" href="${buildDocHref(selected.id, "beginner")}">초보자 모드 열기</a>
              ${selected.section ? `<a class="btn sm" href="${buildDocHref(selected.id, "original", selected.section)}">원본 핵심 섹션 ${ICONS.arrowRight}</a>` : ""}
            </div>
          </div>
        </div>
      </div>
    `;
    container.querySelectorAll("[data-doc-node]").forEach((el) => {
      const pick = () => {
        const found = DOC_GRAPH_NODES.find((x) => x.id === el.dataset.docNode);
        if (found) { selected = found; paint(); }
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
  }
  paint();
}

// ============================================================
// 6. API 요청/응답 로컬 시뮬레이터 (openapi-first-integration.yaml 7개 작업)
// ============================================================
const API_OPS = [
  {
    id: "listAnnouncements", method: "GET", path: "/api/v1/announcements?region=SEOUL&page=0&size=20",
    reqs: "FR-04·13, AC-01·06",
    scenarios: [
      {
        label: "200 OK (정상 목록)", status: "200 OK", ok: true,
        reqHeaders: "Accept: application/json",
        reqBody: null,
        resHeaders: "Content-Type: application/json",
        resBody: `{ "items": [ { "id": "1024", "title": "(가상) 경희궁 에피트", "region": "SEOUL", "noticeDate": "2026-11-13", "officialUrl": "https://example.org/notices/1024", "supplyTypes": ["GENERAL", "FIRST_TIME_BUYER"], "sourceStatus": "ACTIVE" } ], "page": 0, "size": 20, "totalElements": 1 }`,
        explain: "확인된 취소(CANCELED_CONFIRMED) 공고는 목록에서 제외되며 noticeDate DESC NULLS LAST, id DESC 순으로 정렬됩니다.",
      },
      {
        label: "400 INVALID_REQUEST (미등록 파라미터)", status: "400 Bad Request", ok: false,
        reqHeaders: "GET /api/v1/announcements?budgetMax=900000000",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "INVALID_REQUEST", "message": "허용되지 않은 조회 파라미터가 포함되어 있습니다." }`,
        explain: "x-unknown-query-parameters: reject 정책에 따라 region, page, size 외 쿼리 키는 400으로 거절합니다.",
      },
    ],
  },
  {
    id: "getAnnouncement", method: "GET", path: "/api/v1/announcements/1024",
    reqs: "FR-04·13, AC-01·06 (대표 예제)",
    scenarios: [
      {
        label: "200 OK (공고 상세 + 수량·일정)", status: "200 OK", ok: true,
        reqHeaders: "Accept: application/json",
        reqBody: null,
        resHeaders: "Content-Type: application/json",
        resBody: `{ "id": "1024", "title": "(가상) 경희궁 에피트", "region": "SEOUL", "sourceStatus": "ACTIVE", "supplyTypes": ["GENERAL"], "updatedAt": "2026-12-04T09:00:00Z", "supplies": [{ "id": "2050", "type": "GENERAL" }], "complexes": [{ "id": "301", "housingModels": [{ "id": "501", "name": "059A", "exclusiveAreaM2": 59.96, "topPriceWon": 625000000, "supplyQuantities": [{ "supplyId": "2050", "householdCount": 24, "status": "CONFIRMED" }] }] }], "schedules": [{ "id": "8801", "supplyId": "2050", "type": "PRIORITY_1_RECEIPT", "startsOn": "2026-11-23", "area": "LOCAL" }], "missingFields": [] }`,
        explain: "목록의 supplyTypes와 상세 supplies가 일치하며, 주택형별 수량의 CONFIRMED(0 이상)와 SOURCE_EMPTY·UNVERIFIED_MAPPING(null)을 구분합니다.",
      },
      {
        label: "404 RESOURCE_NOT_FOUND", status: "404 Not Found", ok: false,
        reqHeaders: "GET /api/v1/announcements/999999",
        reqBody: null,
        resHeaders: "Content-Type: application/json",
        resBody: `{ "code": "RESOURCE_NOT_FOUND", "message": "공고를 찾을 수 없습니다." }`,
        explain: "유효한 ResourceId 형식이나 DB에 존재하지 않는 ID일 때 404를 반환합니다(BIGINT 범위 초과는 400).",
      },
    ],
  },
  {
    id: "createGuestDraft", method: "POST", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-02·05",
    scenarios: [
      {
        label: "201 Created (최초 저장 + 쿠키 발행)", status: "201 Created", ok: true,
        reqHeaders: "Origin: https://app.example.org\nContent-Type: application/json",
        reqBody: `{ "birthDate": "1999-04-20", "residence": { "current": { "sidoCode": "41", "sigunguCode": "41111" }, "continuousSince": [{ "level": "SIDO", "regionCode": "41", "since": "2018-03-02" }, { "level": "HOUSING_AREA", "regionCode": "41110", "since": null }], "overseasStayExceeded": "NO" } }`,
        resHeaders: "Set-Cookie: mycheongyak_draft=<opaque>; HttpOnly; Secure; SameSite=Lax; Path=/api/v1\nCache-Control: no-store",
        resBody: `{ "answers": { "birthDate": "1999-04-20", "residence": { "...": "키 생략과 null 보존" } }, "expiresAt": "2026-12-11T15:00:00Z" }`,
        explain: "최초 저장 시각 + 7일로 expiresAt을 고정하고 쿠키를 발행합니다. DB에는 토큰 해시만 저장합니다.",
      },
      {
        label: "403 REQUEST_ORIGIN_REJECTED", status: "403 Forbidden", ok: false,
        reqHeaders: "Origin: https://evil.example.net",
        reqBody: `{ "birthDate": "1999-04-20" }`,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "REQUEST_ORIGIN_REJECTED", "message": "허용되지 않은 요청 출처입니다." }`,
        explain: "Origin 헤더가 서버 허용 출처와 다르거나 누락·'null'이면 CSRF 방어를 위해 403을 반환합니다.",
      },
      {
        label: "409 GUEST_DRAFT_EXISTS", status: "409 Conflict", ok: false,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: `{ "birthDate": "1999-04-20" }`,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "GUEST_DRAFT_EXISTS", "message": "이 브라우저에 유효한 초안이 있습니다." }`,
        explain: "이미 유효한 쿠키가 있을 때 POST를 다시 보내면 409를 반환하며 수정은 PUT을 사용합니다.",
      },
    ],
  },
  {
    id: "getGuestDraft", method: "GET", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-05",
    scenarios: [
      {
        label: "200 OK (같은 브라우저 복원)", status: "200 OK", ok: true,
        reqHeaders: "Cookie: mycheongyak_draft=<valid>",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "answers": { "birthDate": "1999-04-20" }, "expiresAt": "2026-12-11T15:00:00Z" }`,
        explain: "유효 쿠키로 저장된 답변을 복원합니다. 조회해도 expiresAt은 연장되지 않습니다.",
      },
      {
        label: "404 GUEST_DRAFT_NOT_FOUND (만료·타 브라우저)", status: "404 Not Found", ok: false,
        reqHeaders: "Cookie: (없음 또는 만료)",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "GUEST_DRAFT_NOT_FOUND", "message": "임시 입력을 찾을 수 없습니다." }`,
        explain: "서버 시각이 expiresAt 이상이거나 다른 브라우저에서 호출하면 404로 차단합니다.",
      },
    ],
  },
  {
    id: "replaceGuestDraft", method: "PUT", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-02·03·05",
    scenarios: [
      {
        label: "200 OK (전체 교체 · 만료 유지)", status: "200 OK", ok: true,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: `{ "birthDate": "2007-11-13", "subscriptionAccount": { "type": "HOUSING_SUBSCRIPTION_SAVINGS", "qualifyingJoinedOn": "2024-01-01", "recognizedAmountWon": 3000000 } }`,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "answers": { "birthDate": "2007-11-13", "subscriptionAccount": { "...": "갱신됨" } }, "expiresAt": "2026-12-11T15:00:00Z" }`,
        explain: "전체 입력을 교체하지만 최초 expiresAt은 그대로 유지하며 Set-Cookie를 재발행하지 않습니다.",
      },
    ],
  },
  {
    id: "deleteGuestDraft", method: "DELETE", path: "/api/v1/guest/draft",
    reqs: "FR-02, AC-05",
    scenarios: [
      {
        label: "204 No Content (만료·누락이어도 204)", status: "204 No Content", ok: true,
        reqHeaders: "Origin: https://app.example.org",
        reqBody: null,
        resHeaders: "Set-Cookie: mycheongyak_draft=; Max-Age=0; Path=/api/v1\nCache-Control: no-store",
        resBody: "(본문 없음)",
        explain: "유효 쿠키의 서버 행을 즉시 파기하고 쿠키를 만료시킵니다. 쿠키가 없거나 이미 만료여도 멱등하게 204를 반환합니다.",
      },
    ],
  },
  {
    id: "analyzeGuestEligibility", method: "POST", path: "/api/v1/announcements/1024/supplies/2050/eligibility?housingModelId=501",
    reqs: "FR-02·05·13, AC-02~05",
    scenarios: [
      {
        label: "200 OK (조건별 결과 + NEEDS_REVIEW)", status: "200 OK", ok: true,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: "(본문 없음 — 저장된 비회원 답변으로 계산)",
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "announcementId": "1024", "supplyId": "2050", "housingModelId": "501", "receiptRouteScheduleIds": ["8801"], "referenceDate": "2026-11-13", "status": "NEEDS_REVIEW", "reason": "PARTIAL_RULES", "announcementRevision": 1, "lawRuleSetKey": "LAW:HSR:MOLIT-1592:PRIVATE_GENERAL", "noticeRuleSetKey": null, "rankGroup": "UNKNOWN", "priorityGroup": "METROPOLITAN_OTHER", "score": null, "checks": [{ "conditionCode": "MINIMUM_ADULT_AGE", "scope": "APPLICATION", "status": "MET", "unknownCause": null }] }`,
        explain: "저장된 최신 답변과 공고 리비전으로 순수 계산하며 종합 status는 항상 NEEDS_REVIEW입니다.",
      },
      {
        label: "404 GUEST_DRAFT_NOT_FOUND (쿠키 먼저 검사)", status: "404 Not Found", ok: false,
        reqHeaders: "Origin: https://app.example.org\nCookie: (만료됨)",
        reqBody: null,
        resHeaders: "Cache-Control: no-store",
        resBody: `{ "code": "GUEST_DRAFT_NOT_FOUND", "message": "임시 입력을 찾을 수 없습니다." }`,
        explain: "공고·공급 존재 확인보다 임시 쿠키 유효성 검사를 먼저 실행하므로 만료 시 GUEST_DRAFT_NOT_FOUND가 우선합니다.",
      },
      {
        label: "429 RATE_LIMITED (요청량 초과)", status: "429 Too Many Requests", ok: false,
        reqHeaders: "Origin: https://app.example.org\nCookie: mycheongyak_draft=<valid>",
        reqBody: null,
        resHeaders: "Retry-After: 30\nCache-Control: no-store",
        resBody: `{ "code": "RATE_LIMITED", "message": "요청이 너무 많습니다. 잠시 후 다시 시도하세요." }`,
        explain: "저장·복원·분석의 과도한 호출을 제한하며 Retry-After 헤더로 재시도 대기 초를 알립니다.",
      },
    ],
  },
];

function renderApiSim(container) {
  let opIdx = 6; // analyzeGuestEligibility default
  let scIdx = 0;

  function paint() {
    const op = API_OPS[opIdx];
    const sc = op.scenarios[scIdx] || op.scenarios[0];

    container.innerHTML = `
      <div class="viz-box" role="region" aria-label="첫 통합 7개 API 요청 및 응답 로컬 시뮬레이터">
        <div class="viz-head">
          <div>
            <h2>첫 통합 7개 API 요청·응답 로컬 시뮬레이터</h2>
            <p class="muted" style="font-size:13px;margin-top:3px;">
              출처: <code>openapi-first-integration.yaml (v0.4.0)</code> · 실제 서버에 네트워크 요청을 보내지 않는 로컬 계약 체험기입니다.
            </p>
          </div>
          <span class="badge warn">로컬 시뮬레이션 · 실제 서버 요청 없음</span>
        </div>

        <div class="viz-controls">
          ${API_OPS.map(
            (o, i) =>
              `<button type="button" class="chip" data-api-op="${i}" aria-pressed="${i === opIdx}"><span class="mono">${o.method}</span> ${esc(o.id)}</button>`,
          ).join("")}
        </div>

        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;background:var(--bg);border:1px solid var(--line);border-radius:4px;margin-bottom:12px;">
          <span class="http-method ${op.method}">${op.method}</span>
          <code style="font-weight:650;word-break:break-all;">${esc(op.path)}</code>
          <span class="badge role">${esc(op.reqs)}</span>
        </div>

        <div class="viz-controls">
          ${op.scenarios
            .map(
              (s, i) =>
                `<button type="button" class="btn sm ${i === scIdx ? "primary" : ""}" data-api-sc="${i}">${esc(s.label)}</button>`,
            )
            .join("")}
        </div>

        <div class="sim-grid">
          <div style="padding:12px;background:var(--bg);border:1px solid var(--line);border-radius:4px;">
            <div class="mono muted" style="font-size:11px;margin-bottom:6px;">REQUEST (가상 샘플)</div>
            <pre style="margin:0;white-space:pre-wrap;font-size:12px;font-family:var(--font-mono);color:var(--ink);">${esc(sc.reqHeaders)}${sc.reqBody ? `\n\n${esc(sc.reqBody)}` : ""}</pre>
          </div>
          <div style="padding:12px;background:var(--bg);border:1px solid ${sc.ok ? "var(--accent)" : "var(--red)"};border-radius:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="mono muted" style="font-size:11px;">RESPONSE</span>
              <span class="badge ${sc.ok ? "ok" : "danger"}">${esc(sc.status)}</span>
            </div>
            <pre style="margin:0;white-space:pre-wrap;font-size:12px;font-family:var(--font-mono);color:var(--ink);">${esc(sc.resHeaders)}\n\n${esc(sc.resBody)}</pre>
          </div>
        </div>

        <div class="viz-detail" aria-live="polite" style="border-left-color:${sc.ok ? "var(--accent)" : "var(--red)"}">
          <strong>계약 핵심 포인트:</strong> ${esc(sc.explain)}
          <div style="margin-top:8px;">
            <a class="text-link" href="${buildDocHref("openapi-first", "original", `op-${op.id}`)}">OpenAPI 원본 명세 보기 ${ICONS.arrowRight}</a>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-api-op]").forEach((btn) => {
      btn.addEventListener("click", () => {
        opIdx = Number(btn.dataset.apiOp);
        scIdx = 0;
        paint();
      });
    });
    container.querySelectorAll("[data-api-sc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scIdx = Number(btn.dataset.apiSc);
        paint();
      });
    });
  }
  paint();
}

function mountVisual(container, visualId) {
  if (!container) return;
  if (visualId === "arch-diagram") renderArchDiagram(container);
  else if (visualId === "erd-explorer") renderErdExplorer(container);
  else if (visualId === "seq-player") renderSeqPlayer(container);
  else if (visualId === "eligibility-sim") renderEligibilitySim(container);
  else if (visualId === "doc-graph") renderDocGraph(container);
  else if (visualId === "api-sim") renderApiSim(container);
}


// --- app.js ---




const DATA = window.__PORTAL_DATA__;

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getDocById(id) {
  return DATA.documents.find((d) => d.id === id);
}

function getFeatureById(id) {
  return DATA.features.find((f) => f.id === id);
}

function importanceBadgeClass(imp) {
  if (imp === "필수") return "essential";
  if (imp === "업무별") return "role";
  if (imp === "심화") return "deep";
  return "";
}

// ============================================================
// Theme Management (light / dark / system)
// ============================================================
let themeTransitioning = false;
function toggleTheme(event) {
  if (themeTransitioning) return;
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  const change = () => {
    window.__tabTheme.set(next);
      window.PortalReactDiagrams?.setTheme?.(next);
    updateState((s) => ({ ...s, theme: next }));
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { change(); return; }
  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty("--theme-transition-x", x + "px");
  root.style.setProperty("--theme-transition-y", y + "px");
  root.style.setProperty("--theme-transition-radius", radius + "px");
  root.dataset.themeTransition = next;
  themeTransitioning = true;
  const transition = document.startViewTransition(change);
  transition.finished.finally(() => {
    themeTransitioning = false;
    delete root.dataset.themeTransition;
    root.style.removeProperty("--theme-transition-x");
    root.style.removeProperty("--theme-transition-y");
    root.style.removeProperty("--theme-transition-radius");
  }).catch(() => {});
}

// ============================================================
// Glossary Inline Highlighter & Popover
// ============================================================
let activePopover = null;
let activePopoverAnchor = null;
let popoverFrame = 0;

function closePopover() {
  if (popoverFrame) cancelAnimationFrame(popoverFrame);
  popoverFrame = 0;
  if (activePopover) activePopover.remove();
  activePopover = null;
  activePopoverAnchor = null;
}

function positionGlossaryPopover() {
  const pop = activePopover;
  const anchor = activePopoverAnchor;
  if (!pop || !anchor) return;
  if (!anchor.isConnected) { closePopover(); return; }
  const rect = anchor.getBoundingClientRect();
  const gap = 8;
  const margin = 16;
  const topLimit = Math.max(margin, document.querySelector(".site-header")?.getBoundingClientRect().bottom || 0);
  const bottomLimit = window.innerHeight - margin;
  if (rect.bottom <= topLimit || rect.top >= bottomLimit || rect.right <= 0 || rect.left >= window.innerWidth) {
    pop.style.visibility = "hidden";
    return;
  }
  pop.style.visibility = "visible";
  const below = Math.max(0, bottomLimit - rect.bottom - gap);
  const above = Math.max(0, rect.top - gap - topLimit);
  // Measure the natural height even if a previous placement constrained it.
  const naturalHeight = pop.scrollHeight + pop.offsetHeight - pop.clientHeight;
  const placeBelow = naturalHeight <= below || below >= above;
  pop.style.maxHeight = Math.max(0, placeBelow ? below : above) + "px";
  const popRect = pop.getBoundingClientRect();
  const top = placeBelow ? rect.bottom + gap : rect.top - gap - popRect.height;
  const left = Math.min(Math.max(margin, rect.left), Math.max(margin, window.innerWidth - popRect.width - margin));
  pop.style.top = top + "px";
  pop.style.left = left + "px";
}

function schedulePopoverPosition() {
  if (!activePopover || popoverFrame) return;
  popoverFrame = requestAnimationFrame(() => {
    popoverFrame = 0;
    positionGlossaryPopover();
  });
}

window.addEventListener("scroll", schedulePopoverPosition, { capture: true, passive: true });
window.addEventListener("resize", schedulePopoverPosition);
window.visualViewport?.addEventListener("resize", schedulePopoverPosition);
window.visualViewport?.addEventListener("scroll", schedulePopoverPosition);

function openGlossaryPopover(termId, anchorEl) {
  closePopover();
  const item = DATA.glossary.find((g) => g.id === termId);
  if (!item) return;

  const pop = document.createElement("div");
  pop.className = "glossary-popover";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", `${item.term} 용어 설명`);
  pop.innerHTML = `
    <div class="glossary-popover-head">
      <div>
        <div class="glossary-popover-title">${esc(item.term)}</div>
        ${item.en ? `<div class="glossary-popover-en">${esc(item.en)}</div>` : ""}
      </div>
      <button type="button" class="icon-btn" data-close-pop aria-label="용어 설명 닫기">${ICONS.x}</button>
    </div>
    <p>${esc(item.simple)}</p>
    ${item.example ? `<div class="glossary-popover-example"><strong>마이청약 예시:</strong> ${esc(item.example)}</div>` : ""}
    ${
      item.sourceDocId
        ? `<div style="margin-top:8px;font-size:12px;"><a class="text-link" href="${buildDocHref(item.sourceDocId, "original", item.sourceAnchor || null)}">원본 출처 보기 ${ICONS.arrowRight}</a></div>`
        : ""
    }
  `;
  document.body.appendChild(pop);
  activePopover = pop;

  activePopoverAnchor = anchorEl;
  positionGlossaryPopover();

  pop.querySelector("[data-close-pop]").addEventListener("click", () => {
    closePopover();
    anchorEl.focus();
  });
}

function linkGlossaryTerms(text) {
  let html = esc(text);
  // Match {{termId|표시텍스트}} markers safely
  html = html.replace(/\{\{([a-z0-9-]+)\|([^}]+)\}\}/gi, (_, id, label) => {
    return `<button type="button" class="term-btn" data-term="${esc(id)}">${label}</button>`;
  });
  return html;
}

// ============================================================
// Code Copy (with offline/insecure-context fallback)
// ============================================================
function handleCodeCopy(btn) {
  const block = btn.closest(".code-block");
  if (!block) return;
  const codeEl = block.querySelector("pre code");
  if (!codeEl) return;
  const text = codeEl.textContent || "";

  const setStatus = (msg) => {
    const old = btn.innerHTML;
    btn.textContent = msg;
    setTimeout(() => {
      btn.innerHTML = old;
    }, 1800);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => setStatus("복사됨"))
      .catch(() => fallbackCopy(text, setStatus));
  } else {
    fallbackCopy(text, setStatus);
  }
}

function fallbackCopy(text, setStatus) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (ok) {
      setStatus("복사됨");
      return;
    }
  } catch {
    // ignore
  }
  window.prompt("브라우저 복사 권한이 제한되어 있습니다. 아래 코드를 직접 복사하세요(Ctrl+C):", text);
  setStatus("수동 복사 안내");
}

// ============================================================
// Global Search Modal
// ============================================================
let searchOpen = false;
let searchQuery = "";

function buildSearchHits(q) {
  const term = q.trim().toLowerCase();
  if (!term) {
    return DATA.documents
      .filter((d) => d.importance === "필수")
      .map((d) => ({
        kind: "필수 문서",
        title: d.title,
        sub: `${d.path} · ${d.summary}`,
        href: buildDocHref(d.id, "beginner"),
      }));
  }

  const hits = [];
  for (const d of DATA.documents) {
    const hay = [d.title, d.path, d.summary, d.category, d.importance, ...(d.sections || []), d.searchText || ""]
      .join(" ")
      .toLowerCase();
    if (hay.includes(term)) {
      const matchedSection = (d.toc || []).find((t) => t.text.toLowerCase().includes(term));
      hits.push({
        kind: `문서 · ${d.importance}`,
        title: d.title,
        sub: matchedSection
          ? `섹션 일치: ${matchedSection.text} (${d.path})`
          : `${d.path} · ${d.summary}`,
        href: matchedSection
          ? buildDocHref(d.id, d.originalRestricted ? "beginner" : "original", matchedSection.id)
          : buildDocHref(d.id, "beginner"),
      });
    }
  }
  for (const f of DATA.features) {
    const hay = [f.title, f.summary, ...(f.requirements || [])].join(" ").toLowerCase();
    if (hay.includes(term)) {
      hits.push({
        kind: "담당 기능",
        title: f.title,
        sub: `${(f.requirements || []).join(", ")} · ${f.summary}`,
        href: `#/features/${f.id}`,
      });
    }
  }
  for (const g of DATA.glossary) {
    const hay = [g.term, g.en || "", g.simple, g.example || ""].join(" ").toLowerCase();
    if (hay.includes(term)) {
      hits.push({
        kind: "용어",
        title: g.en ? `${g.term} (${g.en})` : g.term,
        sub: g.simple,
        href: `#/glossary#${g.id}`,
      });
    }
  }
  return hits.slice(0, 20);
}

function renderSearchModal() {
  if (!searchOpen) return "";
  const hits = buildSearchHits(searchQuery);
  return `
    <div class="modal-backdrop" id="search-modal" role="dialog" aria-modal="true" aria-label="설계문서 통합 검색">
      <div class="modal-card">
        <div class="modal-search-row">
          ${ICONS.search}
          <input id="global-search-input" type="search" value="${esc(searchQuery)}"
            placeholder="문서 제목, FR/AC, API operationId, 테이블명, 오류 코드 검색..."
            aria-label="검색어 입력" />
          <button type="button" class="icon-btn" id="close-search-btn" aria-label="검색 닫기">${ICONS.x}</button>
        </div>
        <div class="modal-results">
          ${
            hits.length === 0
              ? `<p class="muted" style="padding:20px;text-align:center;font-size:13.5px;">일치하는 문서·기능·용어가 없습니다.</p>`
              : hits
                  .map(
                    (h) => `
                  <a class="search-hit" href="${h.href}" data-search-pick>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span class="badge">${esc(h.kind)}</span>
                      <span class="search-hit-title">${esc(h.title)}</span>
                    </div>
                    <div class="search-hit-sub">${esc(h.sub)}</div>
                  </a>`,
                  )
                  .join("")
          }
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// Header & Footer
// ============================================================
let mobileMenuOpen = false;

function renderHeader(route) {
  const nav = [
    { href: "#/cheongyak", label: "청약 입문", match: "/cheongyak" },
    { href: "#/start", label: "처음부터", match: "/start" },
    { href: "#/docs", label: "설계문서", match: "/docs" },
    { href: "#/features", label: "담당 기능", match: "/features" },
    { href: "#/visuals", label: "시각화", match: "/visuals" },
    { href: "#/glossary", label: "용어", match: "/glossary" },
  ];

  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="blog-home-link" href="${location.protocol === "file:" ? "https://1wxxk.com/" : "/"}" aria-label="1wxxk 블로그 홈" title="1wxxk 블로그 홈"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M5 12h14"/></svg><span>1wxxk</span></a>
        <a class="brand" href="#/">
          <span class="brand-mark" aria-hidden="true">MC</span>
          <span>마이청약 설계 포털</span>
          <span class="brand-sub" aria-hidden="true">${DATA.buildMode === "public" ? "공개본" : "팀용"} · ${esc(DATA.sourceHeadShort)}</span>
        </a>
        <nav class="main-nav ${mobileMenuOpen ? "is-open" : ""}" id="main-nav" aria-label="주 메뉴">
          ${nav
            .map(
              (n) =>
                `<a href="${n.href}" ${route.path.startsWith(n.match) ? 'aria-current="page"' : ""}>${n.label}</a>`,
            )
            .join("")}
        </nav>
        <div class="header-actions">
          <button type="button" class="search-trigger" id="open-search-btn" aria-label="검색">
            ${ICONS.search}
            <span class="search-label">검색</span>
            <span class="kbd" aria-hidden="true">/</span>
          </button>
          <button type="button" class="icon-btn theme-toggle" id="theme-toggle-btn" aria-label="밝은 모드와 어두운 모드 전환" title="밝은 모드와 어두운 모드 전환">
            ${ICONS.sun.replace("<svg", '<svg class="sun"').replace('width="16" height="16"', 'width="18" height="18"')}
            ${ICONS.moon.replace("<svg", '<svg class="moon"').replace('width="16" height="16"', 'width="18" height="18"')}
          </button>
          <button type="button" class="icon-btn menu-toggle" id="menu-toggle-btn"
            aria-controls="main-nav" aria-expanded="${mobileMenuOpen ? "true" : "false"}"
            aria-label="${mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}">
            ${mobileMenuOpen ? ICONS.x : ICONS.menu}
          </button>
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  const persist = isPersistent();
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <strong>마이청약 시각적 설계문서 포털</strong> · 원본 <code>${esc(DATA.sourceRef)}@${esc(DATA.sourceHeadShort)}</code> (${esc(DATA.generatedAt)}) · ${DATA.buildMode === "public" ? "공개용 빌드(개인정보·내부 링크 제외)" : "팀원용 오프라인 호환 빌드"}
          <div style="margin-top:4px;">
            이 포털은 정적 교육·참조 도구이며 실제 청약 자격을 판정하지 않습니다. 폰트: Pretendard &amp; JetBrains Mono (SIL OFL 1.1) · 코드 테마: One Dark Vivid (ISC).
          </div>
          ${
            !persist
              ? `<div style="margin-top:4px;color:var(--warn);">현재 브라우저가 로컬 저장소를 제한해 세션 내 임시 저장으로 동작 중입니다. 아래 내보내기로 학습 기록을 백업할 수 있습니다.</div>`
              : ""
          }
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn sm" id="export-progress-btn">${ICONS.download} 학습 기록 내보내기</button>
          <label class="btn sm" style="cursor:pointer;">
            ${ICONS.upload} 가져오기
            <input type="file" id="import-progress-input" accept="application/json" class="sr-only" />
          </label>
        </div>
      </div>
    </footer>
  `;
}

// ============================================================
// Views
// ============================================================
function renderHome() {
  const st = getState();
  const essentialDocs = DATA.documents.filter((d) => d.importance === "필수");
  const readEssential = essentialDocs.filter((d) => st.readDocs[d.id]).length;
  const pct = essentialDocs.length ? Math.round((readEssential / essentialDocs.length) * 100) : 0;

  return `
    <div class="wrap page-body" style="padding-top:0;">
      <section class="home-hero">
        <div class="eyebrow">KT cloud TECH UP 1팀 · 백엔드 설계문서 포털</div>
        <h1>마이청약 설계문서를<br/>그림과 업무 순서로 이해하기</h1>
        <p class="lead">
          무엇을 만드는지, 어떤 문서가 기준인지, 내 담당 기능을 시작하려면 어느 섹션을 읽어야 하는지 한곳에 정리했습니다.
          모든 설명은 실제 <code>origin/develop</code> 설계문서와 연결되어 있습니다.
        </p>
        <div class="home-meta-strip">
          <span class="progress-pill">
            <span>필수 문서 읽기 <strong>${readEssential}/${essentialDocs.length}</strong></span>
            <span class="progress-bar-mini" aria-hidden="true"><span style="width:${pct}%"></span></span>
          </span>
          <span>정본 문서 ${DATA.documents.length}건 · 첫 통합 API 7개</span>
          ${
            st.lastLocation && st.lastLocation !== "#/" && st.lastLocation.startsWith("#/")
              ? `<a class="text-link" href="${esc(st.lastLocation)}">마지막 위치 이어보기 ${ICONS.arrowRight}</a>`
              : ""
          }
        </div>
      </section>

      <section class="cg-home-entry" aria-label="청약 입문 안내">
        <div><span class="cg-kicker">처음 읽는 팀원에게</span><h2>청약이 무엇인지부터 이해하기</h2><p>청약의 종류, 신청 과정, 공고 읽는 법과 마이청약의 개발 목표를 그림과 직접 해 보는 예시로 알아봅니다.</p></div>
        <a class="btn primary" href="#/cheongyak">청약 입문서 열기</a>
      </section>
      <section aria-label="핵심 진입 경로" class="entry-grid">
        <a class="entry-card" href="#/start">
          <div class="entry-num"><span>01 · 온보딩</span><span>약 15~20분(추정)</span></div>
          <h2>처음부터 이해하기</h2>
          <p>서비스가 푸는 문제부터 서버 요청 흐름, 설계문서 관계도, 전원 필수 문서 순서까지 차근차근 따라갑니다.</p>
          <span class="entry-cta">시작 가이드 열기 ${ICONS.arrowRight}</span>
        </a>

        <a class="entry-card" href="#/docs">
          <div class="entry-num"><span>02 · 통합 뷰어</span><span>${DATA.documents.length}건 수록</span></div>
          <h2>설계문서 찾아보기</h2>
          <p>필수·업무별·심화·참고로 정리된 모든 설계문서를 초보자 모드와 원본 문서 모드로 번갈아 읽고 검색합니다.</p>
          <span class="entry-cta">문서 목록 보기 ${ICONS.arrowRight}</span>
        </a>

        <a class="entry-card" href="#/features">
          <div class="entry-num"><span>03 · 실무 착수</span><span>${DATA.features.length}개 영역</span></div>
          <h2>내 담당 기능 개발하기</h2>
          <p>공고 수집·목록 API·비회원 임시 입력·자격 분석 중 맡은 기능을 고르면 필요한 원본 섹션과 테스트 체크리스트를 연결합니다.</p>
          <span class="entry-cta">담당 기능 선택 ${ICONS.arrowRight}</span>
        </a>
      </section>

      <section class="home-section">
        <div class="section-head">
          <h2>현재 구현 상태 안내</h2>
          <a class="text-link" href="${buildDocHref("deliverables-readme", "beginner")}">산출물 전체 현황 ${ICONS.arrowRight}</a>
        </div>
        <div class="callout">
          <div class="callout-title">${ICONS.alert} 설계 문서 기준 포털 · 서비스 코드 미생성 상태</div>
          <p>
            현재 원본 저장소(<code>origin/develop@${esc(DATA.sourceHeadShort)}</code>)에는 상세 설계문서·OpenAPI 계약·공공데이터 PoC·UI 프로토타입만 존재하며,
            Spring Boot 서비스 코드와 DB 마이그레이션은 3단계 공통 기반 PR에서 생성 예정입니다.
            포털의 코드·SQL·시뮬레이션은 모두 <strong>설계 예정·가상 예시</strong>로 구분해 표기합니다.
          </p>
        </div>
      </section>

      <section class="home-section">
        <div class="section-head">
          <h2>바로 시작할 핵심 문서와 기능</h2>
          <a class="text-link" href="#/visuals">시각화 실험실 보기 ${ICONS.arrowRight}</a>
        </div>
        <div class="quick-list">
          ${DATA.features
            .slice(0, 4)
            .map(
              (f) => `
            <a class="quick-row" href="#/features/${esc(f.id)}">
              <div>
                <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
                  <span class="badge role">${esc(f.stage)}</span>
                  ${(f.requirements || []).slice(0, 3).map((r) => `<span class="badge">${esc(r)}</span>`).join("")}
                </div>
                <h3>${esc(f.title)}</h3>
                <p>${esc(f.summary)}</p>
              </div>
              <span class="muted">${ICONS.arrowRight}</span>
            </a>`,
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderStart() {
  const st = getState();
  const essential = DATA.documents.filter((d) => d.importance === "필수");
  return `
    <div class="wrap-narrow page-body">
      <div class="eyebrow">01 · 처음부터 이해하기</div>
      <h1 style="margin-top:8px;">마이청약 한눈에 이해하기</h1>
      <p class="muted" style="margin-top:10px;">
        청약이나 백엔드 설계문서가 처음이어도 괜찮습니다. 아래 4단계를 순서대로 보면 프로젝트 전체 그림과 필수 문서 읽는 순서가 잡힙니다.
      </p>

      <div class="step-cards">
        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 1 · 무엇을 만드나요?</span>
            <a class="text-link" href="${buildDocHref("service-plan", "beginner")}">01 서비스 기획서 ${ICONS.arrowRight}</a>
          </div>
          <h2 style="font-size:17px;">청약 초보자의 “내가 넣을 수 있나?”를 근거와 함께 설명하는 백엔드</h2>
          <p style="margin-top:8px;font-size:14.5px;">
            여러 사이트에 흩어진 <strong>서울·경기 청약 공고</strong>, <strong>자격 조건과 이유</strong>, <strong>필요 자금</strong>, <strong>도보 10분 생활환경</strong>, <strong>일정</strong>을 한 흐름으로 연결합니다.
            단, 실제 신청·대출 심사는 공식 기관으로 안내하며 우리 서비스는 <strong>설명 가능한 사전 점검</strong>을 맡습니다.
          </p>
          <p class="muted" style="margin-top:8px;font-size:13.5px;">
            <strong>첫 통합 범위(C안, 중간 발표 우선):</strong> 서울·경기 APT 공고 목록·상세 → 비회원 임시 입력 → 민영 일반공급 조건(성년·신청 지역·해당지역 우선·선택 주택형 통장) 및 접수 경로 안내.
          </p>
        </section>

        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 2 · 서버는 어떻게 움직이나요?</span>
            <a class="text-link" href="${buildDocHref("architecture", "beginner")}">05 아키텍처 ${ICONS.arrowRight}</a>
          </div>
          <h2 style="font-size:17px;">하나의 Spring Boot 서버 안에 업무별 도메인을 깔끔하게 분리</h2>
          <p style="margin-top:8px;font-size:14.5px;">
            <strong>도메인별 계층형 모놀리스</strong>(Java 21 · Spring Boot 4.1.3 · PostgreSQL + PostGIS) 구조입니다.
            공고는 스케줄러가 청약홈 API에서 미리 수집해 DB에 저장해 두고, 사용자 요청이 오면 <code>Controller → Service → Repository</code> 순서로 처리합니다.
            다른 도메인의 Repository를 직접 부르지 않고 합의된 Service 조회 계약만 호출합니다.
          </p>
        </section>

        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 3 · 설계문서는 서로 어떻게 연결되나요?</span>
            <a class="text-link" href="#/visuals">전체 시각화 보기 ${ICONS.arrowRight}</a>
          </div>
          <p style="margin-top:4px;font-size:14px;" class="muted">
            같은 주제가 여러 문서에 나오면 기준 문서(원본)가 정해져 있습니다. 아래 노드를 클릭해 역할을 확인하세요.
          </p>
          <div data-mount-visual="doc-graph"></div>
        </section>

        <section class="step-card">
          <div class="step-card-head">
            <span class="step-tag">STEP 4 · 전원 필수 문서 읽기 순서</span>
            <span class="badge">예상 시간은 추정치</span>
          </div>
          <p style="margin-top:4px;font-size:14px;" class="muted">
            처음부터 끝까지 다 외울 필요는 없습니다. 아래 필수 문서를 초보자 모드로 먼저 훑고, 내 담당 기능으로 넘어가세요.
          </p>
          <div class="doc-table-list" style="margin-top:14px;">
            ${essential
              .map(
                (d, idx) => `
              <a class="doc-row" href="${buildDocHref(d.id, "beginner")}">
                <div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <span class="mono muted" style="font-size:12px;">0${idx + 1}</span>
                    <span class="badge essential">필수</span>
                    <span class="badge">${esc(d.category)}</span>
                    ${st.readDocs[d.id] ? `<span class="badge ok">읽음</span>` : ""}
                  </div>
                  <h3>${esc(d.title)}</h3>
                  <p>${esc(d.summary)}</p>
                </div>
                <div class="muted" style="font-size:12.5px;white-space:nowrap;">약 ${d.estimatedMinutes}분(추정)</div>
              </a>`,
              )
              .join("")}
          </div>
        </section>
      </div>
    </div>
  `;
}

let catalogImp = "전체";
let catalogCat = "전체";
let catalogQuery = "";

function renderCatalog() {
  const st = getState();
  const imps = ["전체", "필수", "업무별", "심화", "참고"];
  const cats = ["전체", ...Array.from(new Set(DATA.documents.map((d) => d.category)))];

  const filtered = DATA.documents.filter((d) => {
    if (catalogImp !== "전체" && d.importance !== catalogImp) return false;
    if (catalogCat !== "전체" && d.category !== catalogCat) return false;
    if (catalogQuery.trim()) {
      const q = catalogQuery.trim().toLowerCase();
      const hay = `${d.title} ${d.path} ${d.summary} ${d.category} ${(d.sections || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `
    <div class="wrap page-body">
      <div class="eyebrow">02 · 설계문서 찾아보기</div>
      <h1 style="margin-top:8px;">전체 설계문서 인벤토리 (${DATA.documents.length}건)</h1>
      <p class="muted" style="margin-top:8px;">
        모든 경로는 단일 문서 ID로 연결됩니다. 중요도(필수·업무별·심화·참고)와 종류로 좁히거나 제목·키워드로 검색하세요.
      </p>

      <div class="filter-bar">
        ${imps
          .map(
            (i) =>
              `<button type="button" class="chip" data-filter-imp="${esc(i)}" aria-pressed="${catalogImp === i}">${esc(i)}</button>`,
          )
          .join("")}
        <select id="catalog-cat-select" aria-label="문서 종류 필터" class="btn sm" style="min-height:34px;">
          ${cats.map((c) => `<option value="${esc(c)}" ${catalogCat === c ? "selected" : ""}>종류: ${esc(c)}</option>`).join("")}
        </select>
        <input type="search" id="catalog-search-input" class="input-search" value="${esc(catalogQuery)}"
          placeholder="문서 제목, 경로, 섹션 키워드 검색..." aria-label="문서 목록 검색" />
      </div>

      <div class="doc-table-list">
        ${
          filtered.length === 0
            ? `<p class="muted" style="padding:32px 0;text-align:center;">조건에 맞는 문서가 없습니다.</p>`
            : filtered
                .map(
                  (d) => `
                <a class="doc-row" href="${buildDocHref(d.id, "beginner")}">
                  <div>
                    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                      <span class="badge ${importanceBadgeClass(d.importance)}">${esc(d.importance)}</span>
                      <span class="badge">${esc(d.category)}</span>
                      <span class="badge">${esc(d.status)}</span>
                      ${d.stale ? `<span class="badge danger">원본 변경됨</span>` : ""}
                      ${d.originalRestricted ? `<span class="badge warn">원본 공개 제한</span>` : ""}
                      ${st.readDocs[d.id] ? `<span class="badge ok">읽기 완료</span>` : ""}
                    </div>
                    <h2 style="font-size:16px;margin:5px 0 4px;">${esc(d.title)}</h2>
                    <p>${esc(d.summary)}</p>
                    <div class="mono muted" style="font-size:11.5px;margin-top:6px;">
                      ${esc(d.path)} · 대상: ${esc(d.audience)} · 약 ${d.estimatedMinutes}분(추정)
                    </div>
                  </div>
                  <span class="muted">${ICONS.arrowRight}</span>
                </a>`,
                )
                .join("")
        }
      </div>
    </div>
  `;
}

function renderSidebar(currentDocId) {
  const st = getState();
  const groups = ["필수", "업무별", "심화", "참고"];
  return `
    <aside class="doc-sidebar" aria-label="문서 목록 사이드바">
      ${groups
        .map((g) => {
          const docs = DATA.documents.filter((d) => d.importance === g);
          if (!docs.length) return "";
          return `
            <div class="sidebar-group">
              <div class="sidebar-label">${esc(g)} (${docs.length})</div>
              ${docs
                .map(
                  (d) => `
                <a class="sidebar-link" href="${buildDocHref(d.id, "beginner")}"
                  ${d.id === currentDocId ? 'aria-current="page"' : ""}>
                  <span>${esc(d.shortTitle || d.title)}</span>
                  ${st.readDocs[d.id] ? `<span class="read-dot" title="읽기 완료" aria-label="읽기 완료"></span>` : ""}
                </a>`,
                )
                .join("")}
            </div>`;
        })
        .join("")}
    </aside>
  `;
}

let disconnectDocToc = null;
function connectDocToc(route) {
  const list = document.querySelector(".doc-toc-list");
  const article = document.getElementById("original-prose") || document.querySelector('.doc-main .plain-prose');
  if (!list || !article) return;
  const links = Array.from(document.querySelectorAll("[data-toc-target]"));
  const targets = Array.from(list.querySelectorAll("[data-toc-target]")).flatMap(link => {
    const id = link.dataset.tocTarget;
    const element = document.getElementById(id);
    return element ? [{ id, element, link }] : [];
  });
  let frame = 0, timer = 0, active = null, selected = route.anchor, settledY = null;
  function revealActive() {
    const link = targets.find(t => t.id === active)?.link;
    if (!link || !list.clientHeight) return;
    const bounds = list.getBoundingClientRect(), item = link.getBoundingClientRect();
    if (item.top < bounds.top) list.scrollTop += item.top - bounds.top;
    else if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom;
  }
  function setActive(id) {
    active = id;
    links.forEach(link => {
      if (link.dataset.tocTarget === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    revealActive();
  }
  function update() {
    frame = 0;
    if (selected && settledY !== null && settledY !== window.scrollY) selected = null;
    if (selected) return;
    const root = document.documentElement;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop);
    const readingLine = (Number.isFinite(padding) ? padding : 100) + 28;
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    let next = targets[0]?.id ?? null;
    if (atEnd) next = targets.at(-1)?.id ?? null;
    else for (const target of targets) {
      if (target.element.getBoundingClientRect().top > readingLine) break;
      next = target.id;
    }
    if (next !== active) setActive(next);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  function settle() { clearTimeout(timer); timer = setTimeout(() => { if (selected) settledY = window.scrollY; }, 180); }
  function onScroll() { if (selected && settledY === null) settle(); schedule(); }
  function clearSelection(event) {
    if (event.target instanceof Element && event.target.closest(".doc-toc, .doc-mobile-toc")) return;
    selected = null; clearTimeout(timer); schedule();
  }
  function onKey(event) {
    if (!["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key)) return;
    if (event.target instanceof Element && event.target.closest("input,textarea,select,button,summary,[contenteditable]")) return;
    clearSelection(event);
  }
  function onClick(event) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.currentTarget;
    const target = targets.find(t => t.id === link.dataset.tocTarget);
    if (!target) return;
    const href = link.getAttribute("href");
    try { if (window.location.hash !== href) history.pushState(null, "", href); } catch (_) { return; }
    event.preventDefault();
    updateState(s => ({ ...s, lastLocation: href }));
    selected = target.id; settledY = null; setActive(selected);
    target.element.scrollIntoView({ behavior: "auto", block: "start" });
    settle();
  }
  links.forEach(link => link.addEventListener("click", onClick));
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("wheel", clearSelection, { passive: true });
  window.addEventListener("touchstart", clearSelection, { passive: true });
  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", schedule);
  const observer = new ResizeObserver(() => { schedule(); revealActive(); });
  observer.observe(article); observer.observe(list);
  if (selected && targets.some(t => t.id === selected)) { setActive(selected); settle(); }
  else { selected = null; schedule(); }
  return () => {
    links.forEach(link => link.removeEventListener("click", onClick));
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("wheel", clearSelection);
    window.removeEventListener("touchstart", clearSelection);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", schedule);
    observer.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer);
  };
}

function renderDocDetail(docId, tab, anchor) {
  const doc = getDocById(docId);
  if (!doc) {
    return `<div class="wrap-narrow page-body"><h1>문서를 찾을 수 없습니다</h1><p class="muted" style="margin-top:10px;">문서 ID <code>${esc(docId)}</code>가 인벤토리에 없습니다.</p><p style="margin-top:16px;"><a class="btn" href="#/docs">문서 목록으로 돌아가기</a></p></div>`;
  }

  const st = getState();
  const isRead = Boolean(st.readDocs[doc.id]);
  const isOriginal = tab === "original";
  const activeToc = doc.originalRestricted ? (isOriginal ? [] : doc.guideSections || []) : doc.toc || [];
  const hasToc = activeToc.length > 0;
  const g = doc.guide;

  const relatedDocs = (doc.prerequisites || [])
    .map((id) => getDocById(id))
    .filter(Boolean);

  return `
    <div class="doc-shell ${st.sidebarCollapsed ? "sidebar-collapsed" : ""} ${hasToc ? "" : "no-toc"}">
      ${renderSidebar(doc.id)}
      <article class="doc-main">
        <div class="doc-toolbar">
          <nav class="breadcrumb" aria-label="현재 위치">
            <a href="#/">홈</a> <span>/</span>
            <a href="#/docs">설계문서</a> <span>/</span>
            <span>${esc(doc.category)}</span>
          </nav>
          <button type="button" class="btn sm ghost" id="toggle-sidebar-btn">
            ${ICONS.panel} <span>${st.sidebarCollapsed ? "목록 펼치기" : "목록 접기"}</span>
          </button>
        </div>

        <header class="doc-header">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span class="badge ${importanceBadgeClass(doc.importance)}">${esc(doc.importance)}</span>
            <span class="badge">${esc(doc.category)}</span>
            <span class="badge">${esc(doc.status)}</span>
            ${doc.stale ? `<span class="badge danger">원본 변경됨 — 설명 재검토 필요</span>` : `<span class="badge ok">${isOriginal?"원본 해시 일치":"기준 문서 확인 완료"}</span>`}
          </div>
          <h1>${esc(isOriginal?doc.title:easyText(doc.title))}</h1>
          <p class="doc-summary">${esc(isOriginal?doc.summary:easyText(doc.summary))}</p>
          <div class="doc-meta-grid">
            <span class="doc-meta-item"><strong>읽는 대상</strong>${esc(doc.audience)}</span>
            <span class="doc-meta-item"><strong>읽는 시점</strong>${esc(doc.readingWhen)}</span>
            <span class="doc-meta-item"><strong>예상 시간</strong>약 ${doc.estimatedMinutes}분 (추정)</span>
            ${isOriginal ? `<span class="doc-meta-item"><strong>원본 경로</strong><code>${esc(doc.path)}</code></span><span class="doc-meta-item"><strong>기준 버전</strong><code>${esc(doc.provenance.shortCommit)} · sha256:${esc(doc.provenance.sha256.slice(0, 8))}</code></span>` : ""}
          </div>
          ${
            relatedDocs.length
              ? `<div style="margin-top:12px;font-size:13px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                  <span class="muted">함께 읽으면 좋은 문서:</span>
                  ${relatedDocs.map((r) => `<a class="id-chip" href="${buildDocHref(r.id, "beginner")}">${esc(r.shortTitle || r.title)}</a>`).join("")}
                </div>`
              : ""
          }
        </header>

        ${
          doc.conflicts && doc.conflicts.length
            ? `<div class="callout warn">
                <div class="callout-title">${ICONS.alert} 아직 결정되지 않았거나 문서끼리 다른 내용</div>
                ${doc.conflicts.map((c) => `<p>• ${esc(isOriginal?c:easyText(c))}</p>`).join("")}
              </div>`
            : ""
        }

        <div class="mode-tabs">
          <div class="tablist" role="tablist" aria-label="문서 열람 모드">
            <button type="button" class="tab-btn" role="tab" id="tab-beginner"
              aria-selected="${!isOriginal}" data-switch-tab="beginner">
              ${ICONS.book} 초보자 모드
            </button>
            <button type="button" class="tab-btn" role="tab" id="tab-original"
              aria-selected="${isOriginal}" data-switch-tab="original">
              ${ICONS.fileText} 원본 문서 모드
            </button>
          </div>
          <button type="button" class="btn sm ${isRead ? "primary" : ""}" id="toggle-read-btn" aria-pressed="${isRead}">
            ${ICONS.check} <span>${isRead ? "읽기 완료됨" : "읽기 완료 표시"}</span>
          </button>
        </div>

        <div role="tabpanel" aria-labelledby="${isOriginal ? "tab-original" : "tab-beginner"}">
          ${isOriginal ? renderOriginalPanel(doc) : renderBeginnerPanel(doc, g, st)}
        </div>
      </article>

      ${
        hasToc
          ? `<aside class="doc-toc" aria-label="문서 목차">
              <div class="toc-title">${isOriginal ? "원본 목차" : "해설 목차"}</div>
              <ul class="toc-list doc-toc-list">
                ${activeToc
                  .map(
                    (t) =>
                      `<li class="level-${t.level}"><a data-toc-target="${esc(t.id)}" href="${buildDocHref(doc.id, isOriginal ? "original" : "beginner", t.id)}" class="${anchor === t.id ? "active" : ""}">${esc(isOriginal?t.text:easyHeading(doc,t))}</a></li>`,
                  )
                  .join("")}
              </ul>
            </aside>`
          : ""
      }
    </div>
  `;
}

function learningParagraph(body) {
  return '<div class="section-explanation"><p>'+linkGlossaryTerms(body)+'</p></div>';
}
function learningTable(headings, rows) {
  if(!rows.length) return "";
  return '<div class="table-wrap"><table><thead><tr>'+headings.map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
}
function apiBodyText(items) {
  return items.map(x=>x.media+" · "+x.schema+(x.description?" · "+x.description:"")).join(" / ");
}
function renderApiStudy(op) {
  const loc={query:"주소 뒤 검색 조건",path:"주소 경로의 값",header:"HTTP 헤더",cookie:"쿠키"};
  return learningParagraph(op.body)+'<div class="api-study"><h4>① 요청: 무엇을 보내나요?</h4><p><code>'+esc(op.method+" "+op.path)+'</code> · 인증: '+esc(op.security.join(" 또는 ")||"별도 인증 없음")+'</p>'+
    (op.parameters.length?learningTable(["이름","위치","필수","형식·제약","설명"],op.parameters.map(p=>[p.name,loc[p.where]||p.where,p.required?"필수":"선택",p.schema,p.description])):'<p>별도로 정의된 URL·헤더 매개변수가 없습니다.</p>')+
    (op.request.length?'<p><strong>요청 본문 ('+(op.bodyRequired?"필수":"선택")+'):</strong> '+esc(apiBodyText(op.request))+'</p>':'<p>정의된 요청 본문이 없습니다.</p>')+
    '<h4>② 응답: 무엇이 돌아오나요?</h4>'+learningTable(["HTTP 상태","뜻","응답 본문·스키마","응답 헤더"],op.responses.map(r=>[r.code,r.description,apiBodyText(r.body)||"본문 정의 없음",r.headers.map(h=>h.name+(h.description?" — "+h.description:"")).join(" / ")]))+
    op.responses.flatMap(r=>r.body.filter(x=>x.example).map(x=>'<details class="fold"><summary>'+esc(r.code)+' 응답 예시 (원본 계약)</summary><div class="fold-body"><pre>'+esc(x.example)+'</pre></div></details>')).join("")+
    '<p class="muted">필드 형식은 아래 스키마 정의와 전체 원본 계약에서 확인할 수 있습니다.</p></div>';
}
function renderSchemaStudy(schemas) {
  return learningParagraph("스키마는 요청과 응답에 담길 JSON 데이터의 약속입니다. 필드는 값의 이름, 필수는 반드시 있어야 하는 값, nullable은 null 허용 여부, enum은 허용 값 목록입니다. 선택 필드와 null은 서로 다르므로 실제 정의를 확인합니다.")+
    schemas.map(s=>'<details class="fold"><summary><code>'+esc(s.name)+'</code> · '+esc(s.schema)+'</summary><div class="fold-body">'+(s.description?'<p>'+esc(s.description)+'</p>':'')+
      (s.combinations.length?'<p>결합 형식: '+esc(s.combinations.join(" / "))+'</p>':'')+
      learningTable(["필드","필수 여부","형식·제약","설명"],s.properties.map(p=>[p.field,p.required?"필수":"선택",p.schema,p.description]))+'</div></details>').join("");
}
function renderAnnotatedDocument(doc) {
  const sections=doc.guideSections||[];
  if(doc.originalRestricted) return '<div class="prose annotated-prose">'+sections.map(s=>'<h'+s.level+' id="'+esc(s.id)+'">'+esc(s.text)+'</h'+s.level+'>'+learningParagraph(s.body)).join("")+'</div>';
  const tpl=document.createElement("template");
  tpl.innerHTML=doc.originalHtml||"";
  const notes=new Map(sections.map(s=>[s.id,s.body]));
  tpl.content.querySelectorAll("h1").forEach(h=>h.remove());
  tpl.content.querySelectorAll("h2[id],h3[id],section.api-op[id]").forEach(el=>{
    const op=doc.apiLearning?.ops?.[el.id],note=notes.get(el.id);
    let html="";
    if(op){const head=el.querySelector(".api-op-head");if(head)head.insertAdjacentHTML("afterend",renderApiStudy(op));return;}
    if(el.id==="openapi-schemas"&&doc.apiLearning)html=renderSchemaStudy(doc.apiLearning.schemas);
    else if(el.id==="raw-openapi-yaml")html=learningParagraph("여기에는 계약의 전체 YAML이 남아 있습니다. 위에서 이해한 요청·응답을 실제 명세와 대조할 때 사용합니다.");
    else if(note)html=learningParagraph(note);
    if(html)el.insertAdjacentHTML("afterend",html);
  });
  tpl.content.querySelectorAll(".heading-anchor").forEach(a=>a.setAttribute("href",a.getAttribute("href").replace("?tab=original","")));
  return '<div class="prose annotated-prose">'+tpl.innerHTML+'</div>';
}
// Plain-language reading. Source and code identifiers remain intact in original mode.
const EASY_SHORT = {
  "첫 통합":"첫 기능 연결", "MVP":"핵심 기능", "전체 MVP":"전체 기능 목표",
  "API":"서버 요청 통로", "API 계약":"서버 요청과 결과의 약속",
  "외부 API":"외부 서버 요청", "API 응답":"서버 결과", "API 요청":"서버 요청",
  "HTTP":"서버 통신", "DB":"저장소", "데이터베이스":"정보 저장소",
  "Controller":"요청 접수 코드", "Service":"판단·계산 코드", "Repository":"정보 읽기·쓰기 코드",
  "Entity":"저장소와 연결된 정보 객체", "Domain":"핵심 정보와 규칙", "DTO":"전달용 정보 상자",
  "트랜잭션":"한꺼번에 저장하는 작업", "스케줄러":"자동 실행 코드", "해시":"비교용 변환값",
  "스키마":"정보의 형식과 규칙", "쿼리":"저장소 명령", "인덱스":"빠른 검색용 찾아보기",
  "PK":"고유 번호", "FK":"다른 표를 가리키는 번호", "UQ":"중복 방지 규칙",
  "원천":"제공기관", "원천 키":"제공기관 고유 번호", "정규화":"형식을 통일하는 작업",
  "쿠키":"브라우저 보관값", "토큰":"구별값 또는 증명값",
  "null":"값 없음", "ID":"고유 번호", "인증":"본인 확인", "인가":"권한 확인",
  "테이블":"정보 표", "필드":"항목", "패키지":"코드 폴더",
  "Git":"코드 변경 기록 도구", "PR":"코드 합치기 요청", "브랜치":"작업용 코드 갈래",
  "민영 일반공급":"민간주택 일반 신청 물량", "일반공급":"일반 신청 물량",
  "특별공급":"특정 대상 신청 물량", "생애최초":"처음 집을 사는 사람 대상 공급",
  "청약":"청약", "열":"열", "계층":"역할별 구조", "직선거리":"직선거리",
  "Access/Refresh":"요청용·재발급용 로그인 증명값", "호출":"요청",
  "미입력":"아직 답하지 않음", "미확인":"확인되지 않음", "미검증":"아직 확인하지 않음",
  "유효":"사용할 수 있는", "만료":"사용 기한 종료", "폐기":"삭제", "파기":"삭제",
  "상위":"위 단계", "하위":"아래 단계", "연동":"연결", "종합 판정":"전체 판단",
  "추적":"변경을 확인", "경계":"조건이 바뀌는 지점", "대체":"대신 사용",
  "가상 표본":"실제와 비슷하게 만든 예시", "승인된 표본":"팀에서 사용해도 된다고 정한 예시",
  "서버 측":"서버 쪽", "클라이언트":"화면이나 요청을 보내는 프로그램",
  "식별":"구별", "누락":"빠짐", "불변":"변경하지 않는",
  "전체 원본 YAML 원문":"개발할 때 쓰는 정확한 설정 문서",
  "컴포넌트":"구성 요소", "스키마 정의":"데이터 항목 설명",
  "인수 테스트":"정해 둔 완료 기준을 통과하는지 확인하는 검사",
  "P0":"필수 목표", "P1":"여유가 있을 때 추가", "P2":"후순위",
  "FR":"기능 번호", "AC":"완료 확인 번호", "NFR":"품질 기준 번호",
  "501 Not Implemented":"501(아직 만들지 않은 기능)", "404 Not Found":"404(찾을 수 없음)",
  "200 OK":"200(정상 처리)", "201 Created":"201(새로 저장함)", "204 No Content":"204(처리 완료, 돌려줄 내용 없음)",
  "SEOUL":"서울", "GYEONGGI":"경기",
  "POST":"보내기", "GET":"읽기", "PUT":"전체 바꾸기", "PATCH":"일부 바꾸기", "DELETE":"지우기",
  "ANNOUNCEMENT":"공고 정보 표", "NOTICE_COMPLEX":"공고에 속한 단지 정보 표",
  "HOUSING_MODEL":"집 종류 정보 표", "ANNOUNCEMENT_SUPPLY":"공고의 신청 물량 유형 정보 표",
  "HOUSING_MODEL_SUPPLY":"집 종류별 신청 물량 수 정보 표",
  "ANNOUNCEMENT_SCHEDULE":"공고 일정 정보 표", "GUEST_DRAFT":"비회원 임시 답변 정보 표",
  "MEMBER":"회원 정보 표", "PROFILE":"회원 청약 정보 표", "PREFERENCE":"선호 조건 정보 표",
  "INTEREST":"관심 공고 정보 표", "NOTIFICATION":"알림 정보 표",
  "announcementId":"공고 번호", "supplyId":"신청 물량 유형 번호", "housingModelId":"집 종류 번호",
  "announcementRevision":"공고 변경 번호", "sourceStatus":"제공기관 확인 상태",
  "missingFields":"빠진 항목과 이유", "housingClassification":"민간·국민주택 구분",
  "supplyTypes":"신청 물량 유형 목록", "supplyQuantities":"유형별 공급 수량",
  "referenceDate":"판단에 사용하는 기준 날짜", "officialUrl":"공식 공고 웹 주소",
  "lawRuleSetKey":"적용한 법령 규칙의 구별 이름", "noticeRuleSetKey":"적용한 공고 규칙의 구별 이름",
  "receiptRouteScheduleIds":"신청 가능한 후보 일정 번호 목록",
  "priorityGroup":"지역 우선 신청 구분", "rankGroup":"신청 순위 구분",
  "conditionCode":"조건을 구별하는 이름", "unknownCause":"확인할 수 없는 이유",
  "evidenceUrl":"근거 자료의 웹 주소", "birthDate":"생년월일",
  "subscriptionAccount":"청약통장 정보", "firstTimeBuyer":"처음 집을 사는 사람의 정보",
  "continuousSince":"계속 거주를 시작한 날짜", "overseasStayExceeded":"해외 체류 허용 기간 초과 여부",
  "expiresAt":"사용 기한이 끝나는 시각", "expires_at":"사용 기한이 끝나는 시각",
  "created_at":"처음 저장한 시각", "updated_at":"내용이 변경된 시각", "last_seen_at":"마지막으로 정상 수신한 시각",
  "token_hash":"브라우저 구별값의 비교용 변환값", "notice_fingerprint":"공고 내용 변경 확인값",
  "house_manage_no":"주택관리번호", "notice_no":"공고번호", "model_no":"집 종류 번호",
  "announcement_id":"공고 번호", "supply_id":"신청 물량 유형 번호",
  "housing_model_id":"집 종류 번호", "notice_complex_id":"공고 내 단지 번호",
  "household_count":"공급 세대 수", "special_household_total":"특별 신청 물량 총계",
  "exclusive_area_m2":"전용면적(제곱미터)", "top_price_won":"최고 분양가(원)",
  "starts_on":"시작 날짜", "ends_on":"종료 날짜", "event_key":"일정 구별값",
  "listAnnouncements":"공고 목록 조회", "getAnnouncement":"공고 상세 조회",
  "createGuestDraft":"비회원 답변 처음 저장", "getGuestDraft":"비회원 답변 다시 읽기",
  "replaceGuestDraft":"비회원 답변 전체 수정", "deleteGuestDraft":"비회원 답변 삭제",
  "analyzeGuestEligibility":"비회원 청약 조건 확인",
  "ResourceId":"정보 고유 번호", "FirstAnnouncementDetail":"공고 상세 결과",
  "AnnouncementPage":"여러 페이지로 나눈 공고 목록", "FirstGuestAnswers":"비회원 답변 정보",
  "FirstGuestDraft":"저장된 비회원 답변과 사용 기한", "FirstEligibilityResult":"첫 단계 청약 조건 확인 결과",
  "FirstIntegrationError":"첫 단계 오류 결과", "FirstBadRequest":"잘못된 요청 결과",
  "FirstGuestDraftNotFound":"비회원 답변 없음 결과", "FirstNotFound":"정보 없음 결과",
  "FirstInvalidOrigin":"허용되지 않은 사이트 요청 결과", "FirstTooManyRequests":"요청량 초과 결과",
  "NoStore":"결과 저장 금지 설정", "guestDraft":"비회원 답변 접근용 브라우저 값",
  "application/json":"이름과 값으로 묶은 데이터", "required":"반드시 있어야 함", "nullable":"값 없음 허용",
  "integer":"정수", "boolean":"참 또는 거짓", "array":"여러 값의 목록", "object":"항목과 값의 묶음",
  "number":"숫자", "string":"글자 형태", "enum":"정해진 선택지", "format":"형식",
  "minimum":"최소값", "maximum":"최대값", "pattern":"문자 형식 규칙",
  "additionalProperties":"정해진 것 외 항목 허용", "default":"생략했을 때 사용하는 값"
};
const EASY = {...(DATA.easyTerms||{}), ...EASY_SHORT};
function easyRegexEscape(s) { return s.replace(/[.*+?^$(){}|[\]\\]/g,"\\$&"); }
const EASY_PATTERN = new RegExp(Object.keys(EASY).filter(k=>EASY[k]!==k).sort((a,b)=>b.length-a.length)
  .map(k=>{const e=easyRegexEscape(k);return (/[A-Za-z0-9_]$/.test(k)?e+"(?![A-Za-z0-9_])":e).replace(/^/,/^[A-Za-z0-9_]/.test(k)?"(?<![A-Za-z0-9_])":"");}).join("|"),"g");
function easyText(value) {
  return String(value??"").replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/gi,(_,label)=>label)
    .replace(EASY_PATTERN,m=>EASY[m]||m)
    .replace(/구조를 정의합니다/g,"어떤 구조로 만들지 정합니다")
    .replace(/기준으로 검증합니다/g,"기준에 맞는지 확인합니다")
    .replace(/여부를 검증/g,"맞는지 확인")
    .replace(/보류합니다/g,"지금은 판단하지 않습니다")
    .replace(/별도 검토/g,"따로 확인 후 결정")
    .replace(/임의로/g,"마음대로")
    .replace(/상기/g,"위의")
    .replace(/후속 범위/g,"나중에 만들 범위")
    .replace(/후속 기능/g,"나중에 만들 기능")
    .replace(/후속 통합/g,"나중에 연결하는 단계")
    .replace(/해당되는 경우/g,"그 조건에 맞는 경우");
}
const PARTS={id:"번호",key:"구별값",name:"이름",title:"제목",type:"종류",status:"상태",code:"코드값",date:"날짜",time:"시각",at:"시각",on:"날짜",from:"시작",to:"끝",url:"웹 주소",link:"연결 주소",count:"개수",total:"총합",amount:"금액",price:"가격",won:"원",area:"지역·면적",region:"지역",size:"크기",page:"페이지",number:"번호",no:"번호",house:"주택",housing:"주택",model:"집 종류",supply:"신청 물량",announcement:"공고",notice:"공고",draft:"임시 답변",guest:"비회원",member:"회원",profile:"회원 정보",account:"계정",eligibility:"자격 확인",rank:"순위",priority:"우선 순서",score:"점수",check:"확인 항목",checks:"확인 항목 목록",reason:"이유",source:"제공기관",official:"공식",evidence:"근거",reference:"기준",law:"법령",rule:"규칙",set:"묶음",revision:"변경 번호",fingerprint:"내용 변경 확인값",birth:"출생",residence:"거주 정보",current:"현재",continuous:"계속",since:"시작 날짜",subscription:"청약통장",first:"첫 단계",created:"처음 저장",updated:"수정",expires:"사용 기한 종료",last:"마지막",seen:"수신",missing:"빠짐",field:"항목",fields:"항목 목록",schedule:"일정",receipt:"접수",route:"경로",start:"시작",end:"종료",household:"세대",quantity:"수량",quantities:"수량 목록",complex:"단지",exclusive:"전용",classification:"분류",email:"이메일",password:"비밀번호",notification:"알림",preference:"선호",favorite:"즐겨찾기",interest:"관심",location:"위치",neighborhood:"주변 환경",finance:"자금",matching:"맞춤 검색",auth:"로그인",integration:"외부 연결",error:"오류",response:"결과",request:"요청",result:"결과",list:"목록",get:"읽기",create:"새로 저장",replace:"전체 수정",delete:"삭제",update:"수정",analyze:"분석",search:"검색",save:"저장",service:"판단·계산 코드",controller:"요청 접수 코드",repository:"저장소 코드",test:"검사",token:"증명값",hash:"비교용 변환값",access:"접근",refresh:"재발급",enabled:"사용 여부",read:"읽음",distance:"거리",duration:"걸리는 시간",latitude:"위도",longitude:"경도",address:"주소",max:"최대",min:"최소",limit:"제한",offset:"시작 위치",sort:"정렬",order:"순서",asc:"작은 값부터",desc:"큰 값부터",default:"기본값",required:"필수",local:"내 컴퓨터",shared:"공용",dev:"개발용",yes:"예",no:"아니오",unknown:"확인 안 됨",active:"정상",canceled:"취소",confirmed:"확인됨",general:"일반",special:"특별",private:"민간",national:"국민",firsttime:"처음 집을 사는 사람",buyer:"구매자",body:"요청 내용",header:"부가 정보",cookie:"브라우저 보관값",origin:"요청 출처 주소",path:"주소 경로",query:"검색 조건",true:"참",false:"거짓",null:"값 없음"};
function identifierLabel(raw) {
  const value=String(raw??"").trim();
  if(!value)return "";
  if(EASY[value])return EASY[value];
  if(/^[0-9.,%㎡+-]+$/.test(value))return value;
  if(/[\uAC00-\uD7A3]/.test(value)&&!/^[A-Za-z0-9_]+$/.test(value))return easyText(value);
  if(/^https?:\/\//.test(value))return "웹 주소 확인";
  if(/^(?:\/|\.\/|\.\\|git |python |node |gradle|docker |Set-Location|Copy-Item)/i.test(value)||/[\\\/]/.test(value))return "실제 주소 또는 실행 방법 확인";
  if(/^[A-Za-z][A-Za-z0-9_-]*$/.test(value)){
    const parts=value.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/([A-Z])([A-Z][a-z])/g,"$1 $2").split(/[_\s-]+/);
    if(parts.every(p=>PARTS[p.toLowerCase()]))return parts.map(p=>PARTS[p.toLowerCase()]).join(" ");
  }
  return "개발할 때 쓰는 이름 확인";
}
function exactButton(value,label) {
  const shown=label||identifierLabel(value);
  if(shown===String(value))return esc(shown);
  return '<button type="button" class="easy-exact" data-easy-exact="'+esc(value)+'" data-easy-label="'+esc(shown)+'" aria-expanded="false" title="누르면 실제 이름을 확인할 수 있습니다">'+esc(shown)+'</button>';
}
function foldExact(title,html) {
  return '<details class="fold easy-reference"><summary>'+esc(title)+'</summary><div class="fold-body">'+html+'</div></details>';
}
function plainParagraphs(value) {
  const paragraphs=Array.isArray(value)?value:String(value??"").split(/\n+/);
  return paragraphs.filter(Boolean).map(p=>'<p>'+esc(easyText(p))+'</p>').join("");
}
function authoredParagraphs(value) {
  return (Array.isArray(value)?value:[value]).filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join("");
}
function plainNote(value) {
  return '<div class="section-explanation">'+plainParagraphs(value)+'</div>';
}
function easyHeading(doc,t) {
  if(doc.apiLearning){
    const op=doc.apiLearning.ops?.[t.id];
    if(op)return easyText(op.summary||identifierLabel(t.id.slice(3)));
    if(t.id==="openapi-schemas")return "주고받는 정보의 항목과 규칙";
    if(t.id==="raw-openapi-yaml")return "개발할 때 참고하는 정확한 문서";
  }
  return easyText(t.text);
}
function plainSchemaLabel(schema) {
  const [name,...rest]=String(schema||"").split(" · ");
  return identifierLabel(name)+(rest.length?" · "+easyText(rest.join(" · ")):"");
}
function plainTable(headings,rows) {
  if(!rows.length)return "";
  return '<div class="table-wrap"><table><thead><tr>'+headings.map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
}
const STATUS_SIMPLE={"200":"정상 처리","201":"새로 저장함","202":"요청 접수 완료","204":"처리 완료, 돌려줄 내용 없음","400":"입력값이나 요청 방식이 잘못됨","401":"로그인 증명이 없거나 잘못됨","403":"요청할 권한이 없음","404":"요청한 정보가 없음","409":"이미 저장되어 있거나 현재 상태와 맞지 않음","422":"입력 내용이 처리 조건을 만족하지 않음","429":"너무 많은 요청을 보냄","500":"서버 내부 오류","501":"아직 만들지 않은 기능","503":"서버가 현재 요청을 처리할 수 없음"};
function renderPlainApi(op) {
  const places={query:"웹 주소 뒤에 붙이는 검색 조건",path:"웹 주소에 들어가는 값",header:"요청에 붙이는 부가 정보",cookie:"브라우저에 보관한 값"};
  const sec=(op.security||[]).map(x=>x==="인증 없이 허용"?"누구나 요청 가능":identifierLabel(x));
  const input=op.parameters||[];
  const bodies=(items)=>items.map(x=>exactButton(x.ref||x.schema,plainSchemaLabel(x.schema))+(x.description?" — "+esc(easyText(x.description)):"")).join("<br>");
  const operationName=op.summary||"이 기능";
  return '<div class="api-study">'+plainNote(op.body)+
    (op.description?plainParagraphs(op.description):"")+
    '<h4>1. 무엇을 보내면 되나요?</h4><p>'+esc(sec.length?sec.join(" 또는 "):"별도의 로그인 증명 없이 요청할 수 있습니다.")+'</p>'+
    (input.length?plainTable(["보낼 값","어디에 넣나요?","반드시 필요한가요?","허용되는 값과 이유"],input.map(p=>[exactButton(p.name),esc(places[p.where]||easyText(p.where)),p.required?"필수":"선택",esc(plainSchemaLabel(p.schema))+(p.description?" — "+esc(easyText(p.description)):"")])):'<p>주소나 부가 정보에 별도로 넣어야 할 값이 없습니다.</p>')+
    (op.request.length?'<p>보낼 내용 ('+(op.bodyRequired?"필수":"선택")+'): '+bodies(op.request)+'</p>':'<p>별도로 보낼 내용이 없습니다.</p>')+
    '<h4>2. 서버는 어떤 결과를 주나요?</h4>'+
    plainTable(["결과 번호","무슨 뜻인가요?","돌려주는 정보"],op.responses.map(r=>[esc(r.code),esc(STATUS_SIMPLE[r.code]||"서버가 정한 처리 결과")+(r.description?" — "+esc(easyText(r.description)):""),(bodies(r.body)||"별도 내용 없음")+(r.headers.length?"<br>"+r.headers.map(h=>exactButton(h.name)+(h.description?" — "+esc(easyText(h.description)):"")).join("<br>"):"")]))+
    foldExact("실제로 요청할 주소와 방식 보기","<p>"+esc(op.method+" "+op.path)+"</p>")+
    op.responses.flatMap(r=>r.body.filter(x=>x.example).map(x=>foldExact(r.code+" 결과의 실제 데이터 예시","<pre>"+esc(x.example)+"</pre>"))).join("")+
    '</div>';
}
function renderPlainSchemas(schemas) {
  return '<p>화면과 서버가 같은 정보를 이해하도록, 어떤 값을 보내고 어떤 값을 받을지 정해 둡니다. 필요한 값은 반드시 있어야 하고, 선택 값은 생략할 수 있습니다. 값이 비어 있는 것과 항목을 보내지 않은 것은 서로 다릅니다.</p>'+
    schemas.map(s=>'<details class="fold"><summary>'+esc(identifierLabel(s.name))+(s.description?" · "+esc(easyText(s.description).slice(0,100)):"")+'</summary><div class="fold-body">'+(s.description?plainParagraphs(s.description):"")+
      '<p>정보 형식: '+esc(plainSchemaLabel(s.schema))+'</p>'+
      (s.combinations.length?'<p>함께 적용할 형식: '+s.combinations.map(v=>exactButton(v,plainSchemaLabel(v))).join(" / ")+'</p>':"")+
      plainTable(["항목","필수 여부","허용 값과 이유"],s.properties.map(p=>[exactButton(p.field),p.required?"필수":"선택",esc(plainSchemaLabel(p.schema))+(p.description?" — "+esc(easyText(p.description)):"")]))+
      foldExact("개발할 때 쓰는 정확한 정보 묶음 이름","<code>"+esc(s.name)+"</code>")+'</div></details>').join("");
}
function convertSourceBlocks(doc, container) {
  // Keep every prose/list/table block; change the language, not the underlying rules.
  container.querySelectorAll("h1").forEach(h=>h.remove());
  // Source diagrams are definitions, not understandable pictures. The section notes explain their flow.
  container.querySelectorAll(".code-block").forEach(block=>{
    if(block.closest(".easy-reference"))return;
    const parent=block.parentElement;
    const isDiagram=parent?.classList.contains("callout")&&parent.textContent.includes("Mermaid");
    const item=isDiagram?parent:block;
    const title=isDiagram?"그림을 만들 때 쓰는 정확한 정의 보기":"실제로 사용할 명령어·코드·데이터 예시 보기";
    const wrap=document.createElement("details"); wrap.className="fold easy-reference";
    const summary=document.createElement("summary");summary.textContent=title;
    const body=document.createElement("div");body.className="fold-body";
    item.replaceWith(wrap);body.append(item);wrap.append(summary,body);
  });
  container.querySelectorAll("pre").forEach(pre=>{
    if(pre.closest(".easy-reference"))return;
    const d=document.createElement("details");d.className="fold easy-reference";
    const h=document.createElement("summary");h.textContent="개발할 때 참고할 실제 코드 보기";
    pre.replaceWith(d);d.append(h,pre);
  });
  container.querySelectorAll("code").forEach(code=>{
    if(code.closest(".easy-reference,pre"))return;
    const span=document.createElement("span");
    span.innerHTML=exactButton(code.textContent);
    code.replaceWith(...span.childNodes);
  });
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
  let node;
  while(node=walker.nextNode()){
    if(node.parentElement?.closest(".easy-reference,.easy-exact,script,style,.heading-anchor"))continue;
    node.nodeValue=easyText(node.nodeValue);
  }
  container.querySelectorAll(".heading-anchor").forEach(a=>{
    const href=a.getAttribute("href"); if(href)a.setAttribute("href",href.replace("?tab=original",""));
  });
}
function renderPlainDocument(doc) {
  const notes=new Map((doc.guideSections||[]).map(s=>[s.id,s.body]));
  const rewrites=DATA.plainRewrites?.[doc.id];
  const toc=doc.originalRestricted?(doc.guideSections||[]):(doc.toc||[]);
  if(doc.apiLearning){
    const body=toc.map(t=>{
      const op=doc.apiLearning.ops?.[t.id];
      const heading=easyHeading(doc,t);
      if(op)return '<section class="api-op" id="'+esc(t.id)+'"><h3>'+esc(heading)+'</h3>'+renderPlainApi(op)+'</section>';
      if(t.id==="openapi-schemas")return '<h2 id="'+esc(t.id)+'">'+esc(heading)+'</h2>'+renderPlainSchemas(doc.apiLearning.schemas);
      if(t.id==="raw-openapi-yaml")return '<h2 id="'+esc(t.id)+'">'+esc(heading)+'</h2><p>개발하면서 정확한 영문 이름이나 설정을 확인해야 할 때만 원본을 열어 보세요.</p><a class="text-link" href="'+buildDocHref(doc.id,"original",t.id)+'">정확한 개발용 문서 보기</a>';
      return '<h2 id="'+esc(t.id)+'">'+esc(heading)+'</h2>';
    }).join("");
    return '<div class="prose annotated-prose plain-prose">'+body+'</div>';
  }
  if(rewrites&&!doc.originalRestricted){
    return '<div class="prose annotated-prose plain-prose">'+authoredParagraphs(rewrites.intro)+toc.map(t=>'<h'+t.level+' id="'+esc(t.id)+'">'+esc(easyHeading(doc,t))+'</h'+t.level+'>'+(rewrites[t.id]?authoredParagraphs(rewrites[t.id]):plainParagraphs(notes.get(t.id)||""))).join("")+'</div>';
  }
  if(doc.originalRestricted){
    return '<div class="prose annotated-prose plain-prose">'+toc.map(t=>'<h'+t.level+' id="'+esc(t.id)+'">'+esc(easyHeading(doc,t))+'</h'+t.level+'>'+plainParagraphs(notes.get(t.id))).join("")+'</div>';
  }
  const tpl=document.createElement("template");tpl.innerHTML=doc.originalHtml||"";
  // Convert all source blocks before adding the introductory explanation of each section.
  convertSourceBlocks(doc,tpl.content);
  tpl.content.querySelectorAll("h2[id],h3[id]").forEach(h=>{
    const t=toc.find(x=>x.id===h.id);
    if(t)h.textContent=easyHeading(doc,t);
    if(notes.has(h.id))h.insertAdjacentHTML("afterend",plainNote(notes.get(h.id)));
  });
  return '<div class="prose annotated-prose plain-prose">'+tpl.innerHTML+'</div>';
}
const EASY_FLOWS={
  architecture:["사용자가 공고 화면에서 요청","서버가 요청을 받고 필요한 정보 확인","공고·자격·회원 기능이 담당 업무 처리","저장소에서 필요한 정보 읽기","결과를 화면에 전달"],
  "erd-schema":["공고 하나","공고 안의 단지와 집 종류","일반·특별 신청 물량","집 종류별 공급 세대 수와 신청 일정"],
  security:["답변 처음 저장","브라우저에 구별값 발급","다음 요청에서 같은 답변인지 확인","최초 저장 7일 뒤 사용 차단"],
  "eligibility-rules":["공고와 신청 유형 선택","저장된 최신 답변 읽기","공식 공고와 검증된 규칙 확인","개별 조건 결과와 추가 확인할 이유 전달"],
  "team-prep":["같은 개발 환경 준비","대표 상세 조회 기능 완성","네 작업을 나누어 구현하고 검사","실제로 연결해 중간 발표 준비"],
  "mvp-spec":["청약홈 공고 수집","공고 목록·상세 보기","비회원 답변 저장","일반 신청 물량 조건과 접수 경로 확인"],
  "openapi-first":["공고 목록 읽기","공고 상세 보기","비회원 답변 저장·읽기·수정·삭제","저장한 답변으로 자격 조건 확인"]
};
function renderPlainBeginnerPanel(doc,g,st){
  const flow=EASY_FLOWS[doc.id];
  return '<div class="reading-intro"><h2>이 문서에서 무엇을 배우나요?</h2>'+plainParagraphs(g?.why||doc.summary)+
    '<p>개발 용어를 몰라도 읽을 수 있도록 쉬운 말로 설명합니다. 실제 코드와 영문 이름은 필요한 곳에서만 눌러 확인할 수 있습니다.</p>'+
    (doc.originalRestricted?'<p class="muted">공개용 문서는 개인정보와 팀 내부 정보가 빠져 있습니다. 팀원은 팀용 파일에서 전체 내용을 확인할 수 있습니다.</p>':"")+
    (doc.stale?'<p class="muted">기준 문서가 변경되어 설명을 다시 확인해야 합니다.</p>':"")+'</div>'+
    (["architecture","erd-schema","eligibility-rules"].includes(doc.id)?'<div data-react-diagram="'+({architecture:"system","erd-schema":"supply","eligibility-rules":"eligibility"}[doc.id])+'"></div>':"")+
    (flow?'<div class="easy-flow" aria-label="한눈에 보는 흐름">'+flow.map((step,i)=>'<div><span>'+String(i+1)+'</span>'+esc(step)+'</div>').join("")+'</div>':"")+
    renderPlainDocument(doc)+
    '<details class="fold reading-extras"><summary>추가 연습 문제와 개발 참고 자료</summary><div class="fold-body">'+renderLegacyGuide(doc,{...g,visualId:null},st)+'</div></details>';
}

function renderBeginnerPanel(doc,g,st) {return renderPlainBeginnerPanel(doc,g,st);}

function renderAnnotatedBeginnerV2(doc,g,st) {
  if(!g)return renderLegacyGuide(doc,g,st);
  const notes=doc.guideSections||[],total=(doc.toc||[]).length,covered=notes.length,restricted=doc.originalRestricted;
  const intro=restricted?"공개 범위에 맞춰 작성한 해설입니다. 개인정보·내부 링크가 포함된 정확한 세부 규격은 팀용 오프라인 문서에서 볼 수 있습니다.":doc.apiLearning?"사용 목적 → 요청 입력 → 응답 → 데이터 스키마 순서로 읽습니다. 전체 계약은 이 페이지 안에 보존합니다.":"원본 목차를 따라 읽습니다. 쉬운 설명 뒤에 실제 규칙·표·명령어를 함께 배치해 다른 모드로 이동하지 않아도 정확한 내용을 확인할 수 있습니다.";
  return '<div class="reading-intro"><h2>이 문서를 이해하는 방법</h2><p>'+linkGlossaryTerms(g.why)+'</p><p>'+esc(intro)+'</p>'+
    (doc.stale?'<p class="muted">원본 변경 감지: 해설을 다시 검토해야 합니다.</p>':'')+
    (!doc.apiLearning&&!restricted&&covered<total?'<p class="muted">절별 해설 '+covered+'/'+total+'개 · 나머지 절은 원문과 문서 개요로 제공되며 해설 보강이 필요합니다.</p>':'')+
    (restricted&&!covered?'<p class="muted">공개용 절별 해설은 아직 작성되지 않았습니다. 아래 문서 개요를 이용하세요.</p>':'')+'</div>'+
    (g.visualId?'<div class="reading-visual" data-mount-visual="'+esc(g.visualId)+'"></div>':'')+
    (notes.length||!restricted?renderAnnotatedDocument(doc):"")+
    '<details class="fold reading-extras" '+(restricted&&!covered?"open":"")+'><summary>추가 학습 · 기존 핵심 정리, 실무 미션과 퀴즈</summary><div class="fold-body">'+renderLegacyGuide(doc,{...g,visualId:null},st)+'</div></details>';
}

function renderLegacyGuide(doc, g, st) {
  if (!g) {
    return `<div class="callout"><p>이 문서의 초보자 가이드는 단계 3에서 확장됩니다. <a class="text-link" href="${buildDocHref(doc.id, "original")}">원본 문서 모드로 바로 보기 ${ICONS.arrowRight}</a></p></div>`;
  }

  return `
    ${
      doc.stale
        ? `<div class="callout danger">
            <div class="callout-title">${ICONS.alert} 원본 문서가 변경되었습니다</div>
            <p>이 초보자 설명은 이전 원본 해시(<code>${esc((g.pinnedSourceSha256 || "").slice(0, 8))}</code>) 기준으로 작성되었습니다. 최신 원본과 차이가 있을 수 있으니 <strong>원본 문서 모드</strong>를 반드시 대조하세요.</p>
          </div>`
        : ""
    }

    ${g.visualId ? `<div data-mount-visual="${esc(g.visualId)}"></div>` : ""}

    <section class="guide-section">
      <h2>1. 왜 필요한가 · 없으면 생기는 문제</h2>
      <p>${linkGlossaryTerms(g.why)}</p>
      <div class="callout warn" style="margin-top:12px;">
        <div class="callout-title">이 문서가 없으면 생기는 문제</div>
        <p>${linkGlossaryTerms(g.withoutIt)}</p>
      </div>
    </section>

    <section class="guide-section">
      <h2>2. 어떻게 읽는가</h2>
      <ul class="guide-list">
        ${(g.howToRead || []).map((line) => `<li>${linkGlossaryTerms(line)}</li>`).join("")}
      </ul>
    </section>

    <section class="guide-section">
      <h2>3. 마이청약 실제 설계 핵심</h2>
      <ul class="guide-list">
        ${(g.actualDesign || []).map((line) => `<li>${linkGlossaryTerms(line)}</li>`).join("")}
      </ul>
      ${
        g.identifiers && g.identifiers.length
          ? `<div style="margin-top:16px;">
              <div class="muted" style="font-size:12.5px;margin-bottom:6px;">실제 식별자 · 클릭하면 원본 해당 섹션으로 이동합니다</div>
              <div class="id-chips">
                ${g.identifiers
                  .map(
                    (it) =>
                      `<a class="id-chip" href="${buildDocHref(it.docId || doc.id, doc.originalRestricted && (!it.docId || it.docId === doc.id) ? "beginner" : "original", it.anchor || null)}"><code>${esc(it.code)}</code><span>${esc(it.label)}</span></a>`,
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    </section>

    <section class="guide-section">
      <h2>4. 실무에서 어떻게 쓰는가</h2>
      <ul class="guide-list">
        ${(g.inPractice || []).map((line) => `<li>${linkGlossaryTerms(line)}</li>`).join("")}
      </ul>
    </section>

    ${
      g.walkthrough
        ? `<section class="guide-section">
            <h2>5. 처음부터 끝까지 따라가는 예시 <span class="badge warn" style="margin-left:6px;">${esc(g.walkthrough.badge || "원본 사례 기반")}</span></h2>
            <p class="muted" style="margin-bottom:10px;">${linkGlossaryTerms(g.walkthrough.intro)}</p>
            <ol class="guide-list">
              ${g.walkthrough.steps.map((s) => `<li>${linkGlossaryTerms(s)}</li>`).join("")}
            </ol>
          </section>`
        : ""
    }

    ${
      g.deepDive
        ? `<details class="fold">
            <summary>심화: 설계 근거 · 대안 · 한계 · 구현 예정 연결 (선택 열람)</summary>
            <div class="fold-body">
              ${(g.deepDive || []).map((d) => `<div><strong>${esc(d.title)}</strong> <span class="badge" style="margin-left:4px;">${esc(d.basis || "원본 근거")}</span><p style="margin-top:4px;">${linkGlossaryTerms(d.body)}</p></div>`).join("")}
            </div>
          </details>`
        : ""
    }

    ${
      g.quizzes && g.quizzes.length
        ? `<section class="learning-box" aria-label="이해도 확인 퀴즈">
            <h3 style="margin-bottom:4px;">이해도 확인 (실무 기준)</h3>
            <p class="muted" style="font-size:13px;margin-bottom:10px;">단순 암기가 아니라 “왜 그렇게 설계했는지와 원본 위치”를 확인합니다.</p>
            ${g.quizzes
              .map((q, qi) => {
                const qKey = `${doc.id}:q${qi}`;
                const picked = st.quizAnswers[qKey];
                return `
                  <div class="quiz-item">
                    <div class="quiz-q">Q${qi + 1}. ${esc(q.question)}</div>
                    <div class="quiz-options">
                      ${q.options
                        .map((opt, oi) => {
                          let cls = "quiz-opt";
                          if (picked !== undefined) {
                            if (oi === q.answerIndex) cls += " selected-correct";
                            else if (oi === picked) cls += " selected-wrong";
                          }
                          return `<button type="button" class="${cls}" data-quiz-key="${esc(qKey)}" data-quiz-idx="${oi}">${esc(opt)}</button>`;
                        })
                        .join("")}
                    </div>
                    ${
                      picked !== undefined
                        ? `<div class="quiz-feedback" aria-live="polite">
                            <strong>${picked === q.answerIndex ? "정답입니다." : "다시 확인해 보세요."}</strong>
                            ${esc(q.explanation)}
                            ${
                              q.sourceAnchor && !doc.originalRestricted
                                ? ` <a class="text-link" href="${buildDocHref(doc.id, "original", q.sourceAnchor)}">원본 근거 섹션 보기 ${ICONS.arrowRight}</a>`
                                : ""
                            }
                          </div>`
                        : ""
                    }
                  </div>`;
              })
              .join("")}
          </section>`
        : ""
    }

    ${
      g.mission
        ? `<section class="learning-box" style="margin-top:18px;" aria-label="문서 탐색 미션">
            <div class="badge role" style="margin-bottom:8px;">실무 탐색 미션</div>
            <h3>${esc(g.mission.prompt)}</h3>
            <details class="fold" style="margin:12px 0 0;">
              <summary>정답 위치와 확인 방법 보기</summary>
              <div class="fold-body">
                <p>${esc(g.mission.answer)}</p>
                ${
                  g.mission.targetDocId
                    ? `<p><a class="btn sm" href="${buildDocHref(g.mission.targetDocId, "original", g.mission.targetAnchor || null)}">원본 해당 위치로 이동 ${ICONS.arrowRight}</a></p>`
                    : ""
                }
              </div>
            </details>
          </section>`
        : ""
    }
  `;
}

function renderOriginalPanel(doc) {
  if (doc.originalRestricted) {
    return `
      <div class="callout warn">
        <div class="callout-title">${ICONS.alert} 공개 범위 제한</div>
        <p>
          이 문서의 원본(<code>${esc(doc.path)}</code>)에는 공개 빌드에서 제외된 항목(${esc(doc.publicPolicyReason)})이 포함되어 있습니다.
          원문을 임의로 수정하지 않기 위해 공개용 웹 빌드에서는 원본 텍스트와 원문 검색 인덱스를 포함하지 않습니다.
        </p>
        <p style="margin-top:8px;">
          • 팀원은 <strong>팀용 오프라인 단일 HTML</strong>에서 전체 원문을 열람할 수 있습니다.<br/>
          • 공개본에서는 <strong>초보자 모드</strong>의 정제된 설명과 시각화를 이용하세요.
        </p>
      </div>
    `;
  }

  return `
    <div class="callout" style="margin-top:0;">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:13px;">
        <span><strong>원본 정본 그대로 렌더링</strong> · <code>${esc(doc.path)}</code></span>
        <span class="mono muted">${esc(doc.provenance.shortCommit)} (${esc(doc.provenance.commitDate)}) · sha256:${esc(doc.provenance.sha256.slice(0, 12))}</span>
      </div>
    </div>
    <div class="prose" id="original-prose">
      ${doc.originalHtml}
    </div>
  `;
}

function renderFeaturesList() {
  const st = getState();
  return `
    <div class="wrap page-body">
      <div class="eyebrow">03 · 내 담당 기능 개발하기</div>
      <h1 style="margin-top:8px;">담당 기능별 설계 추적 가이드</h1>
      <p class="muted" style="margin-top:8px;max-width:680px;">
        실제 <code>산출물/README.md</code>와 <code>docs/TEAM_PREPARATION.md</code>의 작업 분리를 기준으로 정리했습니다.
        개인 담당자·리뷰어는 팀 회의 확정 전이므로 표기하지 않습니다. 기능을 선택하면 요구사항부터 테스트 체크리스트까지 한 번에 따라갈 수 있습니다.
      </p>

      <div class="quick-list" style="margin-top:26px;">
        ${DATA.features
          .map((f) => {
            const total = (f.checklist || []).length;
            const done = (f.checklist || []).filter((_, idx) => st.checklists[`${f.id}:${idx}`]).length;
            return `
              <a class="entry-card" href="#/features/${esc(f.id)}">
                <div class="entry-num">
                  <span>${esc(f.stage)}</span>
                  <span>체크 ${done}/${total}</span>
                </div>
                <h2>${esc(f.title)}</h2>
                <p>${esc(f.summary)}</p>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${(f.requirements || []).map((r) => `<span class="badge">${esc(r)}</span>`).join("")}
                </div>
                <span class="entry-cta">개발 가이드 열기 ${ICONS.arrowRight}</span>
              </a>`;
          })
          .join("")}
      </div>
    </div>
  `;
}

function renderFeatureDetail(featureId) {
  const f = getFeatureById(featureId);
  if (!f) {
    return `<div class="wrap-narrow page-body"><h1>기능을 찾을 수 없습니다</h1><p style="margin-top:12px;"><a class="btn" href="#/features">기능 목록으로 돌아가기</a></p></div>`;
  }
  const st = getState();
  const total = (f.checklist || []).length;
  const done = (f.checklist || []).filter((_, i) => st.checklists[`${f.id}:${i}`]).length;

  return `
    <div class="wrap-narrow page-body">
      <div class="doc-toolbar">
        <nav class="breadcrumb" aria-label="현재 위치">
          <a href="#/">홈</a> <span>/</span>
          <a href="#/features">담당 기능</a> <span>/</span>
          <span>${esc(f.title)}</span>
        </nav>
        <span class="badge ok">준비 체크 ${done}/${total}</span>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="badge role">${esc(f.stage)}</span>
        ${(f.requirements || []).map((r) => `<span class="badge">${esc(r)}</span>`).join("")}
      </div>
      <h1>${esc(f.title)}</h1>
      <p class="doc-summary">${esc(f.summary)}</p>
      <p class="muted" style="font-size:13px;margin-top:8px;">
        <strong>담당 그룹(원본 기준):</strong> ${esc(f.group)} · <strong>개인 담당/리뷰어:</strong> 팀 회의 확정 예정 · <strong>구현 상태:</strong> 설계 완료 / 코드 구현 예정
      </p>

      ${f.visualId ? `<div style="margin-top:22px;" data-mount-visual="${esc(f.visualId)}"></div>` : ""}

      <div class="step-cards">
        ${(f.steps || [])
          .map(
            (step, idx) => `
          <section class="step-card">
            <div class="step-card-head">
              <span class="step-tag">STEP ${idx + 1} · ${esc(step.phase)}</span>
            </div>
            <h2 style="font-size:17px;">${esc(step.title)}</h2>
            <p style="margin-top:6px;font-size:14px;color:var(--muted);">${linkGlossaryTerms(step.desc)}</p>
            <div class="id-chips">
              ${(step.links || [])
                .map((lk) => {
                  const target = getDocById(lk.docId);
                  const mode = target && target.originalRestricted ? "beginner" : lk.mode || "original";
                  return `<a class="id-chip" href="${buildDocHref(lk.docId, mode, mode === "original" ? lk.anchor || null : null)}"><code>${esc(lk.badge || lk.docId)}</code><span>${esc(lk.label)}</span></a>`;
                })
                .join("")}
            </div>
          </section>`,
          )
          .join("")}
      </div>

      <section class="learning-box" aria-label="업무 시작 및 완료 체크리스트">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div>
            <h2 style="font-size:17px;">업무 준비·완료 체크리스트</h2>
            <p class="muted" style="font-size:13px;margin-top:2px;">진행 상태는 이 브라우저에 자동 저장됩니다.</p>
          </div>
          <span class="badge ok">${done} / ${total} 완료</span>
        </div>
        <ul class="checklist">
          ${(f.checklist || [])
            .map((item, idx) => {
              const key = `${f.id}:${idx}`;
              const checked = Boolean(st.checklists[key]);
              return `
                <li>
                  <input type="checkbox" id="chk-${esc(key)}" data-check-key="${esc(key)}" ${checked ? "checked" : ""} />
                  <label for="chk-${esc(key)}" class="${checked ? "checked" : ""}">${esc(item)}</label>
                </li>`;
            })
            .join("")}
        </ul>
      </section>
    </div>
  `;
}

let activeVisualTab = "all";
function renderVisualsPage() {
  const list = [
    { id: "arch-diagram", title: "1. 시스템 아키텍처" },
    { id: "erd-explorer", title: "2. ERD 탐색기" },
    { id: "seq-player", title: "3. 시퀀스 재생기" },
    { id: "eligibility-sim", title: "4. 자격 규칙 시뮬레이터" },
    { id: "doc-graph", title: "5. 문서 관계도" },
    { id: "api-sim", title: "6. API 시뮬레이터" },
  ];
  const shown = activeVisualTab === "all" ? list : list.filter((v) => v.id === activeVisualTab);
  return `
    <div class="wrap page-body">
      <div class="eyebrow">시각화 실험실</div>
      <h1 style="margin-top:8px;">설계문서 기반 인터랙티브 도식 (6종)</h1>
      <p class="muted" style="margin-top:8px;max-width:680px;">
        모든 다이어그램과 시뮬레이터는 <code>origin/develop</code> 설계문서와 정확히 일치하도록 구성했습니다.
        외부 서버 요청 없이 브라우저 로컬에서만 동작합니다.
      </p>
      <div class="filter-bar">
        <button type="button" class="chip" data-viz-tab="all" aria-pressed="${activeVisualTab === "all"}">전체 보기 (6)</button>
        ${list.map((v) => `<button type="button" class="chip" data-viz-tab="${v.id}" aria-pressed="${activeVisualTab === v.id}">${esc(v.title)}</button>`).join("")}
      </div>
      <div>
        ${shown.map((v) => `<div data-mount-visual="${esc(v.id)}"></div>`).join("")}
      </div>
    </div>
  `;
}

let glossaryQuery = "";
function renderGlossaryPage() {
  const q = glossaryQuery.trim().toLowerCase();
  const list = DATA.glossary.filter((g) => {
    if (!q) return true;
    return `${g.term} ${g.en || ""} ${g.simple} ${g.example || ""}`.toLowerCase().includes(q);
  });
  return `
    <div class="wrap-narrow page-body">
      <div class="eyebrow">용어 사전</div>
      <h1 style="margin-top:8px;">청약 · 백엔드 설계 핵심 용어 (${DATA.glossary.length}개)</h1>
      <p class="muted" style="margin-top:8px;">
        문서 본문에서 점선 밑줄이 그어진 용어를 클릭해도 같은 설명을 바로 볼 수 있습니다.
      </p>
      <div class="filter-bar">
        <input type="search" id="glossary-search-input" class="input-search" value="${esc(glossaryQuery)}"
          placeholder="용어 한글·영문 검색 (예: UQ, priorityGroup, Origin, PostGIS)..." aria-label="용어 검색" />
      </div>
      <div class="doc-table-list">
        ${list
          .map(
            (g) => `
          <div class="doc-row" id="${esc(g.id)}" style="grid-template-columns:1fr;">
            <div>
              <div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;">
                <h2 style="margin:0;font-size:17px;">${esc(g.term)}</h2>
                ${g.en ? `<span class="mono muted" style="font-size:12.5px;">${esc(g.en)}</span>` : ""}
              </div>
              <p style="margin-top:6px;color:var(--ink);">${esc(g.simple)}</p>
              ${g.example ? `<p class="muted" style="margin-top:4px;font-size:13px;"><strong>마이청약 예시:</strong> ${esc(g.example)}</p>` : ""}
              ${
                g.sourceDocId
                  ? `<div style="margin-top:6px;"><a class="text-link" href="${buildDocHref(g.sourceDocId, "beginner")}">관련 문서 보기 ${ICONS.arrowRight}</a></div>`
                  : ""
              }
            </div>
          </div>`,
          )
          .join("")}
      </div>
    </div>
  `;
}

// ============================================================
// Render & Event Binding
// ============================================================

function bindCheongyakGuide(){
  const el=id=>document.getElementById(id);
  const write=(id,text,kind)=>{const e=el(id);if(e){e.textContent=text;if(kind)e.dataset.kind=kind;}};
  const region=el("cg-region"),years=el("cg-years");
  function residence(){
    const r=region.value,y=years.value;
    let eligible="조건 충족",priority="우선 대상 아님",message="";
    let ek="ok",pk="no";
    if(r==="unknown"){eligible="확인할 수 없음";priority="확인할 수 없음";ek=pk="unknown";message="거주 지역을 알 수 없어 두 조건을 확인할 수 없습니다.";}
    else if(r==="other"){eligible="조건 미충족";priority="우선 대상 아님";ek="no";message="가상 공고의 신청 대상 지역에 포함되지 않습니다. 다른 공고에서는 조건이 다를 수 있습니다.";}
    else if(r==="seoul"&&y==="long"){priority="우선 대상";pk="ok";message="신청 대상 지역과 서울 2년 계속 거주 우선 조건을 모두 충족하는 예시입니다.";}
    else if(r==="seoul"&&y==="unknown"){priority="확인할 수 없음";pk="unknown";message="신청 대상 지역에는 포함되지만 계속 거주 기간을 몰라 지역 우선 조건은 확인할 수 없습니다.";}
    else if(r==="seoul"){message="서울 거주자로 신청 대상 지역에 포함되지만, 가상 공고의 서울 2년 우선 조건은 만족하지 않습니다.";}
    else{message="수도권 거주자로 신청 대상 지역에 포함되지만 서울 거주 우선 대상은 아닙니다. 기타지역 접수 경로를 확인할 수 있습니다.";}
    write("cg-residence-result",eligible,ek);write("cg-priority-result",priority,pk);write("cg-case-explanation",message);
  }
  if(region&&years){region.addEventListener("change",residence);years.addEventListener("change",residence);residence();}
  const inputs=["cg-price","cg-loan","cg-deposit","cg-rate"].map(el);
  const amount=won=>{
    const man=Math.round(won);
    const eok=Math.floor(man/10000),rem=man%10000;
    return (eok?eok+"억 ":"")+(rem?rem.toLocaleString("ko-KR")+"만 ":"")+(eok||rem?"원":"0원");
  };
  function funds(){
    const [price,ratio,deposit,rate]=inputs.map(x=>Number(x.value));
    const loan=price*ratio/100,own=price-loan,down=price*deposit/100;
    write("cg-price-label",amount(price));write("cg-loan-label",ratio+"%");write("cg-deposit-label",deposit+"%");write("cg-rate-label",rate.toFixed(1)+"%");
    write("cg-loan-result",amount(loan));write("cg-own-result",amount(own));write("cg-deposit-result",amount(down));write("cg-add-result",amount(Math.max(0,own-down)));
    write("cg-interest-result",amount(loan*rate/100/12));
    el("cg-loan-bar").style.width=ratio+"%";el("cg-own-bar").style.width=(100-ratio)+"%";
    el("cg-loan-bar").textContent=ratio>=15?"대출 "+ratio+"%":"";
    el("cg-own-bar").textContent="내 돈 "+(100-ratio)+"%";
  }
  if(inputs.every(Boolean)){inputs.forEach(x=>x.addEventListener("input",funds));funds();}
}

function render() {
  disconnectDocToc?.(); disconnectDocToc=null;
  window.PortalReactDiagrams?.unmountAll();
  closePopover();
  const route = parseRoute(window.location.hash);

  // Save last location (excluding home)
  if (route.path !== "/") {
    updateState((s) => ({ ...s, lastLocation: window.location.hash || "#/" }));
  }

  let mainHtml = "";
  if (route.parts.length === 0) {
    mainHtml = renderHome();
  } else if (route.parts[0] === "cheongyak") {
    mainHtml = DATA.cheongyakGuideHtml || "";
  } else if (route.parts[0] === "start") {
    mainHtml = renderStart();
  } else if (route.parts[0] === "docs" && route.parts.length === 1) {
    mainHtml = renderCatalog();
  } else if (route.parts[0] === "docs" && route.parts[1]) {
    const tab = route.query.tab === "original" ? "original" : "beginner";
    mainHtml = renderDocDetail(decodeURIComponent(route.parts[1]), tab, route.anchor);
  } else if (route.parts[0] === "features" && route.parts.length === 1) {
    mainHtml = renderFeaturesList();
  } else if (route.parts[0] === "features" && route.parts[1]) {
    mainHtml = renderFeatureDetail(decodeURIComponent(route.parts[1]));
  } else if (route.parts[0] === "visuals") {
    mainHtml = renderVisualsPage();
  } else if (route.parts[0] === "glossary") {
    mainHtml = renderGlossaryPage();
  } else {
    mainHtml = renderHome();
  }

  const app = document.getElementById("app");
  app.innerHTML = `
    ${renderHeader(route)}
    <main id="main" tabindex="-1">${mainHtml}</main>
    ${renderFooter()}
    ${renderSearchModal()}
  `;

  // Mount interactive visuals
  app.querySelectorAll("[data-mount-visual]").forEach((el) => {
    mountVisual(el, el.dataset.mountVisual);
  });

  bindEvents(route);
  disconnectDocToc=connectDocToc(route);
  if(route.parts[0]==="cheongyak") bindCheongyakGuide();
  app.querySelectorAll("[data-react-diagram]").forEach(el=>window.PortalReactDiagrams?.mount(el,el.dataset.reactDiagram));

  // Scroll to deep-link anchor if present
  if (route.anchor) {
    requestAnimationFrame(() => {
      const target = document.getElementById(route.anchor);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        target.classList.add("heading-flash");
        setTimeout(() => target.classList.remove("heading-flash"), 2000);
      }
    });
  } else {
    window.scrollTo(0, 0);
  }
}

function bindEvents(route) {
  // Header controls
  document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
  document.getElementById("menu-toggle-btn")?.addEventListener("click", () => {
    mobileMenuOpen = !mobileMenuOpen;
    render();
  });
  document.getElementById("open-search-btn")?.addEventListener("click", () => {
    searchOpen = true;
    render();
    document.getElementById("global-search-input")?.focus();
  });

  // Search modal
  if (searchOpen) {
    const modal = document.getElementById("search-modal");
    const input = document.getElementById("global-search-input");
    document.getElementById("close-search-btn")?.addEventListener("click", () => {
      searchOpen = false;
      render();
    });
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) {
        searchOpen = false;
        render();
      }
    });
    input?.addEventListener("input", () => {
      searchQuery = input.value;
      const results = modal.querySelector(".modal-results");
      const hits = buildSearchHits(searchQuery);
      results.innerHTML =
        hits.length === 0
          ? `<p class="muted" style="padding:20px;text-align:center;font-size:13.5px;">일치하는 문서·기능·용어가 없습니다.</p>`
          : hits
              .map(
                (h) => `
              <a class="search-hit" href="${h.href}" data-search-pick>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="badge">${esc(h.kind)}</span>
                  <span class="search-hit-title">${esc(h.title)}</span>
                </div>
                <div class="search-hit-sub">${esc(h.sub)}</div>
              </a>`,
              )
              .join("");
      results.querySelectorAll("[data-search-pick]").forEach((a) => {
        a.addEventListener("click", () => {
          searchOpen = false;
        });
      });
    });
    modal?.querySelectorAll("[data-search-pick]").forEach((a) => {
      a.addEventListener("click", () => {
        searchOpen = false;
      });
    });
  }

  // Visuals tab filter
  document.querySelectorAll("[data-viz-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeVisualTab = btn.dataset.vizTab;
      render();
    });
  });

  // Catalog filters
  document.querySelectorAll("[data-filter-imp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      catalogImp = btn.dataset.filterImp;
      render();
    });
  });
  document.getElementById("catalog-cat-select")?.addEventListener("change", (e) => {
    catalogCat = e.target.value;
    render();
  });
  const catSearch = document.getElementById("catalog-search-input");
  if (catSearch) {
    catSearch.addEventListener("input", (e) => {
      catalogQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = document.getElementById("catalog-search-input");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }

  // Glossary search
  const glSearch = document.getElementById("glossary-search-input");
  if (glSearch) {
    glSearch.addEventListener("input", (e) => {
      glossaryQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = document.getElementById("glossary-search-input");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }

  // Doc detail controls
  document.getElementById("toggle-sidebar-btn")?.addEventListener("click", () => {
    updateState((s) => ({ ...s, sidebarCollapsed: !s.sidebarCollapsed }));
    render();
  });
  document.querySelectorAll("[data-switch-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.switchTab;
      const docId = decodeURIComponent(route.parts[1]);
      const headings=[...document.querySelectorAll(".doc-main .prose h2[id], .doc-main .prose h3[id], .doc-main .prose section.api-op[id]")];
      const threshold=(document.querySelector(".mode-tabs")?.getBoundingClientRect().bottom||100)+36;
      const last=headings.filter(h=>h.getBoundingClientRect().top<=threshold).at(-1);
      const active=route.anchor||last?.id||null;
      const targetDoc=getDocById(docId);
      const valid=targetDoc?.originalRestricted?(targetTab==="beginner"&&targetDoc.guideSections?.some(x=>x.id===active)):targetDoc?.toc?.some(x=>x.id===active);
      navigate(buildDocHref(docId,targetTab,valid?active:null));
    });
  });
  document.getElementById("toggle-read-btn")?.addEventListener("click", () => {
    const docId = decodeURIComponent(route.parts[1]);
    updateState((s) => {
      const next = { ...s.readDocs };
      if (next[docId]) delete next[docId];
      else next[docId] = true;
      return { ...s, readDocs: next };
    });
    render();
  });

  // Quizzes
  document.querySelectorAll("[data-quiz-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.quizKey;
      const idx = Number(btn.dataset.quizIdx);
      updateState((s) => ({ ...s, quizAnswers: { ...s.quizAnswers, [key]: idx } }));
      render();
    });
  });

  // Feature checklists
  document.querySelectorAll("[data-check-key]").forEach((inp) => {
    inp.addEventListener("change", () => {
      const key = inp.dataset.checkKey;
      updateState((s) => {
        const next = { ...s.checklists };
        if (inp.checked) next[key] = true;
        else delete next[key];
        return { ...s, checklists: next };
      });
      render();
    });
  });

  // Glossary popovers
  document.querySelectorAll("[data-term]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openGlossaryPopover(btn.dataset.term, btn);
    });
  });

  // Code copy buttons
  document.querySelectorAll("[data-easy-exact]").forEach(btn=>btn.addEventListener("click",()=>{
    const expanded=btn.getAttribute("aria-expanded")==="true";
    btn.setAttribute("aria-expanded",String(!expanded));
    btn.textContent=expanded?btn.dataset.easyLabel:btn.dataset.easyExact;
  }));
  document.querySelectorAll("[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", () => handleCodeCopy(btn));
  });

  // Export / Import progress JSON
  document.getElementById("export-progress-btn")?.addEventListener("click", () => {
    const blob = new Blob([exportStateJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mycheongyak-portal-progress.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
  document.getElementById("import-progress-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importStateJson(String(reader.result || ""));
        window.__tabTheme.apply();
        render();
      } catch (err) {
        window.alert(`가져오기 실패: ${err.message}`);
      }
    };
    reader.readAsText(file, "utf-8");
  });
}

// ============================================================
// Global Keyboard & Lifecycle Hooks
// ============================================================
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePopover();
    if (searchOpen) {
      searchOpen = false;
      render();
    }
    return;
  }
  const tag = (e.target && e.target.tagName) || "";
  const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  if ((e.key === "/" && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
    e.preventDefault();
    searchOpen = true;
    render();
    document.getElementById("global-search-input")?.focus();
  }
});

document.addEventListener("click", (e) => {
  if (activePopover && !activePopover.contains(e.target) && !e.target.closest("[data-term]")) {
    closePopover();
  }
});

window.addEventListener("hashchange", () => {
  mobileMenuOpen = false;
  render();
});

window.__tabTheme.apply();
render();

})();
