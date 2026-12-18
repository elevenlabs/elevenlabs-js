import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finalOutputIsFinal } from '../../api/types/FinalOutputIsFinal';

export const FinalOutputIsFinal: core.serialization.Schema<
  FinalOutputIsFinal.Raw,
  ElevenLabs.FinalOutputIsFinal
> = finalOutputIsFinal;

export declare namespace FinalOutputIsFinal {
  export type Raw = true;
}
