import * as core from '../../core';

export const PostWorkspaceSecretResponseModelType = {
  Stored: 'stored',
} as const;

export type PostWorkspaceSecretResponseModelType =
  (typeof PostWorkspaceSecretResponseModelType)[keyof typeof PostWorkspaceSecretResponseModelType];

export const postWorkspaceSecretResponseModelType: core.serialization.Schema<
  any,
  PostWorkspaceSecretResponseModelType
> = core.serialization.stringLiteral('stored');
