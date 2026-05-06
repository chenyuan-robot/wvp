'use client';

import { Button, Card, Center, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { useSessionStore } from '@/store/session';

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { setToken, setUserName } = useSessionStore();
  const form = useForm({
    initialValues: { username: '', password: '' },
    validate: {
      username: (value) => (value.trim() ? null : '请输入用户名'),
      password: (value) => (value ? null : '请输入密码'),
    },
  });

  return (
    <Center mih="70vh">
      <Card w={420} radius="lg" shadow="lg" withBorder p="xl">
        <form
          onSubmit={form.onSubmit((values) => {
            setUserName(values.username);
            setToken('migration-placeholder-token');
            toast.success('登录表单已迁移，待接入真实登录接口');
            router.push('/dashboard');
          })}
        >
          <Stack>
            <Stack gap={4}>
              <Title order={2}>WVP 视频平台</Title>
              <Text c="dimmed" size="sm">
                {params.get('tokenError') ? '登录已失效，请重新登录。' : 'React + Mantine 登录页壳层。'}
              </Text>
            </Stack>
            <TextInput label="用户名" placeholder="请输入用户名" {...form.getInputProps('username')} />
            <PasswordInput label="密码" placeholder="请输入密码" {...form.getInputProps('password')} />
            <Button type="submit" fullWidth>登录</Button>
          </Stack>
        </form>
      </Card>
    </Center>
  );
}
