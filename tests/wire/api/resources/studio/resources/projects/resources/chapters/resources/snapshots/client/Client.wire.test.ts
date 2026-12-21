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
import { SnapshotsClient } from '../../../../../../../../../../../../src/api/resources/studio/resources/projects/resources/chapters/resources/snapshots/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SnapshotsClient (wire)', () => {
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
            snapshots: [
              {
                chapter_snapshot_id: 'test-value',
                project_id: 'test-value',
                chapter_id: 'test-value',
                created_at_unix: 1,
                name: 'test-value',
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

    const service = new SnapshotsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      snapshots: [
        {
          chapterSnapshotId: 'test-value',
          projectId: 'test-value',
          chapterId: 'test-value',
          createdAtUnix: 1,
          name: 'test-value',
        },
      ],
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

    const service = new SnapshotsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            chapter_snapshot_id: 'test-value',
            project_id: 'test-value',
            chapter_id: 'test-value',
            created_at_unix: 1,
            name: 'test-value',
            character_alignments: [
              {
                characters: ['test-value'],
                character_start_times_seconds: [1],
                character_end_times_seconds: [1],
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

    const service = new SnapshotsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      chapterSnapshotId: 'test-value',
      projectId: 'test-value',
      chapterId: 'test-value',
      createdAtUnix: 1,
      name: 'test-value',
      characterAlignments: [
        {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      ],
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

    const service = new SnapshotsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
