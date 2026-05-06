import { Badge, Card, Grid, Group, List, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IconApi, IconBrandNextjs, IconChecklist, IconComponents, IconDatabase, IconRoute } from '@tabler/icons-react';
import { findNavItem, flatNavigation } from '@/lib/navigation';

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

const stats = [
  { label: '菜单入口', value: flatNavigation.length, icon: IconRoute },
  { label: 'UI 组件库', value: 'Mantine 8', icon: IconComponents },
  { label: '状态管理', value: 'Zustand', icon: IconDatabase },
  { label: '运行框架', value: 'Next 16', icon: IconBrandNextjs },
];

export default async function MigratedRoutePage({ params }: PageProps) {
  const { slug = ['dashboard'] } = await params;
  const pathname = `/${slug.join('/')}`.replace(/\/$/, '') || '/dashboard';
  const item = findNavItem(pathname);
  const Icon = item.icon;

  return (
    <Stack gap="lg">
      <Paper p="xl" radius="lg" shadow="xs" withBorder>
        <Group justify="space-between" align="flex-start">
          <Group align="flex-start" gap="md">
            <ThemeIcon size={52} radius="md" variant="light">
              <Icon size={30} />
            </ThemeIcon>
            <Stack gap={4}>
              <Group gap="xs">
                <Title order={2}>{item.label}</Title>
                <Badge variant="light" color="blue">迁移占位页</Badge>
              </Group>
              <Text c="dimmed" maw={720}>{item.description}</Text>
              <Text size="sm" c="dimmed">原 Vue 页面：{item.legacyView}</Text>
            </Stack>
          </Group>
        </Group>
      </Paper>

      <Grid>
        {stats.map((stat) => {
          const StatIcon = stat.icon;
          return (
            <Grid.Col key={stat.label} span={{ base: 12, sm: 6, md: 3 }}>
              <Card radius="lg" shadow="xs" withBorder>
                <Group justify="space-between">
                  <Stack gap={2}>
                    <Text size="sm" c="dimmed">{stat.label}</Text>
                    <Title order={3}>{stat.value}</Title>
                  </Stack>
                  <ThemeIcon variant="light" size={42} radius="md">
                    <StatIcon size={24} />
                  </ThemeIcon>
                </Group>
              </Card>
            </Grid.Col>
          );
        })}
      </Grid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Card radius="lg" shadow="xs" withBorder h="100%">
            <Group gap="xs" mb="md">
              <IconChecklist size={20} />
              <Title order={4}>迁移原则</Title>
            </Group>
            <List spacing="sm" size="sm">
              <List.Item>仅替换技术栈：Vue 2 / Element UI / Vuex 页面将逐步改写为 React 19 / Mantine / Zustand。</List.Item>
              <List.Item>产品逻辑保持一致：菜单、路由、接口语义、播放器资源与地图资源沿用原项目。</List.Item>
              <List.Item>UI 交互保持一致：列表筛选、编辑弹窗、树形组织、录像播放、云台控制按原页面逐个迁移。</List.Item>
              <List.Item>当前页面提供可运行的 Next.js 壳层，后续把对应 legacyView 改写为同路径业务组件。</List.Item>
            </List>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Card radius="lg" shadow="xs" withBorder h="100%">
            <Group gap="xs" mb="md">
              <IconApi size={20} />
              <Title order={4}>接口迁移约定</Title>
            </Group>
            <Text size="sm" c="dimmed">
              使用 lib/request.ts 中的 fetch 封装替代 axios 拦截器，保留 Authorization Bearer token、401/token 错误清理和跳转登录的行为。
            </Text>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
