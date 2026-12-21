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
import { AudioNativeClient } from '../../../../../../src/api/resources/audioNative/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AudioNativeClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            project_id: 'test-value',
            converting: true,
            html_snippet: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.get('image')).toBe(String('test-value'));
    expect(formData.get('author')).toBe(String('test-value'));
    expect(formData.get('title')).toBe(String('test-value'));
    expect(formData.get('small')).toBe(String(true));
    expect(formData.get('text_color')).toBe(String('test-value'));
    expect(formData.get('background_color')).toBe(String('test-value'));
    expect(formData.get('sessionization')).toBe(String(1));
    expect(formData.get('voice_id')).toBe(String('test-value'));
    expect(formData.get('model_id')).toBe(String('test-value'));
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('auto_convert')).toBe(String(true));
    expect(result).toEqual({
      projectId: 'test-value',
      converting: true,
      htmlSnippet: 'test-value',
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

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        image: 'test-value',
        author: 'test-value',
        title: 'test-value',
        small: true,
        textColor: 'test-value',
        backgroundColor: 'test-value',
        sessionization: 1,
        voiceId: 'test-value',
        modelId: 'test-value',
        file: new ArrayBuffer(0),
        autoConvert: true,
        applyTextNormalization: 'auto',
        pronunciationDictionaryLocators: ['test-value'],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        image: 'test-value',
        author: 'test-value',
        title: 'test-value',
        small: true,
        textColor: 'test-value',
        backgroundColor: 'test-value',
        sessionization: 1,
        voiceId: 'test-value',
        modelId: 'test-value',
        file: new ArrayBuffer(0),
        autoConvert: true,
        applyTextNormalization: 'auto',
        pronunciationDictionaryLocators: ['test-value'],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getSettings sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            enabled: true,
            snapshot_id: 'test-value',
            settings: {
              title: 'test-value',
              image: 'test-value',
              author: 'test-value',
              small: true,
              text_color: 'test-value',
              background_color: 'test-value',
              sessionization: 1,
              audio_path: 'test-value',
              audio_url: 'test-value',
              status: 'processing',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);
    const result = await service.getSettings('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      enabled: true,
      snapshotId: 'test-value',
      settings: {
        title: 'test-value',
        image: 'test-value',
        author: 'test-value',
        small: true,
        textColor: 'test-value',
        backgroundColor: 'test-value',
        sessionization: 1,
        audioPath: 'test-value',
        audioUrl: 'test-value',
        status: 'processing',
      },
    });
  });

  it('getSettings decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);

    await expect(service.getSettings('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getSettings('test-value')).rejects.toMatchObject({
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
            project_id: 'test-value',
            converting: true,
            publishing: true,
            html_snippet: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      file: new ArrayBuffer(0),
      autoConvert: true,
      autoPublish: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('auto_convert')).toBe(String(true));
    expect(formData.get('auto_publish')).toBe(String(true));
    expect(result).toEqual({
      projectId: 'test-value',
      converting: true,
      publishing: true,
      htmlSnippet: 'test-value',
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

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        file: new ArrayBuffer(0),
        autoConvert: true,
        autoPublish: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        file: new ArrayBuffer(0),
        autoConvert: true,
        autoPublish: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateContentFromUrl sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            project_id: 'test-value',
            converting: true,
            publishing: true,
            html_snippet: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateContentFromUrl({
      url: 'test-value',
      author: 'test-value',
      title: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      url: 'test-value',
      author: 'test-value',
      title: 'test-value',
    });
    expect(result).toEqual({
      projectId: 'test-value',
      converting: true,
      publishing: true,
      htmlSnippet: 'test-value',
    });
  });

  it('updateContentFromUrl decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AudioNativeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateContentFromUrl({
        url: 'test-value',
        author: 'test-value',
        title: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateContentFromUrl({
        url: 'test-value',
        author: 'test-value',
        title: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
