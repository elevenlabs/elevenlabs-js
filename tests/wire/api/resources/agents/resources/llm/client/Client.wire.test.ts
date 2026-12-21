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
import { LlmClient } from '../../../../../../../../src/api/resources/agents/resources/llm/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('LlmClient (wire)', () => {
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
            llms: [
              {
                llm: 'gpt-4o-mini',
                is_checkpoint: true,
                max_tokens_limit: 1,
                max_context_limit: 1,
                supports_image_input: true,
                supports_document_input: true,
                supports_parallel_tool_calls: true,
                available_reasoning_efforts: ['none'],
                available_service_tiers: ['standard'],
                deprecation_info: {
                  llm: 'gpt-4o-mini',
                  is_deprecated: true,
                  is_in_warning_period: true,
                  is_in_fallback_period: true,
                  fallback_percentage: 1,
                  provider_deprecation_date: '2024-01-01T00:00:00.000Z',
                },
                regional_processing_surcharge: { multiplier: 1 },
              },
            ],
            default_deprecation_config: {
              warning_start_days: 1,
              fallback_start_days: 1,
              fallback_complete_days: 1,
              fallback_start_percentage: 1,
              fallback_complete_percentage: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LlmClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      llms: [
        {
          llm: 'gpt-4o-mini',
          isCheckpoint: true,
          maxTokensLimit: 1,
          maxContextLimit: 1,
          supportsImageInput: true,
          supportsDocumentInput: true,
          supportsParallelToolCalls: true,
          availableReasoningEfforts: ['none'],
          availableServiceTiers: ['standard'],
          deprecationInfo: {
            llm: 'gpt-4o-mini',
            isDeprecated: true,
            isInWarningPeriod: true,
            isInFallbackPeriod: true,
            fallbackPercentage: 1,
            providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
          },
          regionalProcessingSurcharge: { multiplier: 1 },
        },
      ],
      defaultDeprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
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

    const service = new LlmClient({ baseUrl } as BaseClientOptions);

    await expect(service.list()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
