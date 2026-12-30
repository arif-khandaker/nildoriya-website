(function(){
"use strict";
var BN="০১২৩৪৫৬৭৮৯",bn=function(s){return String(s).replace(/\d/g,function(d){return BN[d]})};
var tk=function(n){return "৳"+bn(Number(n).toLocaleString("en-US"))};
var pr=function(b){return b.price?tk(b.price):""};
var $=function(s,r){return (r||document).querySelector(s)};
var DELIV_IN=40,DELIV_OUT=75; // ঢাকার ভেতরে ৪০, বাইরে ৭৫ — অর্ডারের সময় দিতে হয় না, বই হাতে পেয়ে দেওয়া
var FREE=+(window.ND_CONFIG&&window.ND_CONFIG.freeDelivery)||0; // config.js-এ freeDelivery (টাকা) বসালে এর ওপরে ডেলিভারি ফ্রি; ০ = বন্ধ
var dv=function(z,sub){return FREE&&sub>=FREE?0:(z==="out"?DELIV_OUT:DELIV_IN)};
var esc=function(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
/* ফোন নম্বর: বাংলা/ইংরেজি সংখ্যা, ফাঁকা, হাইফেন, +৮৮০ সবই চলবে */
function normPhone(v){var d=String(v).replace(/[০-৯]/g,function(c){return BN.indexOf(c)}).replace(/\D/g,"");if(d.indexOf("880")===0)d=d.slice(3);if(d.length===10&&d[0]==="1")d="0"+d;return d}
var BOOKS=[],CART=[],app=$("#app");
var ls={get:function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var isNew=function(b){return b.pre||b.year>=2026};
/* সাজানোর নিয়ম: স্টক শেষ সবার শেষে; বাকিদের মধ্যে নতুন আগে; তারপর বেশি দাম থেকে কম দাম */
function sortBooks(a){return a.slice().sort(function(x,y){
 if(x.out!==y.out)return x.out?1:-1;
 if(isNew(x)!==isNew(y))return isNew(x)?-1:1;
 if(!!x.pin!==!!y.pin)return x.pin?-1:1;
 if(x.price!==y.price)return y.price-x.price;
 return y.year-x.year;});}
function tag(b){return b.out?'<span class="tag out">স্টক শেষ</span>':b.pre?'<span class="tag pre">প্রি-অর্ডার</span>':isNew(b)?'<span class="tag">নতুন</span>':''}
function card(b){return '<div class="card'+(b.out?' is-out':'')+'"><a class="im" href="/b/'+b.slug+'/">'+tag(b)+'<img loading="lazy" src="'+b.cover+'" alt="'+b.title+'"></a><div class="bd"><h3><a href="/b/'+b.slug+'/">'+b.title+'</a></h3><div class="g">আরিফ খন্দকার · '+b.genre+'</div><div class="pr">'+pr(b)+'</div><div class="acts"><button class="btn gold" data-one="'+b.slug+'">'+(b.out?'স্টক শেষ':b.pre?'প্রি-অর্ডার':'এক ক্লিকে অর্ডার')+'</button><button class="btn sq" data-add="'+b.slug+'" aria-label="ব্যাগে রাখুন"'+(b.out?' disabled':'')+'>＋</button></div></div></div>'}
var by=function(s){return BOOKS.filter(function(b){return b.slug===s})[0]};
/* ---------- pages ---------- */
function home(){
 var S=sortBooks(BOOKS),hero=by("dhaka-metro-ga"),nw=S.filter(isNew);
 app.innerHTML='<section class="hero sea"><div class="in"><img class="cov" src="'+hero.cover+'" alt="'+esc(hero.title)+' — বইয়ের প্রচ্ছদ"><div style="position:relative"><span class="stamp">নতুন বই</span><h1>'+hero.title+'</h1><p>'+hero.hook+'</p><div class="price" style="margin:10px 0">'+tk(hero.price)+'</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold" data-one="'+hero.slug+'">⚡ এক ক্লিকে অর্ডার</button><a class="btn line" href="/b/'+hero.slug+'/">বইটা দেখুন</a></div></div></div></section>'
 +'<div class="wrap"><div class="trust"><div><span class="ic">🖋️</span><span><b>লেখকের অটোগ্রাফ</b>প্রতিটি বইয়ে</span></div><div><span class="ic">✉️</span><span><b>লেখকের নিজ হাতে লেখা চিঠি</b>বইয়ের সাথে উপহার</span></div><div><span class="ic">💵</span><span><b>হাতে পেয়ে টাকা দিন</b>ক্যাশ অন ডেলিভারি</span></div><div><span class="ic">⚡</span><span><b>৩০ সেকেন্ডে অর্ডার</b>পাসওয়ার্ড ছাড়াই</span></div></div>'
 +(FREE?'<a class="fdb" href="/books/"><span class="g">🎁</span><span><b>'+tk(FREE)+'-এর বই কিনলে ডেলিভারি চার্জ ফ্রি</b>একসাথে কয়েকটা বই নিন, ডেলিভারির খরচ বাঁচান</span><i>›</i></a>':'')
 +'<div class="gch"><span>ধরন অনুযায়ী বাছুন</span><div class="chips"><a class="chip" href="/genre/thriller/">থ্রিলার</a><a class="chip" href="/genre/romantic/">রোমান্টিক</a><a class="chip" href="/genre/novel/">উপন্যাস</a><a class="chip" href="/genre/poetry/">কাব্যগ্রন্থ</a><a class="chip" href="/books/">সব বই</a></div></div>'
 +'<section class="sec"><h2>নতুন বই <a href="/books/">সব দেখুন ›</a></h2><div class="grid">'+nw.map(card).join("")+'</div></section>'
  +'<section class="sec"><h2>সব বই <a href="/books/">সবগুলো ›</a></h2><div class="grid">'+S.filter(function(b){return !isNew(b)}).slice(0,10).map(card).join("")+'</div><div style="text-align:center;margin-top:14px"><a class="btn navy" href="/books/">আরিফ খন্দকারের '+bn(BOOKS.length)+'টি বই দেখুন</a></div></section>'
 +'<section class="sec" id="how"><h2>অর্ডার করা কত সহজ</h2><div class="steps"><div><i>১</i><span><b>বই বাছুন</b><br>ছবি দেখে পছন্দের বইয়ে চাপুন</span></div><div><i>২</i><span><b>নাম, মোবাইল, ঠিকানা</b><br>একবারই লিখুন, ফোনে মনে থাকবে</span></div><div><i>৩</i><span><b>হাতে পেয়ে টাকা দিন</b><br>কুরিয়ার ঘরে পৌঁছে দেবে</span></div></div></section><section class="sec" id="author"><h2>লেখক পরিচিতি</h2><a class="auth" href="/author/"><img src="/author.jpg" alt="আরিফ খন্দকার" loading="lazy" width="96" height="128"><div><b>আরিফ খন্দকার</b><span class="n"><i>৬২</i> প্রকাশিত বই</span><p>“মানুষ আসলে গল্পেরই সন্তান।” নরসিংদীর এই গল্পকার মানুষের ভেতরের নীরবতা, ক্ষত আর স্বপ্নের খোঁজে লেখেন।</p><em>পুরো পরিচিতি পড়ুন ›</em></div></a></section></div>';
 nav("home");if(location.hash.length>1){var hh=document.getElementById(location.hash.slice(1));if(hh)setTimeout(function(){hh.scrollIntoView()},60)}}
var GN={thriller:["থ্রিলার","রহস্য, অপরাধ আর টানটান উত্তেজনা। রাতে পড়তে শুরু করলে থামা কঠিন, এমন সব গল্প।",function(g){return g.indexOf("থ্রিলার")>-1}],romantic:["রোমান্টিক উপন্যাস","ভালোবাসা, অপেক্ষা আর বিরহ। বৃষ্টির দিনে পড়ার মতো নরম গল্প।",function(g){return g.indexOf("রোমান্টিক")===0}],novel:["উপন্যাস","গ্রাম-শহরের মানুষের সুখ-দুঃখ, সংগ্রাম আর স্বপ্নের গল্প।",function(g){return g==="উপন্যাস"}],poetry:["কাব্যগ্রন্থ","প্রেম, মেঘ আর বিষণ্ণ বিকেলের কবিতা।",function(g){return g==="কাব্যগ্রন্থ"}]};
function genre(k){var d=GN[k];if(!d){location.href="/books/";return}
 var S=sortBooks(BOOKS).filter(function(b){return d[2](b.genre)}),others=Object.keys(GN).filter(function(x){return x!==k});
 app.innerHTML='<div class="wrap"><div class="crumb"><a href="/">হোম</a> › <a href="/books/">সব বই</a> › '+d[0]+'</div><section class="sec gh"><h1>'+d[0]+'</h1><p>'+d[1]+' <b>আরিফ খন্দকারের '+bn(S.length)+'টি বই</b>, প্রতিটা লেখকের অটোগ্রাফ ও নিজ হাতে লেখা চিঠিসহ।</p><div class="chips">'+others.map(function(x){return '<a class="chip" href="/genre/'+x+'/">'+GN[x][0]+'</a>'}).join("")+'<a class="chip" href="/books/">সব বই</a></div><div class="grid">'+S.map(card).join("")+'</div></section></div>';nav("books");document.title=d[0]+" — আরিফ খন্দকারের বই | নীল দরিয়া"}
function shop(){
 var g=decodeURIComponent((location.search.split("g=")[1]||"").split("&")[0]);
 var gs=["সব"].concat(Array.from(new Set(BOOKS.map(function(b){return b.genre.replace(/ উপন্যাস$/,"")}))));
 var so=decodeURIComponent((location.search.split("s=")[1]||"").split("&")[0]);
 var S=sortBooks(BOOKS).filter(function(b){return g!=="ই-বুক"&&(!g||g==="সব"||b.genre.indexOf(g)===0)});
 if(so==="old")S=S.slice().sort(function(x,y){return (x.out?1:0)-(y.out?1:0)||(x.year-y.year)});else if(so==="abc")S=S.slice().sort(function(x,y){return (x.out?1:0)-(y.out?1:0)||String(x.title).localeCompare(String(y.title),"bn")});else if(so==="in")S=S.filter(function(x){return !x.out});
 app.innerHTML='<div class="wrap"><section class="sec"><h2>'+(g==="ই-বুক"?'ই-বুক':'সব বই <small style="font:500 13px S;color:var(--mute)">('+bn(S.length)+'টি)</small>')+'</h2>'
 +'<div class="chips">'+gs.slice(0,7).concat(["ই-বুক"]).map(function(x){return '<a class="chip'+((g||"সব")===x?' on':'')+(x==="ই-বুক"?' ebchip':'')+'" href="/books/?g='+encodeURIComponent(x)+'">'+x+'</a>'}).join("")+'</div>'
 +(g==="ই-বুক"?'':'<div class="srt"><span>সাজান:</span>'+[["","নতুন আগে"],["old","পুরোনো"],["abc","অ-আ"],["in","স্টকে আছে"]].map(function(o){return '<a class="'+(so===o[0]?'on':'')+'" href="/books/?'+(g?'g='+encodeURIComponent(g)+'&':'')+(o[0]?'s='+o[0]:'')+'">'+o[1]+'</a>'}).join("")+'</div><div class="grid">'+S.map(card).join("")+'</div>')+'</section><div id="ebx"></div></div>';nav("books");
 if(!g||g==="সব"||g==="ই-বুক")fetch("/ebooks.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(E){
  var el=$("#ebx");if(!el||!E.length)return;
  el.innerHTML='<section class="ebs" id="ebooks"><div class="ebh"><span class="ebi" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="2.5" width="12" height="19" rx="2.4"/><path d="M10 18.5h4" stroke-linecap="round"/></svg></span><div><h2>ই-বুক <small>ফোনেই পড়ুন</small></h2><p>ডেলিভারির অপেক্ষা নেই। যে ই-বুকে চাপবেন, সরাসরি <b>বই জংশন</b>-এর সেই বইয়ের পাতায় চলে যাবেন।</p></div></div><div class="grid ebg">'
  +E.map(function(e){return '<a class="ebc" href="'+e.url+'" target="_blank" rel="noopener" aria-label="'+e.title+' — কিনুন (বই জংশনে খুলবে)"><span class="ebim"><i class="ebt">ই-বুক</i><img loading="lazy" src="/'+e.cover+'" alt="'+e.title+'"></span><span class="ebb"><b>'+e.title+'</b><small>আরিফ খন্দকার · '+e.genre+'</small><span class="ebp">'+(e.price?'<em>৳'+e.price+'</em>':'<em class="nf">দাম বই জংশনে</em>')+'<u>'+e.publisher+'</u></span><span class="ebgo">কিনুন ↗</span></span></a>'}).join("")
  +'</div></section>';
  if(location.hash==="#ebooks")setTimeout(function(){el.scrollIntoView()},60)}).catch(function(){})}
function detail(slug){
 var b=by(slug);if(!b){location.href="/";return}
 if(b.price)FBQ("track","ViewContent",fbItem(b));
 var sim=sortBooks(BOOKS).filter(function(x){return x.slug!==slug&&x.genre===b.genre&&!x.out}).slice(0,5);
 app.innerHTML='<div class="wrap"><div class="crumb"><a href="/">হোম</a> › <a href="/books/">সব বই</a> › '+b.title+'</div><div class="bk"><div class="bkl"><div class="cv'+(b.read?' has':'')+'"'+(b.read?' data-read="'+b.slug+'" role="button" tabindex="0" aria-label="'+esc(b.title)+' — একটু পড়ে দেখুন"':'')+'>'+tag(b)+(b.read?'<span class="rt" aria-hidden="true"><i>↗</i><b>একটু পড়ে দেখুন</b></span>':'')+'<img src="'+b.cover+'" alt="'+esc(b.title)+'"></div>'+'<div class="gift gl"><div><span class="e">🖋️</span><span><b>লেখকের অটোগ্রাফ</b>বইয়ের ভেতরে লেখকের নিজ হাতের স্বাক্ষর</span></div><div><span class="e">✉️</span><span><b>লেখকের নিজ হাতে লেখা চিঠি</b>লেখকের হাতে লেখা, বইয়ের সাথে উপহার</span></div></div>'+'<div class="facts fl"><div><small>ধরন</small>'+b.genre+'</div><div><small>প্রকাশ</small>'+(b.yearTxt||"—")+'</div>'+(b.pages?'<div><small>পৃষ্ঠা</small>'+bn(b.pages)+'</div>':'')+'<div><small>ডেলিভারি চার্জ</small>ঢাকায় '+tk(DELIV_IN)+' · বাইরে '+tk(DELIV_OUT)+'</div></div>'+'<div class="wv"><div class="jr"><h4>আপনার বইয়ের যাত্রা</h4><ol><li><i>১</i><span><b>অর্ডার দিন</b><small>এক ক্লিকে, নাম-ঠিকানা একবারই লিখুন</small></span></li><li><i>২</i><span><b>ঢাকায় ১২, ঢাকার বাইরে ৪৮ ঘণ্টায় হাতে</b><small>কুরিয়ার সরাসরি আপনার ঘরে</small></span></li><li><i>৩</i><span><b>বই পেয়ে দাম দিন</b><small>ক্যাশ অন ডেলিভারি</small></span></li></ol></div></div>'+'</div><div>'
 +'<h1>'+b.title+'</h1><div class="meta">লেখক: <b>আরিফ খন্দকার</b> · '+b.genre+'</div><div class="big">'+pr(b)+'</div>'
 +'<div style="display:flex;gap:8px;margin:12px 0"><button class="btn gold inl" style="flex:1" data-one="'+b.slug+'"'+(b.out?' disabled':'')+'>⚡ '+(b.out?'স্টক শেষ':b.pre?'এক ক্লিকে প্রি-অর্ডার':'এক ক্লিকে অর্ডার')+'</button>'+(b.out?'':'<button class="btn line addb" style="color:var(--navy)" data-add="'+b.slug+'">＋ ব্যাগে রাখুন</button>')+'</div>'+(FREE&&!b.out?'<p class="fdn">🎁 '+tk(FREE)+'-এর বই নিলে ডেলিভারি চার্জ ফ্রি · বই পেয়ে দাম দিন</p>':'')+(CFG.whatsapp?'<a class="callb" href="tel:+'+CFG.whatsapp+'"><span>📞</span> সরাসরি কথা বলতে কল করুন <small>অর্ডারে সাহায্য পেতে</small></a>':'')+(CFG.whatsapp?'<a class="wask" target="_blank" rel="noopener" href="https://wa.me/'+CFG.whatsapp+'?text='+encodeURIComponent('আসসালামু আলাইকুম। নীল দরিয়ায় "'+b.title+'" বইটা সম্পর্কে জানতে চাই।')+'"><span>💬</span> এই বইটা সম্পর্কে জানতে চাই <small>WhatsApp-এ জিজ্ঞেস করুন</small></a>':'')
  +'<div class="gift gr"><div><span class="e">🖋️</span><span><b>লেখকের অটোগ্রাফ</b>বইয়ের ভেতরে লেখকের নিজ হাতের স্বাক্ষর</span></div><div><span class="e">✉️</span><span><b>লেখকের নিজ হাতে লেখা চিঠি</b>লেখকের হাতে লেখা, বইয়ের সাথে উপহার</span></div></div>'
 +'<p class="hook">'+b.hook+'</p>'+shareRow(b)+(b.desc?'<div class="syn"><h2>সারসংক্ষেপ</h2>'+b.desc.map(function(t){return '<p>'+esc(t)+'</p>'}).join("")+'</div>':'')
 +'<div class="facts fr"><div><small>ধরন</small>'+b.genre+'</div><div><small>প্রকাশ</small>'+(b.yearTxt||"—")+'</div>'+(b.pages?'<div><small>পৃষ্ঠা</small>'+bn(b.pages)+'</div>':'')+'<div><small>ডেলিভারি চার্জ</small>ঢাকায় '+tk(DELIV_IN)+', ঢাকার বাইরে '+tk(DELIV_OUT)+'</div></div></div></div>'
 +(sim.length?'<section class="sec"><h2>এই ধরনের আরও বই</h2><div class="grid">'+sim.map(card).join("")+'</div></section>':'')+'</div>'
 +'<div class="sticky"><span class="p">'+pr(b)+'</span><button class="btn gold" data-one="'+b.slug+'"'+(b.out?' disabled':'')+'>⚡ '+(b.out?'স্টক শেষ':b.pre?'এক ক্লিকে প্রি-অর্ডার':'এক ক্লিকে অর্ডার')+'</button></div>';
 nav("books");document.title=b.title+" — নীল দরিয়া"}
function shareRow(b){var u="https://nildoriya.com/b/"+b.slug+"/",t=b.title+" — আরিফ খন্দকার · নীল দরিয়া";
 return '<div class="shr"><span>বন্ধুকে জানান</span><a href="https://wa.me/?text='+encodeURIComponent(t+"\n"+u)+'" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u)+'" target="_blank" rel="noopener">Facebook</a><button type="button" data-copy="'+u+'">লিংক কপি</button></div>'}
function track(){
 var q=ls.get("nd_last","");
 app.innerHTML='<div class="wrap"><section class="sec"><h2>অর্ডার ট্র্যাক</h2><label>অর্ডার নম্বর</label><input class="f" id="tn" value="'+q+'" placeholder="যেমন ND-261226-AB12"><button class="btn navy block" style="margin-top:10px" id="tgo">দেখুন</button><div id="tres" class="trk" style="margin-top:14px"></div></section></div>';
 async function go(){var id=$("#tn").value.trim().toUpperCase();if(!id)return;$("#tres").innerHTML='<p class="fine">খোঁজা হচ্ছে…</p>';var o=await getOrder(id);
  $("#tres").innerHTML=o?'<div class="sum"><b>'+o.id+'</b><br>'+o.items.map(function(i){return i.t+' × '+bn(i.q)}).join(", ")+'<br>'+tk(o.total)+'</div>'+["অর্ডার পেয়েছি","প্যাক হচ্ছে","কুরিয়ারে গেছে","পৌঁছে গেছে"].map(function(t,i){return '<div class="stp'+(i<=o.st?' d':'')+'"><i>'+(i<=o.st?'✓':'')+'</i>'+t+'</div>'}).join(""):'<p class="fine">এই নম্বরে কোনো অর্ডার পাওয়া যায়নি।</p>'}
 $("#tgo").onclick=go;if(q)go();nav("track")}
/* ---------- অর্ডার সংরক্ষণ (Firebase Firestore) ---------- */
var CFG=window.ND_CONFIG||{};
/* Meta (ফেসবুক) পিক্সেল: config.js-এ fbPixel নম্বর বসালে চালু হয়। ক্রেতার নাম/ফোন/ঠিকানা কখনো পাঠানো হয় না। */
var FBQ=function(){};
(function(){var id=CFG.fbPixel;if(!id)return;
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
 window.fbq("init",String(id));window.fbq("track","PageView");
 FBQ=function(){try{window.fbq.apply(null,arguments)}catch(e){}}})();
var fbItem=function(b){return {content_ids:[b.slug],content_name:b.title,content_type:"product",value:b.price,currency:"BDT"}};
var icDone=false;
function fbp(){if(fbp.c)return fbp.c;fbp.c=(async function(){if(!CFG.firebase||!CFG.firebase.projectId)return null;var B="https://www.gstatic.com/firebasejs/10.12.2/";var m=await Promise.all([import(B+"firebase-app.js"),import(B+"firebase-firestore.js")]);var a=m[0].getApps().length?m[0].getApp():m[0].initializeApp(CFG.firebase);return {fs:m[1],db:m[1].getFirestore(a)}})().catch(function(){return null});return fbp.c}
function mailPush(o){try{var m=CFG.mail;if(!m||!m.key)return;var zl=o.zone==="out"?"ঢাকার বাইরে":"ঢাকার ভেতরে";var lines=o.items.map(function(i){return "• "+i.t+" × "+bn(i.q)+" = "+tk(i.p*i.q)}).join("\n");fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:m.key,subject:m.site+" — নতুন অর্ডার "+o.id+" — "+o.name,from_name:m.site+" ওয়েবসাইট",name:o.name,phone:o.phone,message:"অর্ডার নম্বর: "+o.id+"\n\n"+lines+"\n\nবইয়ের মোট: "+tk(o.sub)+"\nডেলিভারি ("+zl+"): "+tk(o.delivery)+"\nসর্বমোট: "+tk(o.total)+"\n\nনাম: "+o.name+"\nফোন: "+o.phone+"\nঠিকানা: "+o.addr+"\n\nঅর্ডার ট্র্যাক: https://nildoriya.com/track/ (নম্বর: "+o.id+")",botcheck:""}),keepalive:true}).catch(function(){})}catch(e){}}
function formPush(o){try{var f=CFG.form;if(!f)return;var b=new URLSearchParams();b.set(f.entry,"🔔 "+o.id+" | "+o.items.map(function(i){return i.t+" × "+i.q}).join(", ")+" | "+tk(o.total)+" | "+o.name+" | "+o.phone+" | "+o.addr);fetch("https://docs.google.com/forms/d/e/"+f.id+"/formResponse",{method:"POST",mode:"no-cors",body:b,keepalive:true}).catch(function(){})}catch(e){}}
function ntfyPush(o){try{var t=CFG.ntfy;if(!t)return;var ttl="🔔 নতুন অর্ডার "+tk(o.total),msg=o.id+"\n"+o.items.map(function(i){return i.t+" × "+i.q}).join(", ");var u="https://ntfy.sh/"+encodeURIComponent(t)+"/publish?title="+encodeURIComponent(ttl)+"&message="+encodeURIComponent(msg)+"&priority=5&tags=bell&click="+encodeURIComponent("https://nildoriya.com/admin/");try{fetch(u,{mode:"no-cors",keepalive:true}).catch(function(){(new Image).src=u})}catch(e){(new Image).src=u}}catch(e){}}
async function saveOrder(o){var b=await fbp();if(!b)return false;try{await b.fs.setDoc(b.fs.doc(b.db,"orders",o.id),Object.assign({},o,{createdAt:b.fs.serverTimestamp()}));return true}catch(e){return false}}
async function getOrder(id){var b=await fbp();if(!b)return null;try{var d=await b.fs.getDoc(b.fs.doc(b.db,"orders",id));return d.exists()?d.data():null}catch(e){return null}}
/* ---------- cart / order ---------- */
function cartSave(){ls.set("nd_cart",CART);var n=CART.reduce(function(a,c){return a+c.q},0),e=$("#bagn");e.textContent=bn(n);e.className=n?"on":""}
function add(slug,one){var b=by(slug);if(!b||b.out)return;FBQ("track","AddToCart",fbItem(b));var c=CART.filter(function(x){return x.s===slug})[0];if(one)CART=[];if(c&&!one)c.q++;else CART.push({s:slug,q:1});cartSave()}
function openSheet(h){$("#sheet").innerHTML=h;$("#sheet").className="sheet on";$("#ov").className="ov on"}
function closeSheet(){icDone=false;$("#sheet").className="sheet";$("#ov").className="ov"}
function keep(){var n=$("#on");if(!n)return;var m=ls.get("nd_me",{name:"",phone:"",addr:""});m.name=n.value;m.phone=$("#op").value;m.addr=$("#oa").value;ls.set("nd_me",m)}
function upsell(){var g={};CART.forEach(function(c){g[by(c.s).genre]=1});var inC=CART.map(function(c){return c.s});
 var r=sortBooks(BOOKS).filter(function(b){return !b.out&&inC.indexOf(b.slug)<0&&b.price&&g[b.genre]}).slice(0,3);
 if(r.length<3)r=r.concat(sortBooks(BOOKS).filter(function(b){return !b.out&&inC.indexOf(b.slug)<0&&b.price&&r.indexOf(b)<0}).slice(0,3-r.length));
 if(!r.length)return"";
 return '<div class="up"><b>আরও বই যোগ করবেন?</b><div class="ul">'+r.map(function(b){return '<div class="ui"><img src="'+b.cover+'" alt="'+esc(b.title)+'"><span>'+esc(b.title)+'<small>'+pr(b)+'</small></span><button type="button" data-up="'+b.slug+'" aria-label="'+esc(b.title)+' ব্যাগে যোগ করুন">＋</button></div>'}).join("")+'</div></div>'}
