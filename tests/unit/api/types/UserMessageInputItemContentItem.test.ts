import { describe, it, expect } from '@jest/globals';
import {
  userMessageInputItemContentItem,
  userMessageInputItemContentItemRequest,
  userMessageInputItemContentItemResponse,
} from '../../../../src/api/types/UserMessageInputItemContentItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UserMessageInputItemContentItem', () => {
  it('accepts branch: TextContentPart', () => {
    const value = { type: 'text', text: 'test-value' } as never;
    expect(() =>
      userMessageInputItemContentItemResponse.parseOrThrow(
        userMessageInputItemContentItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: FileContentPart', () => {
    const value = {
      type: 'file',
      source: {
        type: 'base64',
        filename: 'test-value',
        mediaType: 'image/png',
        data: 'test-value',
      },
    } as never;
    expect(() =>
      userMessageInputItemContentItemResponse.parseOrThrow(
        userMessageInputItemContentItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
