/* ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Anime.js, Copyright (c) 2019 Julian Garnier


Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/*
 * anime.js v3.1.0
 * (c) 2019 Julian Garnier
 * Released under the MIT license
 * animejs.com
 */

!function(n,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):n.anime=e()}(this,function(){"use strict";var n={update:null,begin:null,loopBegin:null,changeBegin:null,change:null,changeComplete:null,loopComplete:null,complete:null,loop:1,direction:"normal",autoplay:!0,timelineOffset:0},e={duration:1e3,delay:0,endDelay:0,easing:"easeOutElastic(1, .5)",round:0},r=["translateX","translateY","translateZ","rotate","rotateX","rotateY","rotateZ","scale","scaleX","scaleY","scaleZ","skew","skewX","skewY","perspective"],t={CSS:{},springs:{}};function a(n,e,r){return Math.min(Math.max(n,e),r)}function o(n,e){return n.indexOf(e)>-1}function u(n,e){return n.apply(null,e)}var i={arr:function(n){return Array.isArray(n)},obj:function(n){return o(Object.prototype.toString.call(n),"Object")},pth:function(n){return i.obj(n)&&n.hasOwnProperty("totalLength")},svg:function(n){return n instanceof SVGElement},inp:function(n){return n instanceof HTMLInputElement},dom:function(n){return n.nodeType||i.svg(n)},str:function(n){return"string"==typeof n},fnc:function(n){return"function"==typeof n},und:function(n){return void 0===n},hex:function(n){return/(^#[0-9A-F]{6}$)|(^#[0-9A-F]{3}$)/i.test(n)},rgb:function(n){return/^rgb/.test(n)},hsl:function(n){return/^hsl/.test(n)},col:function(n){return i.hex(n)||i.rgb(n)||i.hsl(n)},key:function(r){return!n.hasOwnProperty(r)&&!e.hasOwnProperty(r)&&"targets"!==r&&"keyframes"!==r}};function c(n){var e=/\(([^)]+)\)/.exec(n);return e?e[1].split(",").map(function(n){return parseFloat(n)}):[]}function s(n,e){var r=c(n),o=a(i.und(r[0])?1:r[0],.1,100),u=a(i.und(r[1])?100:r[1],.1,100),s=a(i.und(r[2])?10:r[2],.1,100),f=a(i.und(r[3])?0:r[3],.1,100),l=Math.sqrt(u/o),d=s/(2*Math.sqrt(u*o)),p=d<1?l*Math.sqrt(1-d*d):0,h=1,v=d<1?(d*l-f)/p:-f+l;function g(n){var r=e?e*n/1e3:n;return r=d<1?Math.exp(-r*d*l)*(h*Math.cos(p*r)+v*Math.sin(p*r)):(h+v*r)*Math.exp(-r*l),0===n||1===n?n:1-r}return e?g:function(){var e=t.springs[n];if(e)return e;for(var r=0,a=0;;)if(1===g(r+=1/6)){if(++a>=16)break}else a=0;var o=r*(1/6)*1e3;return t.springs[n]=o,o}}function f(n){return void 0===n&&(n=10),function(e){return Math.round(e*n)*(1/n)}}var l,d,p=function(){var n=11,e=1/(n-1);function r(n,e){return 1-3*e+3*n}function t(n,e){return 3*e-6*n}function a(n){return 3*n}function o(n,e,o){return((r(e,o)*n+t(e,o))*n+a(e))*n}function u(n,e,o){return 3*r(e,o)*n*n+2*t(e,o)*n+a(e)}return function(r,t,a,i){if(0<=r&&r<=1&&0<=a&&a<=1){var c=new Float32Array(n);if(r!==t||a!==i)for(var s=0;s<n;++s)c[s]=o(s*e,r,a);return function(n){return r===t&&a===i?n:0===n||1===n?n:o(f(n),t,i)}}function f(t){for(var i=0,s=1,f=n-1;s!==f&&c[s]<=t;++s)i+=e;var l=i+(t-c[--s])/(c[s+1]-c[s])*e,d=u(l,r,a);return d>=.001?function(n,e,r,t){for(var a=0;a<4;++a){var i=u(e,r,t);if(0===i)return e;e-=(o(e,r,t)-n)/i}return e}(t,l,r,a):0===d?l:function(n,e,r,t,a){for(var u,i,c=0;(u=o(i=e+(r-e)/2,t,a)-n)>0?r=i:e=i,Math.abs(u)>1e-7&&++c<10;);return i}(t,i,i+e,r,a)}}}(),h=(l={linear:function(){return function(n){return n}}},d={Sine:function(){return function(n){return 1-Math.cos(n*Math.PI/2)}},Circ:function(){return function(n){return 1-Math.sqrt(1-n*n)}},Back:function(){return function(n){return n*n*(3*n-2)}},Bounce:function(){return function(n){for(var e,r=4;n<((e=Math.pow(2,--r))-1)/11;);return 1/Math.pow(4,3-r)-7.5625*Math.pow((3*e-2)/22-n,2)}},Elastic:function(n,e){void 0===n&&(n=1),void 0===e&&(e=.5);var r=a(n,1,10),t=a(e,.1,2);return function(n){return 0===n||1===n?n:-r*Math.pow(2,10*(n-1))*Math.sin((n-1-t/(2*Math.PI)*Math.asin(1/r))*(2*Math.PI)/t)}}},["Quad","Cubic","Quart","Quint","Expo"].forEach(function(n,e){d[n]=function(){return function(n){return Math.pow(n,e+2)}}}),Object.keys(d).forEach(function(n){var e=d[n];l["easeIn"+n]=e,l["easeOut"+n]=function(n,r){return function(t){return 1-e(n,r)(1-t)}},l["easeInOut"+n]=function(n,r){return function(t){return t<.5?e(n,r)(2*t)/2:1-e(n,r)(-2*t+2)/2}}}),l);function v(n,e){if(i.fnc(n))return n;var r=n.split("(")[0],t=h[r],a=c(n);switch(r){case"spring":return s(n,e);case"cubicBezier":return u(p,a);case"steps":return u(f,a);default:return u(t,a)}}function g(n){try{return document.querySelectorAll(n)}catch(n){return}}function m(n,e){for(var r=n.length,t=arguments.length>=2?arguments[1]:void 0,a=[],o=0;o<r;o++)if(o in n){var u=n[o];e.call(t,u,o,n)&&a.push(u)}return a}function y(n){return n.reduce(function(n,e){return n.concat(i.arr(e)?y(e):e)},[])}function b(n){return i.arr(n)?n:(i.str(n)&&(n=g(n)||n),n instanceof NodeList||n instanceof HTMLCollection?[].slice.call(n):[n])}function M(n,e){return n.some(function(n){return n===e})}function x(n){var e={};for(var r in n)e[r]=n[r];return e}function w(n,e){var r=x(n);for(var t in n)r[t]=e.hasOwnProperty(t)?e[t]:n[t];return r}function k(n,e){var r=x(n);for(var t in e)r[t]=i.und(n[t])?e[t]:n[t];return r}function O(n){return i.rgb(n)?(r=/rgb\((\d+,\s*[\d]+,\s*[\d]+)\)/g.exec(e=n))?"rgba("+r[1]+",1)":e:i.hex(n)?(t=n.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i,function(n,e,r,t){return e+e+r+r+t+t}),a=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(t),"rgba("+parseInt(a[1],16)+","+parseInt(a[2],16)+","+parseInt(a[3],16)+",1)"):i.hsl(n)?function(n){var e,r,t,a=/hsl\((\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/g.exec(n)||/hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*([\d.]+)\)/g.exec(n),o=parseInt(a[1],10)/360,u=parseInt(a[2],10)/100,i=parseInt(a[3],10)/100,c=a[4]||1;function s(n,e,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?n+6*(e-n)*r:r<.5?e:r<2/3?n+(e-n)*(2/3-r)*6:n}if(0==u)e=r=t=i;else{var f=i<.5?i*(1+u):i+u-i*u,l=2*i-f;e=s(l,f,o+1/3),r=s(l,f,o),t=s(l,f,o-1/3)}return"rgba("+255*e+","+255*r+","+255*t+","+c+")"}(n):void 0;var e,r,t,a}function C(n){var e=/[+-]?\d*\.?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?(%|px|pt|em|rem|in|cm|mm|ex|ch|pc|vw|vh|vmin|vmax|deg|rad|turn)?$/.exec(n);if(e)return e[1]}function B(n,e){return i.fnc(n)?n(e.target,e.id,e.total):n}function P(n,e){return n.getAttribute(e)}function I(n,e,r){if(M([r,"deg","rad","turn"],C(e)))return e;var a=t.CSS[e+r];if(!i.und(a))return a;var o=document.createElement(n.tagName),u=n.parentNode&&n.parentNode!==document?n.parentNode:document.body;u.appendChild(o),o.style.position="absolute",o.style.width=100+r;var c=100/o.offsetWidth;u.removeChild(o);var s=c*parseFloat(e);return t.CSS[e+r]=s,s}function T(n,e,r){if(e in n.style){var t=e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase(),a=n.style[e]||getComputedStyle(n).getPropertyValue(t)||"0";return r?I(n,a,r):a}}function D(n,e){return i.dom(n)&&!i.inp(n)&&(P(n,e)||i.svg(n)&&n[e])?"attribute":i.dom(n)&&M(r,e)?"transform":i.dom(n)&&"transform"!==e&&T(n,e)?"css":null!=n[e]?"object":void 0}function E(n){if(i.dom(n)){for(var e,r=n.style.transform||"",t=/(\w+)\(([^)]*)\)/g,a=new Map;e=t.exec(r);)a.set(e[1],e[2]);return a}}function F(n,e,r,t){var a,u=o(e,"scale")?1:0+(o(a=e,"translate")||"perspective"===a?"px":o(a,"rotate")||o(a,"skew")?"deg":void 0),i=E(n).get(e)||u;return r&&(r.transforms.list.set(e,i),r.transforms.last=e),t?I(n,i,t):i}function N(n,e,r,t){switch(D(n,e)){case"transform":return F(n,e,t,r);case"css":return T(n,e,r);case"attribute":return P(n,e);default:return n[e]||0}}function A(n,e){var r=/^(\*=|\+=|-=)/.exec(n);if(!r)return n;var t=C(n)||0,a=parseFloat(e),o=parseFloat(n.replace(r[0],""));switch(r[0][0]){case"+":return a+o+t;case"-":return a-o+t;case"*":return a*o+t}}function L(n,e){if(i.col(n))return O(n);if(/\s/g.test(n))return n;var r=C(n),t=r?n.substr(0,n.length-r.length):n;return e?t+e:t}function j(n,e){return Math.sqrt(Math.pow(e.x-n.x,2)+Math.pow(e.y-n.y,2))}function S(n){for(var e,r=n.points,t=0,a=0;a<r.numberOfItems;a++){var o=r.getItem(a);a>0&&(t+=j(e,o)),e=o}return t}function q(n){if(n.getTotalLength)return n.getTotalLength();switch(n.tagName.toLowerCase()){case"circle":return o=n,2*Math.PI*P(o,"r");case"rect":return 2*P(a=n,"width")+2*P(a,"height");case"line":return j({x:P(t=n,"x1"),y:P(t,"y1")},{x:P(t,"x2"),y:P(t,"y2")});case"polyline":return S(n);case"polygon":return r=(e=n).points,S(e)+j(r.getItem(r.numberOfItems-1),r.getItem(0))}var e,r,t,a,o}function $(n,e){var r=e||{},t=r.el||function(n){for(var e=n.parentNode;i.svg(e)&&i.svg(e.parentNode);)e=e.parentNode;return e}(n),a=t.getBoundingClientRect(),o=P(t,"viewBox"),u=a.width,c=a.height,s=r.viewBox||(o?o.split(" "):[0,0,u,c]);return{el:t,viewBox:s,x:s[0]/1,y:s[1]/1,w:u/s[2],h:c/s[3]}}function X(n,e){function r(r){void 0===r&&(r=0);var t=e+r>=1?e+r:0;return n.el.getPointAtLength(t)}var t=$(n.el,n.svg),a=r(),o=r(-1),u=r(1);switch(n.property){case"x":return(a.x-t.x)*t.w;case"y":return(a.y-t.y)*t.h;case"angle":return 180*Math.atan2(u.y-o.y,u.x-o.x)/Math.PI}}function Y(n,e){var r=/[+-]?\d*\.?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,t=L(i.pth(n)?n.totalLength:n,e)+"";return{original:t,numbers:t.match(r)?t.match(r).map(Number):[0],strings:i.str(n)||e?t.split(r):[]}}function Z(n){return m(n?y(i.arr(n)?n.map(b):b(n)):[],function(n,e,r){return r.indexOf(n)===e})}function Q(n){var e=Z(n);return e.map(function(n,r){return{target:n,id:r,total:e.length,transforms:{list:E(n)}}})}function V(n,e){var r=x(e);if(/^spring/.test(r.easing)&&(r.duration=s(r.easing)),i.arr(n)){var t=n.length;2===t&&!i.obj(n[0])?n={value:n}:i.fnc(e.duration)||(r.duration=e.duration/t)}var a=i.arr(n)?n:[n];return a.map(function(n,r){var t=i.obj(n)&&!i.pth(n)?n:{value:n};return i.und(t.delay)&&(t.delay=r?0:e.delay),i.und(t.endDelay)&&(t.endDelay=r===a.length-1?e.endDelay:0),t}).map(function(n){return k(n,r)})}function z(n,e){var r=[],t=e.keyframes;for(var a in t&&(e=k(function(n){for(var e=m(y(n.map(function(n){return Object.keys(n)})),function(n){return i.key(n)}).reduce(function(n,e){return n.indexOf(e)<0&&n.push(e),n},[]),r={},t=function(t){var a=e[t];r[a]=n.map(function(n){var e={};for(var r in n)i.key(r)?r==a&&(e.value=n[r]):e[r]=n[r];return e})},a=0;a<e.length;a++)t(a);return r}(t),e)),e)i.key(a)&&r.push({name:a,tweens:V(e[a],n)});return r}function H(n,e){var r;return n.tweens.map(function(t){var a=function(n,e){var r={};for(var t in n){var a=B(n[t],e);i.arr(a)&&1===(a=a.map(function(n){return B(n,e)})).length&&(a=a[0]),r[t]=a}return r.duration=parseFloat(r.duration),r.delay=parseFloat(r.delay),r}(t,e),o=a.value,u=i.arr(o)?o[1]:o,c=C(u),s=N(e.target,n.name,c,e),f=r?r.to.original:s,l=i.arr(o)?o[0]:f,d=C(l)||C(s),p=c||d;return i.und(u)&&(u=f),a.from=Y(l,p),a.to=Y(A(u,l),p),a.start=r?r.end:0,a.end=a.start+a.delay+a.duration+a.endDelay,a.easing=v(a.easing,a.duration),a.isPath=i.pth(o),a.isColor=i.col(a.from.original),a.isColor&&(a.round=1),r=a,a})}var G={css:function(n,e,r){return n.style[e]=r},attribute:function(n,e,r){return n.setAttribute(e,r)},object:function(n,e,r){return n[e]=r},transform:function(n,e,r,t,a){if(t.list.set(e,r),e===t.last||a){var o="";t.list.forEach(function(n,e){o+=e+"("+n+") "}),n.style.transform=o}}};function R(n,e){Q(n).forEach(function(n){for(var r in e){var t=B(e[r],n),a=n.target,o=C(t),u=N(a,r,o,n),i=A(L(t,o||C(u)),u),c=D(a,r);G[c](a,r,i,n.transforms,!0)}})}function W(n,e){return m(y(n.map(function(n){return e.map(function(e){return function(n,e){var r=D(n.target,e.name);if(r){var t=H(e,n),a=t[t.length-1];return{type:r,property:e.name,animatable:n,tweens:t,duration:a.end,delay:t[0].delay,endDelay:a.endDelay}}}(n,e)})})),function(n){return!i.und(n)})}function J(n,e){var r=n.length,t=function(n){return n.timelineOffset?n.timelineOffset:0},a={};return a.duration=r?Math.max.apply(Math,n.map(function(n){return t(n)+n.duration})):e.duration,a.delay=r?Math.min.apply(Math,n.map(function(n){return t(n)+n.delay})):e.delay,a.endDelay=r?a.duration-Math.max.apply(Math,n.map(function(n){return t(n)+n.duration-n.endDelay})):e.endDelay,a}var K=0;var U,_=[],nn=[],en=function(){function n(){U=requestAnimationFrame(e)}function e(e){var r=_.length;if(r){for(var t=0;t<r;){var a=_[t];if(a.paused){var o=_.indexOf(a);o>-1&&(_.splice(o,1),r=_.length)}else a.tick(e);t++}n()}else U=cancelAnimationFrame(U)}return n}();function rn(r){void 0===r&&(r={});var t,o=0,u=0,i=0,c=0,s=null;function f(n){var e=window.Promise&&new Promise(function(n){return s=n});return n.finished=e,e}var l,d,p,h,v,g,y,b,M=(d=w(n,l=r),p=w(e,l),h=z(p,l),v=Q(l.targets),g=W(v,h),y=J(g,p),b=K,K++,k(d,{id:b,children:[],animatables:v,animations:g,duration:y.duration,delay:y.delay,endDelay:y.endDelay}));f(M);function x(){var n=M.direction;"alternate"!==n&&(M.direction="normal"!==n?"normal":"reverse"),M.reversed=!M.reversed,t.forEach(function(n){return n.reversed=M.reversed})}function O(n){return M.reversed?M.duration-n:n}function C(){o=0,u=O(M.currentTime)*(1/rn.speed)}function B(n,e){e&&e.seek(n-e.timelineOffset)}function P(n){for(var e=0,r=M.animations,t=r.length;e<t;){var o=r[e],u=o.animatable,i=o.tweens,c=i.length-1,s=i[c];c&&(s=m(i,function(e){return n<e.end})[0]||s);for(var f=a(n-s.start-s.delay,0,s.duration)/s.duration,l=isNaN(f)?1:s.easing(f),d=s.to.strings,p=s.round,h=[],v=s.to.numbers.length,g=void 0,y=0;y<v;y++){var b=void 0,x=s.to.numbers[y],w=s.from.numbers[y]||0;b=s.isPath?X(s.value,l*x):w+l*(x-w),p&&(s.isColor&&y>2||(b=Math.round(b*p)/p)),h.push(b)}var k=d.length;if(k){g=d[0];for(var O=0;O<k;O++){d[O];var C=d[O+1],B=h[O];isNaN(B)||(g+=C?B+C:B+" ")}}else g=h[0];G[o.type](u.target,o.property,g,u.transforms),o.currentValue=g,e++}}function I(n){M[n]&&!M.passThrough&&M[n](M)}function T(n){var e=M.duration,r=M.delay,l=e-M.endDelay,d=O(n);M.progress=a(d/e*100,0,100),M.reversePlayback=d<M.currentTime,t&&function(n){if(M.reversePlayback)for(var e=c;e--;)B(n,t[e]);else for(var r=0;r<c;r++)B(n,t[r])}(d),!M.began&&M.currentTime>0&&(M.began=!0,I("begin")),!M.loopBegan&&M.currentTime>0&&(M.loopBegan=!0,I("loopBegin")),d<=r&&0!==M.currentTime&&P(0),(d>=l&&M.currentTime!==e||!e)&&P(e),d>r&&d<l?(M.changeBegan||(M.changeBegan=!0,M.changeCompleted=!1,I("changeBegin")),I("change"),P(d)):M.changeBegan&&(M.changeCompleted=!0,M.changeBegan=!1,I("changeComplete")),M.currentTime=a(d,0,e),M.began&&I("update"),n>=e&&(u=0,M.remaining&&!0!==M.remaining&&M.remaining--,M.remaining?(o=i,I("loopComplete"),M.loopBegan=!1,"alternate"===M.direction&&x()):(M.paused=!0,M.completed||(M.completed=!0,I("loopComplete"),I("complete"),!M.passThrough&&"Promise"in window&&(s(),f(M)))))}return M.reset=function(){var n=M.direction;M.passThrough=!1,M.currentTime=0,M.progress=0,M.paused=!0,M.began=!1,M.loopBegan=!1,M.changeBegan=!1,M.completed=!1,M.changeCompleted=!1,M.reversePlayback=!1,M.reversed="reverse"===n,M.remaining=M.loop,t=M.children;for(var e=c=t.length;e--;)M.children[e].reset();(M.reversed&&!0!==M.loop||"alternate"===n&&1===M.loop)&&M.remaining++,P(M.reversed?M.duration:0)},M.set=function(n,e){return R(n,e),M},M.tick=function(n){i=n,o||(o=i),T((i+(u-o))*rn.speed)},M.seek=function(n){T(O(n))},M.pause=function(){M.paused=!0,C()},M.play=function(){M.paused&&(M.completed&&M.reset(),M.paused=!1,_.push(M),C(),U||en())},M.reverse=function(){x(),C()},M.restart=function(){M.reset(),M.play()},M.reset(),M.autoplay&&M.play(),M}function tn(n,e){for(var r=e.length;r--;)M(n,e[r].animatable.target)&&e.splice(r,1)}return"undefined"!=typeof document&&document.addEventListener("visibilitychange",function(){document.hidden?(_.forEach(function(n){return n.pause()}),nn=_.slice(0),rn.running=_=[]):nn.forEach(function(n){return n.play()})}),rn.version="3.1.0",rn.speed=1,rn.running=_,rn.remove=function(n){for(var e=Z(n),r=_.length;r--;){var t=_[r],a=t.animations,o=t.children;tn(e,a);for(var u=o.length;u--;){var i=o[u],c=i.animations;tn(e,c),c.length||i.children.length||o.splice(u,1)}a.length||o.length||t.pause()}},rn.get=N,rn.set=R,rn.convertPx=I,rn.path=function(n,e){var r=i.str(n)?g(n)[0]:n,t=e||100;return function(n){return{property:n,el:r,svg:$(r),totalLength:q(r)*(t/100)}}},rn.setDashoffset=function(n){var e=q(n);return n.setAttribute("stroke-dasharray",e),e},rn.stagger=function(n,e){void 0===e&&(e={});var r=e.direction||"normal",t=e.easing?v(e.easing):null,a=e.grid,o=e.axis,u=e.from||0,c="first"===u,s="center"===u,f="last"===u,l=i.arr(n),d=l?parseFloat(n[0]):parseFloat(n),p=l?parseFloat(n[1]):0,h=C(l?n[1]:n)||0,g=e.start||0+(l?d:0),m=[],y=0;return function(n,e,i){if(c&&(u=0),s&&(u=(i-1)/2),f&&(u=i-1),!m.length){for(var v=0;v<i;v++){if(a){var b=s?(a[0]-1)/2:u%a[0],M=s?(a[1]-1)/2:Math.floor(u/a[0]),x=b-v%a[0],w=M-Math.floor(v/a[0]),k=Math.sqrt(x*x+w*w);"x"===o&&(k=-x),"y"===o&&(k=-w),m.push(k)}else m.push(Math.abs(u-v));y=Math.max.apply(Math,m)}t&&(m=m.map(function(n){return t(n/y)*y})),"reverse"===r&&(m=m.map(function(n){return o?n<0?-1*n:-n:Math.abs(y-n)}))}return g+(l?(p-d)/y:d)*(Math.round(100*m[e])/100)+h}},rn.timeline=function(n){void 0===n&&(n={});var r=rn(n);return r.duration=0,r.add=function(t,a){var o=_.indexOf(r),u=r.children;function c(n){n.passThrough=!0}o>-1&&_.splice(o,1);for(var s=0;s<u.length;s++)c(u[s]);var f=k(t,w(e,n));f.targets=f.targets||n.targets;var l=r.duration;f.autoplay=!1,f.direction=r.direction,f.timelineOffset=i.und(a)?l:A(a,l),c(r),r.seek(f.timelineOffset);var d=rn(f);c(d),u.push(d);var p=J(u,n);return r.delay=p.delay,r.endDelay=p.endDelay,r.duration=p.duration,r.seek(0),r.reset(),r.autoplay&&r.play(),r},r},rn.easing=v,rn.penner=h,rn.random=function(n,e){return Math.floor(Math.random()*(e-n+1))+n},rn});;
// Jungwoo Ko · motion studies
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const timeline = $('#experience .timeline');
  if (timeline) {
    const time = node => {
      const m = node.querySelector('.when')?.textContent.match(/^\s*(\d{4})(?:[./년 -]+(\d{1,2}))?/);
      return m ? +m[1]*100 + +(m[2] || 0) : 0;
    };
    timeline.append(...Array.from(timeline.children).sort((a,b)=>time(b)-time(a)));
  }
  const header=$('.site-header');
  const sections=Array.from(document.querySelectorAll('.nav ul a'),a=>({a,el:document.getElementById(a.hash.slice(1))})).filter(x=>x.el);
  // Navigation and the scroll rail share a single read/write pass.
  let dirty=true, scheduled=0, viewport=0, railRead=null, railPaint=null;
  function scroll(){
    scheduled=0;
    const y=window.scrollY;
    if (dirty) {
      viewport=innerHeight;
      for (const item of sections){
        const r=item.el.getBoundingClientRect();
        item.top=r.top+y;item.bottom=r.bottom+y;
      }
      if(railRead) railRead();
      dirty=false;
    }
    const eye=y+viewport*.37;
    if (header && header.classList.contains('scrolled')!==(y>10)) header.classList.toggle('scrolled',y>10);
    for(const item of sections){
      const active=item.top<eye && item.bottom>eye;
      if(active===item.active) continue;
      item.active=active;
      if(active) item.a.setAttribute('aria-current','location');
      else item.a.removeAttribute('aria-current');
    }
    if(railPaint)railPaint(y);
  }
  function request(){if(!scheduled)scheduled=requestAnimationFrame(scroll)}
  function measure(){dirty=true;request()}
  addEventListener('scroll',request,{passive:true});
  for(const event of ['resize','hashchange','pageshow','load']) addEventListener(event,measure);
  document.fonts?.ready.then(measure);
  if(window.ResizeObserver){
    const resize=new ResizeObserver(measure);
    resize.observe(document.body);
    document.querySelectorAll('main > section, main > article').forEach(el=>resize.observe(el));
  }else{
    document.addEventListener('load',measure,true);document.addEventListener('click',measure,true);
  }
  request();
const filters=$('.jw-filters');
if(filters){
 const choices=Array.from(filters.querySelectorAll('button')),cards=Array.from(document.querySelectorAll('.projects .project-card'));
 const output=$('#jw-status');
 function select(button,animate){
  const key=button.dataset.kind;
  choices.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
  let shown=0;
  cards.forEach(card=>{
   const visible=key==='all'||key===card.dataset.kind;
   if(visible){
    if(animate&&card.hidden&&card.classList.contains('mx-seen')&&!motion.matches&&!document.documentElement.classList.contains('mx-paused')&&card.animate){
     card.animate([{opacity:.5,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:255,delay:shown*35,easing:'ease-out'});
    }
    shown++;
   }
   card.hidden=!visible;
  });
  output.textContent=button.firstChild.textContent+' 프로젝트 '+shown+'개';
  measure();
 }
 filters.hidden=false;
 choices.forEach((btn,i)=>{
  btn.addEventListener('click',()=>{
   if(btn.getAttribute('aria-pressed')==='true')return;
   select(btn,true);
   try{history.replaceState({...history.state,jwCategory:btn.dataset.kind},'')}catch{}
  });
  btn.addEventListener('keydown',e=>{
   const step=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
   if(!step)return;
   e.preventDefault();const b=choices[(i+step+choices.length)%choices.length];
   b.focus({preventScroll:true});b.click();
  });
 });
 const saved=choices.find(btn=>btn.dataset.kind===history.state?.jwCategory);
 if(saved)select(saved,false);
}
// Shared across the front page and all project pages.
  const root=document.documentElement;
  const scene=$('.desk-scene'), lamp=$('[data-prop="lamp"]');
  const local=location.protocol==='file:';
  const themeKey='jw.portfolio.theme';
  const routes=local?Array.from(document.querySelectorAll('a[href]')).filter(a=>{
    const url=new URL(a.href,location.href);
    return url.protocol==='file:' && url.pathname!==location.pathname && /index\.html$/.test(url.pathname);
  }).map(a=>[a,a.getAttribute('href')]):[];
  function readTheme(){
    const fromFile=local && new URLSearchParams(location.search).get('theme');
    if(fromFile==='night'||fromFile==='day')return fromFile;
    try{return localStorage.getItem(themeKey)==='night'?'night':'day'}catch{return 'day'}
  }
  function theme(value,save=false){
    const night=value==='night';
    root.dataset.theme=value;
    lamp?.setAttribute('aria-pressed',String(night));
    $('meta[name=theme-color]')?.setAttribute('content',night?'#10151f':'#fafaf8');
    for(const [a,path] of routes) a.setAttribute('href',path.replace(/index\.html(?=#|$)/,'index.html?theme='+value));
    if(save){
      try{localStorage.setItem(themeKey,value)}catch{}
      if(local && location.search.includes('theme=')){
        try{const url=new URL(location.href);url.searchParams.set('theme',value);history.replaceState(null,'',url)}catch{}
      }
    }
  }
  theme(readTheme());
  addEventListener('storage',e=>{if(e.key===themeKey)theme(readTheme())});
  addEventListener('pageshow',e=>{if(e.persisted)theme(readTheme())});

  function attachScrollBar(){
    if(!document.querySelector('main')||document.body.hasAttribute('data-preview')||matchMedia('(forced-colors:active)').matches)return;
    const rail=document.createElement('div'),thumb=document.createElement('div');
    rail.className='page-rail';thumb.className='page-thumb';
    rail.tabIndex=0;rail.setAttribute('role','scrollbar');
    rail.setAttribute('aria-label','페이지 스크롤');
    rail.setAttribute('aria-orientation','vertical');
    rail.setAttribute('aria-controls',$('main').id);
    rail.setAttribute('aria-valuemin','0');rail.setAttribute('aria-valuemax','100');
    rail.append(thumb);document.body.append(rail);root.classList.add('has-rail');
    let range=0,usable=0,offset=null,height=0,size=0,lastPos=-1,lastPercent=-1;
    railRead=()=>{
      const view=root.clientHeight,total=root.scrollHeight;
      range=Math.max(0,total-view);
      height=rail.clientHeight;
      size=total?Math.max(40,Math.round(height*view/total)):0;
      usable=height-size;
    };
    railPaint=y=>{
      const wasHidden=rail.hidden;
      if(wasHidden!==(range<=1))rail.hidden=range<=1;
      if(rail.hidden)return;
      if(!height){if(wasHidden)measure();return}
      const pos=Math.min(1,Math.max(0,y/range));
      if(thumb.style.height!==size+'px')thumb.style.height=size+'px';
      const current=pos*usable,percent=Math.round(pos*100);
      if(current!==lastPos){thumb.style.transform='translateY('+current+'px)';lastPos=current}
      if(percent!==lastPercent){rail.setAttribute('aria-valuenow',percent);lastPercent=percent}
    };
    function refresh(){
      if (scheduled)cancelAnimationFrame(scheduled);
      dirty=true;scroll();
    }
    const seek=e=>{
      if(offset===null||usable<=0)return;
      const fraction=(e.clientY-rail.getBoundingClientRect().top-offset)/usable;
      window.scrollTo({top:Math.max(0,Math.min(1,fraction))*range,behavior:'instant'});
      request();
    };
    const end=()=>{offset=null;rail.classList.remove('drag')};
    rail.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary)return;
      refresh();
      offset=e.target===thumb?e.clientY-thumb.getBoundingClientRect().top:thumb.offsetHeight/2;
      rail.setPointerCapture(e.pointerId);rail.classList.add('drag');seek(e);
    });
    rail.addEventListener('pointermove',seek);
    ['pointerup','pointercancel','lostpointercapture'].forEach(t=>rail.addEventListener(t,end));
    rail.addEventListener('keydown',e=>{
      const page=innerHeight*.88;
      const step={Home:-range,End:range,PageUp:-page,PageDown:page,ArrowUp:-58,ArrowDown:58}[e.key];
      if(typeof step==='number'){e.preventDefault();window.scrollBy({top:step,behavior:'instant'})}
    });
    refresh();
  }
  attachScrollBar();
  if(!scene)return;
  const pop=$('#desk-pop'), tip=$('.desk-tip'),status=scene.querySelector('.desk-a11y');
  const controls=$('.controls'),pause=$('.pause'),swivel=scene.querySelector('.swivel');
  const buttons=Array.from(scene.querySelectorAll('.hit'));
  const byName=name=>buttons.find(b=>b.dataset.prop===name);
  const hints={
    lamp:['야간 모드 켜기',34,8],chair:['의자 돌리기',20,43],
    laptop:['메일 확인',54,19],books:['책갈피 읽기',70,43],
    notes:['노트 펼치기',48,39],mug:['커피 한 잔',65,34]
  };
  let open='',paused=false,spinning=false,raf=0,lastFrame=-1,toast=0;
  const reduced=()=>paused;
  function hint(key,text){
    if(open)return;
    const [label,x,y]=hints[key];
    tip.textContent=text||(key==='lamp'&&root.dataset.theme==='night'?'주간 모드 켜기':label);
    tip.style.left=x+'%';tip.style.top=y+'%';tip.classList.add('show');
  }
  function feedback(key,text){
    status.textContent=text;hint(key,text);clearTimeout(toast);
    toast=setTimeout(()=>tip.classList.remove('show'),1250);
  }
  function close(focus=false){
    if(!open)return;
    const b=byName(open);b.setAttribute('aria-expanded','false');
    pop.hidden=true;open='';if(focus)b.focus({preventScroll:true});
  }
  // The frames are already spaced by time in the renderer. Applying easing
  // a second time would hold the last poses for too long.
  const cols=14,rows=12,frames=cols*rows,duration=1400;
  // The static pose is an exact cache of tile zero. Load the original full atlas
  // only when this chair is about to be used. Keep both layers through a lamp fade.
  const layers=Array.from(swivel.querySelectorAll('img'),poster=>({
    poster, sheet:poster.getAttribute('data-sheet'), night:poster.parentElement.classList.contains('dusk'),
    image:null, ready:null, ctx:null, frame:0
  }));
  const activeLayer=()=>layers[root.dataset.theme==='night'?1:0];
  let releaseTimer=0, flight=0, fadeUntil=0;
  function paintOne(layer,n){
    if(!layer || n===layer.frame || !layer.image)return;
    if(!layer.ctx&&!layer.fallback){
      const canvas=document.createElement('canvas');
      canvas.width=280;canvas.height=336;
      const ctx=canvas.getContext('2d');
      if(ctx){
        ctx.globalCompositeOperation='copy';
        layer.ctx=ctx;
        layer.poster.parentElement.append(canvas);
      }else{
        layer.fallback=layer.image;
        layer.fallback.alt='';layer.poster.parentElement.append(layer.fallback);
      }
      layer.poster.hidden=true;
    }
    if(layer.ctx) layer.ctx.drawImage(layer.image,(n%cols)*280,Math.floor(n/cols)*336,280,336,0,0,280,336);
    else layer.fallback.style.transform='translate('+(-100*(n%cols)/cols)+'%,'+(-100*Math.floor(n/cols)/rows)+'%)';
    layer.frame=n;
  }
  function release(){
    clearTimeout(releaseTimer);
    if(spinning)return;
    for(const l of layers){
      if(l.frame!==0) paintOne(l,0);
      if(l.fallback){l.fallback.remove();l.fallback=null;l.poster.hidden=false}
      l.image=null;l.ready=null;
    }
  }
  function cool(){
    clearTimeout(releaseTimer);releaseTimer=setTimeout(release,22000);
  }
  function prepare(layer){
    if(layer.image)return Promise.resolve(layer);
    if(layer.ready)return layer.ready;
    const pic=new Image();pic.decoding='async';
    const ready=new Promise((resolve,reject)=>{
      pic.onload=resolve;pic.onerror=reject;
      pic.src=layer.sheet;
    }).then(()=>pic.decode?pic.decode().catch(()=>{if(!pic.naturalWidth)throw new Error("Decode failed")}):undefined).then(()=>{
      if(pic.naturalWidth!==3920||pic.naturalHeight!==4032)throw new Error('Invalid chair atlas');
      if(layer.ready!==ready)return null;
      layer.image=pic;
      if(!spinning)cool();
      return layer;
    }).catch(()=>{if(layer.ready===ready)layer.ready=null;return null});
    layer.ready=ready;return ready;
  }
  const seat=byName('chair');
  function warm(){
    if(reduced()||spinning||document.hidden)return;
    prepare(activeLayer());cool();
  }
  seat.addEventListener('pointerdown',e=>{if(e.button===0 && e.pointerType==='mouse')warm()},{passive:true});
  function paint(n){
    if(lastFrame===n)return;
    lastFrame=n;
    const active=activeLayer(),both=n===0||performance.now()<fadeUntil;
    for(const l of layers)if(both||l===active)paintOne(l,n);
  }
  function resetSeat(){
    flight++;cancelAnimationFrame(raf);
    paint(0);spinning=false;
    if(document.hidden||scene.closest('[hidden]'))release();
    else cool();
  }
  function onLamp(){
    fadeUntil=performance.now()+560;
    if(!spinning)return;
    const layer=activeLayer();
    prepare(layer).then(loaded=>{
      if(spinning&&loaded===activeLayer())paintOne(loaded,Math.max(0,lastFrame));
    });
  }
  new MutationObserver(onLamp).observe(root,{attributes:true,attributeFilter:['data-theme']});
  async function turn(){
    if(spinning)return;
    if(reduced()){feedback('chair','재생 버튼을 눌러 동작을 켜세요');return}
    spinning=true;clearTimeout(releaseTimer);
    const id=++flight;
    let layer=activeLayer();
    while(true){
      const result=await prepare(layer);
      if(id!==flight)return;
      if(!result){resetSeat();feedback('chair','의자를 다시 눌러 주세요');return}
      if(layer===activeLayer())break;
      layer=activeLayer();
    }
    if(performance.now()<fadeUntil)prepare(layers.find(l=>l!==layer));
    let start;
    const tick=now=>{
      if(id!==flight)return;
      if(start===undefined)start=now;
      const progress=(now-start)/duration;
      if(progress>=1){resetSeat();status.textContent='의자가 한 바퀴 돌았습니다.';return}
      paint(Math.round(progress*frames)%frames);
      raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);
  }
  function setPause(value){
    paused=value;
    const off=reduced();pause.classList.toggle('stopped',off);
    pause.title=off?'동작 재생':'동작 일시 정지';pause.setAttribute('aria-label',pause.title);
    pause.setAttribute('aria-pressed',String(off));
    scene.classList.toggle('paused',off);
    if(off){resetSeat();steam.splice(0).forEach(a=>a.cancel())}
  }
  const steam=[];
  function activate(key,keyboard){
    const b=byName(key),again=open===key;
    tip.classList.remove('show');close();if(again)return;
    if(key==='lamp'){
      const night=root.dataset.theme!=='night';
      theme(night?'night':'day',true);
      status.textContent=night?'야간 모드를 켰습니다.':'주간 모드로 바꿨습니다.';
    }else if(key==='chair')turn();
    else if(key==='mug'){
      if(reduced()){feedback(key,'잠시 커피 한 잔');return}
      steam.splice(0).forEach(a=>a.cancel());
      scene.querySelectorAll('.mist i').forEach((e,i)=>{if(e.animate)steam.push(e.animate([
       {opacity:0,transform:'scale(.3)'},{opacity:.95,offset:.28,transform:'translateY(-1.4cqw) scale(1.3)'},
       {opacity:0,transform:'translate('+(i-1)*2+'cqw,-7.2cqw) scale(2.3) rotate(18deg)'}
      ],{delay:i*153,duration:1550,easing:'ease-out'}))});
    }else{
      open=key;b.setAttribute('aria-expanded','true');
      pop.querySelectorAll('[data-for]').forEach(el=>el.hidden=el.dataset.for!==key);
      pop.dataset.open=key;pop.hidden=false;
      if(window.anime){
        anime.remove(pop);pop.style.opacity='1';pop.style.transform='';
        if(!reduced())anime({targets:pop,scale:[.85,1],translateY:[10,0],opacity:[0,1],duration:400,easing:'easeOutBack'});
      }
      if(keyboard)pop.querySelector('.dismiss').focus({preventScroll:true});
    }
  }
  for(const b of buttons){
    const key=b.dataset.prop;
    b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!spinning)hint(key)});
    b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))hint(key)});
    for(const t of ['pointerleave','blur'])b.addEventListener(t,()=>tip.classList.remove('show'));
    b.addEventListener('click',e=>activate(key,e.detail===0));
  }
  pop.querySelector('.dismiss').onclick=()=>close(true);
  pop.addEventListener('click',e=>{if(e.target.closest('a'))close()});
  for(const ev of ['pointerdown','focusin'])document.addEventListener(ev,e=>{if(!scene.contains(e.target))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close(true)});
  addEventListener('hashchange',()=>{close();resetSeat()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetSeat()});
  pause.addEventListener('click',()=>setPause(!paused));
  controls.classList.add('ready');setPause(motion.matches);
  motion.addEventListener('change',e=>setPause(e.matches));
})();


