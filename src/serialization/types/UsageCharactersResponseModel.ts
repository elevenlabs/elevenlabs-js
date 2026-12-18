import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  usageCharactersResponseModelRequest,
  usageCharactersResponseModelResponse,
} from '../../api/types/UsageCharactersResponseModel';

export const UsageCharactersResponseModel: core.serialization.Schema<
  UsageCharactersResponseModel.Raw,
  ElevenLabs.UsageCharactersResponseModel
> = usageCharactersResponseModelResponse;

export declare namespace UsageCharactersResponseModel {
  export interface Raw {
    time: number[];
    usage: Record<string, number[]>;
  }
}
