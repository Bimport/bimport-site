# 公開前の容量確認

現在の公開出力は976,569,958バイトです。GitHub Pagesの公開サイト上限1GBを10億バイトと解釈すると、残りは約23.4MBです。次のLPや画像を追加するとき、公開前に上限を検査できるようにします。

`npm run build` はEleventy完了後に `scripts/check-site-size.cjs` を実行します。既存の配備workflowは同じbuildコマンドを使うため、workflowや公開先を変更せずartifactのアップロード前に検査できます。`npm run check:site-size` だけでも確認可能です。下書き確認用の `build:preview` は変更しません。

検査はdist内のファイル内容のバイト数を合計します。ディスク割当量・圧縮後の転送量・ZIP容量ではありません。正確なバイト数はJSONの十進文字列で出力します。950,000,000バイト以上では警告、1,000,000,000バイトを超えると終了コード1になります。警告だけでは現在の公開を妨げません。空/存在しない出力、symlink/hardlink・通常ファイル以外の項目は終了コード2で拒否します。

この処理は読取り専用です。画像の削除/圧縮・外部送信・GAS/DB変更や公開を行わず、distへ検査用ファイルも作りません。検査はビルド完了後の静止した出力を対象にします。CLI検査が通ることは画質・権利・iPhone/Safari・実受付/通知の成功とは別です。

容量超過時は、追加したファイルと既存資産の必要性・画質をレビューします。既存URL/実績画像を消したり、未承認の有料hostへ移行したりする処理は含みません。

公式資料：https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
