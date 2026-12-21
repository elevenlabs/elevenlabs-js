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
import { ModelsClient } from '../../../../../../src/api/resources/models/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ModelsClient (wire)', () => {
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
              model_id: 'test-value',
              name: 'test-value',
              can_be_finetuned: true,
              can_do_text_to_speech: true,
              can_do_voice_conversion: true,
              can_use_style: true,
              can_use_speaker_boost: true,
              serves_pro_voices: true,
              token_cost_factor: 1,
              description: 'test-value',
              requires_alpha_access: true,
              max_characters_request_free_user: 1,
              max_characters_request_subscribed_user: 1,
              maximum_text_length_per_request: 1,
              languages: [{ language_id: 'test-value', name: 'test-value' }],
              model_rates: { character_cost_multiplier: 1, cost_discount_multiplier: 1 },
              concurrency_group: 'test-value',
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ModelsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual([
      {
        modelId: 'test-value',
        name: 'test-value',
        canBeFinetuned: true,
        canDoTextToSpeech: true,
        canDoVoiceConversion: true,
        canUseStyle: true,
        canUseSpeakerBoost: true,
        servesProVoices: true,
        tokenCostFactor: 1,
        description: 'test-value',
        requiresAlphaAccess: true,
        maxCharactersRequestFreeUser: 1,
        maxCharactersRequestSubscribedUser: 1,
        maximumTextLengthPerRequest: 1,
        languages: [{ languageId: 'test-value', name: 'test-value' }],
        modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
        concurrencyGroup: 'test-value',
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

    const service = new ModelsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
