import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentDbModelRequest,
  promptAgentDbModelResponse,
} from '../../api/types/PromptAgentDbModel';

export const PromptAgentDbModel: core.serialization.Schema<
  PromptAgentDbModel.Raw,
  ElevenLabs.PromptAgentDbModel
> = promptAgentDbModelResponse;

export declare namespace PromptAgentDbModel {
  export interface Raw {
    tools?: unknown | null;
  }
}
