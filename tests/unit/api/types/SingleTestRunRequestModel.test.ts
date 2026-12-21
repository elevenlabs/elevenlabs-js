import { describe, it, expect } from '@jest/globals';
import {
  singleTestRunRequestModel,
  singleTestRunRequestModelRequest,
  singleTestRunRequestModelResponse,
} from '../../../../src/api/types/SingleTestRunRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SingleTestRunRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      testId: 'test-value',
      workflowNodeId: 'test-value',
      rootFolderId: 'test-value',
      rootFolderName: 'test-value',
    } as never;
    const wire = singleTestRunRequestModelRequest.jsonOrThrow(value);
    const roundTripped = singleTestRunRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflowNodeId', () => {
    const value = {
      testId: 'test-value',
      rootFolderId: 'test-value',
      rootFolderName: 'test-value',
    } as never;
    const wire = singleTestRunRequestModelRequest.jsonOrThrow(value);
    const roundTripped = singleTestRunRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rootFolderId', () => {
    const value = {
      testId: 'test-value',
      workflowNodeId: 'test-value',
      rootFolderName: 'test-value',
    } as never;
    const wire = singleTestRunRequestModelRequest.jsonOrThrow(value);
    const roundTripped = singleTestRunRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rootFolderName', () => {
    const value = {
      testId: 'test-value',
      workflowNodeId: 'test-value',
      rootFolderId: 'test-value',
    } as never;
    const wire = singleTestRunRequestModelRequest.jsonOrThrow(value);
    const roundTripped = singleTestRunRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string testId', () => {
    const value = {
      testId: 42,
      workflowNodeId: 'test-value',
      rootFolderId: 'test-value',
      rootFolderName: 'test-value',
    } as unknown;
    expect(() => singleTestRunRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
