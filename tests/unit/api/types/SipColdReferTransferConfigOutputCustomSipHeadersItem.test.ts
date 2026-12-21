import { describe, it, expect } from '@jest/globals';
import {
  sipColdReferTransferConfigOutputCustomSipHeadersItem,
  sipColdReferTransferConfigOutputCustomSipHeadersItemRequest,
  sipColdReferTransferConfigOutputCustomSipHeadersItemResponse,
} from '../../../../src/api/types/SipColdReferTransferConfigOutputCustomSipHeadersItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipColdReferTransferConfigOutputCustomSipHeadersItem', () => {
  it('accepts branch: CustomSipHeader', () => {
    const value = { key: 'test-value', value: 'test-value', type: 'static' } as never;
    expect(() =>
      sipColdReferTransferConfigOutputCustomSipHeadersItemResponse.parseOrThrow(
        sipColdReferTransferConfigOutputCustomSipHeadersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CustomSipHeaderWithDynamicVariable', () => {
    const value = { value: 'test-value', type: 'dynamic', key: 'test-value' } as never;
    expect(() =>
      sipColdReferTransferConfigOutputCustomSipHeadersItemResponse.parseOrThrow(
        sipColdReferTransferConfigOutputCustomSipHeadersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
