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
import { TextToSpeechClient } from '../../../../../../src/api/resources/textToSpeech/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TextToSpeechClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('convertWithTimestamps sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            audio_base64: 'test-value',
            alignment: {
              characters: ['test-value'],
              character_start_times_seconds: [1],
              character_end_times_seconds: [1],
            },
            normalized_alignment: {
              characters: ['test-value'],
              character_start_times_seconds: [1],
              character_end_times_seconds: [1],
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);
    const result = await service.convertWithTimestamps('test-value', {
      ...{
        text: 'test-value',
        modelId: 'test-value',
        languageCode: 'test-value',
        voiceSettings: {
          stability: 0,
          useSpeakerBoost: true,
          similarityBoost: 0,
          style: 1,
          speed: 1,
          cloneStrength: 0,
        },
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
        seed: 1,
        previousText: 'test-value',
        nextText: 'test-value',
        previousRequestIds: ['test-value'],
        nextRequestIds: ['test-value'],
        usePvcAsIvc: true,
        applyTextNormalization: 'auto',
        applyLanguageTextNormalization: true,
        audioEffects: {
          filterPresetId: 'test-value',
          distance: 0,
          environmentId: 'test-value',
          backgroundNoiseId: 'test-value',
          sendLevel: 0,
          pan: -1,
        },
      },
      enableLogging: true,
      optimizeStreamingLatency: 1,
      outputFormat: 'alaw_8000',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('enable_logging')).toBe('true');
    expect(parsedUrl.searchParams.get('optimize_streaming_latency')).toBe('1');
    expect(parsedUrl.searchParams.get('output_format')).toBe('alaw_8000');
    expect(JSON.parse(init.body as string)).toEqual({
      text: 'test-value',
      model_id: 'test-value',
      language_code: 'test-value',
      voice_settings: {
        stability: 0,
        use_speaker_boost: true,
        similarity_boost: 0,
        style: 1,
        speed: 1,
        clone_strength: 0,
      },
      pronunciation_dictionary_locators: [
        { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
      ],
      seed: 1,
      previous_text: 'test-value',
      next_text: 'test-value',
      previous_request_ids: ['test-value'],
      next_request_ids: ['test-value'],
      use_pvc_as_ivc: true,
      apply_text_normalization: 'auto',
      apply_language_text_normalization: true,
      audio_effects: {
        filter_preset_id: 'test-value',
        distance: 0,
        environment_id: 'test-value',
        background_noise_id: 'test-value',
        send_level: 0,
        pan: -1,
      },
    });
    expect(result).toEqual({
      audioBase64: 'test-value',
      alignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
      normalizedAlignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
    });
  });

  it('convertWithTimestamps decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.convertWithTimestamps('test-value', {
        ...{
          text: 'test-value',
          modelId: 'test-value',
          languageCode: 'test-value',
          voiceSettings: {
            stability: 0,
            useSpeakerBoost: true,
            similarityBoost: 0,
            style: 1,
            speed: 1,
            cloneStrength: 0,
          },
          pronunciationDictionaryLocators: [
            { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
          ],
          seed: 1,
          previousText: 'test-value',
          nextText: 'test-value',
          previousRequestIds: ['test-value'],
          nextRequestIds: ['test-value'],
          usePvcAsIvc: true,
          applyTextNormalization: 'auto',
          applyLanguageTextNormalization: true,
          audioEffects: {
            filterPresetId: 'test-value',
            distance: 0,
            environmentId: 'test-value',
            backgroundNoiseId: 'test-value',
            sendLevel: 0,
            pan: -1,
          },
        },
        enableLogging: true,
        optimizeStreamingLatency: 1,
        outputFormat: 'alaw_8000',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.convertWithTimestamps('test-value', {
        ...{
          text: 'test-value',
          modelId: 'test-value',
          languageCode: 'test-value',
          voiceSettings: {
            stability: 0,
            useSpeakerBoost: true,
            similarityBoost: 0,
            style: 1,
            speed: 1,
            cloneStrength: 0,
          },
          pronunciationDictionaryLocators: [
            { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
          ],
          seed: 1,
          previousText: 'test-value',
          nextText: 'test-value',
          previousRequestIds: ['test-value'],
          nextRequestIds: ['test-value'],
          usePvcAsIvc: true,
          applyTextNormalization: 'auto',
          applyLanguageTextNormalization: true,
          audioEffects: {
            filterPresetId: 'test-value',
            distance: 0,
            environmentId: 'test-value',
            backgroundNoiseId: 'test-value',
            sendLevel: 0,
            pan: -1,
          },
        },
        enableLogging: true,
        optimizeStreamingLatency: 1,
        outputFormat: 'alaw_8000',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
