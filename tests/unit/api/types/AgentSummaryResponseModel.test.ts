import { describe, it, expect } from '@jest/globals';
import {
  agentSummaryResponseModel,
  agentSummaryResponseModelRequest,
  agentSummaryResponseModelResponse,
} from '../../../../src/api/types/AgentSummaryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentSummaryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      name: 'test-value',
      voiceId: 'test-value',
      tags: ['test-value'],
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      lastCallTimeUnixSecs: 1,
      archived: true,
    } as never;
    const wire = agentSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastCallTimeUnixSecs', () => {
    const value = {
      agentId: 'test-value',
      name: 'test-value',
      voiceId: 'test-value',
      tags: ['test-value'],
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      archived: true,
    } as never;
    const wire = agentSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit archived', () => {
    const value = {
      agentId: 'test-value',
      name: 'test-value',
      voiceId: 'test-value',
      tags: ['test-value'],
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      lastCallTimeUnixSecs: 1,
    } as never;
    const wire = agentSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      name: 'test-value',
      voiceId: 'test-value',
      tags: ['test-value'],
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      lastCallTimeUnixSecs: 1,
      archived: true,
    } as unknown;
    expect(() => agentSummaryResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
