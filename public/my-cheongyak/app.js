/*
Copyright 2010-2021 Mike Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

*/
// https://d3js.org/d3-hierarchy/ v3.1.2 Copyright 2010-2021 Mike Bostock
!function(n,r){"object"==typeof exports&&"undefined"!=typeof module?r(exports):"function"==typeof define&&define.amd?define(["exports"],r):r((n="undefined"!=typeof globalThis?globalThis:n||self).d3=n.d3||{})}(this,(function(n){"use strict";function r(n,r){return n.parent===r.parent?1:2}function t(n,r){return n+r.x}function e(n,r){return Math.max(n,r.y)}function i(n){var r=0,t=n.children,e=t&&t.length;if(e)for(;--e>=0;)r+=t[e].value;else r=1;n.value=r}function u(n,r){n instanceof Map?(n=[void 0,n],void 0===r&&(r=f)):void 0===r&&(r=o);for(var t,e,i,u,a,l=new h(n),p=[l];t=p.pop();)if((i=r(t.data))&&(a=(i=Array.from(i)).length))for(t.children=i,u=a-1;u>=0;--u)p.push(e=i[u]=new h(i[u])),e.parent=t,e.depth=t.depth+1;return l.eachBefore(c)}function o(n){return n.children}function f(n){return Array.isArray(n)?n[1]:null}function a(n){void 0!==n.data.value&&(n.value=n.data.value),n.data=n.data.data}function c(n){var r=0;do{n.height=r}while((n=n.parent)&&n.height<++r)}function h(n){this.data=n,this.depth=this.height=0,this.parent=null}function l(n){return null==n?null:p(n)}function p(n){if("function"!=typeof n)throw new Error;return n}function d(){return 0}function s(n){return function(){return n}}h.prototype=u.prototype={constructor:h,count:function(){return this.eachAfter(i)},each:function(n,r){let t=-1;for(const e of this)n.call(r,e,++t,this);return this},eachAfter:function(n,r){for(var t,e,i,u=this,o=[u],f=[],a=-1;u=o.pop();)if(f.push(u),t=u.children)for(e=0,i=t.length;e<i;++e)o.push(t[e]);for(;u=f.pop();)n.call(r,u,++a,this);return this},eachBefore:function(n,r){for(var t,e,i=this,u=[i],o=-1;i=u.pop();)if(n.call(r,i,++o,this),t=i.children)for(e=t.length-1;e>=0;--e)u.push(t[e]);return this},find:function(n,r){let t=-1;for(const e of this)if(n.call(r,e,++t,this))return e},sum:function(n){return this.eachAfter((function(r){for(var t=+n(r.data)||0,e=r.children,i=e&&e.length;--i>=0;)t+=e[i].value;r.value=t}))},sort:function(n){return this.eachBefore((function(r){r.children&&r.children.sort(n)}))},path:function(n){for(var r=this,t=function(n,r){if(n===r)return n;var t=n.ancestors(),e=r.ancestors(),i=null;n=t.pop(),r=e.pop();for(;n===r;)i=n,n=t.pop(),r=e.pop();return i}(r,n),e=[r];r!==t;)r=r.parent,e.push(r);for(var i=e.length;n!==t;)e.splice(i,0,n),n=n.parent;return e},ancestors:function(){for(var n=this,r=[n];n=n.parent;)r.push(n);return r},descendants:function(){return Array.from(this)},leaves:function(){var n=[];return this.eachBefore((function(r){r.children||n.push(r)})),n},links:function(){var n=this,r=[];return n.each((function(t){t!==n&&r.push({source:t.parent,target:t})})),r},copy:function(){return u(this).eachBefore(a)},[Symbol.iterator]:function*(){var n,r,t,e,i=this,u=[i];do{for(n=u.reverse(),u=[];i=n.pop();)if(yield i,r=i.children)for(t=0,e=r.length;t<e;++t)u.push(r[t])}while(u.length)}};const v=4294967296;function x(){let n=1;return()=>(n=(1664525*n+1013904223)%v)/v}function y(n,r){for(var t,e,i=0,u=(n=function(n,r){let t,e,i=n.length;for(;i;)e=r()*i--|0,t=n[i],n[i]=n[e],n[e]=t;return n}(Array.from(n),r)).length,o=[];i<u;)t=n[i],e&&w(e,t)?++i:(e=M(o=g(o,t)),i=0);return e}function g(n,r){var t,e;if(_(r,n))return[r];for(t=0;t<n.length;++t)if(m(r,n[t])&&_(z(n[t],r),n))return[n[t],r];for(t=0;t<n.length-1;++t)for(e=t+1;e<n.length;++e)if(m(z(n[t],n[e]),r)&&m(z(n[t],r),n[e])&&m(z(n[e],r),n[t])&&_(B(n[t],n[e],r),n))return[n[t],n[e],r];throw new Error}function m(n,r){var t=n.r-r.r,e=r.x-n.x,i=r.y-n.y;return t<0||t*t<e*e+i*i}function w(n,r){var t=n.r-r.r+1e-9*Math.max(n.r,r.r,1),e=r.x-n.x,i=r.y-n.y;return t>0&&t*t>e*e+i*i}function _(n,r){for(var t=0;t<r.length;++t)if(!w(n,r[t]))return!1;return!0}function M(n){switch(n.length){case 1:return function(n){return{x:n.x,y:n.y,r:n.r}}(n[0]);case 2:return z(n[0],n[1]);case 3:return B(n[0],n[1],n[2])}}function z(n,r){var t=n.x,e=n.y,i=n.r,u=r.x,o=r.y,f=r.r,a=u-t,c=o-e,h=f-i,l=Math.sqrt(a*a+c*c);return{x:(t+u+a/l*h)/2,y:(e+o+c/l*h)/2,r:(l+i+f)/2}}function B(n,r,t){var e=n.x,i=n.y,u=n.r,o=r.x,f=r.y,a=r.r,c=t.x,h=t.y,l=t.r,p=e-o,d=e-c,s=i-f,v=i-h,x=a-u,y=l-u,g=e*e+i*i-u*u,m=g-o*o-f*f+a*a,w=g-c*c-h*h+l*l,_=d*s-p*v,M=(s*w-v*m)/(2*_)-e,z=(v*x-s*y)/_,B=(d*m-p*w)/(2*_)-i,A=(p*y-d*x)/_,b=z*z+A*A-1,q=2*(u+M*z+B*A),E=M*M+B*B-u*u,S=-(Math.abs(b)>1e-6?(q+Math.sqrt(q*q-4*b*E))/(2*b):E/q);return{x:e+M+z*S,y:i+B+A*S,r:S}}function A(n,r,t){var e,i,u,o,f=n.x-r.x,a=n.y-r.y,c=f*f+a*a;c?(i=r.r+t.r,i*=i,o=n.r+t.r,i>(o*=o)?(e=(c+o-i)/(2*c),u=Math.sqrt(Math.max(0,o/c-e*e)),t.x=n.x-e*f-u*a,t.y=n.y-e*a+u*f):(e=(c+i-o)/(2*c),u=Math.sqrt(Math.max(0,i/c-e*e)),t.x=r.x+e*f-u*a,t.y=r.y+e*a+u*f)):(t.x=r.x+t.r,t.y=r.y)}function b(n,r){var t=n.r+r.r-1e-6,e=r.x-n.x,i=r.y-n.y;return t>0&&t*t>e*e+i*i}function q(n){var r=n._,t=n.next._,e=r.r+t.r,i=(r.x*t.r+t.x*r.r)/e,u=(r.y*t.r+t.y*r.r)/e;return i*i+u*u}function Node(n){this._=n,this.next=null,this.previous=null}function E(n,r){if(!(o=(t=n,n="object"==typeof t&&"length"in t?t:Array.from(t)).length))return 0;var t,e,i,u,o,f,a,c,h,l,p,d;if((e=n[0]).x=0,e.y=0,!(o>1))return e.r;if(i=n[1],e.x=-i.r,i.x=e.r,i.y=0,!(o>2))return e.r+i.r;A(i,e,u=n[2]),e=new Node(e),i=new Node(i),u=new Node(u),e.next=u.previous=i,i.next=e.previous=u,u.next=i.previous=e;n:for(c=3;c<o;++c){A(e._,i._,u=n[c]),u=new Node(u),h=i.next,l=e.previous,p=i._.r,d=e._.r;do{if(p<=d){if(b(h._,u._)){i=h,e.next=i,i.previous=e,--c;continue n}p+=h._.r,h=h.next}else{if(b(l._,u._)){(e=l).next=i,i.previous=e,--c;continue n}d+=l._.r,l=l.previous}}while(h!==l.next);for(u.previous=e,u.next=i,e.next=i.previous=i=u,f=q(e);(u=u.next)!==i;)(a=q(u))<f&&(e=u,f=a);i=e.next}for(e=[i._],u=i;(u=u.next)!==i;)e.push(u._);for(u=y(e,r),c=0;c<o;++c)(e=n[c]).x-=u.x,e.y-=u.y;return u.r}function S(n){return Math.sqrt(n.value)}function k(n){return function(r){r.children||(r.r=Math.max(0,+n(r)||0))}}function I(n,r,t){return function(e){if(i=e.children){var i,u,o,f=i.length,a=n(e)*r||0;if(a)for(u=0;u<f;++u)i[u].r+=a;if(o=E(i,t),a)for(u=0;u<f;++u)i[u].r-=a;e.r=o+a}}}function T(n){return function(r){var t=r.parent;r.r*=n,t&&(r.x=t.x+n*r.x,r.y=t.y+n*r.y)}}function j(n){n.x0=Math.round(n.x0),n.y0=Math.round(n.y0),n.x1=Math.round(n.x1),n.y1=Math.round(n.y1)}function O(n,r,t,e,i){for(var u,o=n.children,f=-1,a=o.length,c=n.value&&(e-r)/n.value;++f<a;)(u=o[f]).y0=t,u.y1=i,u.x0=r,u.x1=r+=u.value*c}var R={depth:-1},D={},L={};function $(n){return n.id}function N(n){return n.parentId}function P(n){let r=n.length;if(r<2)return"";for(;--r>1&&!C(n,r););return n.slice(0,r)}function C(n,r){if("/"===n[r]){let t=0;for(;r>0&&"\\"===n[--r];)++t;if(0==(1&t))return!0}return!1}function F(n,r){return n.parent===r.parent?1:2}function G(n){var r=n.children;return r?r[0]:n.t}function H(n){var r=n.children;return r?r[r.length-1]:n.t}function J(n,r,t){var e=t/(r.i-n.i);r.c-=e,r.s+=t,n.c+=e,r.z+=t,r.m+=t}function K(n,r,t){return n.a.parent===r.parent?n.a:t}function Q(n,r){this._=n,this.parent=null,this.children=null,this.A=null,this.a=this,this.z=0,this.m=0,this.c=0,this.s=0,this.t=null,this.i=r}function U(n,r,t,e,i){for(var u,o=n.children,f=-1,a=o.length,c=n.value&&(i-t)/n.value;++f<a;)(u=o[f]).x0=r,u.x1=e,u.y0=t,u.y1=t+=u.value*c}Q.prototype=Object.create(h.prototype);var V=(1+Math.sqrt(5))/2;function W(n,r,t,e,i,u){for(var o,f,a,c,h,l,p,d,s,v,x,y=[],g=r.children,m=0,w=0,_=g.length,M=r.value;m<_;){a=i-t,c=u-e;do{h=g[w++].value}while(!h&&w<_);for(l=p=h,x=h*h*(v=Math.max(c/a,a/c)/(M*n)),s=Math.max(p/x,x/l);w<_;++w){if(h+=f=g[w].value,f<l&&(l=f),f>p&&(p=f),x=h*h*v,(d=Math.max(p/x,x/l))>s){h-=f;break}s=d}y.push(o={value:h,dice:a<c,children:g.slice(m,w)}),o.dice?O(o,t,e,i,M?e+=c*h/M:u):U(o,t,e,M?t+=a*h/M:i,u),M-=h,m=w}return y}var X=function n(r){function t(n,t,e,i,u){W(r,n,t,e,i,u)}return t.ratio=function(r){return n((r=+r)>1?r:1)},t}(V);var Y=function n(r){function t(n,t,e,i,u){if((o=n._squarify)&&o.ratio===r)for(var o,f,a,c,h,l=-1,p=o.length,d=n.value;++l<p;){for(a=(f=o[l]).children,c=f.value=0,h=a.length;c<h;++c)f.value+=a[c].value;f.dice?O(f,t,e,i,d?e+=(u-e)*f.value/d:u):U(f,t,e,d?t+=(i-t)*f.value/d:i,u),d-=f.value}else n._squarify=o=W(r,n,t,e,i,u),o.ratio=r}return t.ratio=function(r){return n((r=+r)>1?r:1)},t}(V);n.Node=h,n.cluster=function(){var n=r,i=1,u=1,o=!1;function f(r){var f,a=0;r.eachAfter((function(r){var i=r.children;i?(r.x=function(n){return n.reduce(t,0)/n.length}(i),r.y=function(n){return 1+n.reduce(e,0)}(i)):(r.x=f?a+=n(r,f):0,r.y=0,f=r)}));var c=function(n){for(var r;r=n.children;)n=r[0];return n}(r),h=function(n){for(var r;r=n.children;)n=r[r.length-1];return n}(r),l=c.x-n(c,h)/2,p=h.x+n(h,c)/2;return r.eachAfter(o?function(n){n.x=(n.x-r.x)*i,n.y=(r.y-n.y)*u}:function(n){n.x=(n.x-l)/(p-l)*i,n.y=(1-(r.y?n.y/r.y:1))*u})}return f.separation=function(r){return arguments.length?(n=r,f):n},f.size=function(n){return arguments.length?(o=!1,i=+n[0],u=+n[1],f):o?null:[i,u]},f.nodeSize=function(n){return arguments.length?(o=!0,i=+n[0],u=+n[1],f):o?[i,u]:null},f},n.hierarchy=u,n.pack=function(){var n=null,r=1,t=1,e=d;function i(i){const u=x();return i.x=r/2,i.y=t/2,n?i.eachBefore(k(n)).eachAfter(I(e,.5,u)).eachBefore(T(1)):i.eachBefore(k(S)).eachAfter(I(d,1,u)).eachAfter(I(e,i.r/Math.min(r,t),u)).eachBefore(T(Math.min(r,t)/(2*i.r))),i}return i.radius=function(r){return arguments.length?(n=l(r),i):n},i.size=function(n){return arguments.length?(r=+n[0],t=+n[1],i):[r,t]},i.padding=function(n){return arguments.length?(e="function"==typeof n?n:s(+n),i):e},i},n.packEnclose=function(n){return y(n,x())},n.packSiblings=function(n){return E(n,x()),n},n.partition=function(){var n=1,r=1,t=0,e=!1;function i(i){var u=i.height+1;return i.x0=i.y0=t,i.x1=n,i.y1=r/u,i.eachBefore(function(n,r){return function(e){e.children&&O(e,e.x0,n*(e.depth+1)/r,e.x1,n*(e.depth+2)/r);var i=e.x0,u=e.y0,o=e.x1-t,f=e.y1-t;o<i&&(i=o=(i+o)/2),f<u&&(u=f=(u+f)/2),e.x0=i,e.y0=u,e.x1=o,e.y1=f}}(r,u)),e&&i.eachBefore(j),i}return i.round=function(n){return arguments.length?(e=!!n,i):e},i.size=function(t){return arguments.length?(n=+t[0],r=+t[1],i):[n,r]},i.padding=function(n){return arguments.length?(t=+n,i):t},i},n.stratify=function(){var n,r=$,t=N;function e(e){var i,u,o,f,a,l,p,d,s=Array.from(e),v=r,x=t,y=new Map;if(null!=n){const r=s.map(((r,t)=>function(n){let r=(n=`${n}`).length;C(n,r-1)&&!C(n,r-2)&&(n=n.slice(0,-1));return"/"===n[0]?n:`/${n}`}(n(r,t,e)))),t=r.map(P),i=new Set(r).add("");for(const n of t)i.has(n)||(i.add(n),r.push(n),t.push(P(n)),s.push(L));v=(n,t)=>r[t],x=(n,r)=>t[r]}for(o=0,i=s.length;o<i;++o)u=s[o],l=s[o]=new h(u),null!=(p=v(u,o,e))&&(p+="")&&(d=l.id=p,y.set(d,y.has(d)?D:l)),null!=(p=x(u,o,e))&&(p+="")&&(l.parent=p);for(o=0;o<i;++o)if(p=(l=s[o]).parent){if(!(a=y.get(p)))throw new Error("missing: "+p);if(a===D)throw new Error("ambiguous: "+p);a.children?a.children.push(l):a.children=[l],l.parent=a}else{if(f)throw new Error("multiple roots");f=l}if(!f)throw new Error("no root");if(null!=n){for(;f.data===L&&1===f.children.length;)f=f.children[0],--i;for(let n=s.length-1;n>=0&&(l=s[n],l.data===L);--n)l.data=null}if(f.parent=R,f.eachBefore((function(n){n.depth=n.parent.depth+1,--i})).eachBefore(c),f.parent=null,i>0)throw new Error("cycle");return f}return e.id=function(n){return arguments.length?(r=l(n),e):r},e.parentId=function(n){return arguments.length?(t=l(n),e):t},e.path=function(r){return arguments.length?(n=l(r),e):n},e},n.tree=function(){var n=F,r=1,t=1,e=null;function i(i){var a=function(n){for(var r,t,e,i,u,o=new Q(n,0),f=[o];r=f.pop();)if(e=r._.children)for(r.children=new Array(u=e.length),i=u-1;i>=0;--i)f.push(t=r.children[i]=new Q(e[i],i)),t.parent=r;return(o.parent=new Q(null,0)).children=[o],o}(i);if(a.eachAfter(u),a.parent.m=-a.z,a.eachBefore(o),e)i.eachBefore(f);else{var c=i,h=i,l=i;i.eachBefore((function(n){n.x<c.x&&(c=n),n.x>h.x&&(h=n),n.depth>l.depth&&(l=n)}));var p=c===h?1:n(c,h)/2,d=p-c.x,s=r/(h.x+p+d),v=t/(l.depth||1);i.eachBefore((function(n){n.x=(n.x+d)*s,n.y=n.depth*v}))}return i}function u(r){var t=r.children,e=r.parent.children,i=r.i?e[r.i-1]:null;if(t){!function(n){for(var r,t=0,e=0,i=n.children,u=i.length;--u>=0;)(r=i[u]).z+=t,r.m+=t,t+=r.s+(e+=r.c)}(r);var u=(t[0].z+t[t.length-1].z)/2;i?(r.z=i.z+n(r._,i._),r.m=r.z-u):r.z=u}else i&&(r.z=i.z+n(r._,i._));r.parent.A=function(r,t,e){if(t){for(var i,u=r,o=r,f=t,a=u.parent.children[0],c=u.m,h=o.m,l=f.m,p=a.m;f=H(f),u=G(u),f&&u;)a=G(a),(o=H(o)).a=r,(i=f.z+l-u.z-c+n(f._,u._))>0&&(J(K(f,r,e),r,i),c+=i,h+=i),l+=f.m,c+=u.m,p+=a.m,h+=o.m;f&&!H(o)&&(o.t=f,o.m+=l-h),u&&!G(a)&&(a.t=u,a.m+=c-p,e=r)}return e}(r,i,r.parent.A||e[0])}function o(n){n._.x=n.z+n.parent.m,n.m+=n.parent.m}function f(n){n.x*=r,n.y=n.depth*t}return i.separation=function(r){return arguments.length?(n=r,i):n},i.size=function(n){return arguments.length?(e=!1,r=+n[0],t=+n[1],i):e?null:[r,t]},i.nodeSize=function(n){return arguments.length?(e=!0,r=+n[0],t=+n[1],i):e?[r,t]:null},i},n.treemap=function(){var n=X,r=!1,t=1,e=1,i=[0],u=d,o=d,f=d,a=d,c=d;function h(n){return n.x0=n.y0=0,n.x1=t,n.y1=e,n.eachBefore(l),i=[0],r&&n.eachBefore(j),n}function l(r){var t=i[r.depth],e=r.x0+t,h=r.y0+t,l=r.x1-t,p=r.y1-t;l<e&&(e=l=(e+l)/2),p<h&&(h=p=(h+p)/2),r.x0=e,r.y0=h,r.x1=l,r.y1=p,r.children&&(t=i[r.depth+1]=u(r)/2,e+=c(r)-t,h+=o(r)-t,(l-=f(r)-t)<e&&(e=l=(e+l)/2),(p-=a(r)-t)<h&&(h=p=(h+p)/2),n(r,e,h,l,p))}return h.round=function(n){return arguments.length?(r=!!n,h):r},h.size=function(n){return arguments.length?(t=+n[0],e=+n[1],h):[t,e]},h.tile=function(r){return arguments.length?(n=p(r),h):n},h.padding=function(n){return arguments.length?h.paddingInner(n).paddingOuter(n):h.paddingInner()},h.paddingInner=function(n){return arguments.length?(u="function"==typeof n?n:s(+n),h):u},h.paddingOuter=function(n){return arguments.length?h.paddingTop(n).paddingRight(n).paddingBottom(n).paddingLeft(n):h.paddingTop()},h.paddingTop=function(n){return arguments.length?(o="function"==typeof n?n:s(+n),h):o},h.paddingRight=function(n){return arguments.length?(f="function"==typeof n?n:s(+n),h):f},h.paddingBottom=function(n){return arguments.length?(a="function"==typeof n?n:s(+n),h):a},h.paddingLeft=function(n){return arguments.length?(c="function"==typeof n?n:s(+n),h):c},h},n.treemapBinary=function(n,r,t,e,i){var u,o,f=n.children,a=f.length,c=new Array(a+1);for(c[0]=o=u=0;u<a;++u)c[u+1]=o+=f[u].value;!function n(r,t,e,i,u,o,a){if(r>=t-1){var h=f[r];return h.x0=i,h.y0=u,h.x1=o,void(h.y1=a)}var l=c[r],p=e/2+l,d=r+1,s=t-1;for(;d<s;){var v=d+s>>>1;c[v]<p?d=v+1:s=v}p-c[d-1]<c[d]-p&&r+1<d&&--d;var x=c[d]-l,y=e-x;if(o-i>a-u){var g=e?(i*y+o*x)/e:o;n(r,d,x,i,u,g,a),n(d,t,y,g,u,o,a)}else{var m=e?(u*y+a*x)/e:a;n(r,d,x,i,u,o,m),n(d,t,y,i,m,o,a)}}(0,a,n.value,r,t,e,i)},n.treemapDice=O,n.treemapResquarify=Y,n.treemapSlice=U,n.treemapSliceDice=function(n,r,t,e,i){(1&n.depth?U:O)(n,r,t,e,i)},n.treemapSquarify=X,Object.defineProperty(n,"__esModule",{value:!0})}));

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
              <a class="btn sm primary" href="${buildDocHref(selected.id, "beginner")}">쉽게 읽기 열기</a>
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


