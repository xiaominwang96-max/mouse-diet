# 鼠笼饮食饮水记录：设置指南

整个设置大约 30 分钟，只需要做一次，建议在电脑上操作。你需要准备：

- 一个 Google 账号（用来开 Firebase，免费）
- 一个 GitHub 账号（用来放网页，免费）
- 迁移数据文件 `迁移数据_2026-11-23.json`（单独发给你的，**不要上传到 GitHub**）

费用：Firebase 免费版（Spark）每天可以读 5 万次、写 2 万次，实验室日常使用远远用不完，不需要绑定信用卡。

---

## 第 1 步：建 Firebase 项目

1. 打开 https://console.firebase.google.com ，用 Google 账号登录。
2. 点 **Create a project / 创建项目**，名字随便填，比如 `mouse-diet`。
3. 问你要不要开 Google Analytics 时，选 **不开启**，然后点创建。

## 第 2 步：打开邮箱登录

1. 左侧菜单 **Build（构建）→ Authentication**，点 **Get started / 开始**。
2. 在 **Sign-in method / 登录方法** 里选 **Email/Password（电子邮件/密码）**，打开第一个开关，保存。

## 第 3 步：建数据库

1. 左侧菜单 **Build → Firestore Database**，点 **Create database / 创建数据库**。
2. 位置选 **europe-west3 (Frankfurt)**，或者 **eur3 (europe-west)**。**这个以后改不了**，数据会存在欧洲。
3. 模式选 **Production mode / 生产模式**，点创建。

## 第 4 步：设置访问权限

1. 用文本编辑器打开文件夹里的 `firestore.rules`，把 `your.name@example.com` 换成**你自己的邮箱，全部小写**。管理员有好几个的话，写成 `['a@x.de', 'b@x.de']`。
2. 回到 Firestore Database，点上方的 **Rules / 规则** 标签。
3. 删掉里面原有的内容，把 `firestore.rules` 的全部内容粘贴进去，点 **Publish / 发布**。

> 这些规则保证：只有加入成员名单、并且验证过邮箱的人才能看到和修改数据，其他人一律拒绝。

## 第 5 步：把 Firebase 和网页连起来

1. 点左上角齿轮 ⚙ → **Project settings / 项目设置**。
2. 往下拉到 **Your apps / 您的应用**，点 **`</>`**（Web 图标）。
3. 应用名称随便填，**不要**勾选 Firebase Hosting，点注册。
4. 页面会显示一段 `const firebaseConfig = { apiKey: "...", ... };`。复制大括号 `{ ... }` 里面的全部内容。
5. 打开文件夹里的 `firebase-config.js`：
   - 用复制的内容替换 `window.FIREBASE_CONFIG = { ... }` 大括号里的内容
   - 把 `ADMIN_EMAILS` 里的邮箱换成你的邮箱（全部小写，要和第 4 步一样）

> 这段配置不是密码，放在公开的网页里没关系，数据安全靠第 4 步的规则保证。

## 第 6 步：把网页放到 GitHub Pages

1. 登录 https://github.com ，点右上角 **+ → New repository**。
2. 名字填 `mouse-diet`，选 **Public**（网页代码公开，**数据不在里面**），点 **Create repository**。
3. 在新仓库页面点 **uploading an existing file**，把文件夹里的**所有文件和 `icons` 文件夹**拖进去（`index.html`、`sw.js`、`manifest.webmanifest`、`firebase-config.js`、`firestore.rules`、`README.md`、`icons/`），点 **Commit changes**。
4. 进入仓库的 **Settings → Pages**，Source 选 **Deploy from a branch**，Branch 选 **main**、文件夹选 **/ (root)**，点 Save。
5. 等 1–2 分钟，刷新这个页面，上方会显示网址，形如 `https://你的用户名.github.io/mouse-diet/`。

## 第 7 步：允许这个网址登录

1. 回到 Firebase → **Authentication → Settings / 设置 → Authorized domains / 已获授权的网域**。
2. 点 **Add domain / 添加网域**，填 `你的用户名.github.io`（只填这部分，不带 `https://` 和后面的路径），保存。

## 第 8 步：第一次登录并导入数据

1. 用手机或电脑打开第 6 步的网址，点 **第一次使用？注册**，用**管理员邮箱**注册。
2. 去邮箱点验证链接（发件人是 `noreply@…firebaseapp.com`，可能在垃圾邮件里），回到网页点 **我已验证**。
3. 点右上角 **管理 → 导入数据**，选择 `迁移数据_2026-11-23.json`，确认。
4. 返回首页，就能看到全部笼子和历史记录。

> 如果在换过来之前，你又在旧的 Claude 网页里填了新数据：在旧网页点 **导出 → 下载数据备份（.json）**，用这个新文件代替迁移数据文件导入。

## 第 9 步：加同事

1. 在 **管理 → 实验室成员** 里输入同事的邮箱，点加入。
2. 同事打开网址，用**这个邮箱**注册、验证邮箱后，就能查看和填写了。

## 第 10 步：装到手机桌面

- **iPhone（Safari）**：打开网址 → 点下方分享按钮 → **添加到主屏幕**。
- **Android（Chrome）**：打开网址 → 右上角菜单 → **安装应用 / 添加到主屏幕**。

装好后桌面上会出现图标，点开是全屏界面，用起来和 App 一样。

---

## 日常使用

- **没网的时候**：照常填写，数据先存在手机上，页面顶部会显示"离线"，联网后自动同步。**每台手机第一次使用时要联网登录一次。**
- **备份**：**管理 → 下载备份**，会下载一个 .json 文件。建议每月存一份到实验室的共享盘。
- **恢复或迁移**：**管理 → 导入数据**，选择备份文件。

## 以后要修改网页

在 GitHub 仓库里点要改的文件 → 右上角铅笔图标编辑 → **Commit changes**。1–2 分钟后网页自动更新；手机上的 App 联网打开一次也会自动更新。

## 常见问题

| 现象 | 原因和解决 |
|---|---|
| 打开显示"还没有填写 Firebase 设置" | `firebase-config.js` 没填好，或者没上传。检查第 5、6 步 |
| 登录时报错 `auth/unauthorized-domain` | 第 7 步没加网域 |
| 显示"还没有访问权限" | 这个邮箱不在成员名单里，管理员在 **管理** 里加上后刷新 |
| 管理员也提示没有权限 | `firestore.rules` 和 `firebase-config.js` 里的邮箱不一致，或者有大写字母 |
| 收不到验证邮件 | 看垃圾邮件；或在页面上点"重新发送邮件" |
