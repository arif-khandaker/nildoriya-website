# নীল দরিয়া (nildoriya.com)

আরিফ খন্দকারের বই বিক্রির সাইট। স্ট্যাটিক সাইট (GitHub Pages) + Firebase Firestore (অর্ডার)।

- `books.json` — বইয়ের তালিকা (বই জংশনের তথ্য থেকে, নিজস্ব এক লাইনের পরিচিতিসহ)
- `python3 tools/build_pages.py` — প্রতিটি বইয়ের আলাদা পাতা (`/b/<slug>/`) বানায়। `NOINDEX` বদলালে গুগলে ঢোকা/না-ঢোকা ঠিক হয়।
- `config.js` — Firebase config ও WhatsApp নম্বর
- `firestore.rules` — Firestore নিরাপত্তা-নিয়ম (কনসোলে বসাতে হবে)
- `admin/` — অর্ডার বোর্ড (Google লগইন, লাইভ বিজ্ঞপ্তি)
- সবকিছু গোপন-তথ্যমুক্ত; এই রিপো PUBLIC।
