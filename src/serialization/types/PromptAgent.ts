import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const PromptAgent: core.serialization.Schema<PromptAgent.Raw, ElevenLabs.PromptAgent> =
  core.serialization.unknown();

export declare namespace PromptAgent {
  export type Raw = unknown;
}
