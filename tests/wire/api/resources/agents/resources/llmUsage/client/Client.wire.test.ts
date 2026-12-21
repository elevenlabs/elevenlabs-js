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
import { LlmUsageClient } from '../../../../../../../../src/api/resources/agents/resources/llmUsage/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('LlmUsageClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('calculateForAgent sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            llm_prices: [{ llm: 'gpt-4o-mini', price_per_minute: 1, price_per_message: 1 }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LlmUsageClient({ baseUrl } as BaseClientOptions);
    const result = await service.calculateForAgent('test-value', {
      promptLength: 1,
      numberOfPages: 1,
      ragEnabled: true,
      serviceTier: 'standard',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      prompt_length: 1,
      number_of_pages: 1,
      rag_enabled: true,
      service_tier: 'standard',
    });
    expect(result).toEqual({
      llmPrices: [{ llm: 'gpt-4o-mini', pricePerMinute: 1, pricePerMessage: 1 }],
    });
  });

  it('calculateForAgent decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new LlmUsageClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.calculateForAgent('test-value', {
        promptLength: 1,
        numberOfPages: 1,
        ragEnabled: true,
        serviceTier: 'standard',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.calculateForAgent('test-value', {
        promptLength: 1,
        numberOfPages: 1,
        ragEnabled: true,
        serviceTier: 'standard',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('calculate sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            llm_prices: [{ llm: 'gpt-4o-mini', price_per_minute: 1, price_per_message: 1 }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LlmUsageClient({ baseUrl } as BaseClientOptions);
    const result = await service.calculate({
      promptLength: 1,
      numberOfPages: 1,
      ragEnabled: true,
      serviceTier: 'standard',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      prompt_length: 1,
      number_of_pages: 1,
      rag_enabled: true,
      service_tier: 'standard',
    });
    expect(result).toEqual({
      llmPrices: [{ llm: 'gpt-4o-mini', pricePerMinute: 1, pricePerMessage: 1 }],
    });
  });

  it('calculate decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new LlmUsageClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.calculate({
        promptLength: 1,
        numberOfPages: 1,
        ragEnabled: true,
        serviceTier: 'standard',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.calculate({
        promptLength: 1,
        numberOfPages: 1,
        ragEnabled: true,
        serviceTier: 'standard',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
