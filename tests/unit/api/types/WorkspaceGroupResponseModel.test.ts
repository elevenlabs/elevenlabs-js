import { describe, it, expect } from '@jest/globals';
import {
  workspaceGroupResponseModel,
  workspaceGroupResponseModelRequest,
  workspaceGroupResponseModelResponse,
} from '../../../../src/api/types/WorkspaceGroupResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceGroupResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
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
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupUsageLimit', () => {
    const value = {
      name: 'test-value',
      id: 'test-value',
      members: ['test-value'],
      permissions: ['text_to_speech'],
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
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupPvcLimit', () => {
    const value = {
      name: 'test-value',
      id: 'test-value',
      members: ['test-value'],
      permissions: ['text_to_speech'],
      groupUsageLimit: 1,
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
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupConcurrencyLimit', () => {
    const value = {
      name: 'test-value',
      id: 'test-value',
      members: ['test-value'],
      permissions: ['text_to_speech'],
      groupUsageLimit: 1,
      groupPvcLimit: 1,
      groupDubbingConcurrencyLimit: 1,
      groupMusicConcurrencyLimit: 1,
      characterCount: 1,
      isScimSynced: true,
      scimGroup: {
        scimExternalId: 'test-value',
        displayName: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupDubbingConcurrencyLimit', () => {
    const value = {
      name: 'test-value',
      id: 'test-value',
      members: ['test-value'],
      permissions: ['text_to_speech'],
      groupUsageLimit: 1,
      groupPvcLimit: 1,
      groupConcurrencyLimit: 1,
      groupMusicConcurrencyLimit: 1,
      characterCount: 1,
      isScimSynced: true,
      scimGroup: {
        scimExternalId: 'test-value',
        displayName: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupMusicConcurrencyLimit', () => {
    const value = {
      name: 'test-value',
      id: 'test-value',
      members: ['test-value'],
      permissions: ['text_to_speech'],
      groupUsageLimit: 1,
      groupPvcLimit: 1,
      groupConcurrencyLimit: 1,
      groupDubbingConcurrencyLimit: 1,
      characterCount: 1,
      isScimSynced: true,
      scimGroup: {
        scimExternalId: 'test-value',
        displayName: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit characterCount', () => {
    const value = {
      name: 'test-value',
      id: 'test-value',
      members: ['test-value'],
      permissions: ['text_to_speech'],
      groupUsageLimit: 1,
      groupPvcLimit: 1,
      groupConcurrencyLimit: 1,
      groupDubbingConcurrencyLimit: 1,
      groupMusicConcurrencyLimit: 1,
      isScimSynced: true,
      scimGroup: {
        scimExternalId: 'test-value',
        displayName: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isScimSynced', () => {
    const value = {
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
      scimGroup: {
        scimExternalId: 'test-value',
        displayName: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scimGroup', () => {
    const value = {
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
      scimFrozen: true,
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scimFrozen', () => {
    const value = {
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
        seatType: 'workspace_admin',
      },
    } as never;
    const wire = workspaceGroupResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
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
        seatType: 'workspace_admin',
      },
      scimFrozen: true,
    } as unknown;
    expect(() => workspaceGroupResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
