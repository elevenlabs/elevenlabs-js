import { describe, it, expect } from '@jest/globals';
import {
  dubOrderItemRequest,
  dubOrderItemRequestRequest,
  dubOrderItemRequestResponse,
} from '../../../../src/api/types/DubOrderItemRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubOrderItemRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      mediaId: 'test-value',
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      includeCaptions: true,
      includeSourceCaptions: true,
      instructions: 'test-value',
      captionsSdh: true,
    } as never;
    const wire = dubOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = dubOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit instructions', () => {
    const value = {
      mediaId: 'test-value',
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      includeCaptions: true,
      includeSourceCaptions: true,
      captionsSdh: true,
    } as never;
    const wire = dubOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = dubOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit captionsSdh', () => {
    const value = {
      mediaId: 'test-value',
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      includeCaptions: true,
      includeSourceCaptions: true,
      instructions: 'test-value',
    } as never;
    const wire = dubOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = dubOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string mediaId', () => {
    const value = {
      mediaId: 42,
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      includeCaptions: true,
      includeSourceCaptions: true,
      instructions: 'test-value',
      captionsSdh: true,
    } as unknown;
    expect(() => dubOrderItemRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
