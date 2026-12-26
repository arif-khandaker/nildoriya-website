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
<meta name="theme-color" content="#0b2559"><link rel="icon" href="/logo-icon.png">{ld}
<script>window.ND_PAGE="{page}";window.ND_BOOK="{slug}";</script></head><body>
<div class="ann">🖋️ প্রতিটি বইয়ের সাথে <b>লেখকের অটোগ্রাফ</b> ও <b>নিজ হাতে লেখা চিঠি</b></div>
<header class="hd"><div class="row">
 <a class="brand" href="/"><img src="/logo-icon.png" alt=""><span>নীল দরিয়া</span></a>
 <nav class="nav"><a href="/">হোম</a><a href="/books/">সব বই</a><a href="/track/">অর্ডার ট্র্যাক</a></nav>
 <div class="search"><form id="sf" autocomplete="off"><input id="q" placeholder="বই খুঁজুন…" aria-label="খুঁজুন"><button>খুঁজুন</button></form><div class="sug" id="sug"></div></div>
 <button class="bag" id="bagb" aria-label="ব্যাগ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1.2 11H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><i id="bagn"></i></button>
</div></header>
<main id="app">{noscript}</main>
<footer><div class="wrap fx">
<div class="f1"><span class="fl"><img src="/logo-wide.png" alt="নীল দরিয়া"></span><p>বাংলা বইয়ের ঘাট। আরিফ খন্দকারের সব বই এক জায়গায় — বই বাছুন, এক ক্লিকে অর্ডার করুন, হাতে পেয়ে টাকা দিন।</p></div>
<div class="fc"><h4>বই</h4><a href="/books/">সব বই</a><a href="/#author">লেখক পরিচিতি</a><a href="https://boijunction.com/" rel="noopener">বই জংশনেও পাবেন</a></div>
<div class="fc"><h4>নীল দরিয়া</h4><a href="/#how">কীভাবে অর্ডার করবেন</a><a href="/track/">অর্ডার ট্র্যাক</a><a href="https://arifkhandaker.com/" rel="noopener">লেখকের সাইট</a></div>
<div class="fc"><h4>যোগাযোগ</h4><a href="tel:+8801823818887">📞 ০১৮২৩৮১৮৮৮৭</a><a href="https://wa.me/8801823818887" rel="noopener">💬 হোয়াটসঅ্যাপ</a><a href="https://nildoriya.com/">🌐 nildoriya.com</a></div>
<div class="fq"><img src="/qr.svg" width="104" height="104" alt="নীল দরিয়ার QR কোড"><div><b>ফোন স্ক্যান করুন</b><small>ক্যামেরা ধরলেই সরাসরি nildoriya.com</small><button type="button" id="fi">আমাকে ইনস্টল করুন</button></div></div>
<div class="fb">© ২০২৬ নীল দরিয়া · লেখক আরিফ খন্দকার · সর্বস্বত্ব সংরক্ষিত</div></div></footer>
<nav class="bnav"><a href="/" data-t="home"><b>⌂</b>হোম</a><a href="/books/" data-t="books"><b>▤</b>সব বই</a><a href="#" id="bn-bag"><b>🛍</b>ব্যাগ</a><a href="/track/" data-t="track"><b>🚚</b>ট্র্যাক</a></nav>
<div class="inst" id="inst"><img src="/logo-icon.png" alt=""><div><b>ইনস্টল করুন</b><small>ফোনের হোম স্ক্রিনে নীল দরিয়া</small></div><span class="tm"></span></div>
<div class="ov" id="ov"></div><div class="sheet" id="sheet"></div><div class="rd" id="rd"></div><div class="toast" id="toast"></div>
<link rel="stylesheet" href="/style.css?v=7"><script src="/config.js?v=6"></script><script src="/app.js?v=7"></script></body></html>'''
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
write('/track/',title='অর্ডার ট্র্যাক | নীল দরিয়া',desc='অর্ডার নম্বর দিয়ে আপনার বইয়ের অবস্থা দেখুন।',page='track',noidx=True)
for b in BOOKS:
    d=b['hook']+' দাম '+bn(b['price'])+' টাকা। লেখকের অটোগ্রাফ ও নিজ হাতে লেখা চিঠিসহ।'
    ld={"@context":"https://schema.org","@type":"Book","name":b['title'],"author":{"@type":"Person","name":"আরিফ খন্দকার"},"genre":b['genre'],"inLanguage":"bn","image":"https://nildoriya.com/"+b['cover'],"description":b['hook'],
        "url":"https://nildoriya.com/b/%s/"%b['slug'],
        "offers":{"@type":"Offer","price":b['price'],"priceCurrency":"BDT","availability":"https://schema.org/"+("OutOfStock" if b['out'] else "PreOrder" if b['pre'] else "InStock"),"url":"https://nildoriya.com/b/%s/"%b['slug']}}
    if b.get('pages'):ld['numberOfPages']=int(''.join(c for c in str(b['pages']) if c.isdigit() or c in BN).translate({ord(BN[i]):str(i) for i in range(10)}) or 0) or None
    ld={k:v for k,v in ld.items() if v}
    write('/b/%s/'%b['slug'],title='%s — আরিফ খন্দকার | নীল দরিয়া'%b['title'],desc=d,page='book',slug=b['slug'],ogt='book',img='/'+b['cover'],
          ld='\n<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>',
          noscript='<div class="wrap"><h1>%s</h1><p>লেখক: আরিফ খন্দকার · %s</p><p>%s</p><p>দাম: %s টাকা</p></div>'%(e(b['title']),e(b['genre']),e(b['hook']),bn(b['price'])))
open(os.path.join(ROOT,'404.html'),'w',encoding='utf-8').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>পাতাটি পাওয়া যায়নি | নীল দরিয়া</title><body style="font-family:sans-serif;text-align:center;padding:60px;color:#0b2559"><h1>পাতাটি পাওয়া যায়নি</h1><p><a href="/">নীল দরিয়ার হোমে ফিরুন</a></p>')
urls=['/','/books/']+['/b/%s/'%b['slug'] for b in BOOKS]
open(os.path.join(ROOT,'sitemap.xml'),'w',encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>https://nildoriya.com%s</loc><lastmod>%s</lastmod></url>\n'%(u,TODAY) for u in urls)+'</urlset>\n')
open(os.path.join(ROOT,'robots.txt'),'w',encoding='utf-8').write('User-agent: *\nAllow: /\n\nSitemap: https://nildoriya.com/sitemap.xml\n')
print('pages:',3+len(BOOKS),'sitemap urls:',len(urls))
