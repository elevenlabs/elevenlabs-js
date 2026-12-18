import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sayNodePromptMessageOutputRequest,
  sayNodePromptMessageOutputResponse,
} from '../../api/types/SayNodePromptMessageOutput';
import type { SayNodePromptMessageOutputType } from './SayNodePromptMessageOutputType';

export const SayNodePromptMessageOutput: core.serialization.Schema<
  SayNodePromptMessageOutput.Raw,
  ElevenLabs.SayNodePromptMessageOutput
> = sayNodePromptMessageOutputResponse as unknown as core.serialization.Schema<
  SayNodePromptMessageOutput.Raw,
  ElevenLabs.SayNodePromptMessageOutput
>;

export declare namespace SayNodePromptMessageOutput {
  export interface Raw {
    type: SayNodePromptMessageOutputType.Raw;
    prompt: string;
  }
}
