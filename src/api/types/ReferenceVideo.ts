import * as core from '../../core';
import { StudioClipLocator, studioClipLocator } from './StudioClipLocator';

export interface ReferenceVideo {
  generationId?: string;
  contentAssetId?: string;
  templateNodeId?: string;
  studioClip?: StudioClipLocator;
}
/**
 * zurg schema for the ReferenceVideo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const referenceVideo: core.serialization.Schema<any, ReferenceVideo> =
  core.serialization.object({
    generationId: core.serialization.property(
      'generation_id',
      core.serialization.string().optional(),
    ),
    contentAssetId: core.serialization.property(
      'content_asset_id',
      core.serialization.string().optional(),
    ),
    templateNodeId: core.serialization.property(
      'template_node_id',
      core.serialization.string().optional(),
    ),
    studioClip: core.serialization.property(
      'studio_clip',
      core.serialization.lazy(() => studioClipLocator).optional(),
    ),
  });
export const referenceVideoResponse = referenceVideo;
export const referenceVideoRequest = referenceVideo;
