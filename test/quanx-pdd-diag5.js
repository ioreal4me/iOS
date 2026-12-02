try {
  var u = $request.url.split("?")[0].replace("https://api.pinduoduo.com", "");
  $notify("PDD watch", "", u);
} catch (e) {}
$done({});
