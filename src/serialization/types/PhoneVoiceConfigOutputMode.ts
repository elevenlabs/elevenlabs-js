import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { phoneVoiceConfigOutputMode } from '../../api/types/PhoneVoiceConfigOutputMode';

export const PhoneVoiceConfigOutputMode: core.serialization.Schema<
  PhoneVoiceConfigOutputMode.Raw,
  ElevenLabs.PhoneVoiceConfigOutputMode
> = phoneVoiceConfigOutputMode;

export declare namespace PhoneVoiceConfigOutputMode {
  export type Raw = 'voice';
}
