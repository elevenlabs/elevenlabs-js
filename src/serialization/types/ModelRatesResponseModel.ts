import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  modelRatesResponseModelRequest,
  modelRatesResponseModelResponse,
} from '../../api/types/ModelRatesResponseModel';

export const ModelRatesResponseModel: core.serialization.Schema<
  ModelRatesResponseModel.Raw,
  ElevenLabs.ModelRatesResponseModel
> = modelRatesResponseModelResponse;

export declare namespace ModelRatesResponseModel {
  export interface Raw {
    character_cost_multiplier: number;
    cost_discount_multiplier?: number | null;
  }
}
