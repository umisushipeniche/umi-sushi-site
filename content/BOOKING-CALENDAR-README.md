# UMI SUSHI — Calendário de funcionamento / 营业日历管理
在 Pages CMS 选择 test-v3（正式上线后才选择 main）→ Calendário de funcionamento。
- closed_weekdays：0=星期日，1=星期一，6=星期六。
- open_dates：特殊营业日（可覆盖每周休息日）；closed_dates：休息日（最高优先）。
- closed_sessions：日期与关闭午餐 lunch / 晚餐 dinner；同日多条合并，两餐都关闭视为整日关闭。旧日期键对象格式兼容。
- regular_hours：常规午餐、晚餐，格式 HH:mm–HH:mm；同一天的时段不能重叠。
- date_details：每个日期最多一条；lunch_hours / dinner_hours 空白继承常规；note_pt / note_en 双语说明。要在周一开放，仍须添加 open_dates；关闭某餐仍用 closed_sessions。关闭优先于时间覆盖。日期格式 YYYY-MM-DD。
- 正常营业保留 site.json 的预约时间列表；显式更改营业区间时按每30分钟生成预约时间，最晚结束前60分钟；这一约定沿用原正常时段的最后预约时间。改时间后需验证预约列表。
- 节日自动标记但不自动开关营业：全国13日、Carnaval、Peniche 市政节日（8月首个周日次日，预计）、其他纪念日；来源：https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2009-34546475-46746675 与 https://irn.justica.gov.pt/Contactos-do-Registo/-Registo-Civil-Predial-Comercial-e-Automovel-de-Peniche 。如官方规则变更需更新代码。
- 每月只更新变化日期，保留已有数据。日期和两餐关闭规则同源，WhatsApp 仍需人工确认。数据无效时日历显示待确认并禁止线上预约。
- 特殊海报独立可选，Aviso especial 设置启用及起止日期；原2026海报在 test-v3 于12月31日结束。
- CMS 保存后实际检查双语日历及预约选择。Google Maps 仍需独立维护。
