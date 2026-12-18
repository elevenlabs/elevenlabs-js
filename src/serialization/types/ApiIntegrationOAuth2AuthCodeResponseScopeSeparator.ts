import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { apiIntegrationOAuth2AuthCodeResponseScopeSeparator } from '../../api/types/ApiIntegrationOAuth2AuthCodeResponseScopeSeparator';

export const ApiIntegrationOAuth2AuthCodeResponseScopeSeparator: core.serialization.Schema<
  ApiIntegrationOAuth2AuthCodeResponseScopeSeparator.Raw,
  ElevenLabs.ApiIntegrationOAuth2AuthCodeResponseScopeSeparator
> = apiIntegrationOAuth2AuthCodeResponseScopeSeparator;

export declare namespace ApiIntegrationOAuth2AuthCodeResponseScopeSeparator {
  export type Raw = ' ' | ',';
}
