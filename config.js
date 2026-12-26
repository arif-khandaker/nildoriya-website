/* নীল দরিয়া — সাইটের সেটিং।
   firebase: Firebase কনসোল থেকে পাওয়া Web app config (এগুলো গোপন নয়, নিরাপত্তা আসে firestore.rules থেকে)।
   ntfy: নতুন অর্ডারের খবর ফোনে পাঠানোর টপিক (ntfy অ্যাপে এই নামে সাবস্ক্রাইব করুন)। বার্তায় ক্রেতার নাম/ফোন/ঠিকানা যায় না।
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
  ntfy: "nd-a1b54a8d8420ccd2ba33",
  whatsapp: "8801823818887"
};
