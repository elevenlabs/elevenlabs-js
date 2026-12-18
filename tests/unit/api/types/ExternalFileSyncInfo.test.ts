import { describe, it, expect } from '@jest/globals';
import {
  externalFileSyncInfo,
  externalFileSyncInfoRequest,
  externalFileSyncInfoResponse,
} from '../../../../src/api/types/ExternalFileSyncInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ExternalFileSyncInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 'test-value',
      integrationConnectionId: 'test-value',
      sourceParentEntityId: 'test-value',
      sourceMimeType: 'test-value',
      sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
      rootFolderId: 'test-value',
    } as never;
    const wire = externalFileSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = externalFileSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rootFolderId', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 'test-value',
      integrationConnectionId: 'test-value',
      sourceParentEntityId: 'test-value',
      sourceMimeType: 'test-value',
      sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = externalFileSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = externalFileSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sourceEntityId', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 42,
      integrationConnectionId: 'test-value',
      sourceParentEntityId: 'test-value',
      sourceMimeType: 'test-value',
      sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
      rootFolderId: 'test-value',
    } as unknown;
    expect(() => externalFileSyncInfoRequest.jsonOrThrow(value)).toThrow();
  });
});
