#!/usr/bin/env python3
"""books.json থেকে প্রতিটি বইয়ের আলাদা পাতা (/b/<slug>/), /books/, /track/, হোম ও 404 বানায়।
চালানোর নিয়ম: python3 tools/build_pages.py   (NOINDEX = False করলে গুগলে ঢোকার অনুমতি দেয়)"""
import json,os,html
NOINDEX=False  # লঞ্চ হয়ে গেছে: গুগল সূচিতে নেবে। (আবার বন্ধ করতে True)
TODAY='2026-12-27'
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOKS=json.load(open(os.path.join(ROOT,'books.json'),encoding='utf-8'))
BN="০১২৩৪৫৬৭৮৯"
bn=lambda s:str(s).translate({ord(str(i)):BN[i] for i in range(10)})
e=html.escape
SHELL='''<!doctype html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">{robots}
<link rel="canonical" href="https://nildoriya.com{path}">
<meta property="og:type" content="{ogt}"><meta property="og:site_name" content="নীল দরিয়া"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="https://nildoriya.com{img}"><meta property="og:url" content="https://nildoriya.com{path}">
<meta name="theme-color" content="#0b2559"><link rel="icon" href="/logo-icon.png"><link rel="apple-touch-icon" href="/logo-icon-192.png"><link rel="manifest" href="/manifest.webmanifest">{ld}
<script>window.ND_PAGE="{page}";window.ND_BOOK="{slug}";</script></head><body>
<div class="ann">🖋️ প্রতিটি বইয়ের সাথে <b>লেখকের অটোগ্রাফ</b> ও <b>নিজ হাতে লেখা চিঠি</b></div>
<header class="hd"><div class="row">
 <a class="brand" href="/"><img src="/logo-icon-96.webp" width="34" height="34" alt=""><span>নীল দরিয়া</span></a>
 <nav class="nav"><a href="/">হোম</a><a href="/books/">সব বই</a><a href="/track/">অর্ডার ট্র্যাক</a></nav>
 <div class="search"><form id="sf" autocomplete="off"><input id="q" placeholder="বই খুঁজুন…" aria-label="খুঁজুন"><button>খুঁজুন</button></form><div class="sug" id="sug"></div></div>
 <button class="bag" id="bagb" aria-label="ব্যাগ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1.2 11H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><i id="bagn"></i></button>
</div></header>
<main id="app">{noscript}</main>
<footer><div class="wrap fx">
<div class="f1"><span class="fl"><img src="/logo-wide-480.webp" width="240" height="114" alt="নীল দরিয়া" loading="lazy"></span><p>বাংলা বইয়ের ঘাট। আরিফ খন্দকারের সব বই এক জায়গায় — বই বাছুন, এক ক্লিকে অর্ডার করুন, হাতে পেয়ে টাকা দিন।</p></div>
<div class="fc"><h4>বই</h4><a href="/books/">সব বই</a><a href="/books/#ebooks">ই-বুক</a><a href="/author/">লেখক পরিচিতি</a><a href="/genre/thriller/">থ্রিলার</a><a href="/genre/romantic/">রোমান্টিক</a><a href="/genre/novel/">উপন্যাস</a><a href="/genre/poetry/">কাব্যগ্রন্থ</a></div>
<div class="fc"><h4>নীল দরিয়া</h4><a href="/#how">কীভাবে অর্ডার করবেন</a><a href="/track/">অর্ডার ট্র্যাক</a><a href="https://arifkhandaker.com/" rel="noopener">লেখকের সাইট</a></div>
<div class="fc"><h4>যোগাযোগ</h4><a href="tel:+8801823818887">📞 ০১৮২৩৮১৮৮৮৭</a><a href="https://wa.me/8801823818887" rel="noopener">💬 হোয়াটসঅ্যাপ</a><a href="https://nildoriya.com/">🌐 nildoriya.com</a></div>
<div class="fq"><img src="/qr.svg" width="104" height="104" alt="নীল দরিয়ার QR কোড"><div><b>ফোন স্ক্যান করুন</b><small>ক্যামেরা ধরলেই সরাসরি nildoriya.com</small><button type="button" id="fi">আমাকে ইনস্টল করুন</button></div></div>
<div class="fb">© ২০২৬ নীল দরিয়া · লেখক আরিফ খন্দকার · সর্বস্বত্ব সংরক্ষিত</div></div></footer>
<nav class="bnav"><a href="/" data-t="home"><b>⌂</b>হোম</a><a href="/books/" data-t="books"><b>▤</b>সব বই</a><a href="#" id="bn-bag"><b>🛍</b>ব্যাগ</a><a href="/track/" data-t="track"><b>🚚</b>ট্র্যাক</a></nav>
<div class="inst" id="inst"><img src="/logo-icon-96.webp" width="30" height="30" alt=""><div><b>ইনস্টল করুন</b><small>ফোনের হোম স্ক্রিনে নীল দরিয়া</small></div><button type="button" class="ix" aria-label="বন্ধ করুন">✕</button><span class="tm"></span></div>
<a class="wafab" id="wafab" href="https://wa.me/8801823818887?text=%E0%A6%A8%E0%A7%80%E0%A6%B2%20%E0%A6%A6%E0%A6%B0%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A6%BE%20%E0%A6%B8%E0%A6%BE%E0%A6%87%E0%A6%9F%20%E0%A6%A5%E0%A7%87%E0%A6%95%E0%A7%87%20%E0%A6%AC%E0%A6%B2%E0%A6%9B%E0%A6%BF" target="_blank" rel="noopener" aria-label="WhatsApp-এ কথা বলুন"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.9-.4-4.1-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7s1.8 2.8 4.4 3.9c1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.5-.4z"/></svg></a>
<div class="ov" id="ov"></div><div class="sheet" id="sheet"></div><div class="rd" id="rd"></div><div class="toast" id="toast"></div>
<link rel="stylesheet" href="/style.css?v=26"><script src="/config.js?v=11"></script><script src="/app.js?v=32"></script></body></html>'''
def write(path,**k):
    d=os.path.join(ROOT,path.strip('/'));os.makedirs(d,exist_ok=True)
    k.setdefault('slug','');k.setdefault('ld','');k.setdefault('noscript','');k.setdefault('ogt','website');k.setdefault('img','/logo-wide.png')
    k['robots']='\n<meta name="robots" content="noindex,nofollow">' if (NOINDEX or k.pop('noidx',False)) else ''
    k['path']=path if path.endswith('/') else path+'/'
    out=SHELL.format(**k)
    open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(out)
