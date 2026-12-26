/* নীল দরিয়া — সাইটের সেটিং।
   firebase: Firebase কনসোল থেকে পাওয়া Web app config (এগুলো গোপন নয়, নিরাপত্তা আসে firestore.rules থেকে)।
   whatsapp: Firebase চালু না হওয়া পর্যন্ত (বা Firebase ব্যর্থ হলে) অর্ডার এই নম্বরে WhatsApp-এ পাঠানোর বিকল্প। */
window.ND_CONFIG = {
  firebase: {
    apiKey: "AIzaSyBkGOTXlxbs5rRUVdYWB1yRHEqqVE_U_6I",
    authDomain: "nildoriya.firebaseapp.com",
    projectId: "nildoriya",
    storageBucket: "nildoriya.firebasestorage.app",
    messagingSenderId: "73917316133",
    appId: "1:73917316133:web:e27e347972ac4ba82f53cc"
  },
  whatsapp: "8801823818887"
};
