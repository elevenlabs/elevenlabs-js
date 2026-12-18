import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SummariesClient } from '../../../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/summaries/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';

describe('SummariesClient', () => {
  it('get builds the expected request', async () => {
    const service = new SummariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ documentIds: [] });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/summaries');
    expect(request.queryParams.get('document_ids')?.value).toEqual([]);
  });
});
