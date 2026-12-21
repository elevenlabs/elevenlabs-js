import { describe, it, expect } from '@jest/globals';
import {
  testToolResultModel,
  testToolResultModelRequest,
  testToolResultModelResponse,
} from '../../../../src/api/types/TestToolResultModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TestToolResultModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      reason: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
    } as never;
    const wire = testToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = testToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = { reason: 'test-value', toAgent: 'test-value', toNode: 'test-value' } as never;
    const wire = testToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = testToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reason', () => {
    const value = { status: 'success', toAgent: 'test-value', toNode: 'test-value' } as never;
    const wire = testToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = testToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toAgent', () => {
    const value = { status: 'success', reason: 'test-value', toNode: 'test-value' } as never;
    const wire = testToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = testToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toNode', () => {
    const value = { status: 'success', reason: 'test-value', toAgent: 'test-value' } as never;
    const wire = testToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = testToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