function freeHint(sub){if(!FREE)return"";return sub>=FREE?'<p class="fh ok">🎉 ডেলিভারি চার্জ ফ্রি!</p>':'<p class="fh">আর '+tk(FREE-sub)+'-এর বই নিলে ডেলিভারি চার্জ ফ্রি</p>'}
function orderSheet(){
 if(!CART.length){openSheet('<h3>আপনার ব্যাগ <button class="x" data-close>✕</button></h3><p class="fine">ব্যাগ খালি। পছন্দের বইয়ে ＋ চাপুন।</p>');return}
 if(!icDone){icDone=true;FBQ("track","InitiateCheckout",{content_ids:CART.map(function(c){return c.s}),content_type:"product",num_items:CART.reduce(function(s,c){return s+c.q},0),value:CART.reduce(function(s,c){return s+by(c.s).price*c.q},0),currency:"BDT"})}
 var me=ls.get("nd_me",{name:"",phone:"",addr:""});me.zone=me.zone||"in";
 var sub=CART.reduce(function(a,c){return a+by(c.s).price*c.q},0);var D=dv(me.zone,sub);
 openSheet('<h3>এক ক্লিকে অর্ডার <button class="x" data-close>✕</button></h3>'
 +CART.map(function(c){var b=by(c.s);return '<div class="li"><img src="'+b.cover+'" alt=""><div class="t">'+b.title+'<small>'+pr(b)+'</small></div><div class="qty"><button data-q="'+c.s+'" data-d="-1">−</button><b>'+bn(c.q)+'</b><button data-q="'+c.s+'" data-d="1">＋</button></div></div>'}).join("")
 +upsell()
 +'<label for="on">আপনার নাম</label><input class="f" id="on" name="name" autocomplete="name" enterkeyhint="next" value="'+esc(me.name)+'" placeholder="পাঠকের নাম">'
 +'<label for="op">মোবাইল নম্বর</label><input class="f" id="op" name="tel" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="next" value="'+esc(me.phone)+'" placeholder="০১৭XXXXXXXX">'
 +'<label for="oa">পুরো ঠিকানা</label><textarea class="f" id="oa" name="address" autocomplete="street-address" rows="2" placeholder="বাসা, রোড, এলাকা, জেলা">'+esc(me.addr)+'</textarea>'
 +'<label>কোথায় ডেলিভারি</label><div class="pay zone"><div data-zone="in" class="'+(me.zone==="in"?"on":"")+'"><b>ঢাকার ভেতরে</b><small>ডেলিভারি '+tk(DELIV_IN)+'</small></div><div data-zone="out" class="'+(me.zone==="out"?"on":"")+'"><b>ঢাকার বাইরে</b><small>ডেলিভারি '+tk(DELIV_OUT)+'</small></div></div>'
 +freeHint(sub)+'<div class="pay"><div><b>✔ ক্যাশ অন ডেলিভারি</b><small>এখন কিছুই দিতে হবে না। বই হাতে পেয়ে বইয়ের দাম ও ডেলিভারি চার্জ একসাথে দিন</small></div></div>'
 +'<div class="sum"><div><span>বইয়ের দাম</span><span>'+tk(sub)+'</span></div><div><span>ডেলিভারি চার্জ (বই হাতে পেয়ে)</span><span>'+(D?tk(D):'<b class="fr">ফ্রি</b>')+'</span></div><div class="tot"><span>সর্বমোট</span><span>'+tk(sub+D)+'</span></div></div>'
 +'<button class="btn gold block" id="place">⚡ অর্ডার নিশ্চিত করুন · '+tk(sub+D)+'</button><p class="fine">আপনার তথ্য ফোনে মনে থাকবে, পরেরবার এক চাপেই অর্ডার।</p>'+(CFG.bkash?'<div class="pay2"><b>চাইলে আগাম পাঠাতে পারেন (ঐচ্ছিক)</b><span>বিকাশ (সেন্ড মানি), নগদ ও রকেট</span><button type="button" class="cp" data-copy="'+esc(CFG.bkash)+'">'+esc(CFG.bkash)+' ⧉ কপি</button><small>না পাঠালেও অর্ডার হবে, বই হাতে পেয়ে দিলেই চলবে।</small></div>':''));
}
async function place(){
 var btn=$("#place");
 var n=$("#on").value.trim(),p=normPhone($("#op").value),a=$("#oa").value.trim();
 if(n.length<2){toast("আপনার নামটা লিখুন");$("#on").focus();return}
 if(!/^01\d{9}$/.test(p)){toast("মোবাইল নম্বরটা ঠিক মনে হচ্ছে না। ০১ দিয়ে শুরু ১১ সংখ্যা দিন");$("#op").focus();return}
 if(a.length<8){toast("পুরো ঠিকানা লিখুন (বাসা, রোড, এলাকা, জেলা)");$("#oa").focus();return}
 ls.set("nd_me",{name:n,phone:p,addr:a,zone:(ls.get("nd_me",{}).zone||"in")});
 var zone=(ls.get("nd_me",{}).zone)||"in",sub=CART.reduce(function(s,c){return s+by(c.s).price*c.q},0),D=dv(zone,sub),d=new Date(),id="ND-"+String(d.getFullYear()).slice(2)+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
 var o={id:id,name:n,phone:p,addr:a,items:CART.map(function(c){return {t:by(c.s).title,s:c.s,q:c.q,p:by(c.s).price}}),sub:sub,zone:zone,delivery:D,total:sub+D,st:0};
 btn.disabled=true;btn.textContent="পাঠানো হচ্ছে…";
 var ok=await saveOrder(o);
 mailPush(o);
 if(ok){ntfyPush(o);formPush(o);FBQ("track","Purchase",{content_ids:o.items.map(function(i){return i.s}),content_type:"product",num_items:o.items.reduce(function(s,i){return s+i.q},0),value:o.total,currency:"BDT"})}
 var wa=CFG.whatsapp?("https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent("নীল দরিয়ায় অর্ডার "+id+"\n"+o.items.map(function(i){return i.t+" × "+i.q}).join("\n")+"\nডেলিভারি ("+(zone==="out"?"ঢাকার বাইরে":"ঢাকার ভেতরে")+"): "+D+" টাকা\nমোট: "+o.total+" টাকা (ক্যাশ অন ডেলিভারি)\nনাম: "+n+"\nমোবাইল: "+p+"\nঠিকানা: "+a)):"";
 if(!ok&&!wa){btn.disabled=false;btn.textContent="আবার চেষ্টা করুন";toast("অর্ডার পাঠানো যায়নি, একটু পরে আবার চেষ্টা করুন");return}
 ls.set("nd_last",id);CART=[];cartSave();
 openSheet('<div class="ok"><div class="ck">✓</div><h3 style="justify-content:center">'+(ok?'অর্ডার পেয়ে গেছি!':'প্রায় হয়ে গেছে')+'</h3><div class="post">'+id+'</div><button type="button" class="cp" data-copy="'+id+'">অর্ডার নম্বর কপি করুন</button>'+(ok?'<p>'+n+', আমরা শীঘ্রই ফোন করে নিশ্চিত করব।<br>বই হাতে পেয়ে '+tk(o.total)+' দিন (বই + ডেলিভারি '+tk(D)+').</p>':'<p>অর্ডারটি আমাদের কাছে পাঠাতে নিচের বাটনে চাপুন (WhatsApp খুলবে)।</p><a class="btn gold block" href="'+wa+'" target="_blank" rel="noopener">WhatsApp-এ অর্ডার পাঠান</a>')+'<div class="sum"><div class="tot"><span>পেমেন্ট</span><span>ক্যাশ অন ডেলিভারি</span></div></div>'+(ok?'<a class="btn navy block" href="/track/">অর্ডারের অবস্থা দেখুন</a>'+(CFG.whatsapp?'<a class="btn wa block" style="margin-top:8px" href="https://wa.me/'+CFG.whatsapp+'?text='+encodeURIComponent("নীল দরিয়ায় আমার অর্ডার "+id+" নিয়ে একটা প্রশ্ন ছিল")+'" target="_blank" rel="noopener">💬 কিছু জানার থাকলে WhatsApp করুন</a>':'')+'<p class="fine">এই নম্বরটা সেভ বা স্ক্রিনশট করে রাখুন, অর্ডার ট্র্যাকে লাগবে।</p>':'')+'<button class="btn line block" style="margin-top:8px;color:var(--navy)" data-close>আরও বই দেখি</button></div>')}
/* "একটু পড়ে দেখুন": প্রথমবার চাপলে পাঠকের ফাইল আনে, তারপর বইয়ের পাতা খোলে */
var rdP=null;
function loadReader(){if(rdP)return rdP;rdP=new Promise(function(ok,no){var l=document.createElement("link");l.rel="stylesheet";l.href="/reader.css?v=5";document.head.appendChild(l);var sc=document.createElement("script");sc.src="/reader.js?v=4";sc.onload=ok;sc.onerror=function(){rdP=null;no()};document.head.appendChild(sc)});return rdP}
function openReader(slug){var b=by(slug);if(!b)return;toast("পাতা খুলছে…");loadReader().then(function(){var t=$("#toast");t.className="toast";window.ndReader.open(slug,{out:b.out,label:b.out?"স্টক শেষ":b.pre?"⚡ এক ক্লিকে প্রি-অর্ডার":"⚡ এক ক্লিকে অর্ডার"})},function(){toast("পাতা আনা যায়নি, একটু পরে আবার চেষ্টা করুন")})}
function toast(m){var t=$("#toast");t.textContent=m;t.className="toast on";setTimeout(function(){t.className="toast"},2600)}
function nav(t){document.body.className="";document.querySelectorAll(".bnav a[data-t]").forEach(function(a){a.classList.toggle("on",a.dataset.t===t)})}
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
function fly(btn){try{if(RM||!btn.animate)return;var host=btn.closest(".card")||btn.closest(".bk");var im=host&&host.querySelector("img");var tg=document.getElementById("bagb");var vis=function(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0};
 if(!im||!tg)return;if(!vis(tg))tg=document.getElementById("bn-bag");if(!tg||!vis(tg))return;
 var s=im.getBoundingClientRect(),d=tg.getBoundingClientRect(),c=im.cloneNode();c.removeAttribute("loading");
 c.style.cssText="position:fixed;z-index:99999;left:"+s.left+"px;top:"+s.top+"px;width:"+s.width+"px;height:"+s.height+"px;border-radius:6px;pointer-events:none;object-fit:cover;box-shadow:0 10px 24px rgba(0,0,0,.4)";
 document.body.appendChild(c);
 var dx=d.left+d.width/2-(s.left+s.width/2),dy=d.top+d.height/2-(s.top+s.height/2);
 var an=c.animate([{transform:"translate(0,0) scale(1) rotate(0)",opacity:1},{transform:"translate("+dx*0.55+"px,"+(dy*0.55-70)+"px) scale(.5) rotate(-8deg)",opacity:1,offset:.55},{transform:"translate("+dx+"px,"+dy+"px) scale(.06) rotate(10deg)",opacity:.2}],{duration:750,easing:"cubic-bezier(.5,0,.75,.4)"});
 an.onfinish=function(){c.remove();var bg=document.getElementById("bagn");if(bg&&bg.animate)bg.animate([{transform:"scale(1)"},{transform:"scale(1.6)"},{transform:"scale(1)"}],{duration:350});if(tg.animate)tg.animate([{transform:"rotate(0)"},{transform:"rotate(-14deg)"},{transform:"rotate(10deg)"},{transform:"rotate(0)"}],{duration:420})}}catch(e){}}
var RV=null;function reveal(){if(RM||!("IntersectionObserver" in window))return;if(!RV)RV=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("rv-in");RV.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.08});
 Array.prototype.forEach.call(document.querySelectorAll(".card:not(.rv)"),function(el,i){el.classList.add("rv");el.style.transitionDelay=((i%2)*70)+"ms";RV.observe(el)})}
