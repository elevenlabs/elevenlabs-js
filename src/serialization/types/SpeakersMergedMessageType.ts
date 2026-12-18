import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speakersMergedMessageType } from '../../api/types/SpeakersMergedMessageType';

export const SpeakersMergedMessageType: core.serialization.Schema<
  SpeakersMergedMessageType.Raw,
  ElevenLabs.SpeakersMergedMessageType
> = speakersMergedMessageType;

export declare namespace SpeakersMergedMessageType {
  export type Raw = 'speakers_merged';
}
