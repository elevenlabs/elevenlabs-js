import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { triggerUserVerificationParamsSmbToolType } from '../../api/types/TriggerUserVerificationParamsSmbToolType';

export const TriggerUserVerificationParamsSmbToolType: core.serialization.Schema<
  TriggerUserVerificationParamsSmbToolType.Raw,
  ElevenLabs.TriggerUserVerificationParamsSmbToolType
> = triggerUserVerificationParamsSmbToolType;

export declare namespace TriggerUserVerificationParamsSmbToolType {
  export type Raw = 'trigger_user_verification';
}