function route(){var p=window.ND_PAGE||"home";$("#sug").className="sug";$("#rd").className="rd";closeSheet();if(p==="book")detail(window.ND_BOOK);else if(p==="books")shop();else if(p==="genre")genre(window.ND_BOOK);else if(p==="track")track();else if(p==="author")nav("author");else home();setTimeout(reveal,30)}
/* ---------- search ---------- */
var q=$("#q"),sug=$("#sug");
function suggest(){var v=q.value.trim();if(!v){sug.className="sug";return}
 var r=BOOKS.filter(function(b){return b.title.indexOf(v)>-1||b.genre.indexOf(v)>-1||"আরিফ খন্দকার".indexOf(v)>-1}).slice(0,5);
 sug.innerHTML=r.length?r.map(function(b){return '<a href="/b/'+b.slug+'/"><img src="'+b.cover+'" alt=""><span><b>'+b.title+'</b><small>'+pr(b)+' · '+b.genre+'</small></span></a>'}).join(""):'<a><span>"'+v+'" নামে কোনো বই পাইনি</span></a>';sug.className="sug on"}
q.oninput=suggest;q.onfocus=suggest;
$("#sf").onsubmit=function(e){e.preventDefault();var v=q.value.trim();if(!v)return;var r=BOOKS.filter(function(b){return b.title.indexOf(v)>-1});sug.className="sug";if(r.length===1)location.href="/b/"+r[0].slug+"/";else location.href="/books/"};
document.addEventListener("keydown",function(e){var r=e.target.closest&&e.target.closest("[data-read]");if(r&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openReader(r.dataset.read)}});
document.addEventListener("click",function(e){var t=e.target;
 if(!t.closest(".search"))sug.className="sug";
 var o=t.closest("[data-one]");if(o&&!o.disabled){add(o.dataset.one,true);var rd=$("#rd");rd.className="rd";orderSheet();return}
 if(t.closest("[data-add]")){var a=t.closest("[data-add]");add(a.dataset.add);fly(a);toast("ব্যাগে রাখা হয়েছে ✓");return}
 var r=t.closest("[data-read]");if(r){openReader(r.dataset.read);return}
 var up=t.closest("[data-up]");if(up){keep();add(up.dataset.up);orderSheet();return}
 var cpb=t.closest("[data-copy]");if(cpb){var tx=cpb.dataset.copy;(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(tx):Promise.reject()).then(function(){toast("কপি হয়েছে ✓")},function(){toast("কপি করা যায়নি, হাতে লিখে রাখুন")});return}
 var qq=t.closest("[data-q]");if(qq){keep();var c=CART.filter(function(x){return x.s===qq.dataset.q})[0];c.q+=+qq.dataset.d;if(c.q<1)CART=CART.filter(function(x){return x!==c});cartSave();orderSheet();return}
 var z=t.closest("[data-zone]");if(z){keep();var m=ls.get("nd_me",{});m.zone=z.dataset.zone;ls.set("nd_me",m);orderSheet();return}
 if(t.id==="place"){place();return}
 if(t.closest("[data-close]")||t.id==="ov"){closeSheet()}
 if(t.closest("#bagb")||t.closest("#bn-bag")){e.preventDefault();orderSheet()}
 if(t.closest("#inst")){if(!ip)toast("ফোনের ব্রাউজার মেনু → ‘হোম স্ক্রিনে যোগ করুন’")}
});

