import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finalIsFinal } from '../../api/types/FinalIsFinal';

export const FinalIsFinal: core.serialization.Schema<FinalIsFinal.Raw, ElevenLabs.FinalIsFinal> =
  finalIsFinal;

export declare namespace FinalIsFinal {
  export type Raw = true;
}
