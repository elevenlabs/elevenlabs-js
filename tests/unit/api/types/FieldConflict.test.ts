import { describe, it, expect } from '@jest/globals';
import {
  fieldConflict,
  fieldConflictRequest,
  fieldConflictResponse,
} from '../../../../src/api/types/FieldConflict';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FieldConflict', () => {
  it('round-trips fully populated', () => {
    const value = {
      path: 'test-value',
      section: 'conversation_config',
      baseValue: {},
      sourceValue: {},
      targetValue: {},
      id: 'test-value',
      acceptsCustomValue: true,
    } as never;
    const wire = fieldConflictRequest.jsonOrThrow(value);
    const roundTripped = fieldConflictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit baseValue', () => {
    const value = {
      path: 'test-value',
      section: 'conversation_config',
      sourceValue: {},
      targetValue: {},
      id: 'test-value',
      acceptsCustomValue: true,
    } as never;
    const wire = fieldConflictRequest.jsonOrThrow(value);
    const roundTripped = fieldConflictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceValue', () => {
    const value = {
      path: 'test-value',
      section: 'conversation_config',
      baseValue: {},
      targetValue: {},
      id: 'test-value',
      acceptsCustomValue: true,
    } as never;
    const wire = fieldConflictRequest.jsonOrThrow(value);
    const roundTripped = fieldConflictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetValue', () => {
    const value = {
      path: 'test-value',
      section: 'conversation_config',
      baseValue: {},
      sourceValue: {},
      id: 'test-value',
      acceptsCustomValue: true,
    } as never;
    const wire = fieldConflictRequest.jsonOrThrow(value);
    const roundTripped = fieldConflictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      path: 'test-value',
      section: 'conversation_config',
      baseValue: {},
      sourceValue: {},
      targetValue: {},
      acceptsCustomValue: true,
    } as never;
    const wire = fieldConflictRequest.jsonOrThrow(value);
    const roundTripped = fieldConflictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit acceptsCustomValue', () => {
    const value = {
      path: 'test-value',
      section: 'conversation_config',
      baseValue: {},
      sourceValue: {},
      targetValue: {},
      id: 'test-value',
    } as never;
    const wire = fieldConflictRequest.jsonOrThrow(value);
    const roundTripped = fieldConflictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string path', () => {
    const value = {
      path: 42,
      section: 'conversation_config',
      baseValue: {},
      sourceValue: {},
      targetValue: {},
      id: 'test-value',
      acceptsCustomValue: true,
    } as unknown;
    expect(() => fieldConflictRequest.jsonOrThrow(value)).toThrow();
  });
});
