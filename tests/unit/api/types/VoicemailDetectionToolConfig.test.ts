import { describe, it, expect } from '@jest/globals';
import {
  voicemailDetectionToolConfig,
  voicemailDetectionToolConfigRequest,
  voicemailDetectionToolConfigResponse,
} from '../../../../src/api/types/VoicemailDetectionToolConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoicemailDetectionToolConfig', () => {
  it('round-trips fully populated', () => {
    const value = { voicemailMessage: 'test-value', followUpToolId: 'test-value' } as never;
    const wire = voicemailDetectionToolConfigRequest.jsonOrThrow(value);
    const roundTripped = voicemailDetectionToolConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voicemailMessage', () => {
    const value = { followUpToolId: 'test-value' } as never;
    const wire = voicemailDetectionToolConfigRequest.jsonOrThrow(value);
    const roundTripped = voicemailDetectionToolConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit followUpToolId', () => {
    const value = { voicemailMessage: 'test-value' } as never;
    const wire = voicemailDetectionToolConfigRequest.jsonOrThrow(value);
    const roundTripped = voicemailDetectionToolConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
