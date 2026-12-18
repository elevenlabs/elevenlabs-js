import { describe, it, expect } from '@jest/globals';
import {
  resourceMetadataResponseModel,
  resourceMetadataResponseModelRequest,
  resourceMetadataResponseModelResponse,
} from '../../../../src/api/types/ResourceMetadataResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResourceMetadataResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      resourceId: 'test-value',
      resourceName: 'test-value',
      resourceType: 'voice',
      creatorUserId: 'test-value',
      anonymousAccessLevelOverride: 'admin',
      roleToGroupIds: { key: ['test-value'] },
      shareOptions: [{ name: 'test-value', id: 'test-value', type: 'user' }],
    } as never;
    const wire = resourceMetadataResponseModelRequest.jsonOrThrow(value);
    const roundTripped = resourceMetadataResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string resourceId', () => {
    const value = {
      resourceId: 42,
      resourceName: 'test-value',
      resourceType: 'voice',
      creatorUserId: 'test-value',
      anonymousAccessLevelOverride: 'admin',
      roleToGroupIds: { key: ['test-value'] },
      shareOptions: [{ name: 'test-value', id: 'test-value', type: 'user' }],
    } as unknown;
    expect(() => resourceMetadataResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
