# REPORT — プロフィールサイト（ふかAI）

- 公開URL: https://fuukanoo.github.io/profile/
- リポジトリ: https://github.com/fuukanoo/profile （public、main ブランチ直下を GitHub Pages で配信）
- 構成: `index.html`（ヒーロー・数字・リンク集）／ `data/works.json`（制作物データ）／ `main.js`（works.json からカード生成）／ `style.css`

## 手本と再現した要素（手本方式）

| 部品 | 手本 | 再現した要素 | 再現しなかったもの・理由 |
|---|---|---|---|
| 全体の世界観 | X のプロフィール画像（発光するオーブ） | 深い夜色の背景＋オーブの色（シアン→紫→ピンク）をグラデのアクセントと背景の光に流用 | 旅サイトの「紙・インクネイビー」は使わない（別人格のサイトなので、アイコンの世界観に合わせた） |
| ヒーロー | リットリンク／Linktree のプロフィール欄 | 中央寄せの丸アイコン、名前＋ハンドル、短い自己紹介3行、丸いピル型のSNSボタン | — |
| アイコンの重ね表示 | Instagram のサブアカウント表示 | メインのオーブアイコンの右下に IG のキャラ絵を小さく重ねる | — |
| 活動・実績 | YouTube／note のプロフィールの数字表示 | 大きな数字＋小さなラベルのタイル3枚、時点と出典を併記 | フォロワー数は変動が大きく取得経路も不安定なので載せない |
| 制作物カード | Airbnb の写真主役カード | 画像が主役（カードの大部分）、下にタイトル太字＋一言グレー、角丸・ホバーで浮く | 価格・評価等の付随情報 |
| 動画カード | YouTube Shorts の縦長サムネ一覧 | 9:16 の縦長グリッド（スマホでは2列） | — |
| リンク集 | Linktree のボタン列 | 横長ボタンに小さなサムネ＋サービス名＋一言 | — |

## 初期データの出典（2026-12-05 に実際に確認したもののみ）

- 動画6本: YouTube oEmbed API でタイトル・投稿者（ふかAI／@fukaAI）を確認。各 `https://www.youtube.com/shorts/<id>`。サムネは YouTube の公開サムネイル。
- 記事6本: note 公開API（`note.com/api/v2/creators/fuukanoo/contents`）でタイトル・URL・アイキャッチを確認。AIアニメ・AI制作に関する記事を選定（NISA/iDeCo等の非AI記事は世界観に合わせ除外。実在はする）。
- IP: 「ぽよんとなかまたち」Instagram @poyon__official（プロフィール画像）。個別投稿は取得できなかったため、アカウント1件のみ掲載。
- 数字: Shorts 26本（@fukaAI の Shorts タブ／チャンネルの動画数表示）、note 21本（note 公開API の noteCount）。

## 制作物の追加方法
`data/works.json` の `items` に1件追加し、画像を `img/works/` に置いてコミットするだけ。
```json
{ "category": "video", "title": "タイトル", "note": "一言", "image": "img/works/xxx.jpg", "url": "https://..." }
```
category は `video`／`article`／`ip`。新カテゴリは `categories` に1行足す。数字タイルは `index.html` の `.stats` を手で更新。

## アクセス解析（GoatCounter）
- タグは設置済み: `<script data-goatcounter="https://fuukanoo.goatcounter.com/count" async src="https://gc.zgo.at/count.js">`
- 計測: PV・流入元（X/note等の referrer）・国/端末は自動。SNSボタン／リンク集のクリックは `data-goatcounter-click`（`link-x`, `list-note` など）、制作物カードのクリックは `work-video:<URL>` 形式のイベントとして送信。
- **GoatCounter のアカウントは作成していません（指示どおり）。現状は計測先が存在しないため、データは記録されません（サイト表示には影響なし）。**

### 本人がやる最小手順（約2分）
1. https://www.goatcounter.com/signup を開く
2. Code（サブドメイン）に **`fuukanoo`** と入力（→ `fuukanoo.goatcounter.com`。これでサイト側の変更は不要）
3. メールアドレス・パスワードを入れて登録 → 届いたメールで確認
4. 完了。https://fuukanoo.goatcounter.com でダッシュボード（Referrers＝流入元、Pages＝人気の制作物）が見られる
- `fuukanoo` が取得できなかった場合のみ、`index.html` 末尾の `fuukanoo.goatcounter.com` を取得したコードに置き換えてコミット。

## 個人情報スキャン（公開前に実施）
- 本文: 公開ファイル全件を実名・所属・学校・連絡先・メールのパターンで grep → 該当なし。
- 画像: 全17枚を目視（アニメ調イラスト・図解・サムネのみ、実名や所属の記載なし）＋ EXIF 確認 → メタデータなし。
- コミット作者: `fuukanoo` ＋ GitHub の noreply アドレス（実メールは使っていない）。
- 作業用ファイル（BRIEF.md, CONTEXT.md, ログ等）は .gitignore で非公開。

## 検証
- 公開URL 200、`data/works.json`・画像・CSS・JS すべて 200。
- リンク疎通: note 7件・YouTube チャンネル・Instagram 2件・X は 200。Shorts 6件は直アクセスがタイムアウトする場合があったが oEmbed で全件 200（実在確認済み）。
- 表示: PC（1280px）／スマホ（390px）でヘッドレスChromeのスクリーンショットを確認（カード13枚生成、崩れなし）。この確認はローカル配信で実施。
- 公開URLとの一致: 公開中の全20ファイルを取得し、ローカルで確認したものと sha1 が全件一致。※作業環境のプロキシの都合で、ヘッドレスChromeで公開URLを開くと HTML しか読み込めず（CSS/画像/JS が届かない）、公開URL上での完全なスクショは撮れていません。実機のスマホ・PCで一度開いて確認してください。
- GoatCounter の count.js 配信元（gc.zgo.at）は 200。

## 残課題
- GoatCounter のアカウント作成（上記・本人のみ可能）。
- 数字タイルは手動更新（自動取得は API キーや非公式取得が必要になるため見送り）。
- 「リンクまとめページ」（lit.link 等）は本人の公開プロフィールで URL を確認できなかったため未掲載。存在する場合は `.links` に1行追加。
