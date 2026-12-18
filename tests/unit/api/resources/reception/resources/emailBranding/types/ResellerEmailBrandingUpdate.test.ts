import { describe, it, expect } from '@jest/globals';
import {
  resellerEmailBrandingUpdate,
  resellerEmailBrandingUpdateRequest,
  resellerEmailBrandingUpdateResponse,
} from '../../../../../../../../src/api/resources/reception/resources/emailBranding/types/ResellerEmailBrandingUpdate';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerEmailBrandingUpdate', () => {
  it('round-trips fully populated', () => {
    const value = {
      brandColor: 'test-value',
      buttonTextColor: 'test-value',
      language: 'en',
    } as never;
    const wire = resellerEmailBrandingUpdateRequest.jsonOrThrow(value);
    const roundTripped = resellerEmailBrandingUpdateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit brandColor', () => {
    const value = { buttonTextColor: 'test-value', language: 'en' } as never;
    const wire = resellerEmailBrandingUpdateRequest.jsonOrThrow(value);
    const roundTripped = resellerEmailBrandingUpdateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit buttonTextColor', () => {
    const value = { brandColor: 'test-value', language: 'en' } as never;
    const wire = resellerEmailBrandingUpdateRequest.jsonOrThrow(value);
    const roundTripped = resellerEmailBrandingUpdateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = { brandColor: 'test-value', buttonTextColor: 'test-value' } as never;
    const wire = resellerEmailBrandingUpdateRequest.jsonOrThrow(value);
    const roundTripped = resellerEmailBrandingUpdateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
