import { useSessionStore } from '@/store/session';

type RequestOptions = RequestInit & {
  auth?: boolean;
  skipJsonParse?: boolean;
};

const baseURL = process.env.NEXT_PUBLIC_BASE_API ?? '';

function isTokenError(payload: unknown, status?: number) {
  if (status === 401) return true;
  if (!payload || typeof payload !== 'object') return false;

  const data = payload as Record<string, unknown>;
  const code = data.code;
  const message = data.message;
  const msg = data.msg;
  const text = `${typeof message === 'string' ? message : ''}${typeof msg === 'string' ? msg : ''}`;

  return code === 401 || /Token|token|TokenDecodeErr/.test(text);
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { auth = true, skipJsonParse = false, headers, ...init } = options;
  const token = useSessionStore.getState().token;
  const response = await fetch(`${baseURL}${url}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  const payload = skipJsonParse ? await response.text() : await response.json();

  if (!response.ok || isTokenError(payload, response.status)) {
    if (isTokenError(payload, response.status)) {
      useSessionStore.getState().resetToken();
      if (typeof window !== 'undefined') {
        window.location.assign('/login?tokenError=1');
      }
    }
    throw new Error(response.statusText || '请求失败');
  }

  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>;
    if (data.code && data.code !== 200) {
      throw new Error(String(data.message ?? data.msg ?? '请求失败'));
    }
  }

  return payload as T;
}
