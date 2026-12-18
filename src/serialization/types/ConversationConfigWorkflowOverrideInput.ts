import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigWorkflowOverrideInputRequest,
  conversationConfigWorkflowOverrideInputResponse,
} from '../../api/types/ConversationConfigWorkflowOverrideInput';
import type { BackgroundSoundConfigWorkflowOverride } from './BackgroundSoundConfigWorkflowOverride';
import type { ClientEvent } from './ClientEvent';
import type { DtmfInputConfig } from './DtmfInputConfig';
import type { FileInputConfigWorkflowOverride } from './FileInputConfigWorkflowOverride';

export const ConversationConfigWorkflowOverrideInput: core.serialization.Schema<
  ConversationConfigWorkflowOverrideInput.Raw,
  ElevenLabs.ConversationConfigWorkflowOverrideInput
> = conversationConfigWorkflowOverrideInputResponse;

export declare namespace ConversationConfigWorkflowOverrideInput {
  export interface Raw {
    text_only?: boolean | null;
    max_duration_seconds?: number | null;
    client_events?: ClientEvent.Raw[] | null;
    file_input?: FileInputConfigWorkflowOverride.Raw | null;
    monitoring_enabled?: boolean | null;
    monitoring_events?: ClientEvent.Raw[] | null;
    dtmf_input_settings?: DtmfInputConfig.Raw | null;
    background_sound?: BackgroundSoundConfigWorkflowOverride.Raw | null;
    source_attribution?: boolean | null;
  }
}
