# 蔡宜璇中醫師個人網站

此專案是部署於 GitHub Pages 的靜態網站。

## 網站內容

- 響應式首頁
- 醫師簡介與專長方向
- 學歷與專業經歷
- 新竹、竹北門診與官方掛號連結
- 常見問題
- 隱私與醫療聲明
- SEO、Open Graph、結構化資料、網站圖示與 404 頁面

## 主要檔案

```text
index.html                  首頁
privacy.html                隱私與醫療聲明
404.html                    找不到頁面
assets/css/style.css        全站樣式
assets/js/main.js           手機選單與動畫
assets/images/              醫師照片、網站圖示與分享封面
site.webmanifest            網站應用程式資訊
sitemap.xml                 網站地圖
robots.txt                  搜尋引擎規則
.nojekyll                   停用 Jekyll 轉換
```

## 更新醫師照片

以新照片覆蓋下列檔案即可：

```text
assets/images/doctor-profile.jpg
```

若更換照片，也建議同步重新製作 `assets/images/og-cover.jpg`。

## 更新內容

- 首頁文字與連結：修改 `index.html`
- 配色與版面：修改 `assets/css/style.css`
- 手機選單與動畫：修改 `assets/js/main.js`

## 重要提醒

門診時段、院所資訊與掛號狀態可能變動，正式發布前請再次核對風澤醫療體系官方資料。醫療文字亦建議由蔡宜璇醫師本人審閱確認。
