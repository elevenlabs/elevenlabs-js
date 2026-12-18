import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speakerNamesRequest, speakerNamesResponse } from '../../api/types/SpeakerNames';
import type { SpeakerNamesMessageType } from './SpeakerNamesMessageType';

export const SpeakerNames: core.serialization.Schema<SpeakerNames.Raw, ElevenLabs.SpeakerNames> =
  speakerNamesResponse;

export declare namespace SpeakerNames {
  export interface Raw {
    message_type?: SpeakerNamesMessageType.Raw | null;
    channel_index?: number | null;
    speaker_names: Record<string, string>;
  }
}
