import { describe, it, expect } from '@jest/globals';
import {
  receptionWidgetAppearance,
  receptionWidgetAppearanceRequest,
  receptionWidgetAppearanceResponse,
} from '../../../../src/api/types/ReceptionWidgetAppearance';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionWidgetAppearance', () => {
  it('round-trips fully populated', () => {
    const value = {
      orbColor1: 'test-value',
      orbColor2: 'test-value',
      variant: 'tiny',
      placement: 'top-left',
      dismissible: true,
      mainLabel: 'test-value',
      startCall: 'test-value',
    } as never;
    const wire = receptionWidgetAppearanceRequest.jsonOrThrow(value);
    const roundTripped = receptionWidgetAppearanceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mainLabel', () => {
    const value = {
      orbColor1: 'test-value',
      orbColor2: 'test-value',
      variant: 'tiny',
      placement: 'top-left',
      dismissible: true,
      startCall: 'test-value',
    } as never;
    const wire = receptionWidgetAppearanceRequest.jsonOrThrow(value);
    const roundTripped = receptionWidgetAppearanceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startCall', () => {
    const value = {
      orbColor1: 'test-value',
      orbColor2: 'test-value',
      variant: 'tiny',
      placement: 'top-left',
      dismissible: true,
      mainLabel: 'test-value',
    } as never;
    const wire = receptionWidgetAppearanceRequest.jsonOrThrow(value);
    const roundTripped = receptionWidgetAppearanceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string orbColor1', () => {
    const value = {
      orbColor1: 42,
      orbColor2: 'test-value',
      variant: 'tiny',
      placement: 'top-left',
      dismissible: true,
      mainLabel: 'test-value',
      startCall: 'test-value',
    } as unknown;
    expect(() => receptionWidgetAppearanceRequest.jsonOrThrow(value)).toThrow();
  });
});
