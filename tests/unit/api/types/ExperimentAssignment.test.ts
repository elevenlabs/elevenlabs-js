import { describe, it, expect } from '@jest/globals';
import {
  experimentAssignment,
  experimentAssignmentRequest,
  experimentAssignmentResponse,
} from '../../../../src/api/types/ExperimentAssignment';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ExperimentAssignment', () => {
  it('round-trips fully populated', () => {
    const value = {
      key: 'test-value',
      variant: 'test-value',
      source: 'server_branch',
      experimentId: 'test-value',
    } as never;
    const wire = experimentAssignmentRequest.jsonOrThrow(value);
    const roundTripped = experimentAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit experimentId', () => {
    const value = { key: 'test-value', variant: 'test-value', source: 'server_branch' } as never;
    const wire = experimentAssignmentRequest.jsonOrThrow(value);
    const roundTripped = experimentAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string key', () => {
    const value = {
      key: 42,
      variant: 'test-value',
      source: 'server_branch',
      experimentId: 'test-value',
    } as unknown;
    expect(() => experimentAssignmentRequest.jsonOrThrow(value)).toThrow();
  });
});