home_desc='আরিফ খন্দকারের সব বই লেখকের অটোগ্রাফ ও নিজ হাতে লেখা চিঠিসহ। এক ক্লিকে অর্ডার, হাতে পেয়ে টাকা দিন।'
write('/',title='নীল দরিয়া — আরিফ খন্দকারের বই, লেখকের অটোগ্রাফসহ',desc=home_desc,page='home',ogt='website',
      noscript='<div class="wrap"><h1>নীল দরিয়া</h1><p>'+e(home_desc)+'</p><p><a href="/books/">সব বই দেখুন</a></p></div>')
write('/books/',title='সব বই — আরিফ খন্দকার | নীল দরিয়া',desc='আরিফ খন্দকারের '+bn(len(BOOKS))+'টি বই: থ্রিলার, উপন্যাস, কবিতা। নতুন বই আগে।',page='books',
      noscript='<div class="wrap"><h1>আরিফ খন্দকারের বই</h1><ul>'+''.join('<li><a href="/b/%s/">%s</a></li>'%(b['slug'],e(b['title'])) for b in BOOKS)+'</ul></div>')
AUTHOR_BODY='''<article class="ap"><section class="ah sea"><div class="ph"><img src="/author.jpg" alt="লেখক আরিফ খন্দকার" width="900" height="1203"></div>
<div class="ai"><small>লেখক · গল্পকার</small><h1>আরিফ খন্দকার</h1><p class="tg">“মানুষ আসলে গল্পেরই সন্তান।”</p>
<div class="st"><div class="big"><b>৬২</b><span>প্রকাশিত বই</span></div><div class="mini"><span>জন্ম</span><b>২৩ আগস্ট</b><em>নরসিংদী শহর</em></div></div></div></section>
<section class="ab"><p class="lead">জন্মস্থান নরসিংদী হলেও আরিফ খন্দকারের প্রকৃত ঠিকানা গল্পের ভেতর। শব্দ, কল্পনা আর মানুষের বিচিত্র জীবনযাপনের মধ্যেই তিনি খুঁজে পান নিজের পৃথিবী।</p>
<p>তিনি বিশ্বাস করেন, মানুষ আসলে গল্পেরই সন্তান। গল্পের ভেতর দিয়েই মানুষ নিজেকে চেনে, অন্যকে বোঝে, কখনো ভালোবাসে, কখনো হারিয়ে যায়। গল্প শোনে বলেই মানুষ তার একাকিত্ব ভুলতে পারে, গল্প বলে বলেই বেঁচে থাকার নতুন অর্থ খুঁজে পায়। সেই বিশ্বাস থেকেই তাঁর নিরন্তর পথচলা লেখালেখির জগতে।</p>
<h2>মানুষের খোঁজে</h2>
<p>তাঁর লেখালেখির কোনো নির্দিষ্ট ঘরানা নেই। গল্প, কবিতা, উপন্যাস, সায়েন্স ফিকশন কিংবা থ্রিলার—প্রতিটি মাধ্যমেই তিনি মূলত অনুসন্ধান করেন মানুষকে। মানুষের ভেতরে লুকিয়ে থাকা নীরবতা, গোপন ক্ষত, অপ্রকাশিত প্রেম, ভয়, আকাঙ্ক্ষা, স্বপ্ন এবং জীবনের অনিবার্য দ্বন্দ্ব তাঁর লেখার অন্যতম অনুষঙ্গ।</p>
<blockquote>তাঁর কাছে প্রতিটি মানুষই একেকটি অসমাপ্ত উপন্যাস, প্রতিটি জীবনই একেকটি অজানা গল্প।</blockquote>
<p>আরিফ খন্দকারের লেখায় আনন্দ আছে, কিন্তু সেই আনন্দেরও নিজস্ব বিষাদ রয়েছে। দুঃখ আছে, তবে তা কখনো একরৈখিক নয়। তাঁর চরিত্ররা ভালোবাসে, অভিমান করে, স্বপ্ন দেখে, ভুল করে, কখনো ঘুরে দাঁড়ায়, আবার কখনো সমস্ত কোলাহলের আড়ালে নিঃশব্দে ভেঙে পড়ে। তারা কল্পনার মানুষ হয়েও শেষ পর্যন্ত হয়ে ওঠে আমাদেরই চেনা মানুষ। কারণ তিনি বিশ্বাস করেন, সাহিত্যের সবচেয়ে বড় কাজ মানুষকে বিস্মিত করা নয়, মানুষকে তার নিজের মুখোমুখি দাঁড় করানো।</p>
<h2>৬২টি পৃথিবী</h2>
<p>এ পর্যন্ত তাঁর প্রকাশিত বইয়ের সংখ্যা ৬২। সংখ্যাটি তাঁর দীর্ঘ সাহিত্যযাত্রার একটি পরিসংখ্যান মাত্র। এর চেয়ে অনেক বেশি গুরুত্বপূর্ণ প্রতিটি বইয়ের ভেতরে বেঁচে থাকা আলাদা আলাদা পৃথিবী, অসংখ্য চরিত্র এবং পাঠকের সঙ্গে ভাগ করে নেওয়া একেকটি অনুভব।</p>
<p>তিনি মনে করেন, গল্প কখনো সত্যিকার অর্থে শেষ হয় না। একটি গল্পের শেষ পৃষ্ঠা বন্ধ হওয়ার পরও তার রেশ থেকে যায় পাঠকের মনে, কখনো দীর্ঘকাল, কখনো আজীবন। মানুষ একদিন হারিয়ে যায়, সময় বদলে যায়, পৃথিবীর কত পরিচিত দৃশ্য অচেনা হয়ে ওঠে; অথচ গল্প থেকে যায়। হয়তো মানুষ ও গল্পের মধ্যে পার্থক্য কেবল এখানেই।</p>
<blockquote class="end">যতদিন মানুষ থাকবে, ততদিন গল্প থাকবে। আর যতদিন গল্প থাকবে, ততদিন তিনি গল্প বলে যেতে চান।</blockquote>
<p>আরিফ খন্দকার এখনো গল্পের সেই অন্তহীন পথের একজন যাত্রী। তাঁর কাছে লেখালেখি কেবল পেশা কিংবা সৃজনশীলতার চর্চা নয়, বরং পৃথিবীর সঙ্গে যুক্ত থাকার এক নিজস্ব উপায়।</p>
<div class="cta"><a class="btn" href="/books/">তাঁর বইগুলো দেখুন ›</a></div></section></article>'''
AUTHOR_LD=json.dumps({"@context":"https://schema.org","@type":"Person","name":"আরিফ খন্দকার","alternateName":"Arif Khandaker","jobTitle":"লেখক","birthPlace":"নরসিংদী, বাংলাদেশ","url":"https://arifkhandaker.com/","image":"https://nildoriya.com/author.jpg"},ensure_ascii=False)
write('/author/',title='লেখক পরিচিতি — আরিফ খন্দকার | নীল দরিয়া',desc='আরিফ খন্দকার: নরসিংদীর গল্পকার, ৬২টি প্রকাশিত বইয়ের লেখক। গল্প, উপন্যাস, থ্রিলার, সায়েন্স ফিকশন ও কবিতায় মানুষের খোঁজ। তাঁর সব বই নীল দরিয়ায়।',page='author',ogt='profile',img='/author.jpg',ld='<script type="application/ld+json">'+AUTHOR_LD+'</script>',noscript=AUTHOR_BODY)
write('/track/',title='অর্ডার ট্র্যাক | নীল দরিয়া',desc='অর্ডার নম্বর দিয়ে আপনার বইয়ের অবস্থা দেখুন।',page='track',noidx=True)
for b in BOOKS:
    d=b['hook']+((' দাম '+bn(b['price'])+' টাকা। লেখকের অটোগ্রাফ ও নিজ হাতে লেখা চিঠিসহ।') if b['price'] else '')
    ld={"@context":"https://schema.org","@type":"Book","name":b['title'],"author":{"@type":"Person","name":"আরিফ খন্দকার"},"genre":b['genre'],"inLanguage":"bn","image":"https://nildoriya.com/"+b['cover'],"description":" ".join(b.get('desc') or [b['hook']]),
        "url":"https://nildoriya.com/b/%s/"%b['slug'],
        "offers":{"@type":"Offer","price":b['price'],"priceCurrency":"BDT","availability":"https://schema.org/"+("OutOfStock" if b['out'] else "PreOrder" if b['pre'] else "InStock"),"url":"https://nildoriya.com/b/%s/"%b['slug']}}
    if b.get('pages'):ld['numberOfPages']=int(''.join(c for c in str(b['pages']) if c.isdigit() or c in BN).translate({ord(BN[i]):str(i) for i in range(10)}) or 0) or None
    ld={k:v for k,v in ld.items() if v}
    write('/b/%s/'%b['slug'],title='%s — আরিফ খন্দকার | নীল দরিয়া'%b['title'],desc=d,page='book',slug=b['slug'],ogt='book',img='/og/%s.jpg'%b['slug'],
          ld='\n<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>',
          noscript='<div class="wrap"><h1>%s</h1><p>লেখক: আরিফ খন্দকার · %s</p><p>%s</p>%s</div>'%(e(b['title']),e(b['genre']),e(b['hook'])+''.join('</p><p>'+e(x) for x in b.get('desc',[])),('<p>দাম: %s টাকা</p>'%bn(b['price'])) if b['price'] else '<p>স্টক শেষ</p>'))

