import { describe, it, expect } from '@jest/globals';
import {
  agentTopicResponseModel,
  agentTopicResponseModelRequest,
  agentTopicResponseModelResponse,
} from '../../../../src/api/types/AgentTopicResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentTopicResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      topicId: 'test-value',
      label: 'test-value',
      description: 'test-value',
      conversationCount: 1,
      parentTopicId: 'test-value',
      x2D: 1,
      y2D: 1,
      metrics: {
        conversationCount: 1,
        sentiment: { positiveCount: 1, neutralCount: 1, negativeCount: 1 },
        evaluationCriteria: [
          { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
        ],
      },
      successRate: 1,
    } as never;
    const wire = agentTopicResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTopicResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentTopicId', () => {
    const value = {
      topicId: 'test-value',
      label: 'test-value',
      description: 'test-value',
      conversationCount: 1,
      x2D: 1,
      y2D: 1,
      metrics: {
        conversationCount: 1,
        sentiment: { positiveCount: 1, neutralCount: 1, negativeCount: 1 },
        evaluationCriteria: [
          { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
        ],
      },
      successRate: 1,
    } as never;
    const wire = agentTopicResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTopicResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit x2D', () => {
    const value = {
      topicId: 'test-value',
      label: 'test-value',
      description: 'test-value',
      conversationCount: 1,
      parentTopicId: 'test-value',
      y2D: 1,
      metrics: {
        conversationCount: 1,
        sentiment: { positiveCount: 1, neutralCount: 1, negativeCount: 1 },
        evaluationCriteria: [
          { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
        ],
      },
      successRate: 1,
    } as never;
    const wire = agentTopicResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTopicResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit y2D', () => {
    const value = {
      topicId: 'test-value',
      label: 'test-value',
      description: 'test-value',
      conversationCount: 1,
      parentTopicId: 'test-value',
      x2D: 1,
      metrics: {
        conversationCount: 1,
        sentiment: { positiveCount: 1, neutralCount: 1, negativeCount: 1 },
        evaluationCriteria: [
          { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
        ],
      },
      successRate: 1,
    } as never;
    const wire = agentTopicResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTopicResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metrics', () => {
    const value = {
      topicId: 'test-value',
      label: 'test-value',
      description: 'test-value',
      conversationCount: 1,
      parentTopicId: 'test-value',
      x2D: 1,
      y2D: 1,
      successRate: 1,
    } as never;
    const wire = agentTopicResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTopicResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit successRate', () => {
    const value = {
      topicId: 'test-value',
      label: 'test-value',
      description: 'test-value',
      conversationCount: 1,
      parentTopicId: 'test-value',
      x2D: 1,
      y2D: 1,
      metrics: {
        conversationCount: 1,
        sentiment: { positiveCount: 1, neutralCount: 1, negativeCount: 1 },
        evaluationCriteria: [
          { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
        ],
      },
    } as never;
    const wire = agentTopicResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTopicResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string topicId', () => {
    const value = {
      topicId: 42,
      label: 'test-value',
      description: 'test-value',
      conversationCount: 1,
      parentTopicId: 'test-value',
      x2D: 1,
      y2D: 1,
      metrics: {
        conversationCount: 1,
        sentiment: { positiveCount: 1, neutralCount: 1, negativeCount: 1 },
        evaluationCriteria: [
          { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
        ],
      },
      successRate: 1,
    } as unknown;
    expect(() => agentTopicResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
