try {
  var obj = JSON.parse($response.body);
  var enc = ($response.headers && ($response.headers["Content-Encoding"] || $response.headers["content-encoding"])) || "none";
  var keep = ["index.html", "chat_list.html", "personal.html"];
  if (obj.result) {
    if (Array.isArray(obj.result.bottom_tabs)) obj.result.bottom_tabs = obj.result.bottom_tabs.filter(function (t) { return keep.indexOf(t.link) >= 0; });
    if (Array.isArray(obj.result.buffer_bottom_tabs)) obj.result.buffer_bottom_tabs = obj.result.buffer_bottom_tabs.filter(function (t) { return keep.indexOf(t.link) >= 0; });
  }
  var headers = {};
  var src = $response.headers || {};
  Object.keys(src).forEach(function (k) {
    var lk = k.toLowerCase();
    if (lk !== "content-encoding" && lk !== "content-length") headers[k] = src[k];
  });
  $notify("PDD diag4", "encoding=" + enc, "tabs=" + (obj.result && obj.result.bottom_tabs ? obj.result.bottom_tabs.map(function (t) { return t.link; }).join(",") : "?"));
  $done({ body: JSON.stringify(obj), headers: headers });
} catch (e) {
  $notify("PDD diag4 fail", "", String(e));
  $done({});
}
