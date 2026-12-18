import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sayNodeLiteralMessageInputRequest,
  sayNodeLiteralMessageInputResponse,
} from '../../api/types/SayNodeLiteralMessageInput';
import type { TranslatedString } from './TranslatedString';

export const SayNodeLiteralMessageInput: core.serialization.Schema<
  SayNodeLiteralMessageInput.Raw,
  ElevenLabs.SayNodeLiteralMessageInput
> = sayNodeLiteralMessageInputResponse;

export declare namespace SayNodeLiteralMessageInput {
  export interface Raw {
    text: string;
    text_translations?: Record<string, TranslatedString.Raw> | null;
  }
}
