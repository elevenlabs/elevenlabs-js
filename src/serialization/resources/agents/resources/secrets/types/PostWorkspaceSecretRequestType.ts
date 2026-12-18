import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { postWorkspaceSecretRequestType } from '../../../../../../api/resources/agents/resources/secrets/types/PostWorkspaceSecretRequestType';

export const PostWorkspaceSecretRequestType: core.serialization.Schema<
  PostWorkspaceSecretRequestType.Raw,
  ElevenLabs.agents.secrets.PostWorkspaceSecretRequestType
> = postWorkspaceSecretRequestType;

export declare namespace PostWorkspaceSecretRequestType {
  export type Raw = 'new';
}
