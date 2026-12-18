import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { apiIntegrationOAuth2CustomAppResponseScopeSeparator } from '../../api/types/ApiIntegrationOAuth2CustomAppResponseScopeSeparator';

export const ApiIntegrationOAuth2CustomAppResponseScopeSeparator: core.serialization.Schema<
  ApiIntegrationOAuth2CustomAppResponseScopeSeparator.Raw,
  ElevenLabs.ApiIntegrationOAuth2CustomAppResponseScopeSeparator
> = apiIntegrationOAuth2CustomAppResponseScopeSeparator;

export declare namespace ApiIntegrationOAuth2CustomAppResponseScopeSeparator {
  export type Raw = ' ' | ',';
}
