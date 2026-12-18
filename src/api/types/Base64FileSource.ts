import * as core from '../../core';
import { Base64FileSourceType, base64FileSourceType } from './Base64FileSourceType';
import { FileInputMimeType, fileInputMimeType } from './FileInputMimeType';

export interface Base64FileSource {
  type: 'base64';
  /** The name of the file, with its extension. */
  filename: string;
  mediaType: FileInputMimeType;
  /** The content of the file, base64-encoded. */
  data: string;
}
/**
 * zurg schema for the Base64FileSource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const base64FileSource: core.serialization.Schema<any, Base64FileSource> =
  core.serialization.object({
    filename: core.serialization.string(),
    mediaType: core.serialization.property(
      'media_type',
      core.serialization.lazy(() => fileInputMimeType),
    ),
    data: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, Base64FileSource>;
export const base64FileSourceResponse = base64FileSource;
export const base64FileSourceRequest = base64FileSource;
