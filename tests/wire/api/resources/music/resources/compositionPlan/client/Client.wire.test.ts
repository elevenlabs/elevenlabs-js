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
import { CompositionPlanClient } from '../../../../../../../../src/api/resources/music/resources/compositionPlan/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('CompositionPlanClient (wire)', () => {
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
            positive_global_styles: ['test-value'],
            negative_global_styles: ['test-value'],
            sections: [
              {
                section_name: 'test-value',
                positive_local_styles: ['test-value'],
                negative_local_styles: ['test-value'],
                duration_ms: 3000,
                lines: ['test-value'],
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

    const service = new CompositionPlanClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      ...{
        prompt: 'test-value',
        musicLengthMs: 3000,
        sourceCompositionPlan: {
          positiveGlobalStyles: ['test-value'],
          negativeGlobalStyles: ['test-value'],
          sections: [
            {
              sectionName: 'test-value',
              positiveLocalStyles: ['test-value'],
              negativeLocalStyles: ['test-value'],
              durationMs: 3000,
              lines: ['test-value'],
            },
          ],
        },
        modelId: 'music_v1',
      },
      enableLogging: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('enable_logging')).toBe('true');
    expect(JSON.parse(init.body as string)).toEqual({
      prompt: 'test-value',
      music_length_ms: 3000,
      source_composition_plan: {
        positive_global_styles: ['test-value'],
        negative_global_styles: ['test-value'],
        sections: [
          {
            section_name: 'test-value',
            positive_local_styles: ['test-value'],
            negative_local_styles: ['test-value'],
            duration_ms: 3000,
            lines: ['test-value'],
          },
        ],
      },
      model_id: 'music_v1',
    });
    expect(result).toEqual({
      positiveGlobalStyles: ['test-value'],
      negativeGlobalStyles: ['test-value'],
      sections: [
        {
          sectionName: 'test-value',
          positiveLocalStyles: ['test-value'],
          negativeLocalStyles: ['test-value'],
          durationMs: 3000,
          lines: ['test-value'],
        },
      ],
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

    const service = new CompositionPlanClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        ...{
          prompt: 'test-value',
          musicLengthMs: 3000,
          sourceCompositionPlan: {
            positiveGlobalStyles: ['test-value'],
            negativeGlobalStyles: ['test-value'],
            sections: [
              {
                sectionName: 'test-value',
                positiveLocalStyles: ['test-value'],
                negativeLocalStyles: ['test-value'],
                durationMs: 3000,
                lines: ['test-value'],
              },
            ],
          },
          modelId: 'music_v1',
        },
        enableLogging: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        ...{
          prompt: 'test-value',
          musicLengthMs: 3000,
          sourceCompositionPlan: {
            positiveGlobalStyles: ['test-value'],
            negativeGlobalStyles: ['test-value'],
            sections: [
              {
                sectionName: 'test-value',
                positiveLocalStyles: ['test-value'],
                negativeLocalStyles: ['test-value'],
                durationMs: 3000,
                lines: ['test-value'],
              },
            ],
          },
          modelId: 'music_v1',
        },
        enableLogging: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
