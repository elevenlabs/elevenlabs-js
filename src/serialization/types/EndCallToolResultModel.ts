import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  endCallToolResultModelRequest,
  endCallToolResultModelResponse,
} from '../../api/types/EndCallToolResultModel';
import type { EndCallToolResultModelStatus } from './EndCallToolResultModelStatus';

export const EndCallToolResultModel: core.serialization.Schema<
  EndCallToolResultModel.Raw,
  ElevenLabs.EndCallToolResultModel
> = endCallToolResultModelResponse;

export declare namespace EndCallToolResultModel {
  export interface Raw {
    status?: EndCallToolResultModelStatus.Raw | null;
    reason?: string | null;
    message?: string | null;
  }
}
