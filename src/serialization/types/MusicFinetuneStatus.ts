import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { musicFinetuneStatus } from '../../api/types/MusicFinetuneStatus';

export const MusicFinetuneStatus: core.serialization.Schema<
  MusicFinetuneStatus.Raw,
  ElevenLabs.MusicFinetuneStatus
> = musicFinetuneStatus;

export declare namespace MusicFinetuneStatus {
  export type Raw = 'pending' | 'in_progress' | 'completed' | 'failed' | 'blocked';
}
