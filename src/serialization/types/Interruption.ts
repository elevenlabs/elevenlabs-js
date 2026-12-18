import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { interruptionRequest, interruptionResponse } from '../../api/types/Interruption';
import type { InterruptionInterruptionEvent } from './InterruptionInterruptionEvent';
import type { InterruptionType } from './InterruptionType';

export const Interruption: core.serialization.Schema<Interruption.Raw, ElevenLabs.Interruption> =
  interruptionResponse;

export declare namespace Interruption {
  export interface Raw {
    interruption_event: InterruptionInterruptionEvent.Raw;
    type?: InterruptionType.Raw | null;
  }
}
