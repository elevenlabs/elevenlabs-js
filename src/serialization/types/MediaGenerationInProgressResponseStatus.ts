import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mediaGenerationInProgressResponseStatus } from '../../api/types/MediaGenerationInProgressResponseStatus';

export const MediaGenerationInProgressResponseStatus: core.serialization.Schema<
  MediaGenerationInProgressResponseStatus.Raw,
  ElevenLabs.MediaGenerationInProgressResponseStatus
> = mediaGenerationInProgressResponseStatus;

export declare namespace MediaGenerationInProgressResponseStatus {
  export type Raw = 'pending' | 'generating';
}
