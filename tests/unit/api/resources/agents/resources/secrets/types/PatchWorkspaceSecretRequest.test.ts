import { describe, it, expect } from '@jest/globals';
import {
  patchWorkspaceSecretRequest,
  patchWorkspaceSecretRequestRequest,
  patchWorkspaceSecretRequestResponse,
} from '../../../../../../../../src/api/resources/agents/resources/secrets/types/PatchWorkspaceSecretRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PatchWorkspaceSecretRequest', () => {
  it('round-trips fully populated', () => {
    const value = { type: 'update', name: 'test-value', value: 'test-value' } as never;
    const wire = patchWorkspaceSecretRequestRequest.jsonOrThrow(value);
    const roundTripped = patchWorkspaceSecretRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { type: 'update', name: 42, value: 'test-value' } as unknown;
    expect(() => patchWorkspaceSecretRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
