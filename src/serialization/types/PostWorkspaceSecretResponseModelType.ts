import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { postWorkspaceSecretResponseModelType } from '../../api/types/PostWorkspaceSecretResponseModelType';

export const PostWorkspaceSecretResponseModelType: core.serialization.Schema<
  PostWorkspaceSecretResponseModelType.Raw,
  ElevenLabs.PostWorkspaceSecretResponseModelType
> = postWorkspaceSecretResponseModelType;

export declare namespace PostWorkspaceSecretResponseModelType {
  export type Raw = 'stored';
}
