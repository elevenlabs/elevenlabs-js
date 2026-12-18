import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  patchWorkspaceSecretRequestRequest,
  patchWorkspaceSecretRequestResponse,
} from '../../../../../../api/resources/agents/resources/secrets/types/PatchWorkspaceSecretRequest';
import type { PatchWorkspaceSecretRequestType } from './PatchWorkspaceSecretRequestType';

export const PatchWorkspaceSecretRequest: core.serialization.Schema<
  PatchWorkspaceSecretRequest.Raw,
  ElevenLabs.agents.secrets.PatchWorkspaceSecretRequest
> = patchWorkspaceSecretRequestResponse;

export declare namespace PatchWorkspaceSecretRequest {
  export interface Raw {
    type: PatchWorkspaceSecretRequestType.Raw;
    name: string;
    value: string;
  }
}
