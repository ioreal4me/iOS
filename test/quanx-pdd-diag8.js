function count(s, sub) { return s.split(sub).length - 1; }
function dump(v) {
  if (v === undefined) return "undefined";
  var s = typeof v === "string" ? v : JSON.stringify(v);
  return (typeof v) + ": " + String(s).slice(0, 700);
}
try {
  var body = $response.body || "";
  var obj = JSON.parse(body);
  var r = obj.result || {};
  $notify("PDD diag8 counts", "", "live=" + count(body, "pdd_live_tab_list") + " attendance=" + count(body, "attendance.html") + " classification=" + count(body, "classification.html") + " chat=" + count(body, "chat_list.html"));
  $notify("PDD diag8 bottom_skin", "", dump(r.bottom_skin));
  $notify("PDD diag8 selected_bottom_skin", "", dump(r.selected_bottom_skin));
  $notify("PDD diag8 template_ext", "", dump(r.template_ext));
} catch (e) {
  $notify("PDD diag8 fail", "", String(e));
}
$done({});
