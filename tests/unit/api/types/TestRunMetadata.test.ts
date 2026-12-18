import { describe, it, expect } from '@jest/globals';
import {
  testRunMetadata,
  testRunMetadataRequest,
  testRunMetadataResponse,
} from '../../../../src/api/types/TestRunMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TestRunMetadata', () => {
  it('round-trips fully populated', () => {
    const value = {
      workspaceId: 'test-value',
      testName: 'test-value',
      ranByUserEmail: 'test-value',
      testType: 'llm',
    } as never;
    const wire = testRunMetadataRequest.jsonOrThrow(value);
    const roundTripped = testRunMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit testType', () => {
    const value = {
      workspaceId: 'test-value',
      testName: 'test-value',
      ranByUserEmail: 'test-value',
    } as never;
    const wire = testRunMetadataRequest.jsonOrThrow(value);
    const roundTripped = testRunMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string workspaceId', () => {
    const value = {
      workspaceId: 42,
      testName: 'test-value',
      ranByUserEmail: 'test-value',
      testType: 'llm',
    } as unknown;
    expect(() => testRunMetadataRequest.jsonOrThrow(value)).toThrow();
  });
});
