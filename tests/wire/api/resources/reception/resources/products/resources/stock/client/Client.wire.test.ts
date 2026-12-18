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
import { StockClient } from '../../../../../../../../../../src/api/resources/reception/resources/products/resources/stock/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('StockClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('set sends the real wire request and decodes the response', async () => {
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

    const service = new StockClient({ baseUrl } as BaseClientOptions);
    const result = await service.set('test-value', {
      ...{ locationId: 'test-value', onHand: 0, expectedOnHand: 0 },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      location_id: 'test-value',
      on_hand: 0,
      expected_on_hand: 0,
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

  it('set decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new StockClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.set('test-value', {
        ...{ locationId: 'test-value', onHand: 0, expectedOnHand: 0 },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.set('test-value', {
        ...{ locationId: 'test-value', onHand: 0, expectedOnHand: 0 },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('adjust sends the real wire request and decodes the response', async () => {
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

    const service = new StockClient({ baseUrl } as BaseClientOptions);
    const result = await service.adjust('test-value', {
      ...{ locationId: 'test-value', delta: 1 },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ location_id: 'test-value', delta: 1 });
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

  it('adjust decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new StockClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.adjust('test-value', {
        ...{ locationId: 'test-value', delta: 1 },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.adjust('test-value', {
        ...{ locationId: 'test-value', delta: 1 },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
