/* নীল দরিয়া — সাইটের সেটিং।
   firebase: Firebase কনসোল থেকে পাওয়া Web app config (এগুলো গোপন নয়, নিরাপত্তা আসে firestore.rules থেকে)।
   ntfy: নতুন অর্ডারের খবর ফোনে পাঠানোর টপিক (ntfy অ্যাপে এই নামে সাবস্ক্রাইব করুন)। বার্তায় ক্রেতার নাম/ফোন/ঠিকানা যায় না।
   form: নতুন অর্ডারের খবর Google Form-এ যায়, Form মালিকের Gmail-এ নোটিফিকেশন আসে (অর্ডার নম্বর, বই, মোট, ক্রেতার নাম/ফোন/ঠিকানা; উত্তর শুধু মালিকের অ্যাকাউন্টে দেখা যায়, ইমেইলে এসব যায় না)।
   fbPixel: Meta (ফেসবুক) পিক্সেলের নম্বর (শুধু সংখ্যা, গোপন নয়)। ফাঁকা থাকলে পিক্সেল বন্ধ থাকে।
   whatsapp: Firebase ব্যর্থ হলে অর্ডার এই নম্বরে WhatsApp-এ পাঠানোর বিকল্প। */
window.ND_CONFIG = {
  firebase: {
    apiKey: "AIzaSyBkGOTXlxbs5rRUVdYWB1yRHEqqVE_U_6I",
    authDomain: "nildoriya.firebaseapp.com",
    projectId: "nildoriya",
    storageBucket: "nildoriya.firebasestorage.app",
    messagingSenderId: "73917316133",
    appId: "1:73917316133:web:e27e347972ac4ba82f53cc"
  },
  mail: { key: "293426af-5573-465a-a80c-3978c37c62a1", site: "নীল দরিয়া" }, // সরাসরি ইমেইল (Web3Forms; কী গোপন নয়): নতুন অর্ডারে নাম/ফোন/ঠিকানাসহ মেইল আসে
  ntfy: "nd-a1b54a8d8420ccd2ba33",
  form: { id: "1FAIpQLSf0-SKj-atVrMUNDH6zUwF5tTs_NQlCbo7z8Bmu4n2fl48iGg", entry: "entry.1051039310" },
  fbPixel: "2185948156141159",
  freeDelivery: 3000, // টাকার অঙ্ক (যেমন 1500): এর ওপরে অর্ডার হলে ডেলিভারি ফ্রি। 0 = বন্ধ
  bkash: "01823818887", // চাইলে আগাম বিকাশ নম্বর (শুধু লেখা দেখায়, কোনো পেমেন্ট নেয় না)। ফাঁকা = বন্ধ
  whatsapp: "8801823818887"
};
