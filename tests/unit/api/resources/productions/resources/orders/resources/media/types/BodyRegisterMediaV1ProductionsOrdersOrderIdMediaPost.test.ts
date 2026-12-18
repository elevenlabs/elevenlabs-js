import { describe, it, expect } from '@jest/globals';
import {
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost,
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest,
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse,
} from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/media/types/BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      declaredLanguage: 'test-value',
      media: new ArrayBuffer(0),
      mediaUrl: 'test-value',
      mediaUrlFilename: 'test-value',
      mediaUrlContentType: 'test-value',
    } as never;
    const wire = bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit media', () => {
    const value = {
      declaredLanguage: 'test-value',
      mediaUrl: 'test-value',
      mediaUrlFilename: 'test-value',
      mediaUrlContentType: 'test-value',
    } as never;
    const wire = bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mediaUrl', () => {
    const value = {
      declaredLanguage: 'test-value',
      media: new ArrayBuffer(0),
      mediaUrlFilename: 'test-value',
      mediaUrlContentType: 'test-value',
    } as never;
    const wire = bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mediaUrlFilename', () => {
    const value = {
      declaredLanguage: 'test-value',
      media: new ArrayBuffer(0),
      mediaUrl: 'test-value',
      mediaUrlContentType: 'test-value',
    } as never;
    const wire = bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mediaUrlContentType', () => {
    const value = {
      declaredLanguage: 'test-value',
      media: new ArrayBuffer(0),
      mediaUrl: 'test-value',
      mediaUrlFilename: 'test-value',
    } as never;
    const wire = bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string declaredLanguage', () => {
    const value = {
      declaredLanguage: 42,
      media: new ArrayBuffer(0),
      mediaUrl: 'test-value',
      mediaUrlFilename: 'test-value',
      mediaUrlContentType: 'test-value',
    } as unknown;
    expect(() =>
      bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
