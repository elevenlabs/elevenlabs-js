import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { skipTurnToolResponseModelStatus } from '../../api/types/SkipTurnToolResponseModelStatus';

export const SkipTurnToolResponseModelStatus: core.serialization.Schema<
  SkipTurnToolResponseModelStatus.Raw,
  ElevenLabs.SkipTurnToolResponseModelStatus
> = skipTurnToolResponseModelStatus;

export declare namespace SkipTurnToolResponseModelStatus {
  export type Raw = 'success';
}
