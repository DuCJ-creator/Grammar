# E Grammar (Mercury)

Teacher Shirley 的單一文法學習入口。Mercury 只作為第一層身份；五個完整工具在同一頁切換，所需課程、CSV、圖片與 MP3 全部位於同一個 repository。

## Repository structure

```text
grammar/
├── index.html
├── app.js
├── styles.css
├── grammar-platform/
│   ├── index.html
│   ├── assets/
│   ├── irregular/
│   └── 各文法課程與 CSV
├── music-garden/
│   ├── learning/
│   │   ├── index.html
│   │   └── track 1.html … track 11.html
│   └── assets/
│       ├── audio/
│       └── images/
├── cap-grammar/
│   ├── index.html
│   └── cap-grammar.csv
├── shared/
│   └── legacy-ui.js
└── content-manifest.json
```

## Publishing

將整個資料夾放入 GitHub repository 根目錄並啟用 GitHub Pages。請透過網站伺服器開啟，因為文法題庫與音樂課程會以 `fetch()` 讀取 repository 內的相對檔案。
