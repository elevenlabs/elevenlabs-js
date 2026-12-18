import * as core from '../../core';

export const OpenAimcpToolRequireApproval = {
  Never: 'never',
  Always: 'always',
} as const;

export type OpenAimcpToolRequireApproval =
  (typeof OpenAimcpToolRequireApproval)[keyof typeof OpenAimcpToolRequireApproval];

export const openAimcpToolRequireApproval: core.serialization.Schema<
  any,
  OpenAimcpToolRequireApproval
> = core.serialization.enum_(['never', 'always']);
