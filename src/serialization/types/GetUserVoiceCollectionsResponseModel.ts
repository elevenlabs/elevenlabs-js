import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getUserVoiceCollectionsResponseModelRequest,
  getUserVoiceCollectionsResponseModelResponse,
} from '../../api/types/GetUserVoiceCollectionsResponseModel';
import type { UserVoiceCollectionResponseModel } from './UserVoiceCollectionResponseModel';

export const GetUserVoiceCollectionsResponseModel: core.serialization.Schema<
  GetUserVoiceCollectionsResponseModel.Raw,
  ElevenLabs.GetUserVoiceCollectionsResponseModel
> = getUserVoiceCollectionsResponseModelResponse;

export declare namespace GetUserVoiceCollectionsResponseModel {
  export interface Raw {
    collections: UserVoiceCollectionResponseModel.Raw[];
  }
}
