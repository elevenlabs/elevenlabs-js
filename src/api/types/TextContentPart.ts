import * as core from '../../core';
import { TextContentPartType, textContentPartType } from './TextContentPartType';

export interface TextContentPart {
  type: 'text';
  text: string;
}
/**
 * zurg schema for the TextContentPart model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textContentPart: core.serialization.Schema<any, TextContentPart> =
  core.serialization.object({
    text: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TextContentPart>;
export const textContentPartResponse = textContentPart;
export const textContentPartRequest = textContentPart;
