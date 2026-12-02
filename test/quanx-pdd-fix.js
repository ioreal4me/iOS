function delPath(o, path) {
  var cur = o;
  for (var i = 0; i < path.length - 1; i++) {
    if (cur == null || typeof cur !== "object") return;
    cur = cur[path[i]];
  }
  if (cur != null && typeof cur === "object") delete cur[path[path.length - 1]];
}

try {
  var url = $request.url;
  var obj = JSON.parse($response.body);

  if (url.indexOf("/api/alexa/homepage/hub") >= 0) {
    delPath(obj, ["result", "dy_module", "irregular_banner_dy"]);
    delPath(obj, ["result", "icon_set"]);
    delPath(obj, ["result", "search_bar_hot_query"]);
    var keep = ["index.html", "chat_list.html", "personal.html"];
    if (obj.result && Array.isArray(obj.result.bottom_tabs)) obj.result.bottom_tabs = obj.result.bottom_tabs.filter(function (t) { return keep.indexOf(t.link) >= 0; });
    if (obj.result && Array.isArray(obj.result.buffer_bottom_tabs)) obj.result.buffer_bottom_tabs = obj.result.buffer_bottom_tabs.filter(function (t) { return keep.indexOf(t.link) >= 0; });
    if (obj.result && Array.isArray(obj.result.all_top_opts)) obj.result.all_top_opts.forEach(function (o) { delete o.selected_image; delete o.image; delete o.height; delete o.width; });
  } else if (url.indexOf("/api/philo/personal/hub?") >= 0) {
    delPath(obj, ["monthly_card_entrance"]);
    delPath(obj, ["personal_center_style_v2_vo"]);
    delPath(obj, ["icon_set", "icons"]);
    delPath(obj, ["icon_set", "top_personal_icons"]);
  } else if (url.indexOf("/api/oak/integration/render?") >= 0) {
    delPath(obj, ["bottom_section_list"]);
    delPath(obj, ["ui", "bottom_section"]);
    delPath(obj, ["ui", "live_section", "float_info"]);
  } else if (url.indexOf("/api/caterham/v3/query/order_detail_group?") >= 0) {
    delPath(obj, ["data", "goods_list"]);
  } else if (url.indexOf("/api/aristotle/order_list_v4?") >= 0) {
    if (Array.isArray(obj.orders)) obj.orders.forEach(function (o) {
      if (o && Array.isArray(o.order_buttons)) o.order_buttons.forEach(function (b) { if (b) delete b.order_growth_tip; });
    });
  } else if (url.indexOf("/order/") >= 0) {
    delPath(obj, ["marketing_banner_vo"]);
    delPath(obj, ["shipping", "banner_above_recommend"]);
  } else if (/\/search\?/.test(url)) {
    delPath(obj, ["expansion"]);
  }

  var headers = {};
  var src = $response.headers || {};
  Object.keys(src).forEach(function (k) {
    var lk = k.toLowerCase();
    if (lk !== "content-encoding" && lk !== "content-length") headers[k] = src[k];
  });
  $done({ body: JSON.stringify(obj), headers: headers });
} catch (e) {
  $done({});
}
