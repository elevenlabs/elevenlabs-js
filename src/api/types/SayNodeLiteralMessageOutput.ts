import * as core from '../../core';
import {
  SayNodeLiteralMessageOutputType,
  sayNodeLiteralMessageOutputType,
} from './SayNodeLiteralMessageOutputType';
import { TranslatedString, translatedString } from './TranslatedString';

export interface SayNodeLiteralMessageOutput {
  type: 'literal';
  /** Exact text spoken by the agent. Supports `{{variable_name}}` dynamic variable placeholders. */
  text: string;
  /** Translations of `text`, keyed by language code. When the conversation language has an entry, its value is spoken instead of `text`. */
  textTranslations: Record<string, TranslatedString>;
}
/**
 * zurg schema for the SayNodeLiteralMessageOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sayNodeLiteralMessageOutput: core.serialization.Schema<
  any,
  SayNodeLiteralMessageOutput
> = core.serialization.object({
  text: core.serialization.string(),
  textTranslations: core.serialization.property(
    'text_translations',
    core.serialization.record(
      core.serialization.string(),
      core.serialization.lazy(() => translatedString),
    ),
  ),
}) as unknown as core.serialization.Schema<any, SayNodeLiteralMessageOutput>;
export const sayNodeLiteralMessageOutputResponse = sayNodeLiteralMessageOutput;
export const sayNodeLiteralMessageOutputRequest = sayNodeLiteralMessageOutput;
