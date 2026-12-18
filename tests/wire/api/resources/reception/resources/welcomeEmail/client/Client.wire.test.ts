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
import { WelcomeEmailClient } from '../../../../../../../../src/api/resources/reception/resources/welcomeEmail/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('WelcomeEmailClient (wire)', () => {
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
            copy: {
              details_table: [{}],
              subject: [{ value: 'test-value', type: 'text' }],
              heading: [{ value: 'test-value', type: 'text' }],
              greeting: [{ value: 'test-value', type: 'text' }],
              intro: [{ value: 'test-value', type: 'text' }],
              body: [{ value: 'test-value', type: 'text' }],
              cta_label: [{ value: 'test-value', type: 'text' }],
              closing: [{ value: 'test-value', type: 'text' }],
            },
            is_default: true,
            language: 'en',
            allowed_placeholders: ['test-value'],
            preview: {
              brand_values: { key: 'test-value' },
              from_line: 'test-value',
              product_name: 'test-value',
              logo_url: 'test-value',
              brand_color: 'test-value',
              button_text_color: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WelcomeEmailClient({ baseUrl } as BaseClientOptions);
    const result = await service.get({ language: 'en' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('language')).toBe('en');
    expect(result).toEqual({
      copy: {
        detailsTable: [{}],
        subject: [{ value: 'test-value', type: 'text' }],
        heading: [{ value: 'test-value', type: 'text' }],
        greeting: [{ value: 'test-value', type: 'text' }],
        intro: [{ value: 'test-value', type: 'text' }],
        body: [{ value: 'test-value', type: 'text' }],
        ctaLabel: [{ value: 'test-value', type: 'text' }],
        closing: [{ value: 'test-value', type: 'text' }],
      },
      isDefault: true,
      language: 'en',
      allowedPlaceholders: ['test-value'],
      preview: {
        brandValues: { key: 'test-value' },
        fromLine: 'test-value',
        productName: 'test-value',
        logoUrl: 'test-value',
        brandColor: 'test-value',
        buttonTextColor: 'test-value',
      },
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WelcomeEmailClient({ baseUrl } as BaseClientOptions);

    await expect(service.get({ language: 'en' })).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get({ language: 'en' })).rejects.toMatchObject({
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
            copy: {
              details_table: [{}],
              subject: [{ value: 'test-value', type: 'text' }],
              heading: [{ value: 'test-value', type: 'text' }],
              greeting: [{ value: 'test-value', type: 'text' }],
              intro: [{ value: 'test-value', type: 'text' }],
              body: [{ value: 'test-value', type: 'text' }],
              cta_label: [{ value: 'test-value', type: 'text' }],
              closing: [{ value: 'test-value', type: 'text' }],
            },
            is_default: true,
            language: 'en',
            allowed_placeholders: ['test-value'],
            preview: {
              brand_values: { key: 'test-value' },
              from_line: 'test-value',
              product_name: 'test-value',
              logo_url: 'test-value',
              brand_color: 'test-value',
              button_text_color: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WelcomeEmailClient({ baseUrl } as BaseClientOptions);
    const result = await service.update({
      ...{
        detailsTable: [
          {
            label: [{ value: 'test-value', type: 'text' }],
            value: [{ value: 'test-value', type: 'text' }],
          },
        ],
        subject: [{ value: 'test-value', type: 'text' }],
        heading: [{ value: 'test-value', type: 'text' }],
        greeting: [{ value: 'test-value', type: 'text' }],
        intro: [{ value: 'test-value', type: 'text' }],
        body: [{ value: 'test-value', type: 'text' }],
        ctaLabel: [{ value: 'test-value', type: 'text' }],
        closing: [{ value: 'test-value', type: 'text' }],
      },
      language: 'en',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.searchParams.get('language')).toBe('en');
    expect(JSON.parse(init.body as string)).toEqual({
      details_table: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      cta_label: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    });
    expect(result).toEqual({
      copy: {
        detailsTable: [{}],
        subject: [{ value: 'test-value', type: 'text' }],
        heading: [{ value: 'test-value', type: 'text' }],
        greeting: [{ value: 'test-value', type: 'text' }],
        intro: [{ value: 'test-value', type: 'text' }],
        body: [{ value: 'test-value', type: 'text' }],
        ctaLabel: [{ value: 'test-value', type: 'text' }],
        closing: [{ value: 'test-value', type: 'text' }],
      },
      isDefault: true,
      language: 'en',
      allowedPlaceholders: ['test-value'],
      preview: {
        brandValues: { key: 'test-value' },
        fromLine: 'test-value',
        productName: 'test-value',
        logoUrl: 'test-value',
        brandColor: 'test-value',
        buttonTextColor: 'test-value',
      },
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

    const service = new WelcomeEmailClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update({
        ...{
          detailsTable: [
            {
              label: [{ value: 'test-value', type: 'text' }],
              value: [{ value: 'test-value', type: 'text' }],
            },
          ],
          subject: [{ value: 'test-value', type: 'text' }],
          heading: [{ value: 'test-value', type: 'text' }],
          greeting: [{ value: 'test-value', type: 'text' }],
          intro: [{ value: 'test-value', type: 'text' }],
          body: [{ value: 'test-value', type: 'text' }],
          ctaLabel: [{ value: 'test-value', type: 'text' }],
          closing: [{ value: 'test-value', type: 'text' }],
        },
        language: 'en',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update({
        ...{
          detailsTable: [
            {
              label: [{ value: 'test-value', type: 'text' }],
              value: [{ value: 'test-value', type: 'text' }],
            },
          ],
          subject: [{ value: 'test-value', type: 'text' }],
          heading: [{ value: 'test-value', type: 'text' }],
          greeting: [{ value: 'test-value', type: 'text' }],
          intro: [{ value: 'test-value', type: 'text' }],
          body: [{ value: 'test-value', type: 'text' }],
          ctaLabel: [{ value: 'test-value', type: 'text' }],
          closing: [{ value: 'test-value', type: 'text' }],
        },
        language: 'en',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('reset sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            copy: {
              details_table: [{}],
              subject: [{ value: 'test-value', type: 'text' }],
              heading: [{ value: 'test-value', type: 'text' }],
              greeting: [{ value: 'test-value', type: 'text' }],
              intro: [{ value: 'test-value', type: 'text' }],
              body: [{ value: 'test-value', type: 'text' }],
              cta_label: [{ value: 'test-value', type: 'text' }],
              closing: [{ value: 'test-value', type: 'text' }],
            },
            is_default: true,
            language: 'en',
            allowed_placeholders: ['test-value'],
            preview: {
              brand_values: { key: 'test-value' },
              from_line: 'test-value',
              product_name: 'test-value',
              logo_url: 'test-value',
              brand_color: 'test-value',
              button_text_color: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WelcomeEmailClient({ baseUrl } as BaseClientOptions);
    const result = await service.reset({ language: 'en' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('language')).toBe('en');
    expect(result).toEqual({
      copy: {
        detailsTable: [{}],
        subject: [{ value: 'test-value', type: 'text' }],
        heading: [{ value: 'test-value', type: 'text' }],
        greeting: [{ value: 'test-value', type: 'text' }],
        intro: [{ value: 'test-value', type: 'text' }],
        body: [{ value: 'test-value', type: 'text' }],
        ctaLabel: [{ value: 'test-value', type: 'text' }],
        closing: [{ value: 'test-value', type: 'text' }],
      },
      isDefault: true,
      language: 'en',
      allowedPlaceholders: ['test-value'],
      preview: {
        brandValues: { key: 'test-value' },
        fromLine: 'test-value',
        productName: 'test-value',
        logoUrl: 'test-value',
        brandColor: 'test-value',
        buttonTextColor: 'test-value',
      },
    });
  });

  it('reset decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WelcomeEmailClient({ baseUrl } as BaseClientOptions);

    await expect(service.reset({ language: 'en' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.reset({ language: 'en' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
