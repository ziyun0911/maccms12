<?php
/**
 * artplayer.php —— ArtPlayer 播放器外壳（PHP 版）
 * 1) 前端逻辑：ArtPlayer 5.4.0 + Hls.js，配置取自远程分享页配置与 ArtPlayer 官方文档；
 * 2) 服务端 ?url= 支持：父页没有 MacPlayer（独立打开）时也能播放；
 * 3) 外链解析：url 不是媒体直链时，服务端抓取页面找出真正可播的地址；找不到则回退原外链页。
 */
$__art_url = isset($_GET['url']) ? trim((string) $_GET['url']) : '';
if ($__art_url !== '' && !preg_match('#^https?://#i', $__art_url)) {
    $__decoded = base64_decode(strtr($__art_url, '-_', '+/'), true);
    if ($__decoded !== false && preg_match('#^https?://#i', trim($__decoded))) {
        $__art_url = trim($__decoded);
    }
}
$__art_fallback = '';
$__art_orig = $__art_url;
$__mediaRe = '~\.(m3u8|mp4|flv|mkv|mov|ts|webm)(\?|#|$)~i';
if ($__art_url !== '' && !preg_match($__mediaRe, $__art_url)) {
    $__p = parse_url($__art_url);
    $__scheme = isset($__p['scheme']) ? strtolower($__p['scheme']) : '';
    $__host = isset($__p['host']) ? strtolower($__p['host']) : '';
    $__blocked = ($__scheme !== 'http' && $__scheme !== 'https');
    if ($__host === '' || preg_match('#^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|169\.254\.|::1|\[::1\])#i', $__host)) {
        $__blocked = true;
    }
    if (!$__blocked) {
        $__mapFile = dirname(__DIR__, 2) . '/runtime/cache/ext_page_map.json';
        $__ckey = md5($__art_url);
        $__map = array();
        if (is_file($__mapFile)) {
            $__tmp = json_decode((string) @file_get_contents($__mapFile), true);
            if (is_array($__tmp)) { $__map = $__tmp; }
        }
        $__resolved = '';
        if (isset($__map[$__ckey]['u'], $__map[$__ckey]['t'])) {
            $__ttl = 43200;
            if ((time() - (int) $__map[$__ckey]['t']) < $__ttl && strpos((string) $__map[$__ckey]['u'], '.') !== false) {
                $__resolved = (string) $__map[$__ckey]['u'];
            }
        }
        if ($__resolved === '') {
            for ($__try = 0; $__try < 3; $__try++) {
                $__ch = curl_init($__art_url);
                curl_setopt_array($__ch, array(
                    CURLOPT_RETURNTRANSFER => 1,
                    CURLOPT_TIMEOUT => 8,
                    CURLOPT_CONNECTTIMEOUT => 5,
                    CURLOPT_FOLLOWLOCATION => 1,
                    CURLOPT_SSL_VERIFYPEER => 0,
                    CURLOPT_SSL_VERIFYHOST => 0,
                    CURLOPT_ENCODING => '',
                    CURLOPT_HTTPHEADER => array(
                        'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/132 Safari/537.36',
                        'Accept: text/html,*/*',
                        'Referer: ' . $__art_url,
                    ),
                ));
                $__body = curl_exec($__ch);
                $__code = curl_getinfo($__ch, CURLINFO_HTTP_CODE);
                curl_close($__ch);
                if ($__code >= 200 && $__code < 400 && is_string($__body) && $__body !== '') {
                    $__cand = '';
                    if (preg_match('#(?:https?:)?//[^\s"\x27<>\\\\]+?\.(?:m3u8|mp4|flv)[^\s"\x27<>\\\\]*#i', $__body, $__mm)) {
                        $__cand = $__mm[0];
                        if (strpos($__cand, '//') === 0) { $__cand = $__scheme . ':' . $__cand; }
                    } elseif (preg_match('#(/[^\s"\x27<>\\\\]+?\.(?:m3u8|mp4|flv))[^\s"\x27<>\\\\]*#i', $__body, $__mm)) {
                        $__cand = $__scheme . '://' . $__host . '/' . ltrim($__mm[1], '/');
                    }
                    if ($__cand !== '') {
                        if (preg_match('#(^|\.)lzcdn[0-9]*\.[a-z]+$#i', $__host)) {
                            $__cand = preg_replace('~\?[^#]*~', '', $__cand);
                        }
                        $__ch2 = curl_init($__cand);
                        curl_setopt_array($__ch2, array(
                            CURLOPT_NOBODY => 1,
                            CURLOPT_TIMEOUT => 6,
                            CURLOPT_CONNECTTIMEOUT => 4,
                            CURLOPT_FOLLOWLOCATION => 1,
                            CURLOPT_SSL_VERIFYPEER => 0,
                            CURLOPT_SSL_VERIFYHOST => 0,
                            CURLOPT_HTTPHEADER => array('User-Agent: Mozilla/5.0 Chrome/132 Safari/537.36', 'Referer: ' . $__art_url),
                        ));
                        curl_exec($__ch2);
                        $__code2 = curl_getinfo($__ch2, CURLINFO_HTTP_CODE);
                        curl_close($__ch2);
                        if ($__code2 >= 200 && $__code2 < 400) { $__resolved = $__cand; break; }
                    }
                }
                usleep(150000);
            }
            if ($__resolved !== '') {
                $__map[$__ckey] = array('u' => $__resolved, 't' => time(), 'p' => $__art_url);
                if (count($__map) > 500) { $__map = array_slice($__map, -500, null, true); }
                $__dir = dirname($__mapFile);
                if (!is_dir($__dir)) { @mkdir($__dir, 0777, true); }
                @file_put_contents($__mapFile, json_encode($__map), LOCK_EX);
            }
        }
        if ($__resolved !== '') {
            $__art_url = $__resolved;
        } else {
            $__art_url = '';
            $__art_fallback = $__art_orig;
        }
    }
}
$__art_from = isset($_GET['from']) ? preg_replace('/[^0-9A-Za-z_]/', '', (string) $_GET['from']) : '';