// --- fixed-diagrams.js ---
const layouts = {
  housing: {
    title:"집을 받는 두 가지 방법", desc:"집을 사는 경우와 빌리는 경우를 나누어 보세요.", height:350,
    nodes:[
      ["root",260,0,"주택 공급","집을 받을 기회를 신청합니다.","구매 또는 임대에 따라 신청 조건과 계약 방식이 달라집니다."],
      ["buy",70,120,"분양","집을 사는 방식","민간분양과 공공분양 등이 있습니다. 집값, 공급별 자격과 계약 일정을 확인합니다."],
      ["rent",450,120,"임대","집을 빌려 사는 방식","행복주택, 국민임대, 매입임대, 전세임대 등 유형에 따라 대상·소득·자산 조건이 다릅니다."],
      ["private",0,240,"민간분양","민간 사업자의 공급","공고에서 주택 분류와 신청 기준을 확인합니다."],
      ["public",180,240,"공공분양","공공기관의 공급","무주택, 통장 납입 등 해당 공고 조건을 확인합니다."],
      ["rtypes",450,240,"여러 임대 유형","행복·국민·매입·전세","임대 유형별로 신청 대상과 계약 조건이 다릅니다."]
    ],edges:[["root","buy"],["root","rent"],["buy","private"],["buy","public"],["rent","rtypes"]]
  },
  supply:{
    title:"공고 하나에 연결되는 정보",desc:"집 종류와 신청 물량을 따로 확인해야 하는 이유입니다.",height:390,
    nodes:[
      ["notice",260,0,"한빛아파트 공고","가상 100세대","공고일, 주소, 공식 원문 등 전체 정보를 담습니다."],
      ["model59",40,120,"59㎡ 집","50세대","면적과 구조, 집값, 일반·특별 물량을 확인합니다."],
      ["model84",480,120,"84㎡ 집","50세대","같은 공고라도 집 종류별 가격과 신청 물량이 다릅니다."],
      ["gen",40,245,"일반공급","59㎡ 30 / 84㎡ 25","특정 지원 대상이 아닌 일반 신청 물량입니다. 기본 자격과 통장 기준을 확인합니다."],
      ["special",480,245,"특별공급","59㎡ 20 / 84㎡ 25","처음 집을 사는 사람 등 별도 대상과 조건이 있는 물량입니다."],
      ["schedule",260,350,"접수 일정","공급·지역·순위별","같은 날짜여도 신청 대상이 다른 일정은 구분합니다."]
    ],edges:[["notice","model59"],["notice","model84"],["model59","gen"],["model59","special"],["model84","gen"],["model84","special"],["gen","schedule"],["special","schedule"]]
  },
  eligibility:{
    title:"내 청약 조건은 어떻게 확인하나요?",desc:"각 조건은 별도로 판단하고, 확인할 수 없는 조건을 통과시키지 않습니다.",height:425,
    nodes:[
      ["input",300,0,"공고 + 내 답변","기준일과 집 종류 확인","공식 모집공고와 사용자가 알려 준 최신 정보를 가져옵니다."],
      ["age",0,120,"기본 자격","신청할 수 있나요?","나이, 신청 대상 지역 등 공고에서 정한 기본 조건을 확인합니다."],
      ["rank",200,120,"순위","어느 순서인가요?","청약통장 기간 등 기준에 따른 1·2순위입니다. 첫 연결에서는 순위를 확정하지 않습니다."],
      ["area",400,120,"지역 우선","먼저 고려되나요?","우선 지역 거주 조건에 해당하는지 별도로 확인합니다. 신청 가능 여부와 다릅니다."],
      ["points",600,120,"가점·추첨","어떻게 선정하나요?","실제 선정 기준입니다. 첫 연결에서는 가점을 계산하지 않습니다."],
      ["review",300,265,"추가 확인 필요","일부 조건만 확인","중간 발표에서는 검증된 일반공급 조건과 통장·접수 후보만 안내하며 전체 자격을 확정하지 않습니다."]
    ],edges:[["input","age"],["input","rank"],["input","area"],["input","points"],["age","review"],["rank","review"],["area","review"],["points","review"]]
  },
  system:{
    title:"마이청약 서버 안에서 정보가 움직이는 과정",desc:"각 상자를 누르면 우리 팀이 어떤 일을 구현하는지 볼 수 있습니다.",height:430,
    nodes:[
      ["external",0,0,"청약홈","공식 공고 제공","다른 기관의 서버에서 공고·집 종류·공급·일정을 가져옵니다."],
      ["collect",230,0,"공고 수집","확인하고 저장","가져온 정보를 정리하고 중복을 막습니다. 외부 장애로 기존 정보를 지우지 않습니다."],
      ["db",460,0,"정보 저장소","공고·공급·일정","정보를 일정한 규칙으로 저장하고 조회할 수 있게 합니다."],
      ["user",0,190,"사용자 화면","공고 선택·답변 입력","비회원도 공고를 선택하고 필요한 질문에 답할 수 있습니다."],
      ["api",230,190,"마이청약 서버","요청 접수 및 처리","공고 조회와 답변 저장, 자격 분석 기능을 연결합니다."],
      ["draft",460,190,"임시 답변","최초 저장 후 7일","같은 브라우저의 답변인지 확인하고 기한이 지나면 접근을 차단합니다."],
      ["result",230,355,"분석 결과","조건·이유·공식 원문","확인된 규칙만 적용하고 전체 결과는 추가 확인 필요로 안내합니다."]
    ],edges:[["external","collect","right"],["collect","db","right"],["user","api","right"],["db","api"],["api","draft","right"],["api","result"]]
  }
};
const FIXED_ROWS={
 housing:[{ids:["root"]},{arrow:"구매 또는 임대"},{branches:[{ids:["buy"],children:["private","public"]},{ids:["rent"],children:["rtypes"]}]}],
 supply:[{ids:["notice"]},{arrow:"집 종류별로 구분"},{ids:["model59","model84"]},{arrow:"각 집 종류의 일반·특별 물량"},{ids:["gen","special"]},{arrow:"공급 방식과 순위에 맞는 날짜 확인"},{ids:["schedule"]}],
 eligibility:[{ids:["input"]},{arrow:"각 조건을 따로 확인"},{ids:["age","rank","area","points"]},{arrow:"확인 결과를 모아 안내"},{ids:["review"]}],
 system:[{ids:["external","collect","db"],chain:true},{arrow:"저장한 공고를 조회"},{ids:["user","api","draft"],chain:true},{arrow:"서버에서 공고와 답변을 비교"},{ids:["result"]}]
};
function fixedMount(container,kind){
 const graph=layouts[kind];if(!graph)return;
 const section=document.createElement("section");section.className="fixed-diagram";section.setAttribute("aria-label",graph.title);
 const header=document.createElement("div");header.className="fixed-diagram-head";
 const heading=document.createElement("h3");heading.textContent=graph.title;
 const desc=document.createElement("p");desc.textContent=graph.desc;header.append(heading,desc);
 const body=document.createElement("div");body.className="fixed-diagram-body";
 const detail=document.createElement("div");detail.className="fixed-diagram-detail";detail.setAttribute("aria-live","polite");
 const title=document.createElement("strong"),paragraph=document.createElement("p");detail.append(title,paragraph);
 const buttons=new Map();
 function select(id){const n=graph.nodes.find(x=>x[0]===id);if(!n)return;const related=new Set(graph.edges.filter(e=>e[0]===id||e[1]===id).flatMap(e=>e.slice(0,2)).filter(x=>x!==id));for(const [key,btn] of buttons){btn.setAttribute("aria-pressed",String(key===id));btn.classList.toggle("is-related",related.has(key));}body.querySelectorAll("path[data-from]").forEach(p=>p.classList.toggle("is-active",p.dataset.from===id||p.dataset.to===id));title.textContent=n[3];paragraph.textContent=n[5];if(container.closest(".readable-document"))readableGlossary(detail);}
 function button(id){const n=graph.nodes.find(x=>x[0]===id);const btn=document.createElement("button");btn.type="button";btn.className="fixed-diagram-node";btn.dataset.fixedNode=id;btn.setAttribute("aria-pressed","false");const t=document.createElement("strong");t.textContent=n[3];const sub=document.createElement("small");sub.textContent=n[4];btn.append(t,sub);btn.addEventListener("click",()=>select(id));buttons.set(id,btn);return btn;}
 function row(ids,chain=false){const div=document.createElement("div");div.className="fixed-diagram-row"+(chain?" chain":"");div.dataset.count=ids.length;div.style.setProperty("--count",ids.length);ids.forEach((id,i)=>{if(i&&chain){const a=document.createElement("span");a.className="fixed-chain-arrow";a.setAttribute("aria-hidden","true");a.textContent="→";div.append(a);}div.append(button(id));});return div;}
 function arrow(label){const div=document.createElement("div");div.className="fixed-diagram-arrow";const line=document.createElement("span");line.setAttribute("aria-hidden","true");line.textContent="↓";const text=document.createElement("small");text.textContent=label;div.append(line,text);return div;}
 if(kind==="housing"&&window.d3?.tree){mountD3Housing(body,button);}else FIXED_ROWS[kind].forEach(item=>{
   if(item.arrow)body.append(arrow(item.arrow));
   else if(item.branches){const branches=document.createElement("div");branches.className="fixed-branches";item.branches.forEach(branch=>{const group=document.createElement("div");group.className="fixed-branch";group.append(row(branch.ids),arrow("종류"),row(branch.children));branches.append(group);});body.append(branches);}
   else body.append(row(item.ids,item.chain));
 });
 const hint=document.createElement("p");hint.className="fixed-diagram-hint";hint.textContent="상자를 누르면 아래에 자세한 설명이 나옵니다.";
 section.append(header,body,detail,hint);container.replaceChildren(section);select(graph.nodes[0][0]);
}

