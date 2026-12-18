import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceSafetyControl } from '../../api/types/VoiceSafetyControl';

export const VoiceSafetyControl: core.serialization.Schema<
  VoiceSafetyControl.Raw,
  ElevenLabs.VoiceSafetyControl
> = voiceSafetyControl;

export declare namespace VoiceSafetyControl {
  export type Raw = 'NONE' | 'BAN' | 'CAPTCHA' | 'ENTERPRISE_BAN' | 'ENTERPRISE_CAPTCHA';
}
