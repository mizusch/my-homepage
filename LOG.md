# 学習記録

## 2026/12/01

### やったこと
- htmlの骨組み（`<!DOCTYPE>`, `<html>`, `<head>`, `<body>`）を使った
- ページの言語を設定するlangを使った
- viewportを使ってスマートフォンでも文字が小さくならないようにした
- h1, h2を使って中身に階層をつけた
- `<li>`を使って箇条書きをした
- URLと画像を貼った
- html間の移動をした
- cssの書き方（h1 {}のやつ）

### 苦戦したこと
- スマートフォンで見ると文字が小さくなる\
  →viewportを学んで対応することができた。
- `<section>`や`<div>`などでグループを作ることを理解するのに時間がかかった
- cssの書き間違いが所々であった\
  →書き終わった後に確認をする。\
  →vscodeが出してくれる候補を活用する。


## 2026/12/02

### やったこと
- コミットに記録されるuser.nameとuser.emailの設定
- githubのリポジトリを自分のPCに持ってくる
- git status今の状態を確認とgit diff変更の確認をした
- git add / git commit / git pushでgithubに変更を届ける流れをやった
- a:hoverでマウスをのせたときの見た目を変えた
- transitionで色がゆっくり変わるようにした
- `<button>`で言語切り替えボタンを作った
- `<script src="" defer>で、JavaScriptのファイルを読み込んだ
- console.log()とコンソールでJavaScriptの動きを確認した
- document.querySelector()で、言語切り替えボタンのためにscript.jsでhtmlの要素を見つけた
- addEventListener("click", )で、ボタンが押されたときの処理を書いた
- textContentで、画面の文字を書き換えた
- if / elseで今の言語によって処理を分けた

### 苦戦したこと
- 昨日行ったコミットにgmailが記録されてしまっていた\
  →git rebaseで、過去のコミットの作者を書き換えた\
  →git push --force-with-leaseで、githubの履歴を上書きした
- ターミナルで(END)と表示されて抜け出せなくなった\
  →qを押せば抜け出せる
- 間違ったコミットができてしまった\
  →プッシュ前ならgit commit --amendで直せる
- transitionを書いたのに反応しなかった\
  →下線の表示には途中の状態がないのでtransitionが効かなかった。色を入れたら反応した。
- 言語切り替えボタンを作る時に、複雑なコードで理解できなくなってしまった。\
  →一度全て削除して最初から改めて書くことで理解した
