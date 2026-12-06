// Shared by the standalone portal and Node tests; no DOM or module-loader dependency.
(function () {
"use strict";
function stripPreviousStatuses(before){
 let contextEnd=before.length;
 while(contextEnd>0){
  let cursor=contextEnd;
  if(before[cursor-1]===" ")cursor--;
  if(!"/,·".includes(before[cursor-1]??" "))break;
  cursor--;
  if(before[cursor-1]===" ")cursor--;
  if(cursor<3||!/^\d{3}$/.test(before.slice(cursor-3,cursor)))break;
  contextEnd=cursor-3;
 }
 return before.slice(0,contextEnd).trimEnd();
}
function isReadableHttpStatus(text,i,term,statusCell){
 const end=i+term.length,before=text.slice(0,i).replace(/\s+/g," ").trimEnd(),after=text.slice(end).replace(/\s+/g," ").trimStart();
 if(statusCell&&text.trim()===term)return true;
 if(/[\d.,-]$/.test(text.slice(0,i))||/^[\d.,-]/.test(text.slice(end)))return false;
 if(/^ ?(?:건|개|명|행|회|원|만원|세대|초|분|일|년|개월|미터|m\b|MB\b|GB\b|%|㎡)/u.test(after))return false;

 if(/(?:HTTP(?: 상태(?: ?코드)?)?|상태 ?코드|응답 ?코드|오류 ?코드|반환 ?코드) ?[:=]?$/iu.test(stripPreviousStatuses(before)))return true;
 if(/^ ?(?:[A-Z][A-Z0-9_]{3,}|OK\b|Not Implemented\b)/u.test(after))return true;
 if(/^ ?(?:을|를|로|으로|가|이|는|은)? ?(?:반환|응답|처리|차단|실패|성공|나오면)/u.test(after))return true;
 if(/(?:반환|응답|오류|실패|성공|처리) ?[:=]? ?$/u.test(before))return true;
 return false;
}
globalThis.myCheongyakHttpStatus = { isReadableHttpStatus };
})();
