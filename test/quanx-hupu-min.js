var url = $request.url || "";
if (/interfaceAd\/getOther/.test(url)) {
  $done({
    status: "HTTP/1.1 200 OK",
    headers: { "Content-Type": "application/json" },
    body: '{"ad_code":-41,"show_type":0,"ads":[]}'
  });
} else {
  $done({});
}
