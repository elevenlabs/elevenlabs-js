import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { endProcedureCompletionBehavior } from '../../api/types/EndProcedureCompletionBehavior';

export const EndProcedureCompletionBehavior: core.serialization.Schema<
  EndProcedureCompletionBehavior.Raw,
  ElevenLabs.EndProcedureCompletionBehavior
> = endProcedureCompletionBehavior;

export declare namespace EndProcedureCompletionBehavior {
  export type Raw = 'continue' | 'end_turn';
}
