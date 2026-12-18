import { describe, it, expect } from '@jest/globals';
import {
  pendingCancellationResponseModel,
  pendingCancellationResponseModelRequest,
  pendingCancellationResponseModelResponse,
} from '../../../../src/api/types/PendingCancellationResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PendingCancellationResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { timestampSeconds: 1 } as never;
    const wire = pendingCancellationResponseModelRequest.jsonOrThrow(value);
    const roundTripped = pendingCancellationResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric timestampSeconds', () => {
    const value = { timestampSeconds: 'not-a-number' } as unknown;
    expect(() => pendingCancellationResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
