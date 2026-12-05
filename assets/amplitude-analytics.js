(()=>{"use strict";
if(location.hostname!=="shop.askouresystems.com")return;
if(navigator.webdriver||/bot|crawler|headless|spider/i.test(navigator.userAgent))return;
const KEY="4e580a7c57bf9ae0ccb5f6ef94d7eb71", CHOICE="askoure-shop-amplitude-choice-v1", ID="askoure-shop-amplitude-device-v1";
const path=location.pathname.replace(/\/?$/,"/");
if(!["/","/offers/","/policies/contact/","/digital-products/n8n-workflow-preflight-auditor/","/digital-products/llm-reliability-rescue-kit/","/digital-products/agent-runaway-guard-kit/"].includes(path))return;
const get=k=>{try{return localStorage.getItem(k)}catch{return null}}, set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let choice=get(CHOICE), device=get(ID), viewed=false;
let source=new URLSearchParams(location.search).get("utm_source")||"";
source=["facebook","instagram","pinterest","youtube","linkedin","google","bing","reddit","x"].includes(source.toLowerCase())?source.toLowerCase():"unattributed";
function send(name,props={}){
if(choice!=="yes")return;
try{
if(!device){device=crypto.randomUUID();set(ID,device)}
const payload={api_key:KEY,events:[{device_id:device,event_type:name,time:Date.now(),insert_id:crypto.randomUUID(),event_properties:{project:"askoure_shop",page:path,source,...props}}]};
void fetch("https://api2.amplitude.com/2/httpapi",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),keepalive:true,referrerPolicy:"no-referrer",credentials:"omit"}).catch(()=>{});
}catch{}
}
function view(){if(choice==="yes"&&!viewed){viewed=true;send("site_page_view")}}
function choose(value){choice=value;set(CHOICE,value);if(value==="no"){try{localStorage.removeItem(ID)}catch{}device=null;viewed=false;}view();render(false)}
let box;
function render(open){if(box)box.remove();box=document.createElement("aside");box.setAttribute("aria-label","Optional analytics");box.style.cssText="position:relative;margin:12px auto;padding:12px;max-width:960px;background:#f8fafc;color:#111827;border:1px solid #aab7c4;border-radius:8px;font:14px/1.5 system-ui;";
function button(label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="margin:4px 8px 4px 0;padding:8px 12px;border:1px solid #64748b;border-radius:6px;background:white;color:#111827;cursor:pointer;";b.addEventListener("click",fn);box.appendChild(b)}
if(open||!["yes","no"].includes(choice)){const t=document.createElement("p");t.textContent="Optional Amplitude analytics: page views and clicks only, using a random browser identifier. Data is processed in the US. No form text, telephone numbers, payment data or recordings. / تحليلات اختيارية بموافقتك؛ لا نرسل نصوص الطلبات أو أرقام الهاتف أو بيانات الدفع.";box.appendChild(t);button("Decline / رفض",()=>choose("no"));button("Accept / قبول",()=>choose("yes"))}else{button("Analytics choices / خيارات التحليلات",()=>render(true))}
const footer=document.querySelector("footer");if(footer)footer.before(box);else document.body.appendChild(box);
}
document.addEventListener("click",e=>{
if(!e.isTrusted||!(e.target instanceof Element)||choice!=="yes")return;
const el=e.target.closest("a[href]");if(!el)return;
const href=el.getAttribute("href");if(!href)return;
try{
const u=new URL(href,location.origin);let target=null,product=null;
if(u.protocol==="https:"&&u.hostname==="mhamedasskoure.gumroad.com"&&u.pathname.startsWith("/l/")){
target="gumroad_product";const slug=u.pathname.split("/")[2];
if(["n8n-workflow-preflight-auditor","llm-reliability-rescue-kit","agent-runaway-guard-kit","agxtzr","python-api-scoped-commission"].includes(slug))product=slug;
}else if(u.protocol==="https:"&&u.hostname==="systeme.io"&&u.searchParams.has("sa"))target="affiliate";
else if(u.protocol==="mailto:"&&u.pathname==="zongsm@gmail.com")target="contact_intent";
else if(u.origin===location.origin&&u.pathname.startsWith("/digital-products/"))target="product_detail";
if(target)send("commercial_cta_clicked",{destination:target,...(product?{product}: {})});
}catch{}
},true);
function init(){render(false);view()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();