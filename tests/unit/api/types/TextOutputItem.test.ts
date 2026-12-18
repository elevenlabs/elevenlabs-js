import { describe, it, expect } from '@jest/globals';
import {
  textOutputItem,
  textOutputItemRequest,
  textOutputItemResponse,
} from '../../../../src/api/types/TextOutputItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TextOutputItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'text',
      role: 'agent',
      id: 'test-value',
      text: 'test-value',
      createdAtUnixMs: 1,
    } as never;
    const wire = textOutputItemRequest.jsonOrThrow(value);
    const roundTripped = textOutputItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      role: 'agent',
      id: 'test-value',
      text: 'test-value',
      createdAtUnixMs: 1,
    } as never;
    const wire = textOutputItemRequest.jsonOrThrow(value);
    const roundTripped = textOutputItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = { type: 'text', role: 'agent', text: 'test-value', createdAtUnixMs: 1 } as never;
    const wire = textOutputItemRequest.jsonOrThrow(value);
    const roundTripped = textOutputItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnixMs', () => {
    const value = { type: 'text', role: 'agent', id: 'test-value', text: 'test-value' } as never;
    const wire = textOutputItemRequest.jsonOrThrow(value);
    const roundTripped = textOutputItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      type: 'text',
      role: 'agent',
      id: 'test-value',
      text: 42,
      createdAtUnixMs: 1,
    } as unknown;
    expect(() => textOutputItemRequest.jsonOrThrow(value)).toThrow();
  });
});
