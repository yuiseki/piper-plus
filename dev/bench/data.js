window.BENCHMARK_DATA = {
  "lastUpdate": 1795904405477,
  "repoUrl": "https://github.com/yuiseki/piper-plus",
  "entries": {
    "Python inference benchmark": [
      {
        "commit": {
          "author": {
            "email": "41669061+ayutaz@users.noreply.github.com",
            "name": "yousan",
            "username": "ayutaz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eecd97d6bfc86283029fb8883788c5d0135980e9",
          "message": "fix(ci): CodeQL の log-injection 2 ルールを query-filters で除外する (#636)\n\nopen だった 11 件を実コードで全数確認した結果、いずれも untrusted 入力が\nログへ素通りする経路ではなかった。\n\n- voice.py 5 件: cache_path / sentinel_path は --model 由来の起動時\n  ローカルパス。既に除外済みの py/path-injection と同じ前提\n- multilingual.py 3 件: %r (repr) 経由で改行がエスケープされるため\n  偽ログ行の差し込みが成立しない。かつ DEBUG レベル\n- training_manager.py 2 件: CLI subprocess ラッパー。既に除外済みの\n  py/command-line-injection と同じ前提\n- server.go:147: 唯一の HTTP 経路だが既に len(req.Text) のみを記録。\n  fmt.Errorf を全数確認しても入力テキストを埋めるものはない\n\n個別 dismiss でなくルール除外にしたのは、同 config の\ncpp/loop-variable-changed が記録している経緯 (bulk dismiss → 同型再発 →\nルール suppress へ切替) と同じ理由。\n\nトレードオフ (将来の本物の log injection を検出しない) も config に明記。",
          "timestamp": "2026-08-25T19:03:38+09:00",
          "tree_id": "b390df5f26d021f29e0b3633aac9f668846a4807",
          "url": "https://github.com/yuiseki/piper-plus/commit/eecd97d6bfc86283029fb8883788c5d0135980e9"
        },
        "date": 1787653201996,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "RTF (en)",
            "value": 0.0724,
            "unit": "ratio"
          },
          {
            "name": "Latency P50 (en)",
            "value": 18.5,
            "unit": "ms"
          },
          {
            "name": "Latency P95 (en)",
            "value": 19.5,
            "unit": "ms"
          },
          {
            "name": "Cold Start (en)",
            "value": 1061.5,
            "unit": "ms"
          },
          {
            "name": "Peak Memory (en)",
            "value": 209,
            "unit": "MB"
          },
          {
            "name": "Model Size (en)",
            "value": 37.6,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41669061+ayutaz@users.noreply.github.com",
            "name": "yousan",
            "username": "ayutaz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b895fc91f5bdb8f831103ae6a9e4af0070e33682",
          "message": "fix(go): --version にインストールした版を表示する (#963)\n\n* fix(go): --version にインストールした版を表示する\n\nv0.3.0・v0.3.1 の `piper-plus --version` は、書き込まれた v0.2.0 を\n表示していた。`-X main.version` で渡された版、なければ go install が\nバイナリに記録した版を表示する。--version の bool 変数の名前が\nversion だったため、make build も -X で失敗していたので\nshowVersion に改名した。Makefile は他パッケージのタグを拾わないよう\nsrc/go/v* のタグから版を取る。\n\n* fix(go): --version の書き込みエラーを返す (errcheck)",
          "timestamp": "2026-11-14T18:13:52+09:00",
          "tree_id": "ef9482d11002a32b5ff610d64e5eee1716c52307",
          "url": "https://github.com/yuiseki/piper-plus/commit/b895fc91f5bdb8f831103ae6a9e4af0070e33682"
        },
        "date": 1795904404969,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "RTF (en)",
            "value": 0.0583,
            "unit": "ratio"
          },
          {
            "name": "Latency P50 (en)",
            "value": 14.5,
            "unit": "ms"
          },
          {
            "name": "Latency P95 (en)",
            "value": 16.7,
            "unit": "ms"
          },
          {
            "name": "Cold Start (en)",
            "value": 1339.1,
            "unit": "ms"
          },
          {
            "name": "Peak Memory (en)",
            "value": 226.6,
            "unit": "MB"
          },
          {
            "name": "Model Size (en)",
            "value": 37.6,
            "unit": "MB"
          }
        ]
      }
    ]
  }
}