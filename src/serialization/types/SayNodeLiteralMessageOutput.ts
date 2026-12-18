import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sayNodeLiteralMessageOutputRequest,
  sayNodeLiteralMessageOutputResponse,
} from '../../api/types/SayNodeLiteralMessageOutput';
import type { SayNodeLiteralMessageOutputType } from './SayNodeLiteralMessageOutputType';
import type { TranslatedString } from './TranslatedString';

export const SayNodeLiteralMessageOutput: core.serialization.Schema<
  SayNodeLiteralMessageOutput.Raw,
  ElevenLabs.SayNodeLiteralMessageOutput
> = sayNodeLiteralMessageOutputResponse as unknown as core.serialization.Schema<
  SayNodeLiteralMessageOutput.Raw,
  ElevenLabs.SayNodeLiteralMessageOutput
>;

export declare namespace SayNodeLiteralMessageOutput {
  export interface Raw {
    type: SayNodeLiteralMessageOutputType.Raw;
    text: string;
    text_translations: Record<string, TranslatedString.Raw>;
  }
}
