import { describe, it, expect } from '@jest/globals';
import {
  manualVerificationFileResponse,
  manualVerificationFileResponseRequest,
  manualVerificationFileResponseResponse,
} from '../../../../src/api/types/ManualVerificationFileResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ManualVerificationFileResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      fileId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      uploadDateUnix: 1,
    } as never;
    const wire = manualVerificationFileResponseRequest.jsonOrThrow(value);
    const roundTripped = manualVerificationFileResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string fileId', () => {
    const value = {
      fileId: 42,
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      uploadDateUnix: 1,
    } as unknown;
    expect(() => manualVerificationFileResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
