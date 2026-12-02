try {
  var obj = JSON.parse($response.body);
  var info = [];
  info.push("top:" + Object.keys(obj).join(","));
  if (obj.result) info.push("result:" + Object.keys(obj.result).join(","));
  var tabs = obj.result && obj.result.bottom_tabs;
  if (tabs) info.push("tabs前:" + tabs.map(function (t) { return t.link; }).join(","));
  if (obj.result) {
    if (obj.result.dy_module) delete obj.result.dy_module.irregular_banner_dy;
    delete obj.result.icon_set;
    delete obj.result.search_bar_hot_query;
    var keep = ["index.html", "chat_list.html", "personal.html"];
    if (Array.isArray(obj.result.bottom_tabs)) obj.result.bottom_tabs = obj.result.bottom_tabs.filter(function (t) { return keep.indexOf(t.link) >= 0; });
    if (Array.isArray(obj.result.buffer_bottom_tabs)) obj.result.buffer_bottom_tabs = obj.result.buffer_bottom_tabs.filter(function (t) { return keep.indexOf(t.link) >= 0; });
    if (Array.isArray(obj.result.all_top_opts)) obj.result.all_top_opts.forEach(function (o) { delete o.selected_image; delete o.image; delete o.height; delete o.width; });
  }
  if (tabs) info.push("tabs后:" + (obj.result.bottom_tabs || []).map(function (t) { return t.link; }).join(","));
  $notify("PDD诊断", $request.url.split("?")[0], info.join(" | ").slice(0, 800));
  $done({ body: JSON.stringify(obj) });
} catch (e) {
  $notify("PDD诊断失败", $request.url.split("?")[0], String(e).slice(0, 200));
  $done({ body: $response.body });
}
