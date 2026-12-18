import { describe, it, expect } from '@jest/globals';
import {
  resellerWelcomeEmailResponse,
  resellerWelcomeEmailResponseRequest,
  resellerWelcomeEmailResponseResponse,
} from '../../../../src/api/types/ResellerWelcomeEmailResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerWelcomeEmailResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      copy: {
        detailsTable: [{}],
        subject: [{ value: 'test-value', type: 'text' }],
        heading: [{ value: 'test-value', type: 'text' }],
        greeting: [{ value: 'test-value', type: 'text' }],
        intro: [{ value: 'test-value', type: 'text' }],
        body: [{ value: 'test-value', type: 'text' }],
        ctaLabel: [{ value: 'test-value', type: 'text' }],
        closing: [{ value: 'test-value', type: 'text' }],
      },
      isDefault: true,
      language: 'en',
      allowedPlaceholders: ['test-value'],
      preview: {
        brandValues: { key: 'test-value' },
        fromLine: 'test-value',
        productName: 'test-value',
        logoUrl: 'test-value',
        brandColor: 'test-value',
        buttonTextColor: 'test-value',
      },
    } as never;
    const wire = resellerWelcomeEmailResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeEmailResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
