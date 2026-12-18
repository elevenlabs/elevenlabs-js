import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voicesNotPermittedWarningType } from '../../api/types/VoicesNotPermittedWarningType';

export const VoicesNotPermittedWarningType: core.serialization.Schema<
  VoicesNotPermittedWarningType.Raw,
  ElevenLabs.VoicesNotPermittedWarningType
> = voicesNotPermittedWarningType;

export declare namespace VoicesNotPermittedWarningType {
  export type Raw = 'voices_not_permitted';
}
