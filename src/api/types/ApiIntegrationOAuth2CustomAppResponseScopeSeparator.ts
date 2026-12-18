import * as core from '../../core';

export const ApiIntegrationOAuth2CustomAppResponseScopeSeparator = {
  Space: ' ',
  Comma: ',',
} as const;

export type ApiIntegrationOAuth2CustomAppResponseScopeSeparator =
  (typeof ApiIntegrationOAuth2CustomAppResponseScopeSeparator)[keyof typeof ApiIntegrationOAuth2CustomAppResponseScopeSeparator];

export const apiIntegrationOAuth2CustomAppResponseScopeSeparator: core.serialization.Schema<
  any,
  ApiIntegrationOAuth2CustomAppResponseScopeSeparator
> = core.serialization.enum_([' ', ',']);
