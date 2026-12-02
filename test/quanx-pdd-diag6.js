try {
  var url = $request.url;
  var body = $response.body || "";
  if (url.indexOf("/api/alexa/homepage/hub") >= 0) {
    var links = [];
    var m;
    var re = /"link"\s*:\s*"([^"]+)"/g;
    while ((m = re.exec(body)) && links.length < 10) links.push(m[1]);
    $notify("PDD diag6 hub", "len=" + body.length, links.join(","));
  } else if (url.indexOf("/api/polemon/") >= 0) {
    $notify("PDD diag6 polemon", "len=" + body.length, "bottom_tabs:" + (body.indexOf("bottom_tabs") >= 0) + " index.html:" + (body.indexOf("index.html") >= 0) + " personal.html:" + (body.indexOf("personal.html") >= 0));
  }
} catch (e) {
  $notify("PDD diag6 fail", "", String(e));
}
$done({});
