const response = {
  status: "HTTP/1.1 200 OK",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    ad_code: -41,
    show_type: 0,
    ads: []
  })
};

console.log("虎扑开屏脚本已触发：" + $request.url);
$done(response);