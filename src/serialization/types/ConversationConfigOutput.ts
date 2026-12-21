import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigOutputRequest,
  conversationConfigOutputResponse,
} from '../../api/types/ConversationConfigOutput';
import type { BackgroundSoundConfig } from './BackgroundSoundConfig';
import type { ClientEvent } from './ClientEvent';
import type { DtmfInputConfig } from './DtmfInputConfig';
import type { FileInputConfig } from './FileInputConfig';

export const ConversationConfigOutput: core.serialization.Schema<
  ConversationConfigOutput.Raw,
  ElevenLabs.ConversationConfigOutput
> = conversationConfigOutputResponse;

export declare namespace ConversationConfigOutput {
  export interface Raw {
    text_only?: boolean | null;
    max_duration_seconds?: number | null;
    max_duration_warning_seconds?: number | null;
    client_events?: ClientEvent.Raw[] | null;
    file_input?: FileInputConfig.Raw | null;
    monitoring_enabled?: boolean | null;
    monitoring_events?: ClientEvent.Raw[] | null;
    dtmf_input_settings?: DtmfInputConfig.Raw | null;
    background_sound?: BackgroundSoundConfig.Raw | null;
    source_attribution?: boolean | null;
  }
}
