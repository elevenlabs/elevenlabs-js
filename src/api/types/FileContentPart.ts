import * as core from '../../core';
import { FileContentPartType, fileContentPartType } from './FileContentPartType';
import { FileContentPartSource, fileContentPartSource } from './FileContentPartSource';

export interface FileContentPart {
  type: 'file';
  source: FileContentPartSource;
}
/**
 * zurg schema for the FileContentPart model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const fileContentPart: core.serialization.Schema<any, FileContentPart> =
  core.serialization.object({
    type: core.serialization.lazy(() => fileContentPartType),
    source: core.serialization.lazy(() => fileContentPartSource),
  }) as unknown as core.serialization.Schema<any, FileContentPart>;
export const fileContentPartResponse = fileContentPart;
export const fileContentPartRequest = fileContentPart;
