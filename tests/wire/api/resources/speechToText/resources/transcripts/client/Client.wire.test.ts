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
import { TranscriptsClient } from '../../../../../../../../src/api/resources/speechToText/resources/transcripts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnauthorizedError } from '../../../../../../../../src/api/errors/UnauthorizedError';

const baseUrl = 'https://wire-test.example.com';

describe('TranscriptsClient (wire)', () => {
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

    const service = new TranscriptsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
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

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {
      detail: { status: 'unauthorized', message: 'Authentication required.' },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TranscriptsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: { status: 'unauthorized', message: 'Authentication required.' } },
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

    const service = new TranscriptsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('delete decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {
      detail: { status: 'unauthorized', message: 'Authentication required.' },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TranscriptsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: { status: 'unauthorized', message: 'Authentication required.' } },
    });
  });
});
