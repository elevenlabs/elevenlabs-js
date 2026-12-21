import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  characterAlignmentResponseModelRequest,
  characterAlignmentResponseModelResponse,
} from '../../api/types/CharacterAlignmentResponseModel';

export const CharacterAlignmentResponseModel: core.serialization.Schema<
  CharacterAlignmentResponseModel.Raw,
  ElevenLabs.CharacterAlignmentResponseModel
> = characterAlignmentResponseModelResponse;

export declare namespace CharacterAlignmentResponseModel {
  export interface Raw {
    characters: string[];
    character_start_times_seconds: number[];
    character_end_times_seconds: number[];
  }
}
