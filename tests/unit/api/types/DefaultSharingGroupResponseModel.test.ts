import { describe, it, expect } from '@jest/globals';
import {
  defaultSharingGroupResponseModel,
  defaultSharingGroupResponseModelRequest,
  defaultSharingGroupResponseModelResponse,
} from '../../../../src/api/types/DefaultSharingGroupResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DefaultSharingGroupResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      group: {
        name: 'test-value',
        id: 'test-value',
        members: ['test-value'],
        permissions: ['text_to_speech'],
        groupUsageLimit: 1,
        groupPvcLimit: 1,
        groupConcurrencyLimit: 1,
        groupDubbingConcurrencyLimit: 1,
        groupMusicConcurrencyLimit: 1,
        characterCount: 1,
        isScimSynced: true,
        scimGroup: {
          scimExternalId: 'test-value',
          displayName: 'test-value',
          createdAtUnix: 1,
          updatedAtUnix: 1,
        },
        scimFrozen: true,
      },
      permissionLevel: 'admin',
    } as never;
    const wire = defaultSharingGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = defaultSharingGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
