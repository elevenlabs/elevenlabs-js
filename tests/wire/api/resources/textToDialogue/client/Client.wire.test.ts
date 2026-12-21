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
import { TextToDialogueClient } from '../../../../../../src/api/resources/textToDialogue/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TextToDialogueClient (wire)', () => {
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
            voice_segments: [
              {
                voice_id: 'test-value',
                start_time_seconds: 1,
                end_time_seconds: 1,
                character_start_index: 1,
                character_end_index: 1,
                dialogue_input_index: 1,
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

    const service = new TextToDialogueClient({ baseUrl } as BaseClientOptions);
    const result = await service.convertWithTimestamps({
      ...{
        inputs: [{ text: 'test-value', voiceId: 'test-value' }],
        modelId: 'test-value',
        languageCode: 'test-value',
        settings: { stability: 0, similarity: 0, cloneStrength: 0 },
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
        seed: 1,
        applyTextNormalization: 'auto',
        usePvcAsIvc: true,
        previousRequestIds: ['test-value'],
        nextRequestIds: ['test-value'],
        previousText: 'test-value',
        futureText: 'test-value',
        audioEffects: {
          filterPresetId: 'test-value',
          distance: 0,
          environmentId: 'test-value',
          backgroundNoiseId: 'test-value',
          sendLevel: 0,
          pan: -1,
        },
      },
      outputFormat: 'alaw_8000',
      enableLogging: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('output_format')).toBe('alaw_8000');
    expect(parsedUrl.searchParams.get('enable_logging')).toBe('true');
    expect(JSON.parse(init.body as string)).toEqual({
      inputs: [{ text: 'test-value', voice_id: 'test-value' }],
      model_id: 'test-value',
      language_code: 'test-value',
      settings: { stability: 0, similarity: 0, clone_strength: 0 },
      pronunciation_dictionary_locators: [
        { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
      ],
      seed: 1,
      apply_text_normalization: 'auto',
      use_pvc_as_ivc: true,
      previous_request_ids: ['test-value'],
      next_request_ids: ['test-value'],
      previous_text: 'test-value',
      future_text: 'test-value',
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
      voiceSegments: [
        {
          voiceId: 'test-value',
          startTimeSeconds: 1,
          endTimeSeconds: 1,
          characterStartIndex: 1,
          characterEndIndex: 1,
          dialogueInputIndex: 1,
        },
      ],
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

    const service = new TextToDialogueClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.convertWithTimestamps({
        ...{
          inputs: [{ text: 'test-value', voiceId: 'test-value' }],
          modelId: 'test-value',
          languageCode: 'test-value',
          settings: { stability: 0, similarity: 0, cloneStrength: 0 },
          pronunciationDictionaryLocators: [
            { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
          ],
          seed: 1,
          applyTextNormalization: 'auto',
          usePvcAsIvc: true,
          previousRequestIds: ['test-value'],
          nextRequestIds: ['test-value'],
          previousText: 'test-value',
          futureText: 'test-value',
          audioEffects: {
            filterPresetId: 'test-value',
            distance: 0,
            environmentId: 'test-value',
            backgroundNoiseId: 'test-value',
            sendLevel: 0,
            pan: -1,
          },
        },
        outputFormat: 'alaw_8000',
        enableLogging: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.convertWithTimestamps({
        ...{
          inputs: [{ text: 'test-value', voiceId: 'test-value' }],
          modelId: 'test-value',
          languageCode: 'test-value',
          settings: { stability: 0, similarity: 0, cloneStrength: 0 },
          pronunciationDictionaryLocators: [
            { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
          ],
          seed: 1,
          applyTextNormalization: 'auto',
          usePvcAsIvc: true,
          previousRequestIds: ['test-value'],
          nextRequestIds: ['test-value'],
          previousText: 'test-value',
          futureText: 'test-value',
          audioEffects: {
            filterPresetId: 'test-value',
            distance: 0,
            environmentId: 'test-value',
            backgroundNoiseId: 'test-value',
            sendLevel: 0,
            pan: -1,
          },
        },
        outputFormat: 'alaw_8000',
        enableLogging: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
