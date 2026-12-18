import { describe, it, expect } from '@jest/globals';
import {
  externalFolderSyncInfo,
  externalFolderSyncInfoRequest,
  externalFolderSyncInfoResponse,
} from '../../../../src/api/types/ExternalFolderSyncInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ExternalFolderSyncInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 'test-value',
      integrationConnectionId: 'test-value',
      rootFolderId: 'test-value',
      syncCursor: 'test-value',
      lastSyncAt: 1,
    } as never;
    const wire = externalFolderSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = externalFolderSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rootFolderId', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 'test-value',
      integrationConnectionId: 'test-value',
      syncCursor: 'test-value',
      lastSyncAt: 1,
    } as never;
    const wire = externalFolderSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = externalFolderSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit syncCursor', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 'test-value',
      integrationConnectionId: 'test-value',
      rootFolderId: 'test-value',
      lastSyncAt: 1,
    } as never;
    const wire = externalFolderSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = externalFolderSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastSyncAt', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 'test-value',
      integrationConnectionId: 'test-value',
      rootFolderId: 'test-value',
      syncCursor: 'test-value',
    } as never;
    const wire = externalFolderSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = externalFolderSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sourceEntityId', () => {
    const value = {
      type: 'google_drive',
      sourceEntityId: 42,
      integrationConnectionId: 'test-value',
      rootFolderId: 'test-value',
      syncCursor: 'test-value',
      lastSyncAt: 1,
    } as unknown;
    expect(() => externalFolderSyncInfoRequest.jsonOrThrow(value)).toThrow();
  });
});
