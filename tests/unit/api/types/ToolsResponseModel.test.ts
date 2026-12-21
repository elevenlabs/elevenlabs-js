import { describe, it, expect } from '@jest/globals';
import {
  toolsResponseModel,
  toolsResponseModelRequest,
  toolsResponseModelResponse,
} from '../../../../src/api/types/ToolsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      tools: [
        {
          id: 'test-value',
          toolConfig: {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          usageStats: { totalCalls: 1, avgLatencySecs: 1 },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = toolsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      tools: [
        {
          id: 'test-value',
          toolConfig: {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          usageStats: { totalCalls: 1, avgLatencySecs: 1 },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      hasMore: true,
    } as never;
    const wire = toolsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
