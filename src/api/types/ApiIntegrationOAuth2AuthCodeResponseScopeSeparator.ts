import * as core from '../../core';

export const ApiIntegrationOAuth2AuthCodeResponseScopeSeparator = {
  Space: ' ',
  Comma: ',',
} as const;

export type ApiIntegrationOAuth2AuthCodeResponseScopeSeparator =
  (typeof ApiIntegrationOAuth2AuthCodeResponseScopeSeparator)[keyof typeof ApiIntegrationOAuth2AuthCodeResponseScopeSeparator];

export const apiIntegrationOAuth2AuthCodeResponseScopeSeparator: core.serialization.Schema<
  any,
  ApiIntegrationOAuth2AuthCodeResponseScopeSeparator
> = core.serialization.enum_([' ', ',']);
