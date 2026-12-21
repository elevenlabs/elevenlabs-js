import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  forcedAlignmentCharacterResponseModelRequest,
  forcedAlignmentCharacterResponseModelResponse,
} from '../../api/types/ForcedAlignmentCharacterResponseModel';

export const ForcedAlignmentCharacterResponseModel: core.serialization.Schema<
  ForcedAlignmentCharacterResponseModel.Raw,
  ElevenLabs.ForcedAlignmentCharacterResponseModel
> = forcedAlignmentCharacterResponseModelResponse;

export declare namespace ForcedAlignmentCharacterResponseModel {
  export interface Raw {
    text: string;
    start: number;
    end: number;
  }
}
