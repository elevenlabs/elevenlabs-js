import { describe, it, expect } from '@jest/globals';
import {
  getToolExecutionsPageResponseModel,
  getToolExecutionsPageResponseModelRequest,
  getToolExecutionsPageResponseModelResponse,
} from '../../../../src/api/types/GetToolExecutionsPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetToolExecutionsPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      executions: [
        {
          toolId: 'test-value',
          toolRequestId: 'test-value',
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          timestamp: 1,
          latencySecs: 1,
          isError: true,
          requestPayload: 'test-value',
          responsePayload: 'test-value',
          errorMessage: 'test-value',
          errorType: 'test-value',
          id: 'test-value',
          toolCallDetails: {
            method: 'test-value',
            url: 'test-value',
            headers: { key: 'test-value' },
            pathParams: { key: 'test-value' },
            queryParams: { key: 'test-value' },
            body: 'test-value',
            type: 'webhook',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getToolExecutionsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getToolExecutionsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      executions: [
        {
          toolId: 'test-value',
          toolRequestId: 'test-value',
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          timestamp: 1,
          latencySecs: 1,
          isError: true,
          requestPayload: 'test-value',
          responsePayload: 'test-value',
          errorMessage: 'test-value',
          errorType: 'test-value',
          id: 'test-value',
          toolCallDetails: {
            method: 'test-value',
            url: 'test-value',
            headers: { key: 'test-value' },
            pathParams: { key: 'test-value' },
            queryParams: { key: 'test-value' },
            body: 'test-value',
            type: 'webhook',
          },
        },
      ],
      hasMore: true,
    } as never;
    const wire = getToolExecutionsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getToolExecutionsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