/* ইনস্টল বাটন: ১০ সেকেন্ড দেখায়, তারপর মিলিয়ে যায় */
var ip=null,instT;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ip=e;var el=$("#inst");if(!el||sessionStorageGet("nd_inst"))return;el.classList.add("on");instT=setTimeout(function(){el.classList.remove("on")},(+(location.search.match(/inst=(\d+)/)||[0,10])[1])*1000)});
function sessionStorageGet(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
$("#inst").addEventListener("click",function(e){if(e.target.closest(".ix")){clearTimeout(instT);$("#inst").classList.remove("on");try{sessionStorage.setItem("nd_inst","1")}catch(x){}return}if(ip){ip.prompt();ip=null}$("#inst").classList.remove("on")});
var fi=$("#fi");if(fi)fi.addEventListener("click",function(){if(ip){ip.prompt();ip=null}else toast("ফোনের ব্রাউজার মেনু → ‘হোম স্ক্রিনে যোগ করুন’")});
if(["home","books","book","genre"].indexOf(window.ND_PAGE||"home")>-1){var sk='<div class="wrap"><div class="grid">';for(var i=0;i<6;i++)sk+='<div class="card sk"><div class="im"></div><div class="bd"><i></i><i class="s"></i></div></div>';app.innerHTML=sk+'</div></div>'}
fetch("/books.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(d){BOOKS=d.map(function(b){b.cover="/"+b.cover;return b});CART=ls.get("nd_cart",[]).filter(function(c){return by(c.s)});cartSave();route();window.__ready=true});
})();
