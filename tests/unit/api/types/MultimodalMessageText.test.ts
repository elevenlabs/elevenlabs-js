import { describe, it, expect } from '@jest/globals';
import {
  multimodalMessageText,
  multimodalMessageTextRequest,
  multimodalMessageTextResponse,
} from '../../../../src/api/types/MultimodalMessageText';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MultimodalMessageText', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      type: 'user_message',
      text: 'test-value',
      userIdentifier: 'test-value',
      sourceMedium: 'audio',
    } as never;
    const wire = multimodalMessageTextRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      type: 'user_message',
      text: 'test-value',
      userIdentifier: 'test-value',
      sourceMedium: 'audio',
    } as never;
    const wire = multimodalMessageTextRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      id: 'test-value',
      text: 'test-value',
      userIdentifier: 'test-value',
      sourceMedium: 'audio',
    } as never;
    const wire = multimodalMessageTextRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      id: 'test-value',
      type: 'user_message',
      userIdentifier: 'test-value',
      sourceMedium: 'audio',
    } as never;
    const wire = multimodalMessageTextRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userIdentifier', () => {
    const value = {
      id: 'test-value',
      type: 'user_message',
      text: 'test-value',
      sourceMedium: 'audio',
    } as never;
    const wire = multimodalMessageTextRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceMedium', () => {
    const value = {
      id: 'test-value',
      type: 'user_message',
      text: 'test-value',
      userIdentifier: 'test-value',
    } as never;
    const wire = multimodalMessageTextRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
