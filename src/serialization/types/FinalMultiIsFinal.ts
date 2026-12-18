import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finalMultiIsFinal } from '../../api/types/FinalMultiIsFinal';

export const FinalMultiIsFinal: core.serialization.Schema<
  FinalMultiIsFinal.Raw,
  ElevenLabs.FinalMultiIsFinal
> = finalMultiIsFinal;

export declare namespace FinalMultiIsFinal {
  export type Raw = true;
}
