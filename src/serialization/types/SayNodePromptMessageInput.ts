import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sayNodePromptMessageInputRequest,
  sayNodePromptMessageInputResponse,
} from '../../api/types/SayNodePromptMessageInput';

export const SayNodePromptMessageInput: core.serialization.Schema<
  SayNodePromptMessageInput.Raw,
  ElevenLabs.SayNodePromptMessageInput
> = sayNodePromptMessageInputResponse;

export declare namespace SayNodePromptMessageInput {
  export interface Raw {
    prompt: string;
  }
}