// A visual message notification. This control never initiates a call or sends a message.
(() => {
  const trigger = document.querySelector('.phone-trigger');
  if (!trigger) return;
  const status = document.querySelector('.phone-status');
  const hint = trigger.querySelector('.phone-hint');
  const clock = trigger.querySelector('.phone-time');
  const day = trigger.querySelector('.phone-day');
  const formatDay = new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long'});
  const formatTime = new Intl.DateTimeFormat('ko-KR',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  let timer = 0, ticking = 0;
  function updateClock(){
    const now = new Date();
    day.textContent = formatDay.format(now);
    clock.textContent = formatTime.format(now);
  }
  function sleep(){
    clearTimeout(timer);
    clearInterval(ticking);
    trigger.classList.remove('is-lit');
    trigger.setAttribute('aria-label','휴대폰 화면 켜고 알림 애니메이션 보기');
    hint.textContent='휴대폰을 눌러 보세요';
    status.textContent='';
  }
  function ring(){
    sleep();
    updateClock();
    // Rewind the full sequence for quick repeated taps, including the delayed buzz.
    void trigger.offsetWidth;
    trigger.classList.add('is-lit');
    trigger.setAttribute('aria-label','휴대폰 알림 다시 보기');
    status.textContent='고정우님의 메시지 미리보기. 연락 주세요!';
    hint.textContent='다시 눌러 알림 보기';
    ticking=setInterval(updateClock,1000);
    timer=setTimeout(sleep,8000);
  }
  trigger.addEventListener('click',ring);
  trigger.addEventListener('keydown',e=>{if(e.key==='Escape') sleep()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden) sleep()});
  window.addEventListener('pagehide',sleep);
})();


