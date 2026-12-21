import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  playDtmfResultErrorModelRequest,
  playDtmfResultErrorModelResponse,
} from '../../api/types/PlayDtmfResultErrorModel';
import type { PlayDtmfResultErrorModelStatus } from './PlayDtmfResultErrorModelStatus';

export const PlayDtmfResultErrorModel: core.serialization.Schema<
  PlayDtmfResultErrorModel.Raw,
  ElevenLabs.PlayDtmfResultErrorModel
> = playDtmfResultErrorModelResponse;

export declare namespace PlayDtmfResultErrorModel {
  export interface Raw {
    status?: PlayDtmfResultErrorModelStatus.Raw | null;
    error: string;
    details?: string | null;
  }
}
