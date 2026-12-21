import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteUserVoiceCollectionResponseModelRequest,
  deleteUserVoiceCollectionResponseModelResponse,
} from '../../api/types/DeleteUserVoiceCollectionResponseModel';

export const DeleteUserVoiceCollectionResponseModel: core.serialization.Schema<
  DeleteUserVoiceCollectionResponseModel.Raw,
  ElevenLabs.DeleteUserVoiceCollectionResponseModel
> = deleteUserVoiceCollectionResponseModelResponse;

export declare namespace DeleteUserVoiceCollectionResponseModel {
  export interface Raw {
    collection_id: string;
  }
}
