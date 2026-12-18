import { describe, it, expect } from '@jest/globals';
import {
  updateStateToolSuccessModelInput,
  updateStateToolSuccessModelInputRequest,
  updateStateToolSuccessModelInputResponse,
} from '../../../../src/api/types/UpdateStateToolSuccessModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateStateToolSuccessModelInput', () => {
  it('round-trips fully populated', () => {
    const value = { status: 'success', updates: { key: {} } } as never;
    const wire = updateStateToolSuccessModelInputRequest.jsonOrThrow(value);
    const roundTripped = updateStateToolSuccessModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = { updates: { key: {} } } as never;
    const wire = updateStateToolSuccessModelInputRequest.jsonOrThrow(value);
    const roundTripped = updateStateToolSuccessModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updates', () => {
    const value = { status: 'success' } as never;
    const wire = updateStateToolSuccessModelInputRequest.jsonOrThrow(value);
    const roundTripped = updateStateToolSuccessModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