const d3TreePlan = (function(){
 const data={id:"root",children:[{id:"buy",children:[{id:"private"},{id:"public"}]},{id:"rent",children:[{id:"rtypes"}]}]};
 return function(){
   const root=window.d3.hierarchy(data);
   window.d3.tree().nodeSize([1,1]).separation(()=>1)(root);
   const nodes=root.descendants(),lo=Math.min(...nodes.map(n=>n.x)),hi=Math.max(...nodes.map(n=>n.x));
   const x=n=>1000*(1/6+(n.x-lo)/(hi-lo)*2/3);
   return {nodes:nodes.map(n=>({id:n.data.id,x:x(n),y:n.depth*104})),links:root.links().map(l=>({from:l.source.data.id,to:l.target.data.id,x1:x(l.source),y1:l.source.depth*104+76,x2:x(l.target),y2:l.target.depth*104}))};
 };
})();
function mountD3Housing(body,button){
 const plan=d3TreePlan(),canvas=document.createElement("div");canvas.className="fixed-d3-tree";
 const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 1000 284");svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");
 for(const l of plan.links){const p=document.createElementNS(ns,"path");const y=(l.y1+l.y2)/2;p.setAttribute("d","M"+l.x1+" "+l.y1+" V"+y+" H"+l.x2+" V"+l.y2);p.setAttribute("vector-effect","non-scaling-stroke");p.dataset.from=l.from;p.dataset.to=l.to;svg.append(p);}
 canvas.append(svg);
 for(const n of plan.nodes){const btn=button(n.id);btn.style.left=(n.x/10)+"%";btn.style.top=n.y+"px";canvas.append(btn);}
 body.append(canvas);
}


