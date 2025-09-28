import type {
  FastifyInstance,
  InjectOptions,
  LightMyRequestResponse,
} from 'fastify';

export type FetchDataOptions = {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
};

export async function handleSendRequest<T = unknown>({
  url = '',
  method = 'GET',
  body,
}: FetchDataOptions): Promise<{ response: Response; json: T }> {
  try {
    const baseUrl = String(process.env.TEST_SERVER_URL);
    const fullUrl = `${baseUrl}${url}`;
    const response = await fetch(fullUrl, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body) || undefined,
    });
    return { response, json: (await response.json()) as T };
  } catch (error) {
    console.error('Error during API request in e2e test:', error);
    throw error;
  }
}

export async function handleMakeRequest<T = unknown>(
  server: FastifyInstance,
  options: InjectOptions
): Promise<T & LightMyRequestResponse> {
  const response = await server.inject(options);
  return response as unknown as T & LightMyRequestResponse;
}
