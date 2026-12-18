import * as core from '../../../../../../core';

export const PatchWorkspaceSecretRequestType = {
  Update: 'update',
} as const;

export type PatchWorkspaceSecretRequestType =
  (typeof PatchWorkspaceSecretRequestType)[keyof typeof PatchWorkspaceSecretRequestType];

export const patchWorkspaceSecretRequestType: core.serialization.Schema<
  any,
  PatchWorkspaceSecretRequestType
> = core.serialization.stringLiteral('update');
