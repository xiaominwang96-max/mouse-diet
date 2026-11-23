// ① 把 Firebase 控制台给你的 firebaseConfig 粘贴到下面，替换掉整个 { ... }（设置指南第 5 步）
window.FIREBASE_CONFIG = {
  apiKey: "在这里粘贴",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// ② 管理员邮箱（全部小写，可以写多个）。必须和 firestore.rules 里写的一样。
window.ADMIN_EMAILS = ["your.name@example.com"];
