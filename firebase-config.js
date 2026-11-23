// Firebase 连接配置（不是密码，放在公开网页里没关系；数据安全由 firestore.rules 保证）
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBYqb9synwzmS3LJoX-PrZ0yWMid4iY7rU",
  authDomain: "mouse-diet-moniter.firebaseapp.com",
  projectId: "mouse-diet-moniter",
  storageBucket: "mouse-diet-moniter.firebasestorage.app",
  messagingSenderId: "757947417137",
  appId: "1:757947417137:web:79abdb5cf0099640f6cb10"
};

// 管理员邮箱（全部小写，可以写多个）。必须和 firestore.rules 里写的一样。
window.ADMIN_EMAILS = ["xiaominwang96@gmail.com"];
