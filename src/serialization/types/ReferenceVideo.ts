import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { referenceVideoRequest, referenceVideoResponse } from '../../api/types/ReferenceVideo';
import type { StudioClipLocator } from './StudioClipLocator';

export const ReferenceVideo: core.serialization.Schema<
  ReferenceVideo.Raw,
  ElevenLabs.ReferenceVideo
> = referenceVideoResponse;

export declare namespace ReferenceVideo {
  export interface Raw {
    generation_id?: string | null;
    content_asset_id?: string | null;
    template_node_id?: string | null;
    studio_clip?: StudioClipLocator.Raw | null;
  }
}
