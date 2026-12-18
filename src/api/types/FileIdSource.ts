import * as core from '../../core';
import { FileIdSourceType, fileIdSourceType } from './FileIdSourceType';

export interface FileIdSource {
  type: 'file_id';
  /** The ID that `POST /v1/convai/conversations/{conversation_id}/files` returned for this conversation. */
  fileId: string;
}
/**
 * zurg schema for the FileIdSource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const fileIdSource: core.serialization.Schema<any, FileIdSource> = core.serialization.object(
  {
    fileId: core.serialization.property('file_id', core.serialization.string()),
  },
) as unknown as core.serialization.Schema<any, FileIdSource>;
export const fileIdSourceResponse = fileIdSource;
export const fileIdSourceRequest = fileIdSource;
