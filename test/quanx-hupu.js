// 虎扑去广告 (Quantumult X)
// goblin 开屏广告接口本地返回无广告数据; 其余接口按 URL 清理响应中的广告字段。
// 任何错误都透传 ($done({}))。
(function () {
  var url = $request.url || "";
  var GOBLIN_BODY = '{"ad_code":-41,"show_type":0,"ads":[]}';

  // goblin interfaceAd/getOther: 本地返回无广告数据 (script-analyze-echo-response)
  if (/^https?:\/\/goblin\.hupu\.com\/\d+\/[\d.]+\/interfaceAd\/getOther/.test(url)) {
    $done({ body: GOBLIN_BODY });
    return;
  }

  try {
    if (typeof $response === "undefined" || !$response || !$response.body) {
      $done({});
      return;
    }
    var obj = JSON.parse($response.body);
    if (!obj || typeof obj !== "object") {
      $done({});
      return;
    }
    var matched = true;

    if (/\/bplapi\/user\/v1\/more/.test(url)) {
      // 个人页: 删除邀请与会员信息
      if (obj.result && typeof obj.result === "object") {
        delete obj.result.inviteInfo;
        delete obj.result.vipInfo;
      }
    } else if (/\/buffer\/hotList/.test(url)) {
      // 热榜: 清空顶部横幅
      if (obj.result && typeof obj.result === "object") {
        obj.result.topBanner = [];
      }
    } else if (/\/bbsallapi\/topics\/topicSquareDetail/.test(url)) {
      // 话题广场: 过滤 cate_id 为 -99 的条目
      if (obj.data && Array.isArray(obj.data.list)) {
        obj.data.list = obj.data.list.filter(function (x) {
          return !x || x.cate_id !== -99;
        });
      }
    } else if (/\/bbsallapi\/lego\/data/.test(url)) {
      // 首页乐高卡片: 过滤 multiIcon 卡片
      if (obj.data && Array.isArray(obj.data.cards)) {
        obj.data.cards = obj.data.cards.filter(function (x) {
          return !x || x.code !== "multiIcon";
        });
      }
    } else if (/\/bplbffapi\/device\/v1\/nav\/content/.test(url)) {
      // 导航内容: 过滤 order 为 5 的组件
      if (obj.result && Array.isArray(obj.result.components)) {
        obj.result.components = obj.result.components.filter(function (x) {
          return !x || x.order !== 5;
        });
      }
    } else if (/\/bbsallapi\/tab\/cardModule/.test(url)) {
      // Tab 卡片模块: 清空 data
      obj.data = {};
    } else if (/^https:\/\/bbs\.mobileapi\.hupu\.com\/\d\/\d\.\d\.\d+\/topics\/\d/.test(url)) {
      // 话题详情: 清空话题资源位
      if (obj.data && typeof obj.data === "object") {
        obj.data.topicResources = [];
      }
    } else {
      matched = false;
    }

    if (matched) {
      $done({ body: JSON.stringify(obj) });
    } else {
      $done({});
    }
  } catch (e) {
    $done({});
  }
})();
