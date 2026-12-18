import * as core from '../../core';

export const ConvAiWorkspaceStoredSecretConfigType = {
  Stored: 'stored',
} as const;

export type ConvAiWorkspaceStoredSecretConfigType =
  (typeof ConvAiWorkspaceStoredSecretConfigType)[keyof typeof ConvAiWorkspaceStoredSecretConfigType];

export const convAiWorkspaceStoredSecretConfigType: core.serialization.Schema<
  any,
  ConvAiWorkspaceStoredSecretConfigType
> = core.serialization.stringLiteral('stored');
