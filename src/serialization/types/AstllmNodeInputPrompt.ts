import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astllmNodeInputPromptRequest,
  astllmNodeInputPromptResponse,
} from '../../api/types/AstllmNodeInputPrompt';
import type { AstllmNodeInputPromptType } from './AstllmNodeInputPromptType';

export const AstllmNodeInputPrompt: core.serialization.Schema<
  AstllmNodeInputPrompt.Raw,
  ElevenLabs.AstllmNodeInputPrompt
> = astllmNodeInputPromptResponse;

export declare namespace AstllmNodeInputPrompt {
  export interface Raw {
    type?: AstllmNodeInputPromptType.Raw | null;
    prompt: string;
  }
}
