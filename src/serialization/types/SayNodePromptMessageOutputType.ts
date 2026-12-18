import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sayNodePromptMessageOutputType } from '../../api/types/SayNodePromptMessageOutputType';

export const SayNodePromptMessageOutputType: core.serialization.Schema<
  SayNodePromptMessageOutputType.Raw,
  ElevenLabs.SayNodePromptMessageOutputType
> = sayNodePromptMessageOutputType;

export declare namespace SayNodePromptMessageOutputType {
  export type Raw = 'prompt';
}
