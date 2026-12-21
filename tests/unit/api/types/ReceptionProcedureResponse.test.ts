import { describe, it, expect } from '@jest/globals';
import {
  receptionProcedureResponse,
  receptionProcedureResponseRequest,
  receptionProcedureResponseResponse,
} from '../../../../src/api/types/ReceptionProcedureResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionProcedureResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      trigger: 'test-value',
      body: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      sourceKey: 'test-value',
      missingTools: ['test-value'],
    } as never;
    const wire = receptionProcedureResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionProcedureResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit body', () => {
    const value = {
      name: 'test-value',
      trigger: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      sourceKey: 'test-value',
      missingTools: ['test-value'],
    } as never;
    const wire = receptionProcedureResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionProcedureResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      name: 'test-value',
      trigger: 'test-value',
      body: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      sourceKey: 'test-value',
      missingTools: ['test-value'],
    } as never;
    const wire = receptionProcedureResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionProcedureResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      name: 'test-value',
      trigger: 'test-value',
      body: 'test-value',
      id: 'test-value',
      updatedAtUnix: 1,
      sourceKey: 'test-value',
      missingTools: ['test-value'],
    } as never;
    const wire = receptionProcedureResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionProcedureResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnix', () => {
    const value = {
      name: 'test-value',
      trigger: 'test-value',
      body: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      sourceKey: 'test-value',
      missingTools: ['test-value'],
    } as never;
    const wire = receptionProcedureResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionProcedureResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceKey', () => {
    const value = {
      name: 'test-value',
      trigger: 'test-value',
      body: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      missingTools: ['test-value'],
    } as never;
    const wire = receptionProcedureResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionProcedureResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit missingTools', () => {
    const value = {
      name: 'test-value',
      trigger: 'test-value',
      body: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      sourceKey: 'test-value',
    } as never;
    const wire = receptionProcedureResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionProcedureResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      trigger: 'test-value',
      body: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      sourceKey: 'test-value',
      missingTools: ['test-value'],
    } as unknown;
    expect(() => receptionProcedureResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
