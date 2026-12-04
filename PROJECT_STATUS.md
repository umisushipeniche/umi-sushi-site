# UMI SUSHI PENICHE — 项目交接记录

更新：2026-12-04；本次只更新 test-v3。正式分支 main 基准 e3a94b21c8e9e6158f37f8667b77feaa8bbe4897（未修改）。本次开发基于 test-v3 89d23af69a545195017441f5c7641a800f784636。

## 架构与入口
- 官网：https://umisushipeniche.pt/；GitHub：https://github.com/umisushipeniche/umi-sushi-site
- Cloudflare Workers + 静态 HTML/CSS/JS + JSON；Pages CMS：https://app.pagescms.org/
- main 正式，test-v3 测试；正式更新前先备份、检查差异和实际预览。不要无审查合并全部测试提交。
- index.html 首页；menu.html 堂食菜单；script.js 首页/预约；popup.js 营业公告；src/worker.js 后端。
- content/site.json：127 道菜、16 类、9 张环境相册，127 道菜的过敏原记录已标为 confirmed（并非独立食品安全认证）。assets/dishes/、assets/ambiente/、assets/icons/、assets/popup/。
- PT/EN 双语、黑金视觉、移动端优先；保留圆形官方 Logo、图片构图与预约流程；首页首屏纯文字品牌，不另显示鱼图。
- /takeaway：Worker 302 至 ComPop，环境变量 TAKEAWAY_REDIRECT_URL 可覆盖；未来切换自建点餐仍保留此入口。
- /api/contact：Resend（配置 RESEND_API_KEY / CONTACT_FROM_EMAIL）；/api/event：匿名 Analytics Engine。密钥只放 Cloudflare，不放公开仓库。
- SEO：title、description、canonical、OG、Restaurant/WebSite JSON-LD、robots、sitemap 已有；Search Console 实际收录需另查。

## 2026-12-04 改动
- Pages CMS：补齐菜品过敏原、候选、审核状态/时间、素食、辣度、特色菜单描述字段；启用未管理字段合并保护。更改配方后须由餐厅重新审核，不自动推断过敏原。
- 新增可视化营业日历和节日公告配置。closed_sessions 改为可编辑列表，读取兼容旧对象，保持既有日期/时段；非法配置禁止预约。
- 首页 hero_image 以 CMS 为准，默认保留 assets/umi-home-desktop.webp；Worker 在首页 HTML 返回前同步 preload、img 与首页 OG，浏览器失败时依次回退默认 WebP / 原 PNG。自定义图片建议使用 WebP、无空格英文文件名。仅首页 GET 进入 Worker，需观察额外调用与性能；菜单 OG 保持原配置。
- 公告仍按 test-v3 点击页脚 Horário 展开，不恢复自动弹窗。
- 本次不改正式分支、不提交真实预约、不启用数据库或新的客户资料采集。预约 V2 见 docs/reservation-v2.md 和 docs/reservation-v2-schema.sql。

## 测试 / 发布清单
1. 在 Pages CMS 选择 test-v3，刷新配置；保存一个测试字段后确认所有菜品、图片、过敏原数组、审核状态不被删除。不要用真实菜品做错误过敏原测试。
2. 检查 12/7、12/9、12/24 午晚餐、12/25 和 12/28，关闭优先；空列表必须保持 []。
3. 测试 /assets 与 assets 路径、替换 WebP 后首页 preload 和 img 一致、图片 404 回退；检查 iPhone/Android/桌面与 LCP。
4. 检查 Horário 公告、日期与两种语言，现有外卖、联系、预约及 SEO 无回归。
5. 完成实际预览及 CMS 保存验证后备份 main，再选择性发布。当前未核实云端部署或 CMS 保存往返。

