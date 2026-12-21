import { describe, it, expect } from '@jest/globals';
import {
  additionalFormatResponseModel,
  additionalFormatResponseModelRequest,
  additionalFormatResponseModelResponse,
} from '../../../../src/api/types/AdditionalFormatResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AdditionalFormatResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      requestedFormat: 'test-value',
      fileExtension: 'test-value',
      contentType: 'test-value',
      isBase64Encoded: true,
      content: 'test-value',
    } as never;
    const wire = additionalFormatResponseModelRequest.jsonOrThrow(value);
    const roundTripped = additionalFormatResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string requestedFormat', () => {
    const value = {
      requestedFormat: 42,
      fileExtension: 'test-value',
      contentType: 'test-value',
      isBase64Encoded: true,
      content: 'test-value',
    } as unknown;
    expect(() => additionalFormatResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
