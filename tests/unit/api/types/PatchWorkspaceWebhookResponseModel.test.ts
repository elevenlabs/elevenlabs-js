import { describe, it, expect } from '@jest/globals';
import {
  patchWorkspaceWebhookResponseModel,
  patchWorkspaceWebhookResponseModelRequest,
  patchWorkspaceWebhookResponseModelResponse,
} from '../../../../src/api/types/PatchWorkspaceWebhookResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PatchWorkspaceWebhookResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { status: 'test-value' } as never;
    const wire = patchWorkspaceWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = patchWorkspaceWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string status', () => {
    const value = { status: 42 } as unknown;
    expect(() => patchWorkspaceWebhookResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
