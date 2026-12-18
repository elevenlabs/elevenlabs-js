import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { phoneVoiceConfigInputMode } from '../../api/types/PhoneVoiceConfigInputMode';

export const PhoneVoiceConfigInputMode: core.serialization.Schema<
  PhoneVoiceConfigInputMode.Raw,
  ElevenLabs.PhoneVoiceConfigInputMode
> = phoneVoiceConfigInputMode;

export declare namespace PhoneVoiceConfigInputMode {
  export type Raw = 'voice';
}
