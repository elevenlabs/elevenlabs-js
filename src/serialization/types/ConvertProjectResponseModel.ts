import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convertProjectResponseModelRequest,
  convertProjectResponseModelResponse,
} from '../../api/types/ConvertProjectResponseModel';

export const ConvertProjectResponseModel: core.serialization.Schema<
  ConvertProjectResponseModel.Raw,
  ElevenLabs.ConvertProjectResponseModel
> = convertProjectResponseModelResponse;

export declare namespace ConvertProjectResponseModel {
  export interface Raw {
    status: string;
  }
}
