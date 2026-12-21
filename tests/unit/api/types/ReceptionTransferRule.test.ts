import { describe, it, expect } from '@jest/globals';
import {
  receptionTransferRule,
  receptionTransferRuleRequest,
  receptionTransferRuleResponse,
} from '../../../../src/api/types/ReceptionTransferRule';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionTransferRule', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      phoneNumber: 'test-value',
      condition: 'test-value',
      postDialDigits: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionTransferRuleRequest.jsonOrThrow(value);
    const roundTripped = receptionTransferRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit postDialDigits', () => {
    const value = {
      label: 'test-value',
      phoneNumber: 'test-value',
      condition: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionTransferRuleRequest.jsonOrThrow(value);
    const roundTripped = receptionTransferRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      label: 'test-value',
      phoneNumber: 'test-value',
      condition: 'test-value',
      postDialDigits: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionTransferRuleRequest.jsonOrThrow(value);
    const roundTripped = receptionTransferRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      label: 'test-value',
      phoneNumber: 'test-value',
      condition: 'test-value',
      postDialDigits: 'test-value',
      id: 'test-value',
      updatedAtUnix: 1,
    } as never;
    const wire = receptionTransferRuleRequest.jsonOrThrow(value);
    const roundTripped = receptionTransferRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnix', () => {
    const value = {
      label: 'test-value',
      phoneNumber: 'test-value',
      condition: 'test-value',
      postDialDigits: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
    } as never;
    const wire = receptionTransferRuleRequest.jsonOrThrow(value);
    const roundTripped = receptionTransferRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string label', () => {
    const value = {
      label: 42,
      phoneNumber: 'test-value',
      condition: 'test-value',
      postDialDigits: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as unknown;
    expect(() => receptionTransferRuleRequest.jsonOrThrow(value)).toThrow();
  });
});
