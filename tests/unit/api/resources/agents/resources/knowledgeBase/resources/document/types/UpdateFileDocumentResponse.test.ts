import { describe, it, expect } from '@jest/globals';
import {
  updateFileDocumentResponse,
  updateFileDocumentResponseRequest,
  updateFileDocumentResponseResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/document/types/UpdateFileDocumentResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateFileDocumentResponse', () => {
  it('accepts branch: GetKnowledgeBaseUrlResponseModel', () => {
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
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      type: 'url',
      url: 'test-value',
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
    } as never;
    expect(() =>
      updateFileDocumentResponseResponse.parseOrThrow(
        updateFileDocumentResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GetKnowledgeBaseFileResponseModel', () => {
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
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      type: 'file',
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
        enqueuedAt: 1,
        startedAt: 1,
        completedAt: 1,
        lastSyncedAt: 1,
        errorMessage: 'test-value',
      },
      isFrozen: true,
    } as never;
    expect(() =>
      updateFileDocumentResponseResponse.parseOrThrow(
        updateFileDocumentResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GetKnowledgeBaseTextResponseModel', () => {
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
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      type: 'text',
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
    } as never;
    expect(() =>
      updateFileDocumentResponseResponse.parseOrThrow(
        updateFileDocumentResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GetKnowledgeBaseFolderResponseModel', () => {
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
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      type: 'folder',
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
    expect(() =>
      updateFileDocumentResponseResponse.parseOrThrow(
        updateFileDocumentResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
