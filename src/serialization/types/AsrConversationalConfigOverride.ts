import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  asrConversationalConfigOverrideRequest,
  asrConversationalConfigOverrideResponse,
} from '../../api/types/AsrConversationalConfigOverride';

export const AsrConversationalConfigOverride: core.serialization.Schema<
  AsrConversationalConfigOverride.Raw,
  ElevenLabs.AsrConversationalConfigOverride
> = asrConversationalConfigOverrideResponse;

export declare namespace AsrConversationalConfigOverride {
  export interface Raw {
    keywords?: string[] | null;
  }
}
