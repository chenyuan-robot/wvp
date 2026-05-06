// 全局运行时配置
// 此文件在构建时会被复制到 dist/static/js/ 目录
// 在 Docker 容器启动时，docker-entrypoint.sh 会修改此文件中的配置值
// 优先级：window.baseUrl > process.env.BASE_API > window.location.origin

window.baseUrl = "" // 基础 API 地址，例如：http://192.168.1.100:6050

// API 配置
window.apiConfig = {
  // API 基础路径，默认为空（使用 baseUrl）
  basePath: "/api/v1/mmp/signal",
  // 超时时间（毫秒）
  timeout: 30000,
  // 是否启用调试模式
  debug: false
}

// 地图组件全局参数，注释此内容可以关闭地图功能
window.mapParam = {
  // 开启/关闭地图功能
  enable: true,
  // 坐标系 GCJ-02 WGS-84,
  coordinateSystem: "GCJ-02",
  // 地图瓦片地址
  tilesUrl: "http://webrd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8",
  // 瓦片大小
  tileSize: 256,
  // 默认层级
  zoom: 10,
  // 默认地图中心点
  center: [116.41020, 39.915119],
  // 地图最大层级
  maxZoom: 18,
  // 地图最小层级
  minZoom: 3
}

// WebSocket/SSE 配置
window.realtimeConfig = {
  // SSE 事件源路径
  ssePath: "/api/emit",
  // WebSocket 地址（如果启用）
  websocketUrl: "",
  // 重连间隔（毫秒）
  reconnectInterval: 5000
}

// 上传配置
window.uploadConfig = {
  // 文件上传地址
  uploadPath: "/api/push/upload",
  // 最大文件大小（MB）
  maxFileSize: 100,
  // 允许的文件类型
  allowedTypes: [".xlsx", ".xls"]
}

// 日志配置
window.logConfig = {
  // 日志文件下载路径
  downloadPath: "/api/log/file",
  // 是否启用控制台日志
  consoleLog: true,
  // 日志级别：debug, info, warn, error
  level: "info"
}

// 工具函数：获取完整的 API 地址
window.getApiUrl = function(path) {
  const base = window.baseUrl || (window.apiConfig && window.apiConfig.baseUrl) || "";
  const apiPath = (window.apiConfig && window.apiConfig.basePath) || "";
  // 移除路径开头和结尾的斜杠，避免重复
  const cleanBase = base.replace(/\/$/, "");
  const cleanApiPath = apiPath.replace(/^\//, "").replace(/\/$/, "");
  const cleanPath = path.replace(/^\//, "");
  
  if (cleanBase && cleanApiPath) {
    return `${cleanBase}/${cleanApiPath}/${cleanPath}`;
  } else if (cleanBase) {
    return `${cleanBase}/${cleanPath}`;
  } else if (cleanApiPath) {
    return `/${cleanApiPath}/${cleanPath}`;
  } else {
    return `/${cleanPath}`;
  }
}

// 工具函数：获取上传地址
window.getUploadUrl = function() {
  const base = window.baseUrl || "";
  const uploadPath = (window.uploadConfig && window.uploadConfig.uploadPath) || "/api/push/upload";
  return base ? `${base}${uploadPath}` : uploadPath;
}

// 工具函数：获取日志文件下载地址
window.getLogDownloadUrl = function(fileName) {
  const base = window.baseUrl || "";
  const downloadPath = (window.logConfig && window.logConfig.downloadPath) || "/api/log/file";
  return base ? `${base}${downloadPath}/${fileName}` : `${downloadPath}/${fileName}`;
}

// 初始化日志
if (window.logConfig && window.logConfig.consoleLog) {
  console.log("运行时配置已加载:", {
    baseUrl: window.baseUrl,
    apiConfig: window.apiConfig,
    mapEnabled: window.mapParam ? window.mapParam.enable : false
  });
}
