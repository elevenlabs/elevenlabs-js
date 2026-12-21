import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finalOutputMultiIsFinal } from '../../api/types/FinalOutputMultiIsFinal';

export const FinalOutputMultiIsFinal: core.serialization.Schema<
  FinalOutputMultiIsFinal.Raw,
  ElevenLabs.FinalOutputMultiIsFinal
> = finalOutputMultiIsFinal;

export declare namespace FinalOutputMultiIsFinal {
  export type Raw = true;
}
