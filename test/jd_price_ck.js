// 京东比价 - 慢慢买 ck 抓取（Egern 原生 ctx 版）
// 挂载：http_request ^https://apapia-sqk-weblogic\.manmanbuy\.com/baoliao/center/menu$
// 用法：启用模块后打开慢慢买APP，点，收到「获取ck成功」通知即可

export default async function (ctx) {
const body = await ctx.request.text();
if (body && body.indexOf("c_mmbDevId")!== -1) {
ctx.storage.set("manmanbuy_val", body);
ctx.notify({ title: "京东比价", body: "获取慢慢买ck成功🎉"});
}
if (body) return { body};
}
