import { describe, it, expect } from '@jest/globals';
import {
  replicateVoiceToIsolatedEnvironmentRequestModel,
  replicateVoiceToIsolatedEnvironmentRequestModelRequest,
  replicateVoiceToIsolatedEnvironmentRequestModelResponse,
} from '../../../../../../src/api/resources/voices/types/ReplicateVoiceToIsolatedEnvironmentRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReplicateVoiceToIsolatedEnvironmentRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = { targetWorkspaceId: 'test-value', preserveVoiceId: true } as never;
    const wire = replicateVoiceToIsolatedEnvironmentRequestModelRequest.jsonOrThrow(value);
    const roundTripped = replicateVoiceToIsolatedEnvironmentRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveVoiceId', () => {
    const value = { targetWorkspaceId: 'test-value' } as never;
    const wire = replicateVoiceToIsolatedEnvironmentRequestModelRequest.jsonOrThrow(value);
    const roundTripped = replicateVoiceToIsolatedEnvironmentRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string targetWorkspaceId', () => {
    const value = { targetWorkspaceId: 42, preserveVoiceId: true } as unknown;
    expect(() =>
      replicateVoiceToIsolatedEnvironmentRequestModelRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
