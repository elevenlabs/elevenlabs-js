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
import { ProceduresClient } from '../../../../../../../../src/api/resources/agents/resources/procedures/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';
import { BadRequestError } from '../../../../../../../../src/api/errors/BadRequestError';

const baseUrl = 'https://wire-test.example.com';

describe('ProceduresClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            procedures: [
              {
                procedure_id: 'test-value',
                version_id: 'test-value',
                name: 'test-value',
                type: 'free_form',
                trigger: 'test-value',
                referenced_tool_ids: ['test-value'],
                referenced_kb_ids: ['test-value'],
                referenced_procedure_ids: ['test-value'],
                referenced_dynamic_variables: ['test-value'],
                written_dynamic_variables: ['test-value'],
                folder_parent_id: 'test-value',
                visibility: { expression: { type: 'string_literal', value: 'test-value' } },
                has_draft: true,
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', 'test-value', { agentVersionId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('agent_version_id')).toBe('test-value');
    expect(result).toEqual({
      procedures: [
        {
          procedureId: 'test-value',
          versionId: 'test-value',
          name: 'test-value',
          type: 'free_form',
          trigger: 'test-value',
          referencedToolIds: ['test-value'],
          referencedKbIds: ['test-value'],
          referencedProcedureIds: ['test-value'],
          referencedDynamicVariables: ['test-value'],
          writtenDynamicVariables: ['test-value'],
          folderParentId: 'test-value',
          visibility: { expression: { type: 'string_literal', value: 'test-value' } },
          hasDraft: true,
        },
      ],
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', 'test-value', { agentVersionId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', 'test-value', { agentVersionId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ procedure_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', 'test-value', {
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folderParentId: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      content: 'test-value',
      type: 'free_form',
      trigger: 'test-value',
      folder_parent_id: 'test-value',
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    });
    expect(result).toEqual({ procedureId: 'test-value' });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', 'test-value', {
        name: 'test-value',
        content: 'test-value',
        type: 'free_form',
        trigger: 'test-value',
        folderParentId: 'test-value',
        visibility: { expression: { value: 'test-value', type: 'string_literal' } },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', 'test-value', {
        name: 'test-value',
        content: 'test-value',
        type: 'free_form',
        trigger: 'test-value',
        folderParentId: 'test-value',
        visibility: { expression: { value: 'test-value', type: 'string_literal' } },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('compile sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            workflow: {
              edges: {
                key: {
                  source: 'test-value',
                  target: 'test-value',
                  forward_condition: { label: 'test-value', type: 'unconditional' },
                  backward_condition: { label: 'test-value', type: 'unconditional' },
                  reroutes: [{ x: 1, y: 1 }],
                },
              },
              nodes: {
                key: {
                  type: 'start',
                  label: 'test-value',
                  position: { x: 1, y: 1 },
                  edge_order: ['test-value'],
                },
              },
              prevent_subagent_loops: true,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);
    const result = await service.compile('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      workflow: {
        edges: {
          key: {
            source: 'test-value',
            target: 'test-value',
            forwardCondition: { label: 'test-value', type: 'unconditional' },
            backwardCondition: { label: 'test-value', type: 'unconditional' },
            reroutes: [{ x: 1, y: 1 }],
          },
        },
        nodes: {
          key: {
            type: 'start',
            label: 'test-value',
            position: { x: 1, y: 1 },
            edgeOrder: ['test-value'],
          },
        },
        preventSubagentLoops: true,
      },
    });
  });

  it('compile decodes a 400 response as BadRequestError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);

    await expect(service.compile('test-value', 'test-value')).rejects.toBeInstanceOf(
      BadRequestError,
    );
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
            version_id: 'test-value',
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value', 'test-value', {
      versionId: 'test-value',
      agentVersionId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('agent_version_id')).toBe('test-value');
    expect(result).toEqual({
      procedureId: 'test-value',
      versionId: 'test-value',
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.get('test-value', 'test-value', 'test-value', {
        versionId: 'test-value',
        agentVersionId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.get('test-value', 'test-value', 'test-value', {
        versionId: 'test-value',
        agentVersionId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('remove sends the real wire request and decodes the response', async () => {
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);
    const result = await service.remove('test-value', 'test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('remove decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);

    await expect(service.remove('test-value', 'test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.remove('test-value', 'test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateVisibility sends the real wire request and decodes the response', async () => {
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateVisibility('test-value', 'test-value', 'test-value', {
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      visibility: { expression: { value: 'test-value', type: 'string_literal' } },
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

  it('updateVisibility decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProceduresClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateVisibility('test-value', 'test-value', 'test-value', {
        visibility: { expression: { value: 'test-value', type: 'string_literal' } },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateVisibility('test-value', 'test-value', 'test-value', {
        visibility: { expression: { value: 'test-value', type: 'string_literal' } },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
