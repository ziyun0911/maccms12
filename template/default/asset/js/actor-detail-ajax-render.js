/* 演员详情页 CSR 渲染 v20261210a
 * 改动：相关作品改为「一次请求全部作品 + 前端按一级分类分组」，
 *       补齐 动漫(4)、体育(5) 两个此前完全不显示的板块；
 *       参演角色无数据时自动隐藏对应 tab，避免出现空白页签。
 */
(function (c, i) {
    "use strict";

    /* 参与展示的一级分类：电影 1 / 电视剧 2 / 综艺 3 / 动漫 4 / 体育 5 / 伦理 6 / 午夜 7 */
    var WORKS_TYPES = [1, 2, 3, 4, 5, 6, 7];

    var GROUPS = [
        { t: 1, ul: 'vod_actor1', tit: 'vod_tit1', lang: 'string_actor_dy', name: '电影' },
        { t: 2, ul: 'vod_actor2', tit: 'vod_tit2', lang: 'string_actor_dsj', name: '电视剧' },
        { t: 3, ul: 'vod_actor3', tit: 'vod_tit3', lang: 'string_actor_zongyi', name: '综艺' },
        { t: 4, ul: 'vod_actor4', tit: 'vod_tit4', lang: '', name: '动漫' },
        { t: 5, ul: 'vod_actor5', tit: 'vod_tit5', lang: '', name: '体育' },
        { t: 6, ul: 'vod_actor6', tit: 'vod_tit6', lang: '', name: '伦理' },
        { t: 7, ul: 'vod_actor7', tit: 'vod_tit7', lang: '', name: '午夜' }
    ];

    function base() {
        return (c.maccms && maccms.path ? String(maccms.path) : "").replace(/\/+$/, "");
    }

    function api(path) {
        var b = base();
        return (b ? b + "/" : "/") + "api.php/" + String(path).replace(/^\/+/, "");
    }

    function esc(s) {
        return String(s == null ? "" : s)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function coverSubOn() {
        var h = c.MacHomeCardRender;
        return h && typeof h.coverSubOn == "function" ? h.coverSubOn() : !(c.maccms && c.maccms.coverSubTitle === !1);
    }

    function picUrl(u) {
        if (c.MacCatalogMedia && typeof c.MacCatalogMedia.normalizePicUrl == "function") {
            return c.MacCatalogMedia.normalizePicUrl(u);
        }
        if (!u) return "";
        var t = String(u).trim();
        if (/^https?:\/\//i.test(t) || t.substr(0, 2) === "//") return t;
        var b = base();
        if (!b) return t;
        return t.charAt(0) === "/" ? b + t : b + "/" + t;
    }

    function unfilled() {
        return '<span data-lang="unfilled">未填写</span>';
    }

    function field(v) {
        var t = v != null && v !== "" ? String(v).trim() : "";
        return t ? esc(t) : unfilled();
    }

    /* 代表作：优先用接口给的 actor_works_items（带站内链接与命中标记） */
    function worksCell(a) {
        var items = a && a.actor_works_items, out = [], k, o, name, link, matched;
        if (items && items.length) {
            for (k = 0; k < items.length; k++) {
                o = items[k] || {};
                name = String(o.name || "").trim();
                if (!name) continue;
                link = String(o.link || "").trim();
                matched = Number(o.matched) === 1;
                out.push(link
                    ? '<a class="actor-works-link' + (matched ? " is-vod" : " is-search") + '" href="' + esc(link) + '" title="' +
                      esc(matched ? name + " - 查看影片详情" : name + " - 在片库中搜索") + '">' + esc(name) + "</a>"
                    : esc(name));
            }
        }
        if (!out.length) {
            var raw = String((a && a.actor_works) || "").trim();
            if (!raw) return unfilled();
            var parts = raw.split(/[《》【】\[\]<>]+/).map(function (x) { return String(x || "").trim(); }).filter(Boolean);
            return esc(parts.length ? parts.join(",") : raw);
        }
        return out.join('<span class="actor-works-sep">,</span>');
    }

    function stripTags(s) {
        return String(s || "").replace(/<[^>]*>/g, "").trim();
    }

    function paintLazy(root) {
        if (!root || !root.querySelectorAll) return;
        var nodes = root.querySelectorAll(".vodlist_thumb.lazyload[data-original],.ranklist_thumb.lazyload[data-original]"), k;
        for (k = 0; k < nodes.length; k++) {
            var n = nodes[k];
            if (n.getAttribute("data-mac-bg-done") === "1") continue;
            var u = String(n.getAttribute("data-original") || "").trim();
            if (!u) continue;
            n.setAttribute("data-mac-bg-done", "1");
            n.style.backgroundImage = 'url("' + u.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '")';
            n.style.backgroundSize = "cover";
            n.style.backgroundPosition = "center";
            n.classList.add("lazyloaded");
        }
    }

    function afterRender(root) {
        paintLazy(root);
        if (c.MacCatalogMedia && typeof c.MacCatalogMedia.triggerLazyload == "function") {
            c.MacCatalogMedia.triggerLazyload(root);
        }
    }

    /* 影片列表（相关作品） */
    function renderVodList(ul, rows) {
        if (!ul) return;
        if (!rows || !rows.length) { ul.innerHTML = ""; return; }
        var sub = coverSubOn(), html = "", n;
        for (n = 0; n < rows.length; n++) {
            var v = rows[n] || {}, link = v.vod_link || "#", pic = picUrl(v.vod_pic || "");
            html += '<li class="vodlist_item num_' + (n + 1) + '">' +
                '<a class="vodlist_thumb lazyload" href="' + esc(link) + '" data-original="' + esc(pic) + '">' +
                '<span class="play hidden_xs"></span></a>' +
                '<div class="vodlist_titbox"><p class="vodlist_title"><a href="' + esc(link) + '">' + esc(v.vod_name || "") + "</a></p>" +
                (sub ? '<p class="vodlist_sub">' + esc(v.vod_remarks || v.vod_sub || "") + "</p>" : "") +
                "</div></li>";
        }
        ul.innerHTML = html;
        afterRender(ul);
    }

    /* 角色简介摘录 */
    function roleBlurb(r) {
        var t = (r.role_remarks || "").toString().trim();
        if (t) return t;
        var txt = stripTags(r.role_content || "");
        if (!txt) return "";
        return txt.length > 220 ? txt.substring(0, 220) + "…" : txt;
    }

    function renderRoleList(ul, rows, actor) {
        if (!ul) return;
        if (!rows || !rows.length) { ul.innerHTML = ""; return; }
        var nm = esc(actor || ""), html = "", n;
        for (n = 0; n < rows.length; n++) {
            var r = rows[n] || {}, link = r.role_link || "#", pic = picUrl(r.role_pic || ""),
                vodName = (r.vod_name || "").toString().trim(), blurb = roleBlurb(r);
            html += '<li class="ranklist_item"><a href="' + esc(link) + '" title="' + esc(vodName || r.role_name || "") + '">' +
                '<div class="ranklist_img"><div class="ranklist_thumb lazyload" data-original="' + esc(pic) + '"></div></div>' +
                '<div class="ranklist_txt"><div class="pannel_head clearfix">' +
                '<span class="vod_tname text_muted pull_right"><span data-lang="string_actor_yy">演员：</span> ' + nm + "</span>" +
                '<h4 class="title">' + esc(r.role_name || "") + "</h4></div>" +
                '<p class="vodlist_sub"><span data-lang="string_actor_jj">简介：</span> ' + (blurb ? esc(blurb) : unfilled()) + "</p>" +
                '<p><span class="vodlist_sub"><span data-lang="string_actor_pm">片名：</span>《' + (vodName ? esc(vodName) : unfilled()) + "》</span></p>" +
                "</div></a></li>";
        }
        ul.innerHTML = html;
        afterRender(ul);
    }

    function getJSON(url) {
        return fetch(url, { credentials: "same-origin" }).then(function (r) { return r.json(); });
    }

    function rowsOf(res) {
        return res && Number(res.code) === 1 && res.info && res.info.rows ? res.info.rows : [];
    }

    /* 板块容器：前三个来自模板，动漫/体育 按需动态补 */
    function ensureGroup(g) {
        var ul = i.getElementById(g.ul);
        if (ul) return { ul: ul, tit: i.querySelector("." + g.tit) };
        var anchor = i.getElementById("vod_actor3");
        if (!anchor) return null;
        var box = anchor.parentNode;
        var h3 = i.createElement("h3");
        h3.className = g.tit;
        if (g.lang) h3.setAttribute("data-lang", g.lang);
        h3.textContent = g.name;
        ul = i.createElement("ul");
        ul.id = g.ul;
        ul.className = anchor.className;
        box.appendChild(h3);
        box.appendChild(ul);
        return { ul: ul, tit: h3 };
    }

    function toggleTitle(tit, hasData) {
        if (tit) tit.style.display = hasData ? "" : "none";
    }

    /* 相关作品：一次拉全部，再按一级分类分发 */
    function loadWorks(name) {
        var q = encodeURIComponent(name);
        getJSON(api("vod/get_list") + "?vod_actor=" + q + "&offset=0&limit=200").then(function (res) {
            var rows = rowsOf(res), bucketed = {}, k;
            for (k = 0; k < rows.length; k++) {
                var r = rows[k] || {},
                    t1 = Number(r.type_id_1 || 0),
                    t = Number(r.type_id || 0);
                if (WORKS_TYPES.indexOf(t1) < 0) t1 = WORKS_TYPES.indexOf(t) >= 0 ? t : 0;
                if (WORKS_TYPES.indexOf(t1) < 0) continue;
                (bucketed[t1] = bucketed[t1] || []).push(r);
            }
            var shown = 0;
            for (k = 0; k < GROUPS.length; k++) {
                var g = GROUPS[k], list = bucketed[g.t] || [];
                if (!list.length) {
                    var exist = i.getElementById(g.ul);
                    if (exist) renderVodList(exist, []);
                    var et = i.querySelector("." + g.tit);
                    if (et) toggleTitle(et, false);
                    continue;
                }
                var box = ensureGroup(g);
                if (!box) continue;
                renderVodList(box.ul, list);
                toggleTitle(box.tit, true);
                shown += list.length;
            }
            if (!shown) {
                var host = i.getElementById("vod_actor1");
                if (host && host.parentNode && !host.parentNode.querySelector(".actor-works-empty")) {
                    var tip = i.createElement("p");
                    tip.className = "actor-works-empty text_muted";
                    tip.style.cssText = "padding:.5rem 1rem;";
                    tip.textContent = "暂无相关作品收录";
                    host.parentNode.appendChild(tip);
                }
            }
        }).catch(function () { });
    }

    /* 参演角色：无数据时连页签一起藏掉 */
    function loadRoles(name, actor) {
        var q = encodeURIComponent(name);
        getJSON(api("role/get_list") + "?actor=" + q + "&offset=0&limit=120&orderby=time").then(function (res) {
            var rows = rowsOf(res), ul = i.getElementById("actor-role-list");
            renderRoleList(ul, rows, actor);
            if (!rows.length) {
                var label = i.querySelector('label[for="tab3"]'),
                    tab = label ? label.closest("li") : null;
                if (tab) tab.style.display = "none";
            }
        }).catch(function () { });
    }

    function renderHead(a) {
        var name = a.actor_name || "";
        if (c.maccms && maccms.site_name) i.title = name + " - " + maccms.site_name;

        var mb = i.querySelector(".mb-title");
        if (mb) mb.textContent = name;

        var thumb = i.querySelector(".js-actor-hero-thumb");
        if (thumb) {
            thumb.setAttribute("title", name);
            var pic = picUrl(a.actor_pic || "");
            thumb.style.background = pic ? "url(" + pic + ") no-repeat" : "";
            thumb.style.backgroundSize = "cover";
            thumb.setAttribute("data-original", pic);
        }

        var ti = i.querySelector(".js-actor-title");
        if (ti) ti.textContent = name;

        var digg = i.querySelector(".js-actor-digg");
        if (digg) {
            digg.setAttribute("data-id", String(a.actor_id || ""));
            digg.setAttribute("title", "喜欢" + name);
        }
        var diggNum = i.querySelector(".js-actor-digg-num");
        if (diggNum) diggNum.textContent = String(a.actor_up != null ? a.actor_up : "0");

        var birth = i.querySelector(".js-actor-hero-birth");
        if (birth) {
            birth.innerHTML =
                '<span class="text_muted hidden_xs"><span data-lang="string_actor_csd">出生地：</span></span>' +
                field(a.actor_birtharea) +
                '<span class="split_line"></span>' +
                '<span class="text_muted hidden_xs"><span data-lang="string_actor_sr">生日：</span></span>' +
                field(a.actor_birthday);
        }

        var blurb = i.querySelector(".js-actor-hero-blurb");
        if (blurb) {
            var bj = stripTags(a.actor_blurb || "");
            blurb.innerHTML = '<span class="left text_muted"><span data-lang="string_actor_jj">简介：</span></span>' +
                (bj ? esc(bj) : unfilled());
        }

        var fields = i.querySelector(".js-actor-profile-fields");
        if (fields) {
            fields.innerHTML =
                '<li><span class="sTit" data-lang="string_actor_zwm">中文名：</span>' + field(a.actor_name) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_biem">别名：</span>' + field(a.actor_alias) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_xb">性别：</span>' + field(a.actor_sex) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_sg">身高：</span>' + field(a.actor_height) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_tz">体重：</span>' + field(a.actor_weight) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_dq">地区：</span>' + field(a.actor_area) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_xz">星座：</span>' + field(a.actor_starsign) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_xx">血型：</span>' + field(a.actor_blood) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_sr">生日：</span>' + field(a.actor_birthday) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_csd">出生地：</span>' + field(a.actor_birtharea) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_zy">职业：</span>' + field(a.actor_remarks) + "</li>" +
                '<li><span class="sTit" data-lang="string_actor_byyx">毕业院校：</span>' + field(a.actor_school) + "</li>" +
                '<li class="all"><span class="sTit" data-lang="string_actor_dbzp">代表作品：</span>' + worksCell(a) + "</li>";
        }

        var rich = i.getElementById("js-actor-rich-content");
        if (rich) rich.innerHTML = String(a.actor_content == null ? "" : a.actor_content) || unfilled();
    }

    function showError(msg) {
        var box = i.querySelector(".js-actor-load-error");
        if (box) { box.textContent = msg; box.style.display = ""; }
    }

    function init() {
        var body = i.body;
        if (!body || !body.classList.contains("actor-detail-csr-body")) return;
        var id = parseInt(body.getAttribute("data-detail-id"), 10) || 0;
        if (id <= 0) return;
        getJSON(api("actor/get_detail") + "?actor_id=" + id).then(function (res) {
            if (!res || Number(res.code) !== 1 || !res.info) {
                showError("明星不存在或已下架");
                return;
            }
            var info = res.info;
            renderHead(info);
            var name = (info.actor_name || "").toString().trim();
            if (!name) return;
            loadWorks(name);
            loadRoles(name, name);
        }).catch(function () {
            showError("加载失败，请稍后重试");
        });
    }

    if (i.readyState === "loading") i.addEventListener("DOMContentLoaded", init);
    else init();
})(window, document);