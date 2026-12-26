# 白塔放映厅排片页改版

现有站点位于本目录（`index.html`、`style.css`、`cinema.js`），使用 `localStorage` 键 `baita_seats_v1` 保存观众留座记录（格式为 `[{ id, screeningId, seats, name }]`），并通过 `#schedule`、`#screening/<id>`、`#mine` 路由切换。
