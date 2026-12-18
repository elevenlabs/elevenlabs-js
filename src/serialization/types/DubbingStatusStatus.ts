import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingStatusStatus } from '../../api/types/DubbingStatusStatus';

export const DubbingStatusStatus: core.serialization.Schema<
  DubbingStatusStatus.Raw,
  ElevenLabs.DubbingStatusStatus
> = dubbingStatusStatus;

export declare namespace DubbingStatusStatus {
  export type Raw = 'started' | 'stopped';
}
