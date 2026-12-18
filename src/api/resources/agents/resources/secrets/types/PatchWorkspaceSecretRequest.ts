import * as core from '../../../../../../core';
import {
  PatchWorkspaceSecretRequestType,
  patchWorkspaceSecretRequestType,
} from './PatchWorkspaceSecretRequestType';

export interface PatchWorkspaceSecretRequest {
  type?: PatchWorkspaceSecretRequestType;
  name: string;
  value: string;
}
/**
 * zurg schema for the PatchWorkspaceSecretRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const patchWorkspaceSecretRequest: core.serialization.Schema<
  any,
  PatchWorkspaceSecretRequest
> = core.serialization.object({
  type: core.serialization.lazy(() => patchWorkspaceSecretRequestType).optional(),
  name: core.serialization.string(),
  value: core.serialization.string(),
});
export const patchWorkspaceSecretRequestResponse = patchWorkspaceSecretRequest;
export const patchWorkspaceSecretRequestRequest = patchWorkspaceSecretRequest;
