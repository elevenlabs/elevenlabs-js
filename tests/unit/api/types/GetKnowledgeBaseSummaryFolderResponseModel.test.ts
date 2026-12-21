import { describe, it, expect } from '@jest/globals';
import {
  getKnowledgeBaseSummaryFolderResponseModel,
  getKnowledgeBaseSummaryFolderResponseModelRequest,
  getKnowledgeBaseSummaryFolderResponseModelResponse,
} from '../../../../src/api/types/GetKnowledgeBaseSummaryFolderResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetKnowledgeBaseSummaryFolderResponseModel', () => {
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
      folderPath: [{ id: 'test-value' }],
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    const wire = getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseSummaryFolderResponseModelResponse.parseOrThrow(wire);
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
      folderPath: [{ id: 'test-value' }],
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    const wire = getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseSummaryFolderResponseModelResponse.parseOrThrow(wire);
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
      folderPath: [{ id: 'test-value' }],
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    const wire = getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseSummaryFolderResponseModelResponse.parseOrThrow(wire);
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
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    const wire = getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseSummaryFolderResponseModelResponse.parseOrThrow(wire);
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
      folderPath: [{ id: 'test-value' }],
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    } as never;
    const wire = getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseSummaryFolderResponseModelResponse.parseOrThrow(wire);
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
      folderPath: [{ id: 'test-value' }],
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      childrenCount: 1,
      documentCount: 1,
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseSummaryFolderResponseModelResponse.parseOrThrow(wire);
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
      folderPath: [{ id: 'test-value' }],
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    } as never;
    const wire = getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseSummaryFolderResponseModelResponse.parseOrThrow(wire);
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
      folderPath: [{ id: 'test-value' }],
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    } as unknown;
    expect(() => getKnowledgeBaseSummaryFolderResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
