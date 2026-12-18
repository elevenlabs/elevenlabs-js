import { describe, it, expect } from '@jest/globals';
import {
  getKnowledgeBaseFileResponseModel,
  getKnowledgeBaseFileResponseModelRequest,
  getKnowledgeBaseFileResponseModelResponse,
} from '../../../../src/api/types/GetKnowledgeBaseFileResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetKnowledgeBaseFileResponseModel', () => {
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentFormat', () => {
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
      extractedInnerHtml: 'test-value',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit refreshStatus', () => {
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      isFrozen: true,
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
    } as never;
    const wire = getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseFileResponseModelResponse.parseOrThrow(wire);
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
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      filename: 'test-value',
      externalSyncInfo: {
        type: 'google_drive',
        sourceEntityId: 'test-value',
        integrationConnectionId: 'test-value',
        sourceParentEntityId: 'test-value',
        sourceMimeType: 'test-value',
        sourceModifiedTime: new Date('2024-01-01T00:00:00.000Z'),
        rootFolderId: 'test-value',
      },
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
      refreshStatus: {
        status: 'queued',
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as unknown;
    expect(() => getKnowledgeBaseFileResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
