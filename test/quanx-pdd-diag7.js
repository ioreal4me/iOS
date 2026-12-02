function findTabs(o, path, out, depth) {
  if (!o || typeof o !== "object" || depth > 7 || out.length >= 6) return;
  if (Array.isArray(o)) {
    var links = [];
    for (var i = 0; i < o.length; i++) {
      var x = o[i];
      if (x && typeof x === "object" && typeof x.link === "string" && x.link.indexOf(".html") >= 0) links.push(x.link);
    }
    if (links.length >= 2) out.push(path + " => " + links.join(","));
    for (var j = 0; j < o.length; j++) findTabs(o[j], path + "[" + j + "]", out, depth + 1);
  } else {
    var keys = Object.keys(o);
    for (var k = 0; k < keys.length; k++) findTabs(o[keys[k]], path + "." + keys[k], out, depth + 1);
  }
}

try {
  var url = $request.url;
  var name = url.indexOf("/api/alexa/cells/hub") >= 0 ? "cells" : "hub";
  var obj = JSON.parse($response.body);
  var out = [];
  findTabs(obj, name, out, 0);
  if (out.length === 0) out.push("no tab-like arrays");
  out.forEach(function (s, i) { $notify("PDD diag7 " + name + " " + i, "", s); });
} catch (e) {
  $notify("PDD diag7 fail", "", String(e));
}
$done({});