// --- diagram-interactions.js ---
function diagramElement(tag,className,text){
 const el=document.createElement(tag);
 if(className)el.className=className;
 if(text!==undefined)el.textContent=text;
 return el;
}
const DIAGRAM_DOC_LINKS={
 "31c05d45719aca6e":{P:"service-plan",R:"mvp-spec",Rule:"eligibility-rules",API:"openapi-first",ERD:"erd-schema",SEC:"security",ARC:"architecture"},
 "b790d3178e49e33d":{API:"openapi-first",Member:"security",Housing:"erd-schema",Eligibility:"eligibility-rules",Finance:"mvp-spec",Geo:"data-api-research",Match:"mvp-spec",Interest:"service-plan",Notify:"service-plan",Collector:"data-api-research",Repo:"erd-schema",DB:"erd-schema",Public:"data-api-research",Maps:"data-api-research"}
};
function mountDiagramInteraction(host,info,scroll,initial=null,onSelect=()=>{}){
 const panel=diagramElement("div","diagram-inspector");
 const toolbar=diagramElement("div","diagram-inspector-toolbar");
 const select=diagramElement("select","diagram-select");
 select.setAttribute("aria-label","다이어그램 구성 요소 선택");
 const reset=diagramElement("option","","전체 보기");reset.value="";select.append(reset);
 for(const node of info.nodes){const o=diagramElement("option","",node.label);o.value=node.id;select.append(o);}
 toolbar.append(select);
 const previous=diagramElement("button","btn sm","이전"),next=diagramElement("button","btn sm","다음");
 previous.type=next.type="button";
 const sequence=info.nodes.filter(n=>n.kind==="message");
 if(sequence.length){previous.setAttribute("aria-label","이전 동작");next.setAttribute("aria-label","다음 동작");toolbar.append(previous,next);}
 const detail=diagramElement("div","diagram-inspector-detail");
 detail.setAttribute("aria-live","polite");panel.append(toolbar,detail);
 scroll.before(panel);
 const layers=[];
 const ns="http://www.w3.org/2000/svg";
 for(const mode of ["light","dark"]){
  const img=scroll.querySelector("img.diagram-"+mode);
  if(!img)continue;
  const variant=info.variants[mode],stage=diagramElement("div","diagram-stage diagram-stage-"+mode);
  stage.style.setProperty("--diagram-width",img.getAttribute("width")+"px");
  img.replaceWith(stage);stage.append(img);
  const overlay=document.createElementNS(ns,"svg");
  overlay.setAttribute("viewBox","0 0 1000 1000");overlay.setAttribute("preserveAspectRatio","none");overlay.setAttribute("aria-hidden","true");overlay.classList.add("diagram-edge-overlay");stage.append(overlay);
  const paths=variant.edges.map(edge=>{
   const line=document.createElementNS(ns,"polyline");line.setAttribute("points",edge.points.map(p=>p.join(",")).join(" "));line.setAttribute("vector-effect","non-scaling-stroke");overlay.append(line);return {edge,line};
  });
  const buttons=[];
  for(const rect of variant.rects){
   const n=info.nodes.find(x=>x.id===rect.id);if(!n)continue;
   const button=diagramElement("button","diagram-hit");
   button.type="button";button.dataset.diagramNode=rect.id;button.title=n.label;button.setAttribute("aria-label",n.label+" 설명");
   const [x,y,w,h]=rect.box;Object.assign(button.style,{left:x/10+"%",top:y/10+"%",width:w/10+"%",height:h/10+"%"});
   button.addEventListener("click",()=>show(rect.id));stage.append(button);buttons.push(button);
  }
  layers.push({paths,buttons});
 }
 let current=null;
 function show(id){
  const node=info.nodes.find(x=>x.id===id);current=node?.id||null;
  select.value=current||"";
  const related=new Set(),connections=info.variants.light.edges.filter(e=>e.from===current||e.to===current||e.step===current);
  if(current)for(const edge of connections){if(edge.from!==current)related.add(edge.from);if(edge.to!==current)related.add(edge.to);}
  for(const layer of layers){
   for(const {edge,line} of layer.paths)line.classList.toggle("is-active",!!current&&(edge.from===current||edge.to===current||edge.step===current));
   for(const btn of layer.buttons){const chosen=btn.dataset.diagramNode===current;btn.setAttribute("aria-pressed",String(chosen));btn.classList.toggle("is-related",!chosen&&related.has(btn.dataset.diagramNode));}
  }
  detail.replaceChildren();
  if(!node){detail.append(diagramElement("p","muted","그림 속 요소를 선택하면 역할과 연결 관계를 확인할 수 있습니다."));}
  else{
   detail.append(diagramElement("strong","diagram-detail-title",node.label),diagramElement("p","",node.description));
   const peers=info.nodes.filter(n=>related.has(n.id));
   if(peers.length){const row=diagramElement("div","diagram-peer-list");row.append(diagramElement("span","muted","연결 요소:"));for(const peer of peers){const b=diagramElement("button","diagram-peer",peer.label);b.type="button";b.addEventListener("click",()=>show(peer.id));row.append(b);}detail.append(row);}
   const doc=DIAGRAM_DOC_LINKS[host.dataset.diagramId]?.[current];
   if(doc&&DATA.documents.some(d=>d.id===doc)){const a=diagramElement("a","diagram-doc-link","관련 문서: "+DATA.documents.find(d=>d.id===doc).shortTitle);a.href="#/docs/"+doc;a.addEventListener("click",()=>{if(host instanceof HTMLDialogElement)host.close();});detail.append(a);}
  }
  if(host.closest(".readable-document")||host.dataset.readableTerms==="true")readableGlossary(detail);
  const idx=sequence.findIndex(n=>n.id===current);
  previous.disabled=idx<=0;next.disabled=idx===sequence.length-1;
  onSelect(current);
 }
 select.addEventListener("change",()=>show(select.value));
 previous.addEventListener("click",()=>{const idx=sequence.findIndex(n=>n.id===current);if(idx>0)show(sequence[idx-1].id);});
 next.addEventListener("click",()=>{const idx=sequence.findIndex(n=>n.id===current);if(idx<sequence.length-1)show(sequence[idx+1].id);});
 show(initial);
 return {select:show,current:()=>current};
}
function bindSourceDiagrams(root){
 root.querySelectorAll(".source-diagram").forEach(figure=>{
  const caption=figure.querySelector("figcaption"),scroll=figure.querySelector(".diagram-scroll"),info=DATA.diagramInteractions?.[figure.dataset.diagramId];
  if(!caption||!scroll||!info)return;
  const source=scroll.cloneNode(true);
  const controls=mountDiagramInteraction(figure,info,scroll);
  const actions=diagramElement("span","diagram-caption-actions");
  const btn=diagramElement("button","btn sm ghost diagram-enlarge","크게 보기");btn.type="button";actions.append(btn);caption.append(actions);
  if(figure.dataset.diagramId==="b790d3178e49e33d"&&figure.closest(".readable-document")){
   const toggle=diagramElement("button","btn sm ghost","상세 구조 접기");toggle.type="button";toggle.setAttribute("aria-expanded","true");
   actions.prepend(toggle);
   toggle.addEventListener("click",()=>{
    const expanded=toggle.getAttribute("aria-expanded")==="true";
    toggle.setAttribute("aria-expanded",String(!expanded));toggle.textContent=expanded?"상세 구조 펼치기":"상세 구조 접기";
    scroll.hidden=expanded;figure.querySelector(".diagram-inspector").hidden=expanded;btn.hidden=expanded;
   });
  }
  btn.addEventListener("click",()=>{
   const dlg=diagramElement("dialog","diagram-dialog");dlg.dataset.diagramId=figure.dataset.diagramId;dlg.dataset.readableTerms=String(!!figure.closest(".readable-document"));dlg.setAttribute("aria-label",info.title);
   const header=diagramElement("div","diagram-dialog-header"),close=diagramElement("button","btn sm","닫기");close.type="button";header.append(diagramElement("strong","",info.title),close);
   const body=source.cloneNode(true);dlg.append(header,body);document.body.append(dlg);
   mountDiagramInteraction(dlg,info,body,controls.current(),id=>controls.select(id));
   close.addEventListener("click",()=>dlg.close());
   dlg.addEventListener("close",()=>{dlg.remove();btn.focus({preventScroll:true});},{once:true});
   dlg.showModal();close.focus();
  });
 });
}
const API_FIRST_STEPS={
 "op-listAnnouncements":[["요청","지역·페이지 등 검색 조건을 보냅니다."],["입력 확인","허용 지역과 페이지 범위, 정렬 조건을 검사합니다."],["저장소 조회","공고 목록 조건으로 검색하고 최신순과 ID 기준을 적용합니다."],["응답","200으로 목록을 반환합니다. 잘못된 조건은 400입니다."]],
 "op-getAnnouncement":[["요청","주소 경로의 announcementId로 공고 하나를 요청합니다."],["입력 확인","양수 ID 범위와 형식을 확인합니다. 잘못된 ID는 400입니다."],["저장소 조회","같은 공고의 단지·주택형·공급·일정을 한 버전의 정보로 가져옵니다."],["응답","200으로 상세 정보를 반환하거나, 존재하지 않으면 404입니다."]],
 "op-createGuestDraft":[["요청","최초 답변을 JSON으로 전송합니다. 로그인 JWT는 필요하지 않습니다."],["입력·출처 확인","허용된 질문, 날짜 등 형식과 Origin을 확인합니다."],["임시 저장","안전한 토큰을 발급하고 해시와 답변, 최초 저장 기준 만료 시각을 저장합니다."],["응답","201과 쿠키를 발급합니다. 중복 저장 등 오류 조건은 계약을 따릅니다."]],
 "op-getGuestDraft":[["요청","같은 브라우저에서 쿠키를 보내 답변을 복원합니다."],["쿠키 확인","유효한 토큰의 해시와 만료 시각을 확인합니다."],["조회","해당 임시 답변만 가져오며 보관 기간은 늘리지 않습니다."],["응답","유효하면 200, 없거나 만료됐다면 404입니다."]],
 "op-replaceGuestDraft":[["요청","쿠키와 전체 교체할 답변을 보냅니다."],["검사","Origin, 입력 계약, 쿠키와 만료 시각을 검사합니다."],["갱신","허용된 답변을 전체 교체합니다. 누락과 null을 구분하며 만료 시각을 유지합니다."],["응답","200 또는 검증·만료 등 계약에 정의된 오류를 반환합니다."]],
 "op-deleteGuestDraft":[["요청","임시 답변 삭제 요청을 전송합니다."],["출처 확인","변경 요청이 허용된 Origin에서 왔는지 확인합니다."],["삭제","유효한 쿠키에 대응하는 행을 삭제하고 쿠키 만료를 지시합니다."],["응답","쿠키 누락·만료 상황도 204입니다. Origin 거절이나 요청 제한은 별도 오류입니다."]],
 "op-analyzeGuestEligibility":[["요청","공고·공급 ID, 선택 주택형 정보와 비회원 쿠키를 전송합니다."],["임시 답변 확인","먼저 쿠키의 소유와 만료를 확인하고 최신 답변을 읽습니다."],["공고·규칙 확인","공고·공급·주택형 관계와 버전, 법령 및 공고별 근거를 대조합니다."],["응답","검증된 조건 결과·이유·접수 후보를 반환합니다. 첫 통합 종합 상태는 NEEDS_REVIEW입니다."]]
};
function renderApiFlow(doc,t,op){
 if(doc.id!=="openapi-first"||!API_FIRST_STEPS[t.id])return "";
 const steps=API_FIRST_STEPS[t.id];
 return '<section class="api-flow" aria-label="요청 처리 흐름" data-api-flow="'+esc(t.id)+'"><h4>요청 처리 흐름</h4><div class="api-flow-steps">'+steps.map((step,i)=>'<button type="button" class="api-flow-step" data-step="'+i+'" aria-pressed="'+(i===0)+'"><span>'+String(i+1)+'</span>'+esc(step[0])+'</button>').join("")+'</div><p class="api-flow-detail" aria-live="polite">'+esc(steps[0][1])+'</p><div class="api-flow-actions"><button type="button" class="btn sm" data-prev disabled>이전</button><button type="button" class="btn sm" data-next>다음</button></div></section>';
}
function bindApiFlows(root){
 root.querySelectorAll("[data-api-flow]").forEach(el=>{
  const steps=API_FIRST_STEPS[el.dataset.apiFlow];if(!steps)return;
  const buttons=[...el.querySelectorAll("[data-step]")],prev=el.querySelector("[data-prev]"),next=el.querySelector("[data-next]");
  let active=0;
  function show(i){active=Math.max(0,Math.min(steps.length-1,i));buttons.forEach((btn,j)=>btn.setAttribute("aria-pressed",String(j===active)));el.querySelector(".api-flow-detail").textContent=steps[active][1];if(el.closest(".readable-document"))readableGlossary(el.querySelector(".api-flow-detail"));prev.disabled=active===0;next.disabled=active===steps.length-1;}
  buttons.forEach((btn,i)=>btn.addEventListener("click",()=>show(i)));prev.addEventListener("click",()=>show(active-1));next.addEventListener("click",()=>show(active+1));show(0);
 });
}
function renderErdDataExample(){
 return '<section class="erd-data-example"><h4>공고·단지·주택형이 연결되는 예</h4><p class="muted">가상 데이터 · 실제 저장 항목의 일부만 표시</p><div class="erd-example-grid"><div><strong>ANNOUNCEMENT · 공고</strong><dl><dt>id</dt><dd>101</dd><dt>title</dt><dd>한빛아파트 (가상)</dd></dl></div><div><strong>NOTICE_COMPLEX · 단지</strong><dl><dt>id</dt><dd>201</dd><dt>announcement_id</dt><dd class="erd-ref">101</dd></dl></div><div><strong>HOUSING_MODEL · 주택형</strong><dl><dt>id</dt><dd>301 / 302</dd><dt>announcement_id</dt><dd class="erd-ref">101</dd><dt>notice_complex_id</dt><dd>201</dd><dt>exclusive_area_m2</dt><dd>59 / 84</dd></dl></div><div><strong>ANNOUNCEMENT_SUPPLY · 공급</strong><dl><dt>id</dt><dd>401</dd><dt>announcement_id</dt><dd class="erd-ref">101</dd><dt>type</dt><dd>GENERAL</dd></dl></div><div><strong>HOUSING_MODEL_SUPPLY · 물량</strong><dl><dt>announcement_id</dt><dd class="erd-ref">101</dd><dt>housing_model_id</dt><dd>301</dd><dt>supply_id</dt><dd>401</dd><dt>household_count</dt><dd>30</dd><dt>status</dt><dd>CONFIRMED</dd></dl></div></div><p>공고 ID 101로 단지·주택형·공급을 확인합니다. 연결 테이블은 주택형 301과 공급 401의 물량 30을 기록합니다. 같은 공고에 속하는 조합인지도 복합 FK로 검사합니다.</p></section>';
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
  (anchorEl.closest("dialog[open]")||document.body).appendChild(pop);
  activePopover = pop;

  activePopoverAnchor = anchorEl;
  positionGlossaryPopover();

  pop.querySelector("[data-close-pop]").focus({preventScroll:true});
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
          <img class="brand-mark" src="data:image/png;base64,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" alt="" width="28" height="28" />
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

          <span>정본 문서 ${DATA.documents.length}건 · 첫 통합 API 7개</span>
          ${
            st.lastLocation && st.lastLocation !== "#/" && st.lastLocation.startsWith("#/")
              ? `<a class="text-link" href="${esc(st.lastLocation)}">마지막 위치 이어보기 ${ICONS.arrowRight}</a>`
              : ""
          }
        </div>
      </section>

      <section class="cg-home-entry" aria-label="청약 입문 안내">
        <div><h2>청약이 무엇인지부터 이해하기</h2><p>청약의 종류, 신청 과정, 공고 읽는 법과 마이청약의 개발 목표.</p></div>
        <a class="btn primary" href="#/cheongyak">청약 입문서 열기</a>
      </section>
      <section aria-label="핵심 진입 경로" class="entry-grid">
        <a class="entry-card" href="#/start">
          <div class="entry-num"><span>01 · 온보딩</span></div>
          <h2>처음부터 이해하기</h2>
          <p>서비스가 푸는 문제부터 서버 요청 흐름, 설계문서 관계도, 전원 필수 문서 순서까지 차근차근 따라갑니다.</p>
          <span class="entry-cta">시작 가이드 열기 ${ICONS.arrowRight}</span>
        </a>

        <a class="entry-card" href="#/docs">
          <div class="entry-num"><span>02 · 통합 뷰어</span><span>${DATA.documents.length}건 수록</span></div>
          <h2>설계문서 찾아보기</h2>
          <p>필수·업무별·심화·참고로 정리된 모든 설계문서를 '쉽게 읽기'와 '원본 문서'에서 확인하고 검색합니다.</p>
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
            기존 설계 문서는 <code>origin/develop@${esc(DATA.sourceHeadShort)}</code> 기준이며, <a href="#/docs/ci-cd">CI/CD 운영 기준</a>은 이후 저장소 보호 설정까지 반영한 별도 최신 문서입니다.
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
          </div>
          <p style="margin-top:4px;font-size:14px;" class="muted">
            처음부터 끝까지 다 외울 필요는 없습니다. 아래 필수 문서를 '쉽게 읽기'로 먼저 훑고, 내 담당 기능으로 넘어가세요.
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
                  </div>
                  <h3>${esc(d.title)}</h3>
                  <p>${esc(d.summary)}</p>
                </div>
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
                    </div>
                    <h2 style="font-size:16px;margin:5px 0 4px;">${esc(d.title)}</h2>
                    <p>${esc(d.summary)}</p>
                    <div class="mono muted" style="font-size:11.5px;margin-top:6px;">
                      ${esc(d.path)} · 대상: ${esc(d.audience)}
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
  const article = document.getElementById("original-prose") || document.querySelector('.doc-main .plain-prose') || document.querySelector('.cg');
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
    const readingLine = Math.max(Number.isFinite(padding) ? padding : 100, document.querySelector(".mode-tabs")?.getBoundingClientRect().bottom || 0) + 24;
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
    document.querySelector(".doc-mobile-toc")?.removeAttribute("open"); const top = Math.max(84, document.querySelector(".mode-tabs")?.getBoundingClientRect().height + 64 || 84) + 12; window.scrollTo({ top: window.scrollY + target.element.getBoundingClientRect().top - top, behavior: "instant" });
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
  const tocLinks = activeToc.map((t,index)=>'<a data-toc-target="'+esc(t.id)+'" href="'+buildDocHref(doc.id,isOriginal?"original":"beginner",t.id)+'" class="'+(t.level>=3?"subheading":"")+'"'+((anchor?anchor===t.id:index===0)?' aria-current="location"':"")+'>'+esc(isOriginal||!doc.apiLearning?t.text:easyHeading(doc,t))+'</a>').join("");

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
          <h1>${esc(doc.title)}</h1>
          <p class="doc-summary">${esc(doc.summary)}</p>
          <div class="doc-meta-grid">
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
                ${doc.conflicts.map((c) => `<p>• ${esc(c)}</p>`).join("")}
              </div>`
            : ""
        }

        <div class="mode-tabs">
          <div class="tablist" role="tablist" aria-label="문서 열람 모드">
            <button type="button" class="tab-btn" role="tab" id="tab-beginner"
              aria-selected="${!isOriginal}" data-switch-tab="beginner">
              ${ICONS.book} 쉽게 읽기
            </button>
            <button type="button" class="tab-btn" role="tab" id="tab-original"
              aria-selected="${isOriginal}" data-switch-tab="original">
              ${ICONS.fileText} 원본 문서
            </button>
          </div>

        </div>

        ${hasToc ? `<details class="doc-mobile-toc"><summary>목차</summary><nav aria-label="문서 목차">${tocLinks}</nav></details>` : ""}
        <div role="tabpanel" aria-labelledby="${isOriginal ? "tab-original" : "tab-beginner"}">
          ${isOriginal ? renderOriginalPanel(doc) : renderBeginnerPanel(doc, g, st)}
        </div>
      </article>

      ${
        hasToc
          ? `<aside class="doc-toc" aria-label="문서 목차">
              <p>ON THIS PAGE</p>
              <nav class="doc-toc-list" aria-label="문서 목차">${tocLinks}</nav>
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
    if(op)return op.summary||t.text;
    if(t.id==="openapi-schemas")return "주고받는 정보의 항목과 규칙";
    if(t.id==="raw-openapi-yaml")return "개발할 때 참고하는 정확한 문서";
  }
  return t.text;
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
  const places={query:"주소 뒤 검색 조건",path:"주소 경로",header:"요청 헤더",cookie:"브라우저 쿠키"};
  const sec=(op.security||[]).map(v=>v==="인증 없이 허용"?"로그인 없이 이용":v);
  const bodies=items=>items.map(x=>'<code>'+esc(x.schema)+'</code>'+(x.description?" — "+esc(x.description):"")+'<span class="muted"> ('+esc(x.media||"")+')</span>').join("<br>");
  return '<div class="api-study"><p><code>'+esc(op.method+" "+op.path)+'</code></p>'+
    (op.requirements?.length?'<p class="muted">관련 요구사항: '+esc(op.requirements.join(", "))+'</p>':"")+
    (op.body?authoredParagraphs(op.body):"")+
    (op.description?authoredParagraphs(op.description):"")+
    '<h4>요청</h4><p><strong>접근 조건:</strong> '+esc(sec.length?sec.join(" 또는 "):"별도 인증 없음")+'</p>'+
    (op.parameters.length?plainTable(["항목","위치","필수 여부","형식과 조건"],op.parameters.map(p=>['<code>'+esc(p.name)+'</code>',esc(places[p.where]||p.where),p.required?"필수":"선택",esc(p.schema)+(p.description?" — "+esc(p.description):"")])):'<p>별도로 지정할 요청 항목이 없습니다.</p>')+
    (op.request.length?'<p><strong>요청 본문 ('+(op.bodyRequired?"필수":"선택")+'):</strong> '+bodies(op.request)+'</p>':'<p>별도 요청 본문이 없습니다.</p>')+
    op.request.filter(x=>x.example).map(x=>foldExact("요청 데이터 예시","<pre>"+esc(x.example)+"</pre>")).join("")+
    '<h4>응답</h4>'+plainTable(["상태 코드","처리 결과","응답 데이터와 헤더"],op.responses.map(r=>[esc(r.code),esc(r.description||STATUS_SIMPLE[r.code]||""),(bodies(r.body)||"본문 없음")+(r.headers.length?"<br>"+r.headers.map(h=>'<code>'+esc(h.name)+'</code>'+(h.schema?" · "+esc(h.schema):"")+(h.description?" — "+esc(h.description):"")).join("<br>"):"")]))+
    op.responses.flatMap(r=>r.body.filter(x=>x.example).map(x=>foldExact(r.code+" 응답 데이터 예시","<pre>"+esc(x.example)+"</pre>"))).join("")+'</div>';
}
function renderPlainSchemas(schemas){
  return schemas.map(s=>'<details class="fold"><summary><code>'+esc(s.name)+'</code></summary><div class="fold-body"><p class="schema-name"><code>'+esc(s.name)+'</code></p>'+(s.description?authoredParagraphs(s.description):"")+'<p><strong>형식:</strong> '+esc(s.schema)+'</p>'+(s.combinations.length?'<p>함께 적용할 형식: '+s.combinations.map(v=>'<code>'+esc(v)+'</code>').join(" / ")+'</p>':"")+plainTable(["항목","필수 여부","허용 값과 조건"],s.properties.map(p=>['<code>'+esc(p.field)+'</code>',p.required?"필수":"선택",esc(p.schema)+(p.description?" — "+esc(p.description):"")]))+'</div></details>').join("");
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
let readableTermIndex=null;
function getReadableTermIndex(){
 if(readableTermIndex)return readableTermIndex;
 const entries=new Map();
 for(const g of DATA.glossary||[]){
  for(const term of g.aliases||[g.term]){
   if(term&&term.length>0)entries.set(term,{g,context:g.contextAliases?.includes(term)||false});
  }
 }
 const quote=value=>value.replace(/[.*+?^$\u007b\u007d()|[\]\\]/g,"\\$&");
 const words=[...entries.keys()].sort((a,b)=>b.length-a.length);
 return readableTermIndex={entries,pattern:new RegExp(words.map(quote).join("|"),"gu")};
}
// A suffix must consume the entire remaining Hangul run, not merely its prefix.
const READABLE_KOREAN_SUFFIX=/^(?:은|는|이|가|을|를|의|에|로|와|과|도|만|부터|까지|에서|에게|보다|처럼|마다|으로|이나|나|뿐|란|에는|에도|에서는|에서도|에선|에게는|로는|으로는|만으로|로만|과는|와는|이므로|이며|이면|이라면|이라고|이라도|인지|인지는|한다|하다|하며|하고|하여|하면|하는|하지|합니다|했습니다|했다|할|해야|해서|해도|해|됨|된|되는|되면|되어|되고|됩니다|되지|됐다|될|되도록|되기|했는지|하는지|하므로|이라서|에만|에서만|부터는|까지는|만을|만이|만은|만의|만큼|의 경우)$/u;
function isReadableBoundary(text,i,term){
 const end=i+term.length,before=text[i-1]||"",after=text[end]||"";
 if(/^[A-Za-z0-9_]/.test(term)&&/[A-Za-z0-9_]/.test(before))return false;
 if(/[A-Za-z0-9_]$/.test(term)&&/[A-Za-z0-9_]/.test(after))return false;
 if(/^[가-힣]/.test(term)&&/[가-힣]/.test(before))return false;
 if(/[가-힣]$/.test(term)&&/[가-힣]/.test(after)){
  const suffix=text.slice(end).match(/^[가-힣]+/u)?.[0]||"";
  if(!READABLE_KOREAN_SUFFIX.test(suffix))return false;
 }
 return true;
}
function isReadableHttpStatus(text,i,term,statusCell){
 const end=i+term.length,before=text.slice(0,i),after=text.slice(end);
 if(statusCell&&text.trim()===term)return true;
 if(/[\d.,-]$/.test(before)||/^[\d.,-]/.test(after))return false;
 if(/^\s*(?:건|개|명|행|회|원|만원|세대|초|분|일|년|개월|미터|m\b|MB\b|GB\b|%|㎡)/u.test(after))return false;
 if(/(?:HTTP(?:\s+상태(?:\s*코드)?)?|상태\s*코드|응답\s*코드|오류\s*코드|반환\s*코드)\s*[:=]?\s*(?:\d{3}\s*[/,·]\s*)*$/iu.test(before))return true;
 if(/^\s*(?:[A-Z][A-Z0-9_]{3,}|OK\b|Not Implemented\b)/u.test(after))return true;
 if(/^\s*(?:을|를|로|으로|가|이|는|은)?\s*(?:반환|응답|처리|차단|실패|성공|나오면)/u.test(after))return true;
 if(/(?:반환|응답|오류|실패|성공|처리)\s*[:=]?\s*$/u.test(before))return true;
 return false;
}
function readableGlossary(container){
 const {entries,pattern}=getReadableTermIndex();
 const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT),nodes=[];let n;
 while(n=walker.nextNode()){
  const el=n.parentElement;
  if(!el||el.closest("a,button,pre,script,style,svg,summary,select,option,textarea,.heading-anchor,.diagram-hit,.term-btn,.code-block,.easy-exact,.glossary-popover"))continue;
  nodes.push(n);
 }
 for(const node of nodes){
  const text=node.nodeValue;
  if(!text?.trim())continue;
  const el=node.parentElement,code=!!el.closest("code,dt"),api=!!el.closest(".api-study,.api-op");
  const cell=el.closest("td");
  const schema=!!cell&&cell.cellIndex===0&&!!el.closest(".readable-document table");
  const statusCell=api&&cell?.cellIndex===0&&cell.closest("table")?.querySelector("th")?.textContent==="상태 코드";
  const candidates=[];pattern.lastIndex=0;
  for(const match of text.matchAll(pattern)){
   const term=match[0],i=match.index,end=i+term.length,entry=entries.get(term);
   if(!isReadableBoundary(text,i,term))continue;
   if(/^\d+$/.test(term)){
    if(!isReadableHttpStatus(text,i,term,statusCell))continue;
   }else if(entry.context&&!code&&!schema)continue;
   candidates.push({i,end,term,g:entry.g});
  }
  if(!candidates.length)continue;
  const frag=document.createDocumentFragment();let start=0;
  for(const m of candidates){
   frag.append(document.createTextNode(text.slice(start,m.i)));
   const btn=document.createElement("button");btn.type="button";btn.className="term-btn readable-term";btn.dataset.term=m.g.id;btn.setAttribute("aria-haspopup","dialog");btn.setAttribute("aria-label",m.term+" 용어 설명");btn.textContent=m.term;
   frag.append(btn);start=m.end;
  }
  frag.append(document.createTextNode(text.slice(start)));node.replaceWith(frag);
 }
}
function renderReadableMarkdown(doc) {
  const tpl=document.createElement("template");
  tpl.innerHTML=doc.easyHtml||doc.originalHtml||"";
  tpl.content.querySelectorAll("h1").forEach(h=>h.remove());
  tpl.content.querySelectorAll(".heading-anchor").forEach(a=>{
    const href=a.getAttribute("href");
    if(href)a.setAttribute("href",href.replace("?tab=original",""));
  });
  tpl.content.querySelectorAll(".code-block").forEach(block=>{
    if(block.closest(".easy-reference"))return;
    const item=block;
    const d=document.createElement("details");d.className="fold easy-reference";
    const summary=document.createElement("summary");summary.textContent="원본 코드 보기";
    item.replaceWith(d);d.append(summary,item);
  });
  const diagrams={architecture:"system","erd-schema":"supply","eligibility-rules":"eligibility"};
  const diagram=diagrams[doc.id];
  if(diagram){
    const el=document.createElement("div");el.dataset.fixedDiagram=diagram;
    tpl.content.prepend(el);
  }
  if(doc.id==='erd-schema'){const first=tpl.content.querySelector('.source-diagram');if(first)first.insertAdjacentHTML('afterend',renderErdDataExample());}

  return '<div class="prose plain-prose readable-document">'+tpl.innerHTML+'</div>';
}
function renderReadableApi(doc){
  const api=doc.apiLearning;
  const head=api.info?.description?'<p>'+esc(api.info.description)+'</p>':'';
  const servers=api.servers?.length?'<p><strong>기본 요청 주소:</strong> '+api.servers.map(v=>'<code>'+esc(v)+'</code>').join(', ')+'</p>':'';
  const body=(doc.toc||[]).map(t=>{
    const op=api.ops?.[t.id];
    if(op)return '<section class="api-op" id="'+esc(t.id)+'"><h3>'+esc(op.summary||t.text)+'</h3>'+renderApiFlow(doc,t,op)+renderPlainApi(op)+'</section>';
    if(t.id==="openapi-schemas")return '<h2 id="'+esc(t.id)+'">'+esc(easyHeading(doc,t))+'</h2>'+renderPlainSchemas(api.schemas);
    if(t.id==="raw-openapi-yaml"){
      const tpl=document.createElement("template");tpl.innerHTML=doc.originalHtml||"";
      const raw=tpl.content.querySelector("#raw-openapi-yaml")?.nextElementSibling;
      if(raw)raw.removeAttribute("open");
      return '<h2 id="'+esc(t.id)+'">'+esc(easyHeading(doc,t))+'</h2>'+(raw?.outerHTML||'<a href="'+buildDocHref(doc.id,"original",t.id)+'">전체 API 계약 원본 보기</a>');
    }
    return '<h2 id="'+esc(t.id)+'">'+esc(t.text)+'</h2>';
  }).join("");
  return '<div class="prose plain-prose readable-document">'+head+servers+body+'</div>';
}
function renderBeginnerPanel(doc,g,st){
  const stale=doc.stale?'<p class="callout warn">원본이 변경되어 설명을 다시 확인해야 합니다.</p>':"";
  if(doc.originalRestricted){
    const diagram=doc.id==="architecture"?'<div data-fixed-diagram="system"></div>':"";
    return stale+'<div class="prose plain-prose readable-document"><p class="callout">팀 내부 정보가 포함된 문서입니다. 공개본에서는 공개 가능한 설명만 제공하며 전체 문서는 팀용 파일에서 확인할 수 있습니다.</p>'+diagram+(doc.guideSections||[]).map(t=>'<h'+t.level+' id="'+esc(t.id)+'">'+esc(t.text)+'</h'+t.level+'><p>'+linkGlossaryTerms(t.body)+'</p>').join("")+'</div>';
  }
  if(doc.apiLearning)return stale+renderReadableApi(doc);
  return stale+(!doc.easyHtml?'<p class="callout">개정본이 없어 원문을 표시합니다.</p>':"")+renderReadableMarkdown(doc);
}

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
    return `<div class="callout"><p>이 문서의 초보자 가이드는 단계 3에서 확장됩니다. <a class="text-link" href="${buildDocHref(doc.id, "original")}">원본 문서로 바로 보기 ${ICONS.arrowRight}</a></p></div>`;
  }

  return `
    ${
      doc.stale
        ? `<div class="callout danger">
            <div class="callout-title">${ICONS.alert} 원본 문서가 변경되었습니다</div>
            <p>이 초보자 설명은 이전 원본 해시(<code>${esc((g.pinnedSourceSha256 || "").slice(0, 8))}</code>) 기준으로 작성되었습니다. 최신 원본과 차이가 있을 수 있으니 <strong>원본 문서</strong>를 반드시 대조하세요.</p>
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
          • 공개본에서는 <strong>쉽게 읽기</strong>에 있는 정제된 설명과 시각화를 이용하세요.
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

