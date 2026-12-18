import { describe, it, expect } from '@jest/globals';
import {
  receptionIntakeQuestion,
  receptionIntakeQuestionRequest,
  receptionIntakeQuestionResponse,
} from '../../../../src/api/types/ReceptionIntakeQuestion';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionIntakeQuestion', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      label: 'test-value',
      kind: 'text',
      options: ['test-value'],
      required: true,
      isActive: true,
    } as never;
    const wire = receptionIntakeQuestionRequest.jsonOrThrow(value);
    const roundTripped = receptionIntakeQuestionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      label: 'test-value',
      kind: 'text',
      options: ['test-value'],
      required: true,
      isActive: true,
    } as never;
    const wire = receptionIntakeQuestionRequest.jsonOrThrow(value);
    const roundTripped = receptionIntakeQuestionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit kind', () => {
    const value = {
      id: 'test-value',
      label: 'test-value',
      options: ['test-value'],
      required: true,
      isActive: true,
    } as never;
    const wire = receptionIntakeQuestionRequest.jsonOrThrow(value);
    const roundTripped = receptionIntakeQuestionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit options', () => {
    const value = {
      id: 'test-value',
      label: 'test-value',
      kind: 'text',
      required: true,
      isActive: true,
    } as never;
    const wire = receptionIntakeQuestionRequest.jsonOrThrow(value);
    const roundTripped = receptionIntakeQuestionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit required', () => {
    const value = {
      id: 'test-value',
      label: 'test-value',
      kind: 'text',
      options: ['test-value'],
      isActive: true,
    } as never;
    const wire = receptionIntakeQuestionRequest.jsonOrThrow(value);
    const roundTripped = receptionIntakeQuestionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = {
      id: 'test-value',
      label: 'test-value',
      kind: 'text',
      options: ['test-value'],
      required: true,
    } as never;
    const wire = receptionIntakeQuestionRequest.jsonOrThrow(value);
    const roundTripped = receptionIntakeQuestionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string label', () => {
    const value = {
      id: 'test-value',
      label: 42,
      kind: 'text',
      options: ['test-value'],
      required: true,
      isActive: true,
    } as unknown;
    expect(() => receptionIntakeQuestionRequest.jsonOrThrow(value)).toThrow();
  });
});