/* A single delegated viewer also works on editor-generated and standalone pages. */
;(()=>{
 let box,photo,caption,prev,next,close,images=[],index=0,lastFocus;
 const findImage=el=>el instanceof Element?el.closest('.results figure img'):null;
 function enhance(){
   document.querySelectorAll('.results figure img').forEach(el=>{
     el.tabIndex=0;el.setAttribute('role','button');
     el.setAttribute('aria-label',(el.alt||'작업 자료')+' 확대 보기');
     el.style.cursor='zoom-in';
   });
 }
 function create(){
   box=document.createElement('dialog');box.className='portfolio-lightbox';
   box.setAttribute('aria-label','작업 자료 확대 보기');
   const bar=document.createElement('div');bar.className='portfolio-lightbox-bar';
   caption=document.createElement('p');caption.setAttribute('aria-live','polite');
   const controls=document.createElement('div');controls.className='portfolio-lightbox-controls';
   function button(label,aria,action){
     const b=document.createElement('button');b.type='button';b.textContent=label;
     b.setAttribute('aria-label',aria);b.addEventListener('click',action);controls.append(b);return b;
   }
   prev=button('이전','이전 이미지',()=>display(index-1));
   next=button('다음','다음 이미지',()=>display(index+1));
   close=button('닫기','확대 보기 닫기',()=>box.close());
   bar.append(caption,controls);photo=document.createElement('img');photo.decoding='async';box.append(bar,photo);
   let touch=null;
   photo.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
   photo.addEventListener('touchcancel',()=>touch=null,{passive:true});
   photo.addEventListener('touchend',e=>{
    const from=touch;touch=null;
    if(!from||e.touches.length||!e.changedTouches.length)return;
    const to=e.changedTouches[0],dx=to.clientX-from.clientX,dy=to.clientY-from.clientY;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)display(index+(dx<0?1:-1));
   },{passive:true});
   document.body.append(box);
   box.addEventListener('click',e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}});
   box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();display(index-1)}if(e.key==='ArrowRight'){e.preventDefault();display(index+1)}});
   box.addEventListener('close',()=>{photo.removeAttribute('src');lastFocus?.focus({preventScroll:true})});
 }
 function display(i){
   if(i<0||i>=images.length)return;
   index=i;const el=images[i];photo.src=el.currentSrc||el.src;photo.alt=el.alt;
   const detail=el.closest('figure')?.querySelector('figcaption')?.textContent||el.alt;
   caption.textContent=(i+1)+' / '+images.length+' · '+detail;
   prev.disabled=i===0;next.disabled=i===images.length-1;
 }
 function open(el){
   images=[...el.closest('.results').querySelectorAll('figure img')];
   lastFocus=el;if(!box)create();display(images.indexOf(el));if(!box.open)box.showModal();close.focus();
 }
 document.addEventListener('click',e=>{const el=findImage(e.target);if(el){e.preventDefault();open(el)}});
 document.addEventListener('keydown',e=>{const el=findImage(e.target);if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(el)}});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance,{once:true});else enhance();
})();

