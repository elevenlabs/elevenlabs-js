import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  removeVoiceFromUserVoiceCollectionResponseModelRequest,
  removeVoiceFromUserVoiceCollectionResponseModelResponse,
} from '../../api/types/RemoveVoiceFromUserVoiceCollectionResponseModel';

export const RemoveVoiceFromUserVoiceCollectionResponseModel: core.serialization.Schema<
  RemoveVoiceFromUserVoiceCollectionResponseModel.Raw,
  ElevenLabs.RemoveVoiceFromUserVoiceCollectionResponseModel
> = removeVoiceFromUserVoiceCollectionResponseModelResponse;

export declare namespace RemoveVoiceFromUserVoiceCollectionResponseModel {
  export interface Raw {
    collection_id: string;
    voice_id: string;
  }
}