GENRES=[('thriller', 'থ্রিলার উপন্যাস', 'থ্রিলার', 'রহস্য, অপরাধ আর টানটান উত্তেজনার গল্প। আরিফ খন্দকারের থ্রিলার উপন্যাস, হরর থ্রিলার, ঐতিহাসিক ও সাইকোলজিক্যাল থ্রিলার এক জায়গায়। প্রতিটা বই লেখকের অটোগ্রাফ ও নিজ হাতে লেখা চিঠিসহ।'), ('romantic', 'রোমান্টিক উপন্যাস', 'রোমান্টিক উপন্যাস', 'ভালোবাসা, অপেক্ষা আর বিরহের গল্প। আরিফ খন্দকারের রোমান্টিক উপন্যাসগুলো এক জায়গায়, লেখকের অটোগ্রাফসহ।'), ('novel', 'উপন্যাস', 'উপন্যাস', 'গ্রাম আর শহরের মানুষের সুখ-দুঃখ, সংগ্রাম আর স্বপ্নের উপন্যাস। আরিফ খন্দকারের সাহিত্যধর্মী উপন্যাস এক জায়গায়।'), ('poetry', 'কাব্যগ্রন্থ', 'কাব্যগ্রন্থ', 'প্রেম, মেঘ আর বিষণ্ণ বিকেলের কবিতা। আরিফ খন্দকারের কাব্যগ্রন্থ লেখকের অটোগ্রাফসহ।')]
GFN={'thriller':lambda g:'থ্রিলার' in g,'romantic':lambda g:g.startswith('রোমান্টিক'),'novel':lambda g:g=='উপন্যাস','poetry':lambda g:g=='কাব্যগ্রন্থ'}
for s,n,l,d in GENRES:
    bs=[b for b in BOOKS if GFN[s](b['genre'])]
    write('/genre/%s/'%s,title='%s — আরিফ খন্দকারের %sটি বই | নীল দরিয়া'%(n,bn(len(bs))),desc=d,page='genre',slug=s,
          noscript='<div class="wrap"><h1>%s</h1><p>%s</p><ul>%s</ul></div>'%(e(n),e(d),''.join('<li><a href="/b/%s/">%s</a></li>'%(b['slug'],e(b['title'])) for b in bs)))
open(os.path.join(ROOT,'404.html'),'w',encoding='utf-8').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>পাতাটি পাওয়া যায়নি | নীল দরিয়া</title><body style="font-family:sans-serif;text-align:center;padding:60px;color:#0b2559"><h1>পাতাটি পাওয়া যায়নি</h1><p><a href="/">নীল দরিয়ার হোমে ফিরুন</a></p>')
urls=['/','/books/','/author/']+['/genre/%s/'%g[0] for g in GENRES]+['/b/%s/'%b['slug'] for b in BOOKS]
open(os.path.join(ROOT,'sitemap.xml'),'w',encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>https://nildoriya.com%s</loc><lastmod>%s</lastmod></url>\n'%(u,TODAY) for u in urls)+'</urlset>\n')
open(os.path.join(ROOT,'robots.txt'),'w',encoding='utf-8').write('User-agent: *\nAllow: /\n\nSitemap: https://nildoriya.com/sitemap.xml\n')
print('pages:',4+len(BOOKS),'sitemap urls:',len(urls))
