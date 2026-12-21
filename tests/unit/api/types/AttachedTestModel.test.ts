import { describe, it, expect } from '@jest/globals';
import {
  attachedTestModel,
  attachedTestModelRequest,
  attachedTestModelResponse,
} from '../../../../src/api/types/AttachedTestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AttachedTestModel', () => {
  it('round-trips fully populated', () => {
    const value = { testId: 'test-value', workflowNodeId: 'test-value' } as never;
    const wire = attachedTestModelRequest.jsonOrThrow(value);
    const roundTripped = attachedTestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflowNodeId', () => {
    const value = { testId: 'test-value' } as never;
    const wire = attachedTestModelRequest.jsonOrThrow(value);
    const roundTripped = attachedTestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string testId', () => {
    const value = { testId: 42, workflowNodeId: 'test-value' } as unknown;
    expect(() => attachedTestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
