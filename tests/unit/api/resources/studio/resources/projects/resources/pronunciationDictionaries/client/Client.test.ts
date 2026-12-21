import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { PronunciationDictionariesClient } from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/pronunciationDictionaries/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('PronunciationDictionariesClient', () => {
  it('create builds the expected request', async () => {
    const service = new PronunciationDictionariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/studio/projects/{project_id}/pronunciation-dictionaries');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
  });
});
