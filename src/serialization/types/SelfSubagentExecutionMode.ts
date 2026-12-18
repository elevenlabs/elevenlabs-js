import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { selfSubagentExecutionMode } from '../../api/types/SelfSubagentExecutionMode';

export const SelfSubagentExecutionMode: core.serialization.Schema<
  SelfSubagentExecutionMode.Raw,
  ElevenLabs.SelfSubagentExecutionMode
> = selfSubagentExecutionMode;

export declare namespace SelfSubagentExecutionMode {
  export type Raw = 'immediate' | 'async';
}
