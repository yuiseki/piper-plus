window.BENCHMARK_DATA = {
  "lastUpdate": 1787653203507,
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
      }
    ]
  }
}