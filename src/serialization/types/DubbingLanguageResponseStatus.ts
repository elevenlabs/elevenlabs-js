import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingLanguageResponseStatus } from '../../api/types/DubbingLanguageResponseStatus';

export const DubbingLanguageResponseStatus: core.serialization.Schema<
  DubbingLanguageResponseStatus.Raw,
  ElevenLabs.DubbingLanguageResponseStatus
> = dubbingLanguageResponseStatus;

export declare namespace DubbingLanguageResponseStatus {
  export type Raw = 'queued' | 'processing' | 'completed' | 'stale' | 'failed';
}
