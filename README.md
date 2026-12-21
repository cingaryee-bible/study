# 我的讀經手帳

[開啟手帳](https://study.cingaryee.com/) · [私隱說明](https://study.cingaryee.com/privacy.html)

GitHub Pages 從 main 分支的 docs 目錄發佈。可離線閱讀，進度與筆記預設儲存在瀏覽器。轉換網址或裝置前，請在「設定與備份」下載備份，到新網站匯入並確認合併。請勿將個人備份提交至儲存庫。

Google Drive 同步只使用 drive.appdata 權限。授權來源為 https://study.cingaryee.com 。網頁僅使用公開的 Web Client ID，不需要用戶端密鑰。重新載入或授權到期後需重新連接。

更新內容後執行以下指令，連同版本檔、離線快取及備用入口一併提交。

```sh
node release.cjs
for test in test/*.cjs; do node "$test" || exit 1; done
```
