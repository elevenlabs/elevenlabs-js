import * as core from '../../core';
import { AstllmNodeInputPromptType, astllmNodeInputPromptType } from './AstllmNodeInputPromptType';

export interface AstllmNodeInputPrompt {
  type?: AstllmNodeInputPromptType;
  /** The prompt to evaluate to a boolean value. Deprecated. Use a boolean schema instead. */
  prompt: string;
}
/**
 * zurg schema for the AstllmNodeInputPrompt model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astllmNodeInputPrompt: core.serialization.Schema<any, AstllmNodeInputPrompt> =
  core.serialization.object({
    type: core.serialization.lazy(() => astllmNodeInputPromptType).optional(),
    prompt: core.serialization.string(),
  });
export const astllmNodeInputPromptResponse = astllmNodeInputPrompt;
export const astllmNodeInputPromptRequest = astllmNodeInputPrompt;
