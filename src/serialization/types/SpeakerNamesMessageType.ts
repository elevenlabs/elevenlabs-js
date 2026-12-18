import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speakerNamesMessageType } from '../../api/types/SpeakerNamesMessageType';

export const SpeakerNamesMessageType: core.serialization.Schema<
  SpeakerNamesMessageType.Raw,
  ElevenLabs.SpeakerNamesMessageType
> = speakerNamesMessageType;

export declare namespace SpeakerNamesMessageType {
  export type Raw = 'speaker_names';
}
