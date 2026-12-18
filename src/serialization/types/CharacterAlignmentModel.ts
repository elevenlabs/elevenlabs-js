import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  characterAlignmentModelRequest,
  characterAlignmentModelResponse,
} from '../../api/types/CharacterAlignmentModel';

export const CharacterAlignmentModel: core.serialization.Schema<
  CharacterAlignmentModel.Raw,
  ElevenLabs.CharacterAlignmentModel
> = characterAlignmentModelResponse;

export declare namespace CharacterAlignmentModel {
  export interface Raw {
    characters: string[];
    character_start_times_seconds: number[];
    character_end_times_seconds: number[];
  }
}
