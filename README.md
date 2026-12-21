# 我的讀經手帳

[開啟手帳](https://study.cingaryee.com/) · [私隱說明](https://study.cingaryee.com/privacy.html)

GitHub Pages 從 main 分支的 docs 目錄發佈。可離線閱讀，進度與筆記預設儲存在瀏覽器。轉換網址或裝置前，請在「設定與備份」下載備份，到新網站匯入並確認合併。請勿將個人備份提交至儲存庫。

Google Drive 同步只使用 drive.appdata 權限。授權回調為 `https://study.cingaryee.com/`，以 OAuth 授權碼和 PKCE 建立裝置連線。瀏覽器經 Cloudflare Worker 續期，內容直接與 Drive 同步。連線憑證不得加入手帳匯出檔或版本庫。

Worker 設定在 `worker/wrangler.toml`。只在 Cloudflare Secrets 設定 `GOOGLE_SECRET`，使用 `wrangler deploy -c worker/wrangler.toml --keep-vars` 部署。更換 Google 用戶端前須評估對現有連線的影響。登出只終止本機連線，除非使用者在 Google 帳戶撤銷整個應用程式的授權。

更新內容後執行以下指令，連同版本檔、離線快取及備用入口一併提交。

```sh
node release.cjs
for test in test/*.cjs; do node "$test" || exit 1; done
```
