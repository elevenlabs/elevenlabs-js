import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiEnvVarLocatorRequest,
  convAiEnvVarLocatorResponse,
} from '../../api/types/ConvAiEnvVarLocator';

export const ConvAiEnvVarLocator: core.serialization.Schema<
  ConvAiEnvVarLocator.Raw,
  ElevenLabs.ConvAiEnvVarLocator
> = convAiEnvVarLocatorResponse;

export declare namespace ConvAiEnvVarLocator {
  export interface Raw {
    env_var_label: string;
  }
}
