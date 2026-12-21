import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  studioClipLocatorRequest,
  studioClipLocatorResponse,
} from '../../api/types/StudioClipLocator';
import type { StudioClipLocatorClipType } from './StudioClipLocatorClipType';

export const StudioClipLocator: core.serialization.Schema<
  StudioClipLocator.Raw,
  ElevenLabs.StudioClipLocator
> = studioClipLocatorResponse;

export declare namespace StudioClipLocator {
  export interface Raw {
    project_id: string;
    chapter_id: string;
    clip_type: StudioClipLocatorClipType.Raw;
    clip_id: string;
    block_id?: string | null;
    preview_url?: string | null;
  }
}
