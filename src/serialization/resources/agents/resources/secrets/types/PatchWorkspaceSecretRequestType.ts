import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { patchWorkspaceSecretRequestType } from '../../../../../../api/resources/agents/resources/secrets/types/PatchWorkspaceSecretRequestType';

export const PatchWorkspaceSecretRequestType: core.serialization.Schema<
  PatchWorkspaceSecretRequestType.Raw,
  ElevenLabs.agents.secrets.PatchWorkspaceSecretRequestType
> = patchWorkspaceSecretRequestType;

export declare namespace PatchWorkspaceSecretRequestType {
  export type Raw = 'update';
}