## 后续
- 【暂缓 / 用户已确认】独立预约系统 V2：后期再开发。保留现有 WhatsApp 人工确认流程及已有技术方案、SQL 草案；不启用 D1、不开发新预约后台，直到用户确认实际经营流程、员工配合方式及收益。容量、桌型、翻台时间、通知、数据保留均待研究。
- 【新增需求 / 后期研究】UMI 客户关系管理（CRM）及客户运营：更好地收集客户信息，并用于复购、会员、优惠活动、客户分析和沟通。具体功能、工具选型、开发时间待确认；优先减少员工重复录入。建议研究自愿扫码登记、客户自主订阅、去重与授权记录、分群及活动效果统计；区分预约/订单必要数据与营销许可，不默认将现有客户联系方式加入营销名单。客户资料仅存私有受控系统，禁止放入公开 GitHub、Pages CMS 或匿名统计；提供撤回订阅、删除及访问权限控制。此项仅记录需求和建议，不启用采集或营销发送。
- 当前优先完善官网、CMS、手机体验、性能及 SEO，验证测试分支后再考虑正式发布。
- 后续每次开发记录日期、分支、commit、改变、测试、上线状态与回滚点。不要在公开仓库提交客户资料、密钥或敏感运营数据。

## 2026-12-04 品牌视觉调整（用户确认）
- test-v3 首页 Hero 从 HTML 移除独立鱼 SVG，桌面和移动端均不显示；保留语义 H1、UMI/SUSHI/PENICHE 和照片、按钮及原移动端字号。
- 页头、页脚保留圆形官方 Logo；旁边品牌文字 UMI 大、SUSHI 小，桌面/移动端同步。页头原本只有圆形 Logo，此次新增文字并调整导航网格宽度。
- 刷新样式缓存版本 umi-brand-no-fish-20261204。仅修改 index.html、styles.css 和交接记录；待实际预览核对各屏幕宽度，main 不改。

- 2026-12-04：按用户参考图恢复桌面 TAKEAWAY 左侧金色竖分隔线、细金色圆角边框及购物袋图标。保留现有浅色导航背景及深色文字；仅 601px 及以上生效，手机版不变。CSS 缓存版本已更新，实际预览待核对。

- 2026-12-04：优化手机展开导航（≤600px）：统一左对齐、保留44px触控高度、压缩上下留白，TAKEAWAY 增加横向分隔线、购物袋图标及金色细边框。短屏支持菜单内部纵向滚动，键盘焦点可见。电脑版及菜单行为不变；实际设备显示待确认。

- 2026-12-04：再次优化页头和页脚品牌组合。取消此前两处不一致的字号、字重和图文比例；桌面统一圆标50px/UMI 30px，窄屏44px/26px，手机40px/25px；SUSHI 为 UMI 的43%，缩小行距与字距，统一字体、垂直居中、紧凑间距。页头深棕字、页脚柔金字。修复页头链接仍为旧单图标宽度的问题。保留正式 Logo 原图、Hero 文字、导航（含 Takeaway）及页脚其他内容。仅 test-v3，实际显示待核对。

- 2026-12-04：用户反馈统一品牌组合仍不理想，进一步改为精致横向签名字标：适当缩小圆形 Logo、提高 UMI 与圆标的相对比例，UMI 使用中等字重的 Cormorant Garamond，SUSHI 改为小号 DM Sans 并保持适度字距，整体高度与圆标对齐；上下使用同一比例，手机同步。保留官网原 Logo、页头浅色及页脚柔金色、Hero 和所有功能。仅 test-v3。实际渲染待用户核对（浏览器连接不可用）。

## 2027-01-01 正式上线准备（用户确认，2026-12-04）
- V3 仅在 test-v3 准备，2027-01-01 才可在用户确认后合并 main；不得提前发布或安排自动发布。发布前检查 main 最新改动、备份及预览。
- 2027 新餐价已按用户授权更新 test-v3 的 content/site.json：工作日午餐成人 17.95 / 儿童 9.95 欧元；工作日晚餐成人 22.95 / 儿童 12.95 欧元；周末午晚餐成人 22.95 / 儿童 12.95 欧元。儿童优惠身高 110–130 cm（用户更正确认），饮料及甜品不含，双语说明保留。main 保留 2026 年餐价。
- 已讨论确认的动态营业日历暂不制作：页脚 Horário 添加明确日历按钮，默认当前月，月份与年份切换、每日详情、PT-PT / EN、Europe/Lisbon、周一为首日，葡萄牙全国节假日及 Peniche 市政节日与经营相关纪念日；节假日不自动改变营业状态。常规营业规则与 CMS 特殊日期覆盖、现有 WhatsApp 预约规则统一；每月维护，保留可选活动海报。实际特殊营业日期尚待确认。待全部讨论完成后统一开发。
- 版权年份现有 JS 自动更新，发布前检查葡萄牙本地时区。独立预约系统仍暂缓，CRM 后期研究。
