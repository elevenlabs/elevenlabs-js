import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  postWorkspaceSecretResponseModelRequest,
  postWorkspaceSecretResponseModelResponse,
} from '../../api/types/PostWorkspaceSecretResponseModel';
import type { PostWorkspaceSecretResponseModelType } from './PostWorkspaceSecretResponseModelType';

export const PostWorkspaceSecretResponseModel: core.serialization.Schema<
  PostWorkspaceSecretResponseModel.Raw,
  ElevenLabs.PostWorkspaceSecretResponseModel
> = postWorkspaceSecretResponseModelResponse;

export declare namespace PostWorkspaceSecretResponseModel {
  export interface Raw {
    type: PostWorkspaceSecretResponseModelType.Raw;
    secret_id: string;
    name: string;
  }
}
