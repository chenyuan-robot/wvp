import {
  IconBuildingBroadcastTower,
  IconCloudDataConnection,
  IconDashboard,
  IconDeviceCctv,
  IconDeviceDesktopAnalytics,
  IconDeviceMobile,
  IconHierarchy2,
  IconListDetails,
  IconMap2,
  IconPlayerPlay,
  IconRoute,
  IconServer,
  IconSettingsCog,
  IconShieldLock,
  IconSitemap,
  IconUsers,
  type Icon,
} from '@tabler/icons-react';

export type NavItem = {
  label: string;
  href: string;
  icon: Icon;
  legacyView: string;
  description: string;
  children?: NavItem[];
  hidden?: boolean;
};

export const navigation: NavItem[] = [
  {
    label: '控制台',
    href: '/dashboard',
    icon: IconDashboard,
    legacyView: 'src/views/dashboard/index.vue',
    description: '平台运行状态、媒体节点资源、CPU、内存、磁盘与网络概览。',
  },
  {
    label: '分屏监控',
    href: '/live',
    icon: IconDeviceDesktopAnalytics,
    legacyView: 'src/views/live/index.vue',
    description: '保持实时视频分屏预览与云台控制入口。',
  },
  {
    label: '通道列表',
    href: '/channel',
    icon: IconDeviceCctv,
    legacyView: 'src/views/channel/index.vue',
    description: '查询、筛选与维护国标/公共通道，保留录像跳转逻辑。',
  },
  {
    label: '电子地图',
    href: '/map',
    icon: IconMap2,
    legacyView: 'src/views/map/index.vue',
    description: '地图点位、轨迹查询与 GIS 标注交互迁移到 React BMapGL。',
  },
  {
    label: '设备接入',
    href: '/device',
    icon: IconSitemap,
    legacyView: 'src/views/device/index.vue',
    description: '接入设备、推流、拉流代理统一管理。',
    children: [
      {
        label: '国标设备',
        href: '/device',
        icon: IconDeviceCctv,
        legacyView: 'src/views/device/index.vue',
        description: '国标设备列表、通道管理、录像入口。',
      },
      {
        label: '部标设备',
        href: '/jtDevice',
        icon: IconDeviceMobile,
        legacyView: 'src/views/jtDevice/index.vue',
        description: 'JT/T 1078 设备接入和播放配置。',
      },
      {
        label: '推流列表',
        href: '/push',
        icon: IconRoute,
        legacyView: 'src/views/streamPush/index.vue',
        description: '推流地址生成、启停与状态维护。',
      },
      {
        label: '拉流代理',
        href: '/proxy',
        icon: IconBuildingBroadcastTower,
        legacyView: 'src/views/streamProxy/index.vue',
        description: '拉流代理配置、在线状态与操作入口。',
      },
    ],
  },
  {
    label: '组织结构',
    href: '/commonChannel/region',
    icon: IconHierarchy2,
    legacyView: 'src/views/channel/region/index.vue',
    description: '行政区划与业务分组维持原树形交互。',
    children: [
      {
        label: '行政区划',
        href: '/commonChannel/region',
        icon: IconHierarchy2,
        legacyView: 'src/views/channel/region/index.vue',
        description: '区域树、区域编码与通道归属维护。',
      },
      {
        label: '业务分组',
        href: '/commonChannel/group',
        icon: IconSitemap,
        legacyView: 'src/views/channel/group/index.vue',
        description: '业务分组树及组内通道管理。',
      },
    ],
  },
  {
    label: '录制计划',
    href: '/recordPlan',
    icon: IconListDetails,
    legacyView: 'src/views/recordPlan/index.vue',
    description: '周计划时间片与关联通道配置。',
  },
  {
    label: '云端录像',
    href: '/cloudRecord',
    icon: IconCloudDataConnection,
    legacyView: 'src/views/cloudRecord/index.vue',
    description: '云端录像查询、详情与播放器弹窗。',
  },
  {
    label: '媒体节点',
    href: '/mediaServer',
    icon: IconServer,
    legacyView: 'src/views/mediaServer/index.vue',
    description: 'ZLMediaKit 节点配置、负载与流信息管理。',
  },
  {
    label: '国标级联',
    href: '/platform',
    icon: IconShieldLock,
    legacyView: 'src/views/platform/index.vue',
    description: '上级平台级联配置、目录订阅与通道推送。',
  },
  {
    label: '用户管理',
    href: '/user',
    icon: IconUsers,
    legacyView: 'src/views/user/index.vue',
    description: '用户、角色、API Key 与权限配置。',
  },
  {
    label: '运维中心',
    href: '/operations/systemInfo',
    icon: IconSettingsCog,
    legacyView: 'src/views/operations/systemInfo.vue',
    description: '平台信息、历史日志、实时日志。',
    children: [
      {
        label: '平台信息',
        href: '/operations/systemInfo',
        icon: IconSettingsCog,
        legacyView: 'src/views/operations/systemInfo.vue',
        description: '系统版本、运行参数与服务信息。',
      },
      {
        label: '历史日志',
        href: '/operations/historyLog',
        icon: IconListDetails,
        legacyView: 'src/views/operations/historyLog.vue',
        description: '按条件查询历史日志。',
      },
      {
        label: '实时日志',
        href: '/operations/realLog',
        icon: IconPlayerPlay,
        legacyView: 'src/views/operations/realLog.vue',
        description: '实时日志流查看。',
      },
    ],
  },
];

export const flatNavigation = navigation.flatMap((item) => [item, ...(item.children ?? [])]);

export function findNavItem(pathname: string) {
  return (
    flatNavigation.find((item) => item.href === pathname) ??
    flatNavigation.find((item) => pathname.startsWith(`${item.href}/`)) ??
    flatNavigation[0]
  );
}