/* Portfolio v2. The desk is stationary. Exhibits use the original gallery images. */
;(() => {
  'use strict';
  const q=(selector,scope=document)=>scope.querySelector(selector);
  const list=(selector,scope=document)=>Array.from(scope.querySelectorAll(selector));
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const quiet=()=>reduced.matches || root.classList.contains('mx-paused');
  function ted() {
    const article=q('#tedxinhau'), exhibit=q('#jw-show');
    if (!article || !exhibit) return;
    const get=s=>q(s,exhibit), every=s=>list(s,exhibit);
    const hero=q('.artwork-tedx',article);
    const gallery=list('.results figure',article);
    function art(caption) {
      const fig=gallery.find(f=>q('figcaption',f)?.textContent.trim()===caption);
      return fig ? q('img',fig) : null;
    }
    const sources=['안내 정보 및 티켓 양면 시안','단체복 앞면·뒷면 미리보기','현수막 디자인 검토 시안'].map(art);
    if (!hero || sources.some(x=>!x)) return;
    const picker=every('[data-piece]'), objects=every('.tx-object'), tee=objects[1];
    const space=get('.tx-scroll'), poster=get('.tx-banner'), action=get('.tx-action');
    const slider=get('.tx-size input'), handles=get('.tx-size');
    const titles=['관객 티켓','단체 티셔츠','현수막 검토 시안'];
    const tips=['티켓을 누르면 앞면의 강연 정보와 뒷면의 밤하늘을 번갈아 볼 수 있습니다.',
      '티셔츠에 마우스를 올리거나 눌러 앞면과 뒷면의 로고를 비교해 보세요.',
      '현수막을 누르면 글자와 그림을 크게 볼 수 있습니다.'];
    let index=0,reverse=false,zoom=false,hoverPreview=false,fx=null,ready=false;
    function pictures() {
      if(ready) return;
      objects.forEach((obj,i)=>list('img',obj).forEach(img=>img.src=sources[i].src));
      q('img',poster).src=sources[2].src;
      ready=true;
    }
    function caption() {
      const back=reverse||hoverPreview;
      if(index<2) {
        objects[index].classList.toggle('is-back',back);
        objects[index].setAttribute('aria-pressed',String(back));
      }
      get('.tx-caption > span').textContent=titles[index]+(index===2?'':back?' · 뒷면':' · 앞면');
      get('.tx-action span').textContent=index===2?(zoom?'전체 보기':'크게 보기'):'뒤집기';
      q('svg',action).style.display=index===2?'none':'';
      get('.tx-note').textContent=zoom?'아래 조절 막대를 움직이거나 현수막을 좌우로 밀어 보세요.':tips[index];
    }
    function position() {
      if (zoom) space.scrollLeft=(space.scrollWidth-space.clientWidth)*Number(slider.value)/100;
    }
    function enlarge(on) {
      zoom=on;handles.hidden=!zoom;
      space.classList.toggle('is-wide',on);
      poster.setAttribute('aria-label',on?'현수막 전체 보기':'현수막 크게 보기');
      if(on){slider.value='50';position()} else space.scrollLeft=0;
    }
    function drop() {
      space.classList.remove('tx-drop');
      if (!quiet()) {void space.offsetWidth;space.classList.add('tx-drop')}
    }
    function choose(i,play=true) {
      index=i;reverse=false;hoverPreview=false;
      enlarge(false);fx?.cancel();space.classList.remove('tx-drop');
      exhibit.dataset.art=String(i);
      picker.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
      objects.forEach((el,n)=>{el.hidden=n!==i;el.classList.remove('is-back');el.setAttribute('aria-pressed','false')});
      space.hidden=i!==2;
      get('.tx-run b').textContent=i===2?'23.5기 · 결, 그렇게 내가 된 것':'23기 · 고백';
      get('.tx-run > span').textContent=i===2?'2026. 11.':'2026. 05.';
      caption();
      if (!play || quiet()) return;
      if(i===2) drop();
      else if(objects[i].animate)fx=objects[i].animate([{opacity:.2,transform:'translateY(15px) scale(.96)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.85,.24,1)'});
    }
    function turn() {
      if (index===2){
        space.classList.remove('tx-drop');
        enlarge(!zoom);
        if (!zoom) drop();
      } else {
        reverse=!(reverse||hoverPreview);hoverPreview=false;
      }
      caption();
    }
    picker.forEach((el,i)=>{
      el.addEventListener('click',()=>choose(i));
      el.addEventListener('keydown',e=>{
        if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
        e.preventDefault();
        const n=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowRight'?1:2))%3;
        picker[n].focus({preventScroll:true});choose(n);
      });
    });
    [...objects,poster,action].forEach(el=>el.addEventListener('click',turn));
    tee.addEventListener('pointerenter',e=>{
      if (index===1 && e.pointerType==='mouse' && !reverse && !quiet()) {hoverPreview=true;caption()}
    });
    tee.addEventListener('pointerleave',()=>{if(hoverPreview){hoverPreview=false;caption()}});
    slider.addEventListener('input',position);
    space.addEventListener('scroll',()=>{
      const width=space.scrollWidth-space.clientWidth;
      if(zoom && width>0) slider.value=String(Math.round(100*space.scrollLeft/width));
    },{passive:true});
    window.addEventListener('resize',position,{passive:true});
    exhibit.addEventListener('keydown',e=>{if(e.key==='Escape' && zoom){turn();action.focus({preventScroll:true})}});
    new MutationObserver(()=>{if(quiet())fx?.cancel()}).observe(root,{attributes:true,attributeFilter:['class']});
    function visit() {
      if (article.hidden) return;
      pictures();choose(index,false);
    }
    hero.hidden=true;exhibit.hidden=false;

    visit();
    const stars=get('.tx-space');
    if(stars && window.IntersectionObserver) {
      const nightObserver=new IntersectionObserver(([e])=>stars.classList.toggle('jw-offstage',!e.isIntersecting),{rootMargin:'120px 0px'});
      nightObserver.observe(stars);
    }
  }

  try {ted()} catch (e) {console.error('TEDx exhibit',e)}
})();

;(()=>{
  const page=document.querySelector('main > .project-page');
  if(!page)return;
  const one=(s,parent=page)=>parent.querySelector(s);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const paused=()=>reduce.matches;
  const playing=new Set();
  reduce.addEventListener('change',()=>{if(reduce.matches) for (const anim of playing) anim.cancel()});
  const ease = 'cubic-bezier(.19,.9,.24,1)';
  function animate(el, start, end, ms, delay=0) {
    if (!el || !el.animate || paused()) return;
    const anim = el.animate([start,end], {duration:ms,delay,easing:ease,fill:'backwards'});
    playing.add(anim);
    anim.onfinish = anim.oncancel = () => playing.delete(anim);
  }
  function rise(el, delay=0, y=18) {
    animate(el, {opacity:0,transform:'translateY('+y+'px)'}, {opacity:1,transform:'none'},670,delay);
  }
  function lift(el, delay=0) {
    animate(el, {opacity:.08,clipPath:'inset(0 -12% 105% -12%)',transform:'translateY(.3em)'},
      {opacity:1,clipPath:'inset(-18% -12% -24% -12%)',transform:'none'},840,delay);
  }
  function openArt(el,delay=0) {
    animate(el, {opacity:.34,clipPath:'inset(0 0 72% 0 round 15px)'},
      {opacity:1,clipPath:'inset(0 0 0 0 round 15px)'},790,delay);
  }

  page.classList.add('mx-visible');
  if(!location.hash && performance.getEntriesByType?.('navigation')?.[0]?.type!=='back_forward'){
  rise(one('.detail-header .kicker'),0,8);
  lift(one('.detail-header h1'),50);
  rise(one('.detail-header p:last-child'),130,12);
  openArt(one('#jw-show:not([hidden])')||one('.artwork:not([hidden])'),100);
  }
  if(!window.IntersectionObserver)return;
  const observer=new IntersectionObserver(entries=>{
    let count=0;
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target;
      observer.unobserve(el);
      if(paused())continue;
      const wait=60*Math.min(count++,3);
      if(el.matches('h2'))lift(el,wait);
      else rise(el,wait,16);
    }
  },{rootMargin:'0px 0px -3% 0px'});
  page.querySelectorAll('.detail-sections h2,.detail-sections section>p,.design-results figure').forEach(el=>observer.observe(el));
})();
