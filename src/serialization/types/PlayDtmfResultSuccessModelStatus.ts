import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { playDtmfResultSuccessModelStatus } from '../../api/types/PlayDtmfResultSuccessModelStatus';

export const PlayDtmfResultSuccessModelStatus: core.serialization.Schema<
  PlayDtmfResultSuccessModelStatus.Raw,
  ElevenLabs.PlayDtmfResultSuccessModelStatus
> = playDtmfResultSuccessModelStatus;

export declare namespace PlayDtmfResultSuccessModelStatus {
  export type Raw = 'success';
}
