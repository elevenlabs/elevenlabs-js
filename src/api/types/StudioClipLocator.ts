import * as core from '../../core';
import { StudioClipLocatorClipType, studioClipLocatorClipType } from './StudioClipLocatorClipType';

/**
 * Coordinates of a clip inside a Studio project: the payload of a studio_clip reference.
 */
export interface StudioClipLocator {
  projectId: string;
  chapterId: string;
  clipType: StudioClipLocatorClipType;
  clipId: string;
  blockId?: string;
  previewUrl?: string;
}
/**
 * zurg schema for the StudioClipLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const studioClipLocator: core.serialization.Schema<any, StudioClipLocator> =
  core.serialization.object({
    projectId: core.serialization.property('project_id', core.serialization.string()),
    chapterId: core.serialization.property('chapter_id', core.serialization.string()),
    clipType: core.serialization.property(
      'clip_type',
      core.serialization.lazy(() => studioClipLocatorClipType),
    ),
    clipId: core.serialization.property('clip_id', core.serialization.string()),
    blockId: core.serialization.property('block_id', core.serialization.string().optional()),
    previewUrl: core.serialization.property('preview_url', core.serialization.string().optional()),
  });
export const studioClipLocatorResponse = studioClipLocator;
export const studioClipLocatorRequest = studioClipLocator;
