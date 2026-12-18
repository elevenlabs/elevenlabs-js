import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiSecretLocatorRequest,
  convAiSecretLocatorResponse,
} from '../../api/types/ConvAiSecretLocator';

export const ConvAiSecretLocator: core.serialization.Schema<
  ConvAiSecretLocator.Raw,
  ElevenLabs.ConvAiSecretLocator
> = convAiSecretLocatorResponse;

export declare namespace ConvAiSecretLocator {
  export interface Raw {
    secret_id: string;
  }
}
