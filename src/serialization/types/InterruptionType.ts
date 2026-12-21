import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { interruptionType } from '../../api/types/InterruptionType';

export const InterruptionType: core.serialization.Schema<
  InterruptionType.Raw,
  ElevenLabs.InterruptionType
> = interruptionType;

export declare namespace InterruptionType {
  export type Raw = 'interruption';
}
