import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userVoiceCollectionResponseModelRequest,
  userVoiceCollectionResponseModelResponse,
} from '../../api/types/UserVoiceCollectionResponseModel';
import type { UserVoiceCollectionResponseModelPermissionOnResource } from './UserVoiceCollectionResponseModelPermissionOnResource';

export const UserVoiceCollectionResponseModel: core.serialization.Schema<
  UserVoiceCollectionResponseModel.Raw,
  ElevenLabs.UserVoiceCollectionResponseModel
> = userVoiceCollectionResponseModelResponse;

export declare namespace UserVoiceCollectionResponseModel {
  export interface Raw {
    collection_id: string;
    title: string;
    icon: string;
    permission_on_resource: UserVoiceCollectionResponseModelPermissionOnResource.Raw;
  }
}
