import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  forcedAlignmentWordResponseModelRequest,
  forcedAlignmentWordResponseModelResponse,
} from '../../api/types/ForcedAlignmentWordResponseModel';

export const ForcedAlignmentWordResponseModel: core.serialization.Schema<
  ForcedAlignmentWordResponseModel.Raw,
  ElevenLabs.ForcedAlignmentWordResponseModel
> = forcedAlignmentWordResponseModelResponse;

export declare namespace ForcedAlignmentWordResponseModel {
  export interface Raw {
    text: string;
    start: number;
    end: number;
    loss: number;
  }
}
