import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { PreviewClient } from '../../../../../../../../src/api/resources/textToVoice/resources/preview/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('PreviewClient', () => {
  it('stream builds the expected request', async () => {
    const service = new PreviewClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stream('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/text-to-voice/{generated_voice_id}/stream');
    expect(request.pathParams.get('generated_voice_id')?.value).toEqual('test-value');
  });
});
