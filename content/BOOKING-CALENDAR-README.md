# UMI SUSHI — 预约日期管理

优先在 Pages CMS 中选择对应分支的 Calendário de reservas；也可直接编辑本文件同目录的 booking-calendar.json。

```json
{
  "closed_weekdays": [1],
  "open_dates": [],
  "closed_dates": [],
  "closed_sessions": [{"date":"2026-12-24","sessions":["dinner"]}]
}
```

- closed_weekdays：0=星期日，1=星期一，6=星期六。
- open_dates：特殊营业日；closed_dates：休息日（优先于开放日期）。
- closed_sessions：日期与关闭午餐 lunch / 晚餐 dinner 的列表；同日多条合并。旧日期键对象格式仍兼容。
- 日期格式 YYYY-MM-DD。保留四个数组字段（无数据使用 []），无效配置禁止预约。
- 目前仅控制可预约营业时段；仍通过 WhatsApp 发申请，必须人工确认。
- 公告、Google Maps 和常规营业文案需另行更新。新 CMS 编辑后请验证日期及手机端。

测试分支：https://github.com/umisushipeniche/umi-sushi-site/edit/test-v3/content/booking-calendar.json
正式分支仍使用原格式，直到正式同步。
