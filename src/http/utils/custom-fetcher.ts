import type { Fetcher, FetchFunction } from './fetcher';

type FetchOverride = (url: any, init: any) => Promise<Response>;

function toHeaderRecord(headers: unknown): Record<string, string> {
  if (!headers) {
    return {};
  }
  // A plain object keeps the caller's header-name case, which a custom fetcher can depend on
  // (`delete headers['Authorization']`); a `Headers` instance can only offer lower-cased names.
  if (headers instanceof Headers) {
    return Object.fromEntries(headers.entries());
  }
  if (Array.isArray(headers)) {
    return Object.fromEntries(headers as [string, string][]);
  }
  return { ...(headers as Record<string, string>) };
}

function contentTypeOf(headers: Record<string, string>): string | undefined {
  const name = Object.keys(headers).find((key) => key.toLowerCase() === 'content-type');
  return name === undefined ? undefined : headers[name];
}

function parseJson(bytes: Uint8Array): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(new TextDecoder().decode(bytes)) };
  } catch {
    return { ok: false };
  }
}

async function readBody(
  body: unknown,
  contentType: string | undefined,
): Promise<{ body: unknown; requestType: Fetcher.Args['requestType'] }> {
  if (body === undefined || body === null) {
    return { body: undefined, requestType: undefined };
  }
  // The request pipeline always hands over a `ReadableStream` of a body it already holds in memory;
  // a Fern-style fetcher takes the parsed object or the bytes, so the stream is read here.
  const bytes = new Uint8Array(await new Response(body as BodyInit).arrayBuffer());
  if (contentType?.toLowerCase().includes('json')) {
    const parsed = parseJson(bytes);
    if (parsed.ok) {
      return { body: parsed.value, requestType: 'json' };
    }
  }
  return { body: bytes, requestType: 'bytes' };
}

function responseInit(raw: { status: number; statusText: string; headers: Headers }): ResponseInit {
  return { status: raw.status, statusText: raw.statusText, headers: raw.headers };
}

function toResponse(result: Awaited<ReturnType<FetchFunction>>): Response {
  if (result.ok) {
    return new Response(result.body as BodyInit | null, responseInit(result.rawResponse));
  }
  const { error } = result;
  const status = 'statusCode' in error ? error.statusCode : result.rawResponse.status;
  const init = responseInit({ ...result.rawResponse, status });
  switch (error.reason) {
    case 'status-code':
      return new Response(
        typeof error.body === 'string' ? error.body : JSON.stringify(error.body),
        init,
      );
    case 'non-json':
      return new Response(error.rawBody, init);
    case 'body-is-null':
      return new Response(null, init);
    case 'timeout':
      throw Object.assign(new Error('Request timed out'), {
        name: 'TimeoutError',
        cause: error.cause,
      });
    default:
      throw Object.assign(new Error(error.errorMessage), { cause: error.cause });
  }
}

/**
 * Wraps a Fern-style custom `fetcher` as the `fetch` function the request adapter calls. The body is
 * handed over as the object the caller built (JSON) or its bytes, so the fetcher can change it
 * before the real request; retries are left to the adapter, so the fetcher is asked for none.
 */
export function adaptCustomFetcher(fetcher: FetchFunction): FetchOverride {
  return async (url, init) => {
    const headers = toHeaderRecord(init?.headers);
    const contentType = contentTypeOf(headers);
    const { body, requestType } = await readBody(init?.body, contentType);
    const result = await fetcher({
      url: String(url),
      method: init?.method ?? 'GET',
      headers,
      contentType,
      body,
      requestType,
      responseType: 'streaming',
      maxRetries: 0,
      abortSignal: init?.signal ?? undefined,
    });
    return toResponse(result);
  };
}
