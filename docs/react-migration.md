# WVP React 技术栈迁移说明

本次提交先完成可运行的 Next.js 16 / React 19 / Mantine 8 / Zustand 5 基础工程，后续按业务模块逐页迁移 Vue 单文件组件。

## 技术栈替换

- `next@16.0.1` + `react@19.2.0` + `react-dom@19.2.0` 替代 Vue CLI / Vue 2 / vue-router。
- `@mantine/core`、`@mantine/form`、`@mantine/hooks` 替代 Element UI 表单、弹窗、布局与反馈组件。
- `zustand` 替代 Vuex，当前先迁移 token / 用户名等会话状态。
- `fetch` 封装替代 axios 拦截器，继续保留 Bearer token、401/token 错误清理和登录跳转逻辑。
- `echarts@6`、`echarts-for-react`、`react-bmapgl`、播放器静态资源用于后续图表、地图和视频播放组件迁移。

## 产品逻辑保持不变的执行方式

1. 以 `src/router/index.js` 的菜单结构作为 React 导航源，逐个把 Vue 页面迁移到同名 React 业务模块。
2. 以 `src/api/*` 的接口路径和参数为契约，先迁移请求层，再迁移页面状态与表单逻辑。
3. 以 `public/static/js`、`public/static/images`、`public/static/css` 的播放器/地图资源为兼容资源，避免播放器能力变化。
4. 每个页面迁移时保持原筛选条件、表格列、弹窗字段、按钮权限、跳转路径和异常提示语义。

## 后续迁移顺序建议

1. 登录、权限与用户状态。
2. 控制台图表和媒体节点状态接口。
3. 通道列表、设备接入、推流/拉流代理等高频列表页。
4. 播放器、云台、录像回放、电子地图等交互复杂模块。
5. 运维日志、用户/角色/API Key 等系统管理模块。
