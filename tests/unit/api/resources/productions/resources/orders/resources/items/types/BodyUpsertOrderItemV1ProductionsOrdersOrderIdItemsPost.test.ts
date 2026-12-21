import { describe, it, expect } from '@jest/globals';
import {
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost,
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostRequest,
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostResponse,
} from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/items/types/BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      request: {
        item: {
          mediaId: 'test-value',
          sourceLanguage: 'test-value',
          destinationLanguages: ['test-value'],
          includeCaptions: true,
          includeSourceCaptions: true,
          instructions: 'test-value',
          captionsSdh: true,
          kind: 'dub',
        },
        itemId: 'test-value',
      },
    } as never;
    const wire = bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
