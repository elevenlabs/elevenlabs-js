import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { endCallToolResultModelStatus } from '../../api/types/EndCallToolResultModelStatus';

export const EndCallToolResultModelStatus: core.serialization.Schema<
  EndCallToolResultModelStatus.Raw,
  ElevenLabs.EndCallToolResultModelStatus
> = endCallToolResultModelStatus;

export declare namespace EndCallToolResultModelStatus {
  export type Raw = 'success';
}
