import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  skipTurnToolResponseModelRequest,
  skipTurnToolResponseModelResponse,
} from '../../api/types/SkipTurnToolResponseModel';
import type { SkipTurnToolResponseModelStatus } from './SkipTurnToolResponseModelStatus';

export const SkipTurnToolResponseModel: core.serialization.Schema<
  SkipTurnToolResponseModel.Raw,
  ElevenLabs.SkipTurnToolResponseModel
> = skipTurnToolResponseModelResponse;

export declare namespace SkipTurnToolResponseModel {
  export interface Raw {
    status?: SkipTurnToolResponseModelStatus.Raw | null;
    reason?: string | null;
  }
}
