/*
 * Suyang VIP Rewrite Script
 */
let body = $response.body;
let obj = JSON.parse(body);

if (obj.data) {
  // 激活VIP状态
  obj.data.is_vip = 1;
  // 修改VIP到期日期
  obj.data.vip_expire_date = "2099-12-31";
  // （可选）修改时间显示，保持一致性
  obj.data.datetime = "2099-12-31 23:59:59";
}

$done({body: JSON.stringify(obj)});
