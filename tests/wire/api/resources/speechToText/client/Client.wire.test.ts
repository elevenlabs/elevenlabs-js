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
import { SpeechToTextClient } from '../../../../../../src/api/resources/speechToText/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SpeechToTextClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('convert sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            language_code: 'test-value',
            language_probability: 1,
            text: 'test-value',
            words: [
              {
                text: 'test-value',
                start: 1,
                end: 1,
                type: 'word',
                speaker_id: 'test-value',
                logprob: 1,
                channel_index: 1,
              },
            ],
            channel_index: 1,
            additional_formats: [
              {
                requested_format: 'test-value',
                file_extension: 'test-value',
                content_type: 'test-value',
                is_base64_encoded: true,
                content: 'test-value',
              },
            ],
            transcription_id: 'test-value',
            entities: [
              { text: 'test-value', entity_type: 'test-value', start_char: 1, end_char: 1 },
            ],
            audio_duration_secs: 1,
            edited_transcript: {
              kind: 'transcript',
              text: 'test-value',
              edited_text: 'test-value',
            },
            speaker_names: { key: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SpeechToTextClient({ baseUrl } as BaseClientOptions);
    const result = await service.convert({
      ...{
        modelId: 'test-value',
        file: new ArrayBuffer(0),
        languageCode: 'test-value',
        secondaryLanguageCodes: ['test-value'],
        numbersFormat: 'digits',
        transcriptEdit: 'test-value',
        tagAudioEvents: true,
        numSpeakers: 1,
        timestampsGranularity: 'none',
        diarize: true,
        diarizationThreshold: 0.1,
        additionalFormats: [
          {
            includeSpeakers: true,
            includeTimestamps: true,
            format: 'segmented_json',
            segmentOnSilenceLongerThanS: 1,
            maxSegmentDurationS: 1,
            maxSegmentChars: 1,
          },
        ],
        fileFormat: 'pcm_s16le_16',
        sourceUrl: 'test-value',
        webhook: true,
        webhookId: 'test-value',
        temperature: 0,
        seed: 0,
        useMultiChannel: true,
        multichannelOutputStyle: 'separate',
        webhookMetadata: 'test-value',
        entityDetection: 'test-value',
        noVerbatim: true,
        useSpeakerLibrary: true,
        detectSpeakerRoles: true,
        inferSpeakerNames: true,
        entityRedaction: 'test-value',
        entityRedactionMode: 'test-value',
        keyterms: ['test-value'],
      },
      token: 'test-value',
      enableLogging: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('token')).toBe('test-value');
    expect(parsedUrl.searchParams.get('enable_logging')).toBe('true');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('model_id')).toBe(String('test-value'));
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('language_code')).toBe(String('test-value'));
    expect(formData.get('transcript_edit')).toBe(String('test-value'));
    expect(formData.get('tag_audio_events')).toBe(String(true));
    expect(formData.get('num_speakers')).toBe(String(1));
    expect(formData.get('diarize')).toBe(String(true));
    expect(formData.get('diarization_threshold')).toBe(String(0.1));
    expect(formData.get('source_url')).toBe(String('test-value'));
    expect(formData.get('webhook')).toBe(String(true));
    expect(formData.get('webhook_id')).toBe(String('test-value'));
    expect(formData.get('temperature')).toBe(String(0));
    expect(formData.get('seed')).toBe(String(0));
    expect(formData.get('use_multi_channel')).toBe(String(true));
    expect(formData.get('no_verbatim')).toBe(String(true));
    expect(formData.get('use_speaker_library')).toBe(String(true));
    expect(formData.get('detect_speaker_roles')).toBe(String(true));
    expect(formData.get('infer_speaker_names')).toBe(String(true));
    expect(formData.get('entity_redaction_mode')).toBe(String('test-value'));
    expect(result).toEqual({
      languageCode: 'test-value',
      languageProbability: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          channelIndex: 1,
        },
      ],
      channelIndex: 1,
      additionalFormats: [
        {
          requestedFormat: 'test-value',
          fileExtension: 'test-value',
          contentType: 'test-value',
          isBase64Encoded: true,
          content: 'test-value',
        },
      ],
      transcriptionId: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
      audioDurationSecs: 1,
      editedTranscript: { kind: 'transcript', text: 'test-value', editedText: 'test-value' },
      speakerNames: { key: 'test-value' },
    });
  });

  it('convert decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      language_code: 'en',
      language_probability: 0.98,
      text: 'Hello world!',
      words: [
        {
          text: 'Hello',
          start: 0,
          end: 0.5,
          type: 'word',
          speaker_id: 'speaker_1',
          logprob: -0.124,
        },
      ],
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

    const service = new SpeechToTextClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.convert({
        ...{
          modelId: 'test-value',
          file: new ArrayBuffer(0),
          languageCode: 'test-value',
          secondaryLanguageCodes: ['test-value'],
          numbersFormat: 'digits',
          transcriptEdit: 'test-value',
          tagAudioEvents: true,
          numSpeakers: 1,
          timestampsGranularity: 'none',
          diarize: true,
          diarizationThreshold: 0.1,
          additionalFormats: [
            {
              includeSpeakers: true,
              includeTimestamps: true,
              format: 'segmented_json',
              segmentOnSilenceLongerThanS: 1,
              maxSegmentDurationS: 1,
              maxSegmentChars: 1,
            },
          ],
          fileFormat: 'pcm_s16le_16',
          sourceUrl: 'test-value',
          webhook: true,
          webhookId: 'test-value',
          temperature: 0,
          seed: 0,
          useMultiChannel: true,
          multichannelOutputStyle: 'separate',
          webhookMetadata: 'test-value',
          entityDetection: 'test-value',
          noVerbatim: true,
          useSpeakerLibrary: true,
          detectSpeakerRoles: true,
          inferSpeakerNames: true,
          entityRedaction: 'test-value',
          entityRedactionMode: 'test-value',
          keyterms: ['test-value'],
        },
        token: 'test-value',
        enableLogging: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.convert({
        ...{
          modelId: 'test-value',
          file: new ArrayBuffer(0),
          languageCode: 'test-value',
          secondaryLanguageCodes: ['test-value'],
          numbersFormat: 'digits',
          transcriptEdit: 'test-value',
          tagAudioEvents: true,
          numSpeakers: 1,
          timestampsGranularity: 'none',
          diarize: true,
          diarizationThreshold: 0.1,
          additionalFormats: [
            {
              includeSpeakers: true,
              includeTimestamps: true,
              format: 'segmented_json',
              segmentOnSilenceLongerThanS: 1,
              maxSegmentDurationS: 1,
              maxSegmentChars: 1,
            },
          ],
          fileFormat: 'pcm_s16le_16',
          sourceUrl: 'test-value',
          webhook: true,
          webhookId: 'test-value',
          temperature: 0,
          seed: 0,
          useMultiChannel: true,
          multichannelOutputStyle: 'separate',
          webhookMetadata: 'test-value',
          entityDetection: 'test-value',
          noVerbatim: true,
          useSpeakerLibrary: true,
          detectSpeakerRoles: true,
          inferSpeakerNames: true,
          entityRedaction: 'test-value',
          entityRedactionMode: 'test-value',
          keyterms: ['test-value'],
        },
        token: 'test-value',
        enableLogging: true,
      }),
    ).rejects.toMatchObject({
      body: {
        language_code: 'en',
        language_probability: 0.98,
        text: 'Hello world!',
        words: [
          {
            text: 'Hello',
            start: 0,
            end: 0.5,
            type: 'word',
            speaker_id: 'speaker_1',
            logprob: -0.124,
          },
        ],
      },
    });
  });
});
