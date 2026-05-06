'use client';

import {
  AppShell as MantineAppShell,
  Avatar,
  Box,
  Burger,
  Group,
  NavLink,
  ScrollArea,
  Text,
  ThemeIcon,
  Title,
  UnstyledButton,
  useMantineTheme,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconChevronRight, IconLogout, IconPassword, IconVideo } from '@tabler/icons-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PropsWithChildren } from 'react';
import { navigation } from '@/lib/navigation';
import { useSessionStore } from '@/store/session';
import styles from './AppShell.module.scss';

export function AppShell({ children }: PropsWithChildren) {
  const [opened, { toggle }] = useDisclosure();
  const pathname = usePathname();
  const theme = useMantineTheme();
  const { userName, resetToken } = useSessionStore();

  return (
    <MantineAppShell
      header={{ height: 56 }}
      navbar={{ width: 248, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
      className={styles.shell}
    >
      <MantineAppShell.Header className={styles.header}>
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <ThemeIcon variant="gradient" gradient={{ from: 'blue', to: 'cyan' }} size={34} radius="md">
              <IconVideo size={20} />
            </ThemeIcon>
            <Box>
              <Title order={4} lh={1.1}>WVP 视频平台</Title>
              <Text size="xs" c="dimmed">Next.js + Mantine 重构版</Text>
            </Box>
          </Group>

          <Group gap="xs">
            <UnstyledButton className={styles.headerAction}>
              <IconPassword size={16} />
              <Text size="sm">修改密码</Text>
            </UnstyledButton>
            <UnstyledButton className={styles.headerAction} onClick={resetToken}>
              <IconLogout size={16} />
              <Text size="sm">退出登录</Text>
            </UnstyledButton>
            <Avatar color="blue" radius="xl" size="sm">{(userName || 'A').slice(0, 1).toUpperCase()}</Avatar>
          </Group>
        </Group>
      </MantineAppShell.Header>

      <MantineAppShell.Navbar className={styles.navbar}>
        <ScrollArea flex={1} px="sm" py="md">
          {navigation.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <NavLink
                key={item.href}
                component={Link}
                href={item.href}
                label={item.label}
                active={active}
                leftSection={<Icon size={18} stroke={1.8} />}
                rightSection={item.children ? <IconChevronRight size={14} /> : null}
                defaultOpened={active}
                className={styles.navLink}
                color={theme.primaryColor}
              >
                {item.children?.map((child) => {
                  const ChildIcon = child.icon;
                  const childActive = pathname === child.href || pathname.startsWith(`${child.href}/`);
                  return (
                    <NavLink
                      key={child.href}
                      component={Link}
                      href={child.href}
                      label={child.label}
                      active={childActive}
                      leftSection={<ChildIcon size={16} stroke={1.8} />}
                      className={styles.childNavLink}
                    />
                  );
                })}
              </NavLink>
            );
          })}
        </ScrollArea>
      </MantineAppShell.Navbar>

      <MantineAppShell.Main className={styles.main}>{children}</MantineAppShell.Main>
    </MantineAppShell>
  );
}
