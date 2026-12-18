import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voicesNotPermittedWarningRequest,
  voicesNotPermittedWarningResponse,
} from '../../api/types/VoicesNotPermittedWarning';
import type { VoicesNotPermittedWarningType } from './VoicesNotPermittedWarningType';

export const VoicesNotPermittedWarning: core.serialization.Schema<
  VoicesNotPermittedWarning.Raw,
  ElevenLabs.VoicesNotPermittedWarning
> = voicesNotPermittedWarningResponse;

export declare namespace VoicesNotPermittedWarning {
  export interface Raw {
    type: VoicesNotPermittedWarningType.Raw;
    speaker_ids: string[];
    message: string;
  }
}
