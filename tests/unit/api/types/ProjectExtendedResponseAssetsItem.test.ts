import { describe, it, expect } from '@jest/globals';
import {
  projectExtendedResponseAssetsItem,
  projectExtendedResponseAssetsItemRequest,
  projectExtendedResponseAssetsItemResponse,
} from '../../../../src/api/types/ProjectExtendedResponseAssetsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProjectExtendedResponseAssetsItem', () => {
  it('accepts branch: ProjectVideoResponseModel', () => {
    const value = {
      videoId: 'test-value',
      filename: 'test-value',
      signedUrl: 'test-value',
      signedPreviewUrl: 'test-value',
      offsetMs: 1,
      durationMs: 1,
      volumeGainDb: 1,
      muted: true,
      fadeInMs: 1,
      fadeOutMs: 1,
      width: 1,
      height: 1,
      codec: 'test-value',
      order: 'test-value',
      createdAtMs: 1,
      updatedAtMs: 1,
      error: 'test-value',
      thumbnailIntervalSeconds: 1,
      thumbnailSize: [1],
      thumbnailSheets: [
        { startThumbnailIndex: 1, thumbnailCount: 1, signedCloudUrl: 'test-value' },
      ],
      startTimeMs: 1,
      endTimeMs: 1,
      assetPreviewSignedUrl: 'test-value',
      sourceVideoId: 'test-value',
      sourceAssetId: 'test-value',
      sourcePlatformAssetId: 'test-value',
      pendingBlocksMetadata: { targetGlobalOffsetMs: 1, blockIds: ['test-value'] },
      pendingExternalAudiosMetadata: { targetGlobalOffsetMs: 1, externalAudioIds: ['test-value'] },
      speechImported: true,
      pendingTask: {
        type: 'preprocessing',
        progress: 1,
        startedAtMs: 1,
        updatedAtMs: 1,
        metadata: { key: {} },
      },
      audioTrackReady: true,
      exportFormatReady: true,
      currentSnapshotId: 'test-value',
      sourceContext: {
        generationId: 'test-value',
        prompt: 'test-value',
        modelId: 'test-value',
        modelProvider: 'test-value',
        generationSessionId: 'test-value',
        sessionIterationId: 'test-value',
        modelParameters: { key: {} },
      },
      analysis: {
        status: 'processing',
        data: {
          title: 'test-value',
          description: 'test-value',
          contentType: 'test-value',
          overallPacing: 'test-value',
        },
        updatedAtMs: 1,
      },
      transcription: {
        status: 'processing',
        data: {
          languageCode: 'test-value',
          text: 'test-value',
          words: ['test-value'],
          wordStartTimesMs: [1],
          wordEndTimesMs: [1],
          wordSpeakerIds: ['test-value'],
        },
        updatedAtMs: 1,
      },
      canvasPlacement: {
        xRelative: 1,
        yRelative: 1,
        scaleX: 1,
        scaleY: 1,
        pivotX: 1,
        pivotY: 1,
        skewX: 1,
        skewY: 1,
        cropTop: 1,
        cropRight: 1,
        cropBottom: 1,
        cropLeft: 1,
        flipX: true,
        flipY: true,
      },
      animation: { enterDurationMs: 1, exitDurationMs: 1 },
      playbackSpeed: 1,
      opacity: 0,
      trackId: 'test-value',
      previewJobProgress: 1,
      importSpeechProgress: 1,
      type: 'video',
    } as never;
    expect(() =>
      projectExtendedResponseAssetsItemResponse.parseOrThrow(
        projectExtendedResponseAssetsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ProjectExternalAudioResponseModel', () => {
    const value = {
      externalAudioId: 'test-value',
      filename: 'test-value',
      signedUrl: 'test-value',
      offsetMs: 1,
      durationMs: 1,
      startTimeMs: 1,
      endTimeMs: 1,
      order: 'test-value',
      trackId: 'test-value',
      createdAtMs: 1,
      updatedAtMs: 1,
      volumeGainDb: 1,
      muted: true,
      fadeInMs: 1,
      fadeOutMs: 1,
      sourceExternalAudioId: 'test-value',
      sourceAssetId: 'test-value',
      sourcePlatformAssetId: 'test-value',
      pendingBlocksMetadata: { targetGlobalOffsetMs: 1, blockIds: ['test-value'] },
      pendingExternalAudiosMetadata: { targetGlobalOffsetMs: 1, externalAudioIds: ['test-value'] },
      speechImported: true,
      pendingTask: {
        type: 'preprocessing',
        progress: 1,
        startedAtMs: 1,
        updatedAtMs: 1,
        metadata: { key: {} },
      },
      error: 'test-value',
      currentSnapshotId: 'test-value',
      sourceContext: {
        songId: 'test-value',
        chatId: 'test-value',
        title: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        languages: ['test-value'],
        isExplicit: true,
        bpm: 1,
        generationSettings: { key: {} },
        sourceType: 'song',
      },
      analysis: {
        status: 'processing',
        data: {
          title: 'test-value',
          description: 'test-value',
          contentType: 'test-value',
          overallPacing: 'test-value',
        },
        updatedAtMs: 1,
      },
      transcription: {
        status: 'processing',
        data: {
          languageCode: 'test-value',
          text: 'test-value',
          words: ['test-value'],
          wordStartTimesMs: [1],
          wordEndTimesMs: [1],
          wordSpeakerIds: ['test-value'],
        },
        updatedAtMs: 1,
      },
      importSpeechProgress: 1,
      type: 'audio',
    } as never;
    expect(() =>
      projectExtendedResponseAssetsItemResponse.parseOrThrow(
        projectExtendedResponseAssetsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ProjectImageResponseModel', () => {
    const value = {
      imageId: 'test-value',
      filename: 'test-value',
      signedUrl: 'test-value',
      thumbnailSignedUrl: 'test-value',
      source: 'upload',
      fileSizeBytes: 1,
      width: 1,
      height: 1,
      trackId: 'test-value',
      offsetMs: 1,
      durationMs: 1,
      order: 'test-value',
      canvasPlacement: {
        xRelative: 1,
        yRelative: 1,
        scaleX: 1,
        scaleY: 1,
        pivotX: 1,
        pivotY: 1,
        skewX: 1,
        skewY: 1,
        cropTop: 1,
        cropRight: 1,
        cropBottom: 1,
        cropLeft: 1,
        flipX: true,
        flipY: true,
      },
      animation: { enterDurationMs: 1, exitDurationMs: 1 },
      opacity: 0,
      createdAtMs: 1,
      updatedAtMs: 1,
      currentSnapshotId: 'test-value',
      sourceAssetId: 'test-value',
      sourcePlatformAssetId: 'test-value',
      error: 'test-value',
      pendingTask: {
        type: 'preprocessing',
        progress: 1,
        startedAtMs: 1,
        updatedAtMs: 1,
        metadata: { key: {} },
      },
      analysis: {
        status: 'processing',
        data: {
          title: 'test-value',
          description: 'test-value',
          contentType: 'test-value',
          moodAndStyle: 'test-value',
          compositionNotes: 'test-value',
          visibleText: 'test-value',
        },
        updatedAtMs: 1,
      },
      type: 'image',
    } as never;
    expect(() =>
      projectExtendedResponseAssetsItemResponse.parseOrThrow(
        projectExtendedResponseAssetsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
