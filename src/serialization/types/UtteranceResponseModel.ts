import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  utteranceResponseModelRequest,
  utteranceResponseModelResponse,
} from '../../api/types/UtteranceResponseModel';

export const UtteranceResponseModel: core.serialization.Schema<
  UtteranceResponseModel.Raw,
  ElevenLabs.UtteranceResponseModel
> = utteranceResponseModelResponse;

export declare namespace UtteranceResponseModel {
  export interface Raw {
    start: number;
    end: number;
  }
}
