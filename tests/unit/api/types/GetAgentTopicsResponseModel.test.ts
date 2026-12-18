import { describe, it, expect } from '@jest/globals';
import {
  getAgentTopicsResponseModel,
  getAgentTopicsResponseModelRequest,
  getAgentTopicsResponseModelResponse,
} from '../../../../src/api/types/GetAgentTopicsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAgentTopicsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      topics: [
        {
          topicId: 'test-value',
          label: 'test-value',
          description: 'test-value',
          conversationCount: 1,
          parentTopicId: 'test-value',
          x2D: 1,
          y2D: 1,
          metrics: { conversationCount: 1 },
          successRate: 1,
        },
      ],
      windowStartUnixSecs: 1,
      windowEndUnixSecs: 1,
      aggregatedRunCount: 1,
      hasMore: true,
      nextCursor: 'test-value',
    } as never;
    const wire = getAgentTopicsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentTopicsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aggregatedRunCount', () => {
    const value = {
      topics: [
        {
          topicId: 'test-value',
          label: 'test-value',
          description: 'test-value',
          conversationCount: 1,
          parentTopicId: 'test-value',
          x2D: 1,
          y2D: 1,
          metrics: { conversationCount: 1 },
          successRate: 1,
        },
      ],
      windowStartUnixSecs: 1,
      windowEndUnixSecs: 1,
      hasMore: true,
      nextCursor: 'test-value',
    } as never;
    const wire = getAgentTopicsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentTopicsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      topics: [
        {
          topicId: 'test-value',
          label: 'test-value',
          description: 'test-value',
          conversationCount: 1,
          parentTopicId: 'test-value',
          x2D: 1,
          y2D: 1,
          metrics: { conversationCount: 1 },
          successRate: 1,
        },
      ],
      windowStartUnixSecs: 1,
      windowEndUnixSecs: 1,
      aggregatedRunCount: 1,
      nextCursor: 'test-value',
    } as never;
    const wire = getAgentTopicsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentTopicsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      topics: [
        {
          topicId: 'test-value',
          label: 'test-value',
          description: 'test-value',
          conversationCount: 1,
          parentTopicId: 'test-value',
          x2D: 1,
          y2D: 1,
          metrics: { conversationCount: 1 },
          successRate: 1,
        },
      ],
      windowStartUnixSecs: 1,
      windowEndUnixSecs: 1,
      aggregatedRunCount: 1,
      hasMore: true,
    } as never;
    const wire = getAgentTopicsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentTopicsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric windowStartUnixSecs', () => {
    const value = {
      topics: [
        {
          topicId: 'test-value',
          label: 'test-value',
          description: 'test-value',
          conversationCount: 1,
          parentTopicId: 'test-value',
          x2D: 1,
          y2D: 1,
          metrics: { conversationCount: 1 },
          successRate: 1,
        },
      ],
      windowStartUnixSecs: 'not-a-number',
      windowEndUnixSecs: 1,
      aggregatedRunCount: 1,
      hasMore: true,
      nextCursor: 'test-value',
    } as unknown;
    expect(() => getAgentTopicsResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
