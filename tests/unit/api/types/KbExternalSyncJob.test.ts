import { describe, it, expect } from '@jest/globals';
import {
  kbExternalSyncJob,
  kbExternalSyncJobRequest,
  kbExternalSyncJobResponse,
} from '../../../../src/api/types/KbExternalSyncJob';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KbExternalSyncJob', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      syncType: 'full',
      itemsIdentified: 1,
      itemsProcessed: 1,
      errorMessage: 'test-value',
      startedAt: 1,
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      syncType: 'full',
      itemsIdentified: 1,
      itemsProcessed: 1,
      errorMessage: 'test-value',
      startedAt: 1,
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit syncType', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      itemsIdentified: 1,
      itemsProcessed: 1,
      errorMessage: 'test-value',
      startedAt: 1,
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit itemsIdentified', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      syncType: 'full',
      itemsProcessed: 1,
      errorMessage: 'test-value',
      startedAt: 1,
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit itemsProcessed', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      syncType: 'full',
      itemsIdentified: 1,
      errorMessage: 'test-value',
      startedAt: 1,
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorMessage', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      syncType: 'full',
      itemsIdentified: 1,
      itemsProcessed: 1,
      startedAt: 1,
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startedAt', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      syncType: 'full',
      itemsIdentified: 1,
      itemsProcessed: 1,
      errorMessage: 'test-value',
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit completedAt', () => {
    const value = {
      type: 'google_drive',
      folderId: 'test-value',
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      syncType: 'full',
      itemsIdentified: 1,
      itemsProcessed: 1,
      errorMessage: 'test-value',
      startedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = kbExternalSyncJobRequest.jsonOrThrow(value);
    const roundTripped = kbExternalSyncJobResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string folderId', () => {
    const value = {
      type: 'google_drive',
      folderId: 42,
      integrationConnectionId: 'test-value',
      triggeredBy: 'on_demand',
      status: 'queued',
      syncType: 'full',
      itemsIdentified: 1,
      itemsProcessed: 1,
      errorMessage: 'test-value',
      startedAt: 1,
      completedAt: 1,
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as unknown;
    expect(() => kbExternalSyncJobRequest.jsonOrThrow(value)).toThrow();
  });
});
