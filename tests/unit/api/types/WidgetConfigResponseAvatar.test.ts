import { describe, it, expect } from '@jest/globals';
import {
  widgetConfigResponseAvatar,
  widgetConfigResponseAvatarRequest,
  widgetConfigResponseAvatarResponse,
} from '../../../../src/api/types/WidgetConfigResponseAvatar';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WidgetConfigResponseAvatar', () => {
  it('accepts branch: OrbAvatar', () => {
    const value = { color1: 'test-value', color2: 'test-value', type: 'orb' } as never;
    expect(() =>
      widgetConfigResponseAvatarResponse.parseOrThrow(
        widgetConfigResponseAvatarRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: UrlAvatar', () => {
    const value = { customUrl: 'test-value', type: 'url' } as never;
    expect(() =>
      widgetConfigResponseAvatarResponse.parseOrThrow(
        widgetConfigResponseAvatarRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ImageAvatar', () => {
    const value = { url: 'test-value', type: 'image' } as never;
    expect(() =>
      widgetConfigResponseAvatarResponse.parseOrThrow(
        widgetConfigResponseAvatarRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
