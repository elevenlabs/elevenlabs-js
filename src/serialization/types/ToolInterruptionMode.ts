import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolInterruptionMode } from '../../api/types/ToolInterruptionMode';

export const ToolInterruptionMode: core.serialization.Schema<
  ToolInterruptionMode.Raw,
  ElevenLabs.ToolInterruptionMode
> = toolInterruptionMode;

export declare namespace ToolInterruptionMode {
  export type Raw = 'allow' | 'disable_during_tool' | 'disable_during_tool_and_turn';
}
