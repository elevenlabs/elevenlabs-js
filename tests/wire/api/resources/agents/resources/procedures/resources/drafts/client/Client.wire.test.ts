import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { DraftsClient } from '../../../../../../../../../../src/api/resources/agents/resources/procedures/resources/drafts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('DraftsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            procedure_id: 'test-value',
            name: 'test-value',
            content: 'test-value',
            type: 'free_form',
            trigger: 'test-value',
            folder_parent_id: 'test-value',
            visibility: { expression: { type: 'string_literal', value: 'test-value' } },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      procedureId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            procedure_id: 'test-value',
            name: 'test-value',
            content: 'test-value',
            type: 'free_form',
            trigger: 'test-value',
            folder_parent_id: 'test-value',
            visibility: { expression: { type: 'string_literal', value: 'test-value' } },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', 'test-value', 'test-value', {
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
    });
    expect(result).toEqual({
      procedureId: 'test-value',
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { type: 'string_literal', value: 'test-value' } },
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', 'test-value', 'test-value', {
        name: 'test-value',
        content: 'test-value',
        type: 'free_form',
        trigger: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', 'test-value', 'test-value', {
        name: 'test-value',
        content: 'test-value',
        type: 'free_form',
        trigger: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', 'test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DraftsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', 'test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