function renderCheongyakGuide() {
  const tpl = document.createElement("template");
  tpl.innerHTML = DATA.cheongyakGuideHtml || "";
  const nav = tpl.content.querySelector(".cg-nav");
  if (!nav) return tpl.innerHTML;
  const links = Array.from(nav.querySelectorAll("a")).map((link,index) => {
    const href = link.getAttribute("href");
    const id = parseRoute(href).anchor;
    return '<a href="'+esc(href)+'" data-toc-target="'+esc(id)+'"'+(index===0?' aria-current="location"':'')+'>'+esc(link.textContent)+'</a>';
  }).join("");
  nav.outerHTML = '<details class="doc-mobile-toc"><summary>목차</summary><nav aria-label="입문서 목차">'+links+'</nav></details>';
  return '<div class="cg-reading-shell">'+tpl.innerHTML+'<aside class="doc-toc" aria-label="입문서 목차"><p>ON THIS PAGE</p><nav class="doc-toc-list" aria-label="입문서 목차">'+links+'</nav></aside></div>';
}

function render() {
  disconnectDocToc?.(); disconnectDocToc=null;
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
    mainHtml = renderCheongyakGuide();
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
  app.querySelectorAll("[data-fixed-diagram]").forEach(el=>fixedMount(el,el.dataset.fixedDiagram));
  bindSourceDiagrams(app);
  bindApiFlows(app);
  app.querySelectorAll('.readable-document').forEach(readableGlossary);

  // Scroll to deep-link anchor if present
  if (route.anchor) {
    requestAnimationFrame(() => {
      const target = document.getElementById(route.anchor);
      if (target) {
        if (route.parts[0] === "cheongyak") window.scrollTo({top:window.scrollY+target.getBoundingClientRect().top-96,behavior:"instant"});
        else target.scrollIntoView({ behavior: "auto", block: "start" });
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
      const active=document.querySelector(".doc-toc-list [aria-current=location]")?.dataset.tocTarget||last?.id||route.anchor||null;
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
    if(activePopover){const anchor=activePopoverAnchor;e.preventDefault();closePopover();anchor?.focus({preventScroll:true});return;}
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
  const term=e.target.closest?.("[data-term]");
  if(term){
    e.preventDefault();
    if(activePopoverAnchor===term){closePopover();return;}
    openGlossaryPopover(term.dataset.term,term);return;
  }
  if (activePopover && !activePopover.contains(e.target)) {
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
