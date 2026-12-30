NEXUS — Digital Hub

ファイル:
- index.html : ページ構造（検索エンジン向け noindex 指定）
- style.css  : デザイン、レスポンシブ対応、アニメーション
- script.js  : 時計、テーマ切替、計算機、色生成、メモ保存
- robots.txt : 検索クローラーにクロールしないよう依頼

使い方:
1. ZIPを展開します。
2. index.html をブラウザで開くとローカルで確認できます。
3. GitHubでPublicリポジトリを作り、上記4ファイルをルートにアップロードします。
4. Settings > Pages > Deploy from a branch > main > /(root) > Save で公開します。

重要:
- GitHub Pagesの公開サイトは、URLを知っている人だけに限定するアクセス制御ではありません。
  URLを知らない人も、URLが共有されたり推測されたりすれば閲覧できます。
- noindex と robots.txt は検索エンジンへの依頼であり、検索結果への掲載を完全保証で防ぐものではありません。
- 本当に指定した人だけに限定するには、認証機能のあるホスティング/アクセス制御が必要です。
- メモとテーマ設定は各ブラウザのlocalStorageに保存され、別端末とは同期されません。
- サイトの機能はHTML/CSS/JavaScriptのみで動作し、外部フォントなどへの通信は不要です。
