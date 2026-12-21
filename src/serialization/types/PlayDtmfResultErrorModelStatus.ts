import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { playDtmfResultErrorModelStatus } from '../../api/types/PlayDtmfResultErrorModelStatus';

export const PlayDtmfResultErrorModelStatus: core.serialization.Schema<
  PlayDtmfResultErrorModelStatus.Raw,
  ElevenLabs.PlayDtmfResultErrorModelStatus
> = playDtmfResultErrorModelStatus;

export declare namespace PlayDtmfResultErrorModelStatus {
  export type Raw = 'error';
}
