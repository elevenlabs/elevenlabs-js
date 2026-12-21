import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addVoiceToUserVoiceCollectionResponseModelRequest,
  addVoiceToUserVoiceCollectionResponseModelResponse,
} from '../../api/types/AddVoiceToUserVoiceCollectionResponseModel';

export const AddVoiceToUserVoiceCollectionResponseModel: core.serialization.Schema<
  AddVoiceToUserVoiceCollectionResponseModel.Raw,
  ElevenLabs.AddVoiceToUserVoiceCollectionResponseModel
> = addVoiceToUserVoiceCollectionResponseModelResponse;

export declare namespace AddVoiceToUserVoiceCollectionResponseModel {
  export interface Raw {
    collection_id: string;
    voice_id: string;
  }
}
