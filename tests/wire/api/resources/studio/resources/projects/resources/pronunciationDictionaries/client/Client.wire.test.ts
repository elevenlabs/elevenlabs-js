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
import { PronunciationDictionariesClient } from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/pronunciationDictionaries/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('PronunciationDictionariesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      invalidateAffectedText: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      pronunciation_dictionary_locators: [
        { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
      ],
      invalidate_affected_text: true,
    });
    expect(result).toEqual({ status: 'test-value' });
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
        invalidateAffectedText: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
        invalidateAffectedText: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
