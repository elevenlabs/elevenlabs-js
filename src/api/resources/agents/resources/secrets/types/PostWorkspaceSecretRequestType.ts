import * as core from '../../../../../../core';

export const PostWorkspaceSecretRequestType = {
  New: 'new',
} as const;

export type PostWorkspaceSecretRequestType =
  (typeof PostWorkspaceSecretRequestType)[keyof typeof PostWorkspaceSecretRequestType];

export const postWorkspaceSecretRequestType: core.serialization.Schema<
  any,
  PostWorkspaceSecretRequestType
> = core.serialization.stringLiteral('new');