/* 站点语言 → ArtPlayer 内置语言代码（核心仅捆绑 zh-cn / en，其余回退英文）；
   播放器外壳独立被 iframe 引用，未引导框架，故直接读取配置文件，避免 config() 未定义致命错误 */
$__art_lang = 'zh-cn';
$__lang_cfg_file = dirname(__DIR__, 2) . '/app/extra/maccms.php';
if (is_file($__lang_cfg_file)) {
    $__maccms_cfg = require $__lang_cfg_file;
    if (is_array($__maccms_cfg) && isset($__maccms_cfg['app']['lang'])) {
        $__site_lang = strtolower(trim((string) $__maccms_cfg['app']['lang']));
        $__art_lang = (strpos($__site_lang, 'zh') === 0) ? 'zh-cn' : 'en';
    }
}

if (!headers_sent()) {
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate');
}
?>
<!DOCTYPE html>
<html>
<head>
	<title>ArtPlayer播放器</title>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
	<meta http-equiv="X-UA-Compatible" content="IE=11" />
	<meta content="width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=no" id="viewport" name="viewport">
	<style type="text/css">
	html,body{width:100%;height:100%;padding:0;margin:0;background:#000;overflow:hidden;}
	#art-app{width:100%;height:100%;}
	/* 压矮控制栏：降低行高并等比缩小图标 */
	.art-video-player{
		--art-control-height: 40px !important;
		--art-control-icon-size: 30px !important;
		--art-control-icon-scale: 1 !important;
	}
	@media (max-width: 500px){
		.art-video-player{
			--art-control-height: 36px !important;
			--art-control-icon-size: 28px !important;
		}
	}
	@media (max-width:380px){
		.art-video-player .art-control{padding:0 10px!important;}
	}
	@media (max-width:210px){
		.art-video-player .art-control{padding:0 6px!important;}
	}
	</style>
	<script type="text/javascript" src="/static/player/artplayer/hls.min.js"></script>
	<script type="text/javascript" src="/static/player/artplayer/artplayer.js"></script>
	<script type="text/javascript" src="/static/player/artplayer/plugins/artplayer-plugin-hls-control.js"></script>
	<script type="text/javascript" src="/static/player/artplayer/plugins/artplayer-plugin-multiple-subtitles.js"></script>
	<script type="text/javascript" src="/static/player/artplayer/plugins/artplayer-plugin-chapter.js"></script>
	<script type="text/javascript" src="/static/player/artplayer/plugins/artplayer-plugin-vtt-thumbnail.js"></script>
	<script type="text/javascript" src="/static/player/artplayer/plugins/artplayer-plugin-auto-thumbnail.js"></script>
</head>
<body marginwidth="0" marginheight="0">
<div id="art-app"></div>
<script type="text/javascript">
(function () {
	'use strict';

	var PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
	var LS_SPEED_KEY = 'mac_artplayer_playback_speed';
	var LS_QUALITY_KEY = 'mac_artplayer_quality_name';
	var MSG_PARENT = 'mac-play-parent';

	/* 界面语言：跟随网站语言配置自动确定（服务端注入 $__art_lang），不在设置面板提供切换 */
	var PLAYER_LANG = <?php echo json_encode($__art_lang, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); ?>;
	/* 控制栏自动隐藏延迟（毫秒）：复用全局 CONTROL_HIDE_TIME；无操作超过该时长，或鼠标移出播放器窗口即隐藏 */
	var CONTROL_HIDE_DELAY = 3000;

	var playOkSent = false;
	var playFailSent = false;
	var canplayTimer = null;
	var canplayTimeoutMs = 15000;
	var lastProgressPost = 0;
	var lastPauseCheckpointAt = 0;
	var hasUserPlayed = false;

	function clearCanplayTimeout() {
		if (canplayTimer) { clearTimeout(canplayTimer); canplayTimer = null; }
	}

	function armCanplayTimeout() {
		clearCanplayTimeout();
		playFailSent = false;
		canplayTimer = setTimeout(function () { notifyPlayFail('timeout'); }, canplayTimeoutMs);
	}

	function notifyPlayOk() {
		if (playOkSent) return;
		playOkSent = true; playFailSent = false;
		clearCanplayTimeout();
		try { parent.postMessage({ source: 'mac-player', type: 'play_ok' }, location.origin); } catch (eOk) {}
	}

	function notifyPlayFail(reason) {
		if (playFailSent || playOkSent) return;
		playFailSent = true;
		clearCanplayTimeout();
		try {
			parent.postMessage({ source: 'mac-player', type: 'play_fail', reason: reason || 'error' }, location.origin);
		} catch (eFail) {}
	}

	function notifyReady() {
		try { parent.postMessage({ source: 'mac-player', type: 'ready', player: 'artplayer' }, location.origin); } catch (eReady) {}
	}

	if (typeof Artplayer === 'undefined') { notifyPlayFail('script_load'); return; }

	/* 控制栏自动隐藏：无操作超过 CONTROL_HIDE_DELAY 毫秒，或鼠标移出播放器窗口后隐藏；悬停/操作时显示 */
	if (typeof Artplayer.CONTROL_HIDE_TIME === 'number') {
		Artplayer.CONTROL_HIDE_TIME = CONTROL_HIDE_DELAY;
	}
	function bindControlAutoHide(player) {
		var $player = player.template && player.template.$player;
		if (!$player) return;
		// 鼠标移出播放器窗口：立即收起控制栏（覆盖原生"仅靠超时隐藏"）
		$player.addEventListener('mouseleave', function () {
			try { player.control.show = false; } catch (e) {}
		});
		// 鼠标移回窗口 / 有操作：重新显示控制栏并重置隐藏计时
		$player.addEventListener('mouseenter', function () {
			try { player.control.show = true; } catch (e) {}
		});
	}

	/* ---------- 清晰度解析 ---------- */

	function parseQualityFromUrl(raw) {
		raw = String(raw || '').trim();
		if (!raw || raw.indexOf('$') === -1) return null;
		var sep = raw.indexOf('$$') > -1 ? '$$' : (raw.indexOf('#') > -1 ? '#' : '');
		if (!sep) return null;
		var segments = raw.split(sep);
		var out = [];
		for (var i = 0; i < segments.length; i++) {
			var seg = String(segments[i] || '').trim();
			if (!seg) continue;
			var pos = seg.indexOf('$');
			if (pos <= 0) return null;
			var name = seg.slice(0, pos).trim();
			var url = seg.slice(pos + 1).trim();
			if (!name || !url) return null;
			if (!/^https?:\/\//i.test(url) && url.indexOf('.') === -1 && url.indexOf('magnet:') !== 0) return null;
			out.push({ name: name, url: url });
		}
		return out.length >= 2 ? out : null;
	}

	function readSavedQualityName() {
		try { return String(window.localStorage.getItem(LS_QUALITY_KEY) || '').trim(); } catch (e) { return ''; }
	}
	function saveQualityName(name) {
		try { if (name) window.localStorage.setItem(LS_QUALITY_KEY, String(name)); } catch (e2) {}
	}
	function readSavedSpeed() {
		try {
			var v = parseFloat(window.localStorage.getItem(LS_SPEED_KEY));
			if (!isNaN(v) && PLAYBACK_SPEEDS.indexOf(v) !== -1) return v;
		} catch (e) {}
		return 1;
	}
	function saveSpeed(rate) {
		try { window.localStorage.setItem(LS_SPEED_KEY, String(rate)); } catch (e) {}
	}

	function detectVideoType(url) {
		url = String(url || '');
		if (url.indexOf('.m3u8') > -1) return 'm3u8';
		if (url.indexOf('.mp4') > -1 || url.indexOf('.webm') > -1 || url.indexOf('.mov') > -1) return 'normal';
		if (url.indexOf('.flv') > -1) return 'flv';
		return 'normal';
	}

	function buildVideoConfig(playUrl, pa) {
		var qualities = pa && pa.qualities && pa.qualities.length >= 2 ? pa.qualities : null;
		if (!qualities) qualities = parseQualityFromUrl(playUrl);
		if (qualities && qualities.length >= 2) {
			var saved = readSavedQualityName();
			var defaultIdx = 0;
			for (var k = 0; k < qualities.length; k++) { if (qualities[k].name === saved) { defaultIdx = k; break; } }
			var picked = qualities[defaultIdx];
			return {
				url: picked.url,
				type: detectVideoType(picked.url),
				qualities: qualities.map(function (q, idx) {
					return { html: q.name, url: q.url, default: idx === defaultIdx };
				}),
			};
		}
		return { url: playUrl, type: detectVideoType(playUrl), qualities: null };
	}

	/* ---------- 父页参数与服务端兜底 ---------- */

	var pa = {};
	try { pa = (window.parent && window.parent.player_aaaa) || {}; } catch (ePa) {}
	var parentMac = {};
	try { parentMac = (window.parent && window.parent.MacPlayer) || {}; } catch (eMac) {}

	// 服务端解析出的地址（?url= 传入的直链/分享页解析结果）优先，避免父页原始分享页地址覆盖
	var serverUrl = <?php echo json_encode($__art_url, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); ?>;
	var serverFallback = <?php echo json_encode($__art_fallback, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); ?>;
	if (serverFallback) {
		try { location.replace(serverFallback); } catch (eFb) {}
		return;
	}
	var playUrl = serverUrl || parentMac.PlayUrl || '';
	if (!playUrl) { notifyPlayFail('empty_url'); return; }

	var videoCfg = buildVideoConfig(playUrl, pa);

	/* ---------- 插件组装：HLS 清晰度 / 多字幕 / 章节 / 缩略图 ---------- */

	var artPlugins = [];

	if (videoCfg.type === 'm3u8' && typeof Hls !== 'undefined' && Hls.isSupported() && typeof artplayerPluginHlsControl !== 'undefined') {
		artPlugins.push(artplayerPluginHlsControl({
			quality: {
				setting: true, control: false, title: '清晰度', auto: '自动',
				getName: function (lv) { return lv.name || (lv.height ? lv.height + 'P' : '自动'); }
			},
			audio: {
				setting: true, control: false, title: '音轨', auto: '自动',
				getName: function (tr) { return tr.name || tr.lang || tr.language || '音轨'; }
			}
		}));
	}

	var subtitleTracks = Array.isArray(pa.subtitles) ? pa.subtitles : [];
	// 内置默认字幕轨（取第一条；多轨切换在设置面板完成）
	var defaultSub = subtitleTracks.length ? subtitleTracks[0] : null;

	if (subtitleTracks.length && typeof artplayerPluginMultipleSubtitles !== 'undefined') {
		artPlugins.push(artplayerPluginMultipleSubtitles({ subtitles: subtitleTracks }));
	}

	if (Array.isArray(pa.chapters) && pa.chapters.length && typeof artplayerPluginChapter !== 'undefined') {
		artPlugins.push(artplayerPluginChapter({ chapters: pa.chapters }));
	}

	if (pa.thumbnail && typeof artplayerPluginVttThumbnail !== 'undefined') {
		artPlugins.push(artplayerPluginVttThumbnail({ vtt: pa.thumbnail }));
	}

	/* ---------- HLS customType（Hls.js；Safari 走原生兜底） ---------- */

	var hlsInstances = [];
	function destroyHls(hls) { if (!hls) return; try { hls.destroy(); } catch (_) {} }

	function hlsRetry(maxNumRetry, retryDelayMs, maxRetryDelayMs) {
		return { backoff: 'linear', maxNumRetry: maxNumRetry, retryDelayMs: retryDelayMs, maxRetryDelayMs: maxRetryDelayMs };
	}

	/* ---------- 分片预取缓存（内存复用 + LRU 淘汰 + 命中统计） ---------- */

	function createSegmentCache() {
		var MAX_SEGMENTS = 12;
		var MAX_BYTES = 256 * 1024 * 1024;
		var map = new Map();
		var stats = { prefetched: 0, hits: 0, misses: 0, bytes: 0, evicted: 0 };

		function evict() {
			var it = map.keys();
			while (map.size > MAX_SEGMENTS || stats.bytes > MAX_BYTES) {
				var first = it.next().value;
				if (first === undefined) break;
				var e = map.get(first);
				stats.bytes -= e.data.byteLength;
				map.delete(first);
				stats.evicted++;
			}
		}
		function get(url) {
			var e = map.get(url);
			if (!e) return null;
			map.delete(url); map.set(url, e);
			return e.data;
		}
		function set(url, data) {
			if (!data || !data.byteLength) return;
			var old = map.get(url);
			if (old) stats.bytes -= old.data.byteLength;
			map.set(url, { data: data, at: Date.now() });
			stats.bytes += data.byteLength;
			evict();
		}
		function has(url) { return map.has(url); }
		return { get: get, set: set, has: has, stats: stats };
	}

	// 预取分片加载器：命中缓存直接回内存副本，未命中则委托内置加载器并回填缓存
	function makePrefetchFragmentLoader(cache, art) {
		var DefaultLoader = (typeof Hls !== 'undefined' && Hls.DefaultConfig && Hls.DefaultConfig.loader) || null;
		function PrefetchFragmentLoader(context) {
			this._initialContext = context; this.inner = null;
			this._stats = { aborted: false, loaded: 0, retry: 0, total: 0, chunkCount: 0, bwEstimate: 0,
				loading: { start: 0, first: 0, end: 0 }, parsing: { start: 0, end: 0 }, buffering: { start: 0, first: 0, end: 0 } };
		}
		Object.defineProperty(PrefetchFragmentLoader.prototype, 'stats', { get: function () { return this.inner ? this.inner.stats : this._stats; } });
		Object.defineProperty(PrefetchFragmentLoader.prototype, 'context', { get: function () { return this.inner ? this.inner.context : this._initialContext; } });
		PrefetchFragmentLoader.prototype.load = function (context, config, callbacks) {
			try {
				var hit = cache.get(context.url);
				if (hit) {
					cache.stats.hits++;
					callbacks.onSuccess(
						{ url: context.url, data: hit.slice(0), code: 200 },
						{ loaded: hit.byteLength, total: hit.byteLength, aborted: false },
						{ fromCache: true }
					);
					return;
				}
				cache.stats.misses++;
				if (!DefaultLoader) { callbacks.onError({ code: 0, message: 'no loader' }, context, {}); return; }
				this.inner = new DefaultLoader(context);
				var wrapped = Object.assign({}, callbacks, {
					onSuccess: function (resp, stats, net) {
						try { if (resp && resp.data && resp.data.byteLength) cache.set(context.url, resp.data.slice(0)); } catch (eCache) {}
						callbacks.onSuccess(resp, stats, net);
					}
				});
				this.inner.load(context, config, wrapped);
			} catch (err) {
				try { art.__lastErr = { type: 'localLoader', message: err && err.message, stack: err && err.stack }; } catch (e2) {}
				callbacks.onError({ code: 0, message: err && err.message }, context, {});
			}
		};
		PrefetchFragmentLoader.prototype.abort = function () { if (this.inner) this.inner.abort(); };
		PrefetchFragmentLoader.prototype.destroy = function () { if (this.inner) this.inner.destroy(); };
		return PrefetchFragmentLoader;
	}

	function startPrefetch(hls, art, cache) {
		var aheadSec = 12;
		var inFlight = {};
		function currentFrags() {
			var lv = hls.currentLevel >= 0 ? hls.currentLevel : hls.loadLevel;
			var d = hls.levels[lv];
			var det = d && d.details;
			return (det && det.fragments) || [];
		}
		function prefetchAhead() {
			var ct = hls.media ? hls.media.currentTime : 0;
			var frags = currentFrags();
			for (var k = 0; k < frags.length; k++) {
				var f = frags[k];
				if (f.end < ct) continue;
				if (f.start > ct + aheadSec) break;
				var url = f.url;
				if (!url || cache.has(url) || inFlight[url]) continue;
				inFlight[url] = 1;
				fetch(url, { credentials: 'same-origin' })
					.then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
					.then(function (data) { cache.set(url, data); cache.stats.prefetched++; })
					.catch(function () {})
					.then(function () { delete inFlight[url]; });
			}
		}
		hls.on(Hls.Events.LEVEL_LOADED, prefetchAhead);
		hls.on(Hls.Events.FRAG_LOADED, prefetchAhead);
		art.on('video:timeupdate', prefetchAhead);
	}

	var hlsConfig = {
		enableWorker: true,
		lowLatencyMode: false,
		backBufferLength: 30,
		/* 清单 / 分级列表 / 分片 / 解密密钥：分别配置首字节与整体超时，以及网络、错误两类重试 */
		manifestLoadPolicy: { default: {
			maxTimeToFirstByteMs: 10000, maxLoadTimeMs: 20000,
			timeoutRetry: hlsRetry(2, 0, 0),
			errorRetry: hlsRetry(3, 500, 8000)
		} },
		playlistLoadPolicy: { default: {
			maxTimeToFirstByteMs: 10000, maxLoadTimeMs: 20000,
			timeoutRetry: hlsRetry(2, 0, 0),
			errorRetry: hlsRetry(3, 500, 8000)
		} },
		fragLoadPolicy: { default: {
			maxTimeToFirstByteMs: 10000, maxLoadTimeMs: 120000,
			timeoutRetry: hlsRetry(4, 0, 0),
			errorRetry: hlsRetry(6, 500, 8000)
		} },
		keyLoadPolicy: { default: {
			maxTimeToFirstByteMs: 8000, maxLoadTimeMs: 20000,
			timeoutRetry: hlsRetry(1, 1000, 20000),
			errorRetry: hlsRetry(8, 1000, 20000)
		} }
	};

	var customType = {
		m3u8: function (video, url, art) {
			if (typeof Hls === 'undefined' || !Hls.isSupported()) { video.src = url; return; }
			var cache = createSegmentCache();
			var instanceConfig = Object.assign({}, hlsConfig, { fLoader: makePrefetchFragmentLoader(cache, art) });
			var hls = new Hls(instanceConfig);
			hlsInstances.push(hls);
			hls.loadSource(url);
			hls.attachMedia(video);
			// 暴露给 hls-control 插件读取码率/音轨（插件约定 art.hls）
			art.hls = hls;
			// 预取统计（调试用：art.__macPrefetch）
			art.__macPrefetch = cache.stats;
			startPrefetch(hls, art, cache);
			// 致命错误先给一次内部恢复机会：网络/清单重载，媒体错误降一档；仍失败再销毁并上报
			var recoveryAttempted = false;
			hls.on(Hls.Events.ERROR, function (event, data) {
				if (!data) return;
				art.__lastErr = { type: data.type, details: data.details, fatal: data.fatal, reason: data.reason, code: data.response && data.response.code, errMsg: data.error && data.error.message, errStack: data.error && data.error.stack };
				if (!data.fatal) return;
				var type = String(data.type || '').toLowerCase();
				var details = String(data.details || '');
				var netLike = type.indexOf('network') === 0 || /manifest|level/i.test(details);
				if (!recoveryAttempted) {
					recoveryAttempted = true;
					try {
						if (netLike) { hls.stopLoad(); hls.startLoad(); }
						else if (hls.currentLevel > 0) { hls.currentLevel = hls.currentLevel - 1; }
						else { hls.startLoad(); }
						return;
					} catch (eRec) {}
				}
				destroyHls(hls);
				notifyPlayFail('hls_fatal');
			});
			art.on('destroy', function () {
				var i = hlsInstances.indexOf(hls);
				if (i >= 0) hlsInstances.splice(i, 1);
				destroyHls(hls);
			});
		}
	};

	/* ---------- 播放器配置（选项取自远程分享页配置 + ArtPlayer 官方文档） ---------- */

	var artOptions = {
		container: document.getElementById('art-app'),
		id: (pa.id != null ? pa.id : 0) + '-' + (pa.sid != null ? pa.sid : 0) + '-' + (pa.nid != null ? pa.nid : 0),
		url: videoCfg.url,
		type: videoCfg.type,
		customType: customType,
		plugins: artPlugins,

		autoplay: true,
		autoPlayback: true,
		setting: true,
		playbackRate: true,
		aspectRatio: true,
		flip: true,
		playsInline: true,
		fullscreen: true,
		fullscreenWeb: false,
		pip: true,
		miniProgressBar: true,
		autoSize: true,
		airplay: false,
		lang: PLAYER_LANG,

		moreVideoAttr: {
			playsInline: true,
			'webkit-playsinline': true,
			'x-webkit-airplay': 'allow',
			'x5-video-player-type': 'h5'
		}
	};

	if (videoCfg.qualities && videoCfg.qualities.length >= 2) {
		artOptions.quality = videoCfg.qualities;
	}

	var art;
	try {
		art = new Artplayer(artOptions);
	} catch (eInit) {
		notifyPlayFail('error');
		return;
	}
	window.__macArt = art;

	/* ===== 自定义设置项并入 ArtPlayer 原生菜单 ===== */
	(function () {
		var LS = { qmode: 'mac_art_qmode' };
		function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
		function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }

		var state = {
			qmode: lsGet(LS.qmode, 'auto')
		};

		function hls() { return art.hls || null; }
		function levels() { var h = hls(); return (h && h.levels) || []; }

		function qmodeLabel(v) { return v === 'clear' ? '清晰优先' : v === 'smooth' ? '流畅优先' : '自动'; }

		function applyQMode() {
			var h = hls(), ls = levels();
			if (!h || !ls.length) return;
			if (state.qmode === 'auto') { h.currentLevel = -1; }
			else { h.currentLevel = state.qmode === 'clear' ? ls.length - 1 : 0; }
		}

		var ICON_SMART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" height="18"><path d="M4 7h16M4 12h16M4 17h10"/><circle cx="18" cy="17" r="2"/></svg>';

		// 智能清晰度：自动 / 流畅优先 / 清晰优先
		art.setting.update({
			name: 'mac-qmode',
			html: '智能模式',
			icon: ICON_SMART,
			tooltip: qmodeLabel(state.qmode),
			width: 200,
			selector: [
				{ html: '自动', value: 'auto', default: state.qmode === 'auto' },
				{ html: '流畅优先', value: 'smooth', default: state.qmode === 'smooth' },
				{ html: '清晰优先', value: 'clear', default: state.qmode === 'clear' }
			],
			onSelect: function (item) {
				state.qmode = item.value;
				lsSet(LS.qmode, state.qmode);
				applyQMode();
				art.setting.check(item);
				return item.html;
			}
		});

		applyQMode();
	})();

	/* ---------- 父页消息通道 ---------- */

	function seekToPoint(sec) {
		sec = Math.max(0, Number(sec) || 0);
		try {
			if (art.readyState && art.readyState < 1) {
				art.once('video:loadedmetadata', function () { art.currentTime = sec; });
				return;
			}
			art.currentTime = sec;
		} catch (e) {}
	}

	window.addEventListener('message', function (ev) {
		try { if (ev.origin !== location.origin) return; } catch (eMsg) { return; }
		var d = ev.data;
		if (!d || d.source !== MSG_PARENT) return;
		if (d.type === 'failover_init') {
			canplayTimeoutMs = Math.max(5000, parseInt(d.canplayTimeoutMs, 10) || 15000);
			armCanplayTimeout(); return;
		}
		if (d.type === 'progress_seek') { seekToPoint(Math.max(0, Number(d.point) || 0)); return; }
	});

	/* ---------- 进度 / 状态上报 ---------- */

	function postProgress(checkpoint) {
		var ct = Number(art.currentTime) || 0;
		var dur = Number(art.duration);
		if (!isFinite(dur)) dur = 0;
		if (!checkpoint) {
			var now = Date.now();
			if (now - lastProgressPost < 1500) return;
			lastProgressPost = now;
		}
		try {
			parent.postMessage(
				{ source: 'mac-player', type: 'progress', point: ct, duration: dur, checkpoint: checkpoint === true },
				location.origin
			);
		} catch (eProg) {}
	}

	function checkpointPause() {
		var ct = Number(art.currentTime) || 0;
		if (!hasUserPlayed && ct < 1) return;
		var now = Date.now();
		if (now - lastPauseCheckpointAt < 400) return;
		lastPauseCheckpointAt = now;
		postProgress(true);
	}

	/* 播放器事件绑定：首次初始化与语言切换重建后都复用，保证进度上报/通知/倍速一致 */
	function bindPlayerEvents(player) {
		player.on('ready', function () {
			notifyReady();
			armCanplayTimeout();
			var savedSpeed = readSavedSpeed();
			if (savedSpeed !== 1) { try { player.playbackRate = savedSpeed; } catch (e) {} }
			if (videoCfg.qualities) {
				var current = videoCfg.qualities.filter(function (q) { return q.default; })[0];
				if (current) saveQualityName(current.html);
			}
		});

		player.on('video:canplay', notifyPlayOk);
		player.on('video:loadeddata', notifyPlayOk);
		player.on('video:playing', function () {
			hasUserPlayed = true;
			notifyPlayOk();
			try { parent.postMessage({ source: 'mac-player', type: 'playing' }, location.origin); } catch (e) {}
		});

		player.on('video:timeupdate', function () { postProgress(false); });
		player.on('video:pause', checkpointPause);

		player.on('video:ratechange', function () {
			var r = Number(player.playbackRate) || 1;
			if (PLAYBACK_SPEEDS.indexOf(r) !== -1) saveSpeed(r);
		});

		player.on('video:error', function () { notifyPlayFail('error'); });
		player.on('error', function () { notifyPlayFail('error'); });
		player.on('restart', function () { notifyPlayOk(); });

		player.on('destroy', function () {
			hlsInstances.forEach(destroyHls);
			hlsInstances = [];
		});

		bindControlAutoHide(player);
	}

	bindPlayerEvents(art);
})();
</script>
</body>
</html>
