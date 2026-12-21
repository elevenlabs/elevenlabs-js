import { describe, it, expect } from '@jest/globals';
import {
  getKnowledgeBaseFolderResponseModel,
  getKnowledgeBaseFolderResponseModelRequest,
  getKnowledgeBaseFolderResponseModelResponse,
} from '../../../../src/api/types/GetKnowledgeBaseFolderResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetKnowledgeBaseFolderResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      isFrozen: true,
      activeSyncJob: {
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
      },
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderParentId', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      isFrozen: true,
      activeSyncJob: {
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
      },
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chunkingOverride', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      isFrozen: true,
      activeSyncJob: {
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
      },
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderPath', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      isFrozen: true,
      activeSyncJob: {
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
      },
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoSyncInfo', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      isFrozen: true,
      activeSyncJob: {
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
      },
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit externalSyncInfo', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      isFrozen: true,
      activeSyncJob: {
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
      },
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isFrozen', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      activeSyncJob: {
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
      },
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit activeSyncJob', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFolderResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        rootFolderId: 'test-value',
        syncCursor: 'test-value',
        lastSyncAt: 1,
      },
      isFrozen: true,
      activeSyncJob: {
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
      },
    } as unknown;
    expect(() => getKnowledgeBaseFolderResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
