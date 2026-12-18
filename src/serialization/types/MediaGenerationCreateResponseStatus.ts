import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mediaGenerationCreateResponseStatus } from '../../api/types/MediaGenerationCreateResponseStatus';

export const MediaGenerationCreateResponseStatus: core.serialization.Schema<
  MediaGenerationCreateResponseStatus.Raw,
  ElevenLabs.MediaGenerationCreateResponseStatus
> = mediaGenerationCreateResponseStatus;

export declare namespace MediaGenerationCreateResponseStatus {
  export type Raw = 'pending';
}
