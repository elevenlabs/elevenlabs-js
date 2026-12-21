import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingProjectResponseStatus } from '../../api/types/DubbingProjectResponseStatus';

export const DubbingProjectResponseStatus: core.serialization.Schema<
  DubbingProjectResponseStatus.Raw,
  ElevenLabs.DubbingProjectResponseStatus
> = dubbingProjectResponseStatus;

export declare namespace DubbingProjectResponseStatus {
  export type Raw = 'queued' | 'preparing' | 'processing' | 'ready' | 'failed';
}
