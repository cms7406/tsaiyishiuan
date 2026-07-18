# 衛教文章新增指南

目前分類固定為：

| 顯示名稱 | 程式分類值 | 建議資料夾 |
|---|---|---|
| 婦科 | `gynecology` | `articles/gynecology/` |
| 兒科 | `pediatrics` | `articles/pediatrics/` |
| 美顏 | `beauty` | `articles/beauty/` |
| 不孕 | `fertility` | `articles/fertility/` |

## 每次新增文章的流程

### 1. 建立圖片資料夾

例如新增兒科文章「孩子什麼時候適合轉骨？」：

```text
assets/images/articles/child-growth/
```

把圖片放入：

```text
title.jpg
01.jpg
02.jpg
03.jpg
```

建議使用英文小寫檔名，不要使用空格。

### 2. 複製文章頁面

複製：

```text
articles/gynecology/menstrual-delay.html
```

另存為：

```text
articles/pediatrics/child-growth.html
```

修改頁面中的：

- `<title>`
- description
- canonical URL
- Open Graph 標題、摘要、網址與圖片
- JSON-LD 標題、日期、圖片與分類
- 麵包屑分類
- 文章分類、標題、日期、正文
- 所有圖片路徑

文章順序請維持：

```text
圖片
↓
對應文字
```

### 3. 在首頁新增文章卡片

開啟 `index.html`，搜尋：

```html
<div class="article-grid" data-article-list>
```

複製其中一整段：

```html
<article class="article-card" data-article-category="gynecology">
  ...
</article>
```

貼在同一個 `article-grid` 內，並修改：

- `data-article-category`
- 文章圖片路徑
- 文章分類文字
- 日期
- 標題
- 摘要
- 文章頁面網址

分類值：

```text
婦科 gynecology
兒科 pediatrics
美顏 beauty
不孕 fertility
```

分類篩選由 `assets/js/main.js` 自動處理，不需要為每篇文章修改 JavaScript。

### 4. 更新 sitemap.xml

複製一組 `<url>...</url>`，改成新文章網址與更新日期。

### 5. Commit

建議 Commit message：

```text
Add health article: 文章名稱
```
