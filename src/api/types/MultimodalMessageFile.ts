import * as core from '../../core';
import { MultimodalMessageFileType, multimodalMessageFileType } from './MultimodalMessageFileType';

/**
 * Deprecated: single attachment, kept for clients that predate `files`. Ignored when `files` is set.
 */
export interface MultimodalMessageFile {
  type?: MultimodalMessageFileType;
  fileId: string;
}
/**
 * zurg schema for the MultimodalMessageFile model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const multimodalMessageFile: core.serialization.Schema<any, MultimodalMessageFile> =
  core.serialization.object({
    type: core.serialization.lazy(() => multimodalMessageFileType).optional(),
    fileId: core.serialization.property('file_id', core.serialization.string()),
  });
export const multimodalMessageFileResponse = multimodalMessageFile;
export const multimodalMessageFileRequest = multimodalMessageFile;
