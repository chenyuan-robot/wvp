import { Button, Center, Stack, Text, Title } from '@mantine/core';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Center mih="70vh">
      <Stack align="center" gap="xs">
        <Title order={1}>404</Title>
        <Text c="dimmed">页面不存在或尚未迁移完成。</Text>
        <Button component={Link} href="/dashboard">返回控制台</Button>
      </Stack>
    </Center>
  );
}
