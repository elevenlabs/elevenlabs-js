import { describe, it, expect } from '@jest/globals';
import {
  transferToAgentToolResultErrorModel,
  transferToAgentToolResultErrorModelRequest,
  transferToAgentToolResultErrorModelResponse,
} from '../../../../src/api/types/TransferToAgentToolResultErrorModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferToAgentToolResultErrorModel', () => {
  it('round-trips fully populated', () => {
    const value = { status: 'error', fromAgent: 'test-value', error: 'test-value' } as never;
    const wire = transferToAgentToolResultErrorModelRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultErrorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = { fromAgent: 'test-value', error: 'test-value' } as never;
    const wire = transferToAgentToolResultErrorModelRequest.jsonOrThrow(value);
    const roundTripped = transferToAgentToolResultErrorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string fromAgent', () => {
    const value = { status: 'error', fromAgent: 42, error: 'test-value' } as unknown;
    expect(() => transferToAgentToolResultErrorModelRequest.jsonOrThrow(value)).toThrow();
  });
});
