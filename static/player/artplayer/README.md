# ArtPlayer 播放器（本地落地版）

## 一、来源与校验

- 分享页：`https://jimaoys97.com/s/9a0ff465955d85d4ec1b53336bc53d18`
- 官方文档：`https://artplayer.org/zh-CN/`、`https://artplayer.org/document`、GitHub `zhw2590582/ArtPlayer`
- 播放器内核：`artplayer.js` = 官方 npm 包 `artplayer@5.4.0`（与 npm tarball 解压产物 MD5 一致，MIT）
- HLS 依赖：`hls.min.js` = 分享页自带 Hls.js 1.6.16（Chrome/Edge 走 Hls.js；Safari 走原生 HLS 兜底）

## 二、文件清单

| 文件 | 作用 |
| --- | --- |
| `../artplayer.php` | MacCMS 集成外壳（PHP 版），位于 `static/player/artplayer.php`：服务端外链解析 + ArtPlayer 前端，与 `dplayer.php` 同一套父页消息通道 |
| `artplayer.js` | 官方 ArtPlayer v5.4.0 内核（本地引用，无需 CDN） |
| `hls.min.js` | Hls.js 1.6.16，供 `customType.m3u8` 接管 HLS 流 |
| `plugins/` | ArtPlayer 官方插件本地副本（弹幕 / HLS 清晰度 / 多字幕 / 章节 / 缩略图预览），均离线引用，无 CDN 依赖 |
| `vendor/remote/` | 分享页原始运行时（广告屏蔽/OCR/P2P 等内部逻辑），仅作参考留存，外壳不加载 |

> 外壳相对路径：`/static/player/artplayer.php`；内核/HLS/插件资产仍在 `/static/player/artplayer/` 子目录；父页生成器：`/static/player/artplayer.js`。

## 三、播放器配置选项

选项取自分享页实例化配置（远程 `oem-experiment-index.js` 内的默认配置块），并按 ArtPlayer 官方文档校验：

| 选项 | 值 | 说明 |
| --- | --- | --- |
| `autoplay` | `false` | 不自动播放 |
| `autoPlayback` | `true` | 记忆上次播放位置 |
| `setting` | `true` | 打开设置面板 |
| `playbackRate` | `true` | 倍速（0.5 / 0.75 / 1 / 1.25 / 1.5 / 2） |
| `aspectRatio` | `true` | 画面比例切换 |
| `flip` | `true` | 画面翻转 |
| `playsInline` | `true` | 移动端内联播放 |
| `fullscreen` | `true` | 全屏 |
| `fullscreenWeb` | `true` | 网页全屏 |
| `pip` | `true` | 画中画 |
| `miniProgressBar` | `true` | 迷你进度条 |
| `autoSize` | `false` | 不自动自适应尺寸 |
| `airplay` | `false` | 关闭内置隔空播放按钮 |
| `lang` | `zh-cn` | 中文界面 |
| `moreVideoAttr` | 内联播放 / `webkit-playsinline` / 允许 AirPlay / X5 内核 | 视频元素附加属性 |

### HLS 接管

`customType.m3u8` 内创建 `Hls` 实例：`enableWorker` 开启、关闭低延迟模式、`backBufferLength: 30`；致命错误销毁实例并向父页上报 `play_fail`；销毁播放器时一并销毁 Hls 实例。

## 四、接入方式

- 注册表：`app/extra/vodplayer.php` 已登记 `artplayer`（`show: ArtPlayer-H5播放器`）；
- 前端列表：`static/js/playerconfig.js` 的 `player_list` 已同步加入 `artplayer`；
- 播放页选用：在后台播放器管理选中 ArtPlayer，或把对应线路的 `vod_play_from` 置为 `artplayer`，父页即通过 `static/player/artplayer.js` 生成外壳 iframe。

### 父页消息通道（与 DPlayer 外壳一致）

- 上报：`ready` / `play_ok` / `play_fail` / `playing` / `progress`（`point`、`duration`、`checkpoint`）
- 接收父页：`failover_init`（超时阈值）、`progress_seek`（续播定位）

## 五、已接入插件（`plugins/`）

插件在外壳构造期按「数据是否存在」条件挂载；本地为离线副本，版本与 npm 包一致。

| 插件 | 本地文件 | 接入方式与数据来源 |
| --- | --- | --- |
| 弹幕 `artplayer-plugin-danmuku` | `plugins/artplayer-plugin-danmuku.js` | 复用站点既有弹幕后端 `GET/POST /api.php/danmaku/dplayer`，弹幕标识 `dmId = vid-sid-nid`；拉取列表映射为 `{time, mode, color, text, border:false}`；发送经 `beforeEmit` 落库后再上屏；支持父页 `danmaku_toggle` / `danmaku_submit` / `danmaku_push` 消息 |
| HLS 清晰度 `artplayer-plugin-hls-control` | `plugins/artplayer-plugin-hls-control.js` | 仅在 HLS 流且 Hls.js 可用时挂载；`customType.m3u8` 内把实例挂到 `art.hls`，插件据此生成清晰度 / 音轨菜单；单码率流只显示「自动」 |
| 多字幕 `artplayer-plugin-multiple-subtitles` | `plugins/artplayer-plugin-multiple-subtitles.js` | 父页 `player_aaaa.subtitles`（`{url, name, type: vtt/srt/ass, encoding}`）存在时挂载；站点当前未提供字幕源，默认不实例化 |
| 章节分段 `artplayer-plugin-chapter` | `plugins/artplayer-plugin-chapter.js` | 父页 `player_aaaa.chapters`（`{start, end, title}`）存在时挂载；站点当前未提供章节数据，默认不实例化 |
| VTT 缩略图预览 `artplayer-plugin-vtt-thumbnail` | `plugins/artplayer-plugin-vtt-thumbnail.js` | 父页 `player_aaaa.thumbnail`（VTT 缩略图坐标文件 URL）存在时挂载；无 VTT 时不挂载 |
| 自动缩略图 `artplayer-plugin-auto-thumbnail` | `plugins/artplayer-plugin-auto-thumbnail.js` | 已本地留存；默认不实例化——它会另开一个 `<video>` 抓帧，Chrome 下无法直解 HLS，仅适合 MP4 直链；需要时在外壳按 `pa` 数据挂载 |

### 插件消息桥接（与 DPlayer 外壳一致）

- 上报：`danmaku_sent`（`ok`、`msg`）
- 接收父页：`danmaku_toggle`（显隐）、`danmaku_submit`（提交弹幕）、`danmaku_push`（实时上屏）

### 未内置 / 待扩展

- **FLV / DASH**：当前仅原生 MP4/WebM 与 HLS；FLV 需另接 flv.js、DASH 需另接 dash.js；
- 字幕 / 章节 / 缩略图数据源需在站点 `player_aaaa` 中补充对应字段后，对应插件才会生效。
