import * as core from '../../core';
import {
  MultimodalMessageFilesItemType,
  multimodalMessageFilesItemType,
} from './MultimodalMessageFilesItemType';

export interface MultimodalMessageFilesItem {
  type?: MultimodalMessageFilesItemType;
  fileId: string;
}
/**
 * zurg schema for the MultimodalMessageFilesItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const multimodalMessageFilesItem: core.serialization.Schema<
  any,
  MultimodalMessageFilesItem
> = core.serialization.object({
  type: core.serialization.lazy(() => multimodalMessageFilesItemType).optional(),
  fileId: core.serialization.property('file_id', core.serialization.string()),
});
export const multimodalMessageFilesItemResponse = multimodalMessageFilesItem;
export const multimodalMessageFilesItemRequest = multimodalMessageFilesItem;
