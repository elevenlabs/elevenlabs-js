import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  asrConversationalConfigWorkflowOverrideRequest,
  asrConversationalConfigWorkflowOverrideResponse,
} from '../../api/types/AsrConversationalConfigWorkflowOverride';
import type { AsrInputFormat } from './AsrInputFormat';
import type { AsrProvider } from './AsrProvider';
import type { AsrQuality } from './AsrQuality';

export const AsrConversationalConfigWorkflowOverride: core.serialization.Schema<
  AsrConversationalConfigWorkflowOverride.Raw,
  ElevenLabs.AsrConversationalConfigWorkflowOverride
> = asrConversationalConfigWorkflowOverrideResponse;

export declare namespace AsrConversationalConfigWorkflowOverride {
  export interface Raw {
    quality?: AsrQuality.Raw | null;
    provider?: AsrProvider.Raw | null;
    user_input_audio_format?: AsrInputFormat.Raw | null;
    keywords?: string[] | null;
  }
}
