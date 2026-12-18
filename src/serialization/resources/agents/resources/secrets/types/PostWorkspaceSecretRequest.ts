import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  postWorkspaceSecretRequestRequest,
  postWorkspaceSecretRequestResponse,
} from '../../../../../../api/resources/agents/resources/secrets/types/PostWorkspaceSecretRequest';
import type { PostWorkspaceSecretRequestType } from './PostWorkspaceSecretRequestType';

export const PostWorkspaceSecretRequest: core.serialization.Schema<
  PostWorkspaceSecretRequest.Raw,
  ElevenLabs.agents.secrets.PostWorkspaceSecretRequest
> = postWorkspaceSecretRequestResponse;

export declare namespace PostWorkspaceSecretRequest {
  export interface Raw {
    type: PostWorkspaceSecretRequestType.Raw;
    name: string;
    value: string;
  }
}
