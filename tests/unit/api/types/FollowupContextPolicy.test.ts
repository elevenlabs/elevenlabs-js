import { describe, it, expect } from '@jest/globals';
import {
  followupContextPolicy,
  followupContextPolicyRequest,
  followupContextPolicyResponse,
} from '../../../../src/api/types/FollowupContextPolicy';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FollowupContextPolicy', () => {
  it('round-trips fully populated', () => {
    const value = {
      callType: true,
      previousConversationId: true,
      previousSummary: true,
      previousTranscript: true,
    } as never;
    const wire = followupContextPolicyRequest.jsonOrThrow(value);
    const roundTripped = followupContextPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callType', () => {
    const value = {
      previousConversationId: true,
      previousSummary: true,
      previousTranscript: true,
    } as never;
    const wire = followupContextPolicyRequest.jsonOrThrow(value);
    const roundTripped = followupContextPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousConversationId', () => {
    const value = { callType: true, previousSummary: true, previousTranscript: true } as never;
    const wire = followupContextPolicyRequest.jsonOrThrow(value);
    const roundTripped = followupContextPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousSummary', () => {
    const value = {
      callType: true,
      previousConversationId: true,
      previousTranscript: true,
    } as never;
    const wire = followupContextPolicyRequest.jsonOrThrow(value);
    const roundTripped = followupContextPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousTranscript', () => {
    const value = { callType: true, previousConversationId: true, previousSummary: true } as never;
    const wire = followupContextPolicyRequest.jsonOrThrow(value);
    const roundTripped = followupContextPolicyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
