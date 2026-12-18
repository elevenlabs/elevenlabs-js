import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  forcedAlignmentResponseModelRequest,
  forcedAlignmentResponseModelResponse,
} from '../../api/types/ForcedAlignmentResponseModel';
import type { ForcedAlignmentCharacterResponseModel } from './ForcedAlignmentCharacterResponseModel';
import type { ForcedAlignmentWordResponseModel } from './ForcedAlignmentWordResponseModel';

export const ForcedAlignmentResponseModel: core.serialization.Schema<
  ForcedAlignmentResponseModel.Raw,
  ElevenLabs.ForcedAlignmentResponseModel
> = forcedAlignmentResponseModelResponse;

export declare namespace ForcedAlignmentResponseModel {
  export interface Raw {
    characters: ForcedAlignmentCharacterResponseModel.Raw[];
    words: ForcedAlignmentWordResponseModel.Raw[];
    loss: number;
  }
}
