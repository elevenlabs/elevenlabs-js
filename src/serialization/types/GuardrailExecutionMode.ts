import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { guardrailExecutionMode } from '../../api/types/GuardrailExecutionMode';

export const GuardrailExecutionMode: core.serialization.Schema<
  GuardrailExecutionMode.Raw,
  ElevenLabs.GuardrailExecutionMode
> = guardrailExecutionMode;

export declare namespace GuardrailExecutionMode {
  export type Raw = 'streaming' | 'blocking';
}
