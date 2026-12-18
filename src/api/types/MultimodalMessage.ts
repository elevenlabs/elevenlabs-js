import * as core from '../../core';
import { MultimodalMessageType, multimodalMessageType } from './MultimodalMessageType';
import { MultimodalMessageText, multimodalMessageText } from './MultimodalMessageText';
import { MultimodalMessageFile, multimodalMessageFile } from './MultimodalMessageFile';
import {
  MultimodalMessageFilesItem,
  multimodalMessageFilesItem,
} from './MultimodalMessageFilesItem';

export interface MultimodalMessage {
  type?: MultimodalMessageType;
  text?: MultimodalMessageText;
  /** Deprecated: single attachment, kept for clients that predate `files`. Ignored when `files` is set. */
  file?: MultimodalMessageFile;
  /** Files attached to this message, at most 5. Each file must already have been uploaded via the conversation file upload endpoint. */
  files?: MultimodalMessageFilesItem[];
}
/**
 * zurg schema for the MultimodalMessage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const multimodalMessage: core.serialization.Schema<any, MultimodalMessage> =
  core.serialization.object({
    type: core.serialization.lazy(() => multimodalMessageType).optional(),
    text: core.serialization.lazy(() => multimodalMessageText).optional(),
    file: core.serialization.lazy(() => multimodalMessageFile).optional(),
    files: core.serialization
      .list(core.serialization.lazy(() => multimodalMessageFilesItem))
      .optional(),
  });
export const multimodalMessageResponse = multimodalMessage;
export const multimodalMessageRequest = multimodalMessage;
