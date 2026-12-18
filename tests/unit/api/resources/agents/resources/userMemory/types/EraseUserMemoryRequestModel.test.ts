import { describe, it, expect } from '@jest/globals';
import {
  eraseUserMemoryRequestModel,
  eraseUserMemoryRequestModelRequest,
  eraseUserMemoryRequestModelResponse,
} from '../../../../../../../../src/api/resources/agents/resources/userMemory/types/EraseUserMemoryRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EraseUserMemoryRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = { userId: 'test-value', optOut: true } as never;
    const wire = eraseUserMemoryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = eraseUserMemoryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit optOut', () => {
    const value = { userId: 'test-value' } as never;
    const wire = eraseUserMemoryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = eraseUserMemoryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string userId', () => {
    const value = { userId: 42, optOut: true } as unknown;
    expect(() => eraseUserMemoryRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
