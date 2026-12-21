import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  playDtmfResultSuccessModelRequest,
  playDtmfResultSuccessModelResponse,
} from '../../api/types/PlayDtmfResultSuccessModel';
import type { PlayDtmfResultSuccessModelStatus } from './PlayDtmfResultSuccessModelStatus';

export const PlayDtmfResultSuccessModel: core.serialization.Schema<
  PlayDtmfResultSuccessModel.Raw,
  ElevenLabs.PlayDtmfResultSuccessModel
> = playDtmfResultSuccessModelResponse;

export declare namespace PlayDtmfResultSuccessModel {
  export interface Raw {
    status?: PlayDtmfResultSuccessModelStatus.Raw | null;
    dtmf_tones: string;
    reason?: string | null;
  }
}
