import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  asrConversationalConfigRequest,
  asrConversationalConfigResponse,
} from '../../api/types/AsrConversationalConfig';
import type { AsrInputFormat } from './AsrInputFormat';
import type { AsrProvider } from './AsrProvider';
import type { AsrQuality } from './AsrQuality';

export const AsrConversationalConfig: core.serialization.Schema<
  AsrConversationalConfig.Raw,
  ElevenLabs.AsrConversationalConfig
> = asrConversationalConfigResponse;

export declare namespace AsrConversationalConfig {
  export interface Raw {
    quality?: AsrQuality.Raw | null;
    provider?: AsrProvider.Raw | null;
    user_input_audio_format?: AsrInputFormat.Raw | null;
    keywords?: string[] | null;
  }
}
