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
import { ProductsClient } from '../../../../../../../../src/api/resources/reception/resources/products/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ProductsClient (wire)', () => {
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
          JSON.stringify([
            {
              pricing_mode: 'fixed',
              intake_questions: [
                {
                  id: 'test-value',
                  label: 'test-value',
                  kind: 'text',
                  options: ['test-value'],
                  required: true,
                  is_active: true,
                },
              ],
              groups: [{ label: 'test-value', rank: 0 }],
              ungrouped_rank: 0,
              name: 'test-value',
              description: 'test-value',
              price: 0,
              is_active: true,
              orderable: true,
              allowed_fulfillment_types: ['pickup'],
              location_ids: ['test-value'],
              stock: { key: 0 },
              id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      xiWorkspaceId: 'test-value',
      group: 'test-value',
      isActive: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('group')).toBe('test-value');
    expect(parsedUrl.searchParams.get('is_active')).toBe('true');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual([
      {
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            kind: 'text',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 0,
        name: 'test-value',
        description: 'test-value',
        price: 0,
        isActive: true,
        orderable: true,
        allowedFulfillmentTypes: ['pickup'],
        locationIds: ['test-value'],
        stock: { key: 0 },
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
      },
    ]);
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

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ xiWorkspaceId: 'test-value', group: 'test-value', isActive: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ xiWorkspaceId: 'test-value', group: 'test-value', isActive: true }),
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
        return new Response(
          JSON.stringify({
            pricing_mode: 'fixed',
            intake_questions: [
              {
                id: 'test-value',
                label: 'test-value',
                kind: 'text',
                options: ['test-value'],
                required: true,
                is_active: true,
              },
            ],
            groups: [{ label: 'test-value', rank: 0 }],
            ungrouped_rank: 0,
            name: 'test-value',
            description: 'test-value',
            price: 0,
            is_active: true,
            orderable: true,
            allowed_fulfillment_types: ['pickup'],
            location_ids: ['test-value'],
            stock: { key: 0 },
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      ...{
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            kind: 'text',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 0,
        name: 'test-value',
        description: 'test-value',
        price: 0,
        isActive: true,
        orderable: true,
        allowedFulfillmentTypes: ['pickup'],
        locationIds: ['test-value'],
        trackQuantity: true,
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      pricing_mode: 'fixed',
      intake_questions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          is_active: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungrouped_rank: 0,
      name: 'test-value',
      description: 'test-value',
      price: 0,
      is_active: true,
      orderable: true,
      allowed_fulfillment_types: ['pickup'],
      location_ids: ['test-value'],
      track_quantity: true,
    });
    expect(result).toEqual({
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      stock: { key: 0 },
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    });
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

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 0,
          name: 'test-value',
          description: 'test-value',
          price: 0,
          isActive: true,
          orderable: true,
          allowedFulfillmentTypes: ['pickup'],
          locationIds: ['test-value'],
          trackQuantity: true,
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 0,
          name: 'test-value',
          description: 'test-value',
          price: 0,
          isActive: true,
          orderable: true,
          allowedFulfillmentTypes: ['pickup'],
          locationIds: ['test-value'],
          trackQuantity: true,
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            pricing_mode: 'fixed',
            intake_questions: [
              {
                id: 'test-value',
                label: 'test-value',
                kind: 'text',
                options: ['test-value'],
                required: true,
                is_active: true,
              },
            ],
            groups: [{ label: 'test-value', rank: 0 }],
            ungrouped_rank: 0,
            name: 'test-value',
            description: 'test-value',
            price: 0,
            is_active: true,
            orderable: true,
            allowed_fulfillment_types: ['pickup'],
            location_ids: ['test-value'],
            stock: { key: 0 },
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      stock: { key: 0 },
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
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

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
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
            pricing_mode: 'fixed',
            intake_questions: [
              {
                id: 'test-value',
                label: 'test-value',
                kind: 'text',
                options: ['test-value'],
                required: true,
                is_active: true,
              },
            ],
            groups: [{ label: 'test-value', rank: 0 }],
            ungrouped_rank: 0,
            name: 'test-value',
            description: 'test-value',
            price: 0,
            is_active: true,
            orderable: true,
            allowed_fulfillment_types: ['pickup'],
            location_ids: ['test-value'],
            stock: { key: 0 },
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      ...{
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            kind: 'text',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 1,
        name: 'test-value',
        description: 'test-value',
        price: 0,
        isActive: true,
        orderable: true,
        allowedFulfillmentTypes: ['pickup'],
        locationIds: ['test-value'],
        trackQuantity: true,
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      pricing_mode: 'fixed',
      intake_questions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          is_active: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungrouped_rank: 1,
      name: 'test-value',
      description: 'test-value',
      price: 0,
      is_active: true,
      orderable: true,
      allowed_fulfillment_types: ['pickup'],
      location_ids: ['test-value'],
      track_quantity: true,
    });
    expect(result).toEqual({
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      stock: { key: 0 },
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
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

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 1,
          name: 'test-value',
          description: 'test-value',
          price: 0,
          isActive: true,
          orderable: true,
          allowedFulfillmentTypes: ['pickup'],
          locationIds: ['test-value'],
          trackQuantity: true,
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 1,
          name: 'test-value',
          description: 'test-value',
          price: 0,
          isActive: true,
          orderable: true,
          allowedFulfillmentTypes: ['pickup'],
          locationIds: ['test-value'],
          trackQuantity: true,
        },
        xiWorkspaceId: 'test-value',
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
        return new Response(JSON.stringify({ key: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({ key: 'test-value' });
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

    const service = new ProductsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
