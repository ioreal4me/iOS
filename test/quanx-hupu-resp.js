(function () {
  try {
    var url = $request.url || "";
    if (!/\/interfaceAd\/getOther\//.test(url)) return $done({});
    if (typeof $response.body !== "string") return $done({});
    var data = JSON.parse($response.body);
    if (!data || typeof data !== "object" || Array.isArray(data)) return $done({});
    if (!Array.isArray(data.ads) || data.ads.length === 0) return $done({});
    data.ad_code = -41;
    data.show_type = 0;
    data.ads = [];
    return $done({ body: JSON.stringify(data) });
  } catch (e) { return $done({}); }
})();
