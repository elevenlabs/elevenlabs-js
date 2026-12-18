import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeInsufficientAudioActivityErrorMessageType } from '../../api/types/ScribeInsufficientAudioActivityErrorMessageType';

export const ScribeInsufficientAudioActivityErrorMessageType: core.serialization.Schema<
  ScribeInsufficientAudioActivityErrorMessageType.Raw,
  ElevenLabs.ScribeInsufficientAudioActivityErrorMessageType
> = scribeInsufficientAudioActivityErrorMessageType;

export declare namespace ScribeInsufficientAudioActivityErrorMessageType {
  export type Raw = 'insufficient_audio_activity';
}
