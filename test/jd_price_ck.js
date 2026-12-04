// 京东比价

export default async function (ctx) {
  const body = await ctx.request.text();
  if (body && body.indexOf("c_mmbDevId") !== -1) {
    if (ctx.storage.get("manmanbuy_val") !== body) {
      ctx.storage.set("manmanbuy_val", body);
      ctx.notify({ title: "京东比价", body: "获取慢慢买ck成功🎉" });
    }
  }
  if (body) return { body };
}
