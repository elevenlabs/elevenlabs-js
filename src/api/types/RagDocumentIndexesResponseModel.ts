import * as core from '../../core';
import {
  RagDocumentIndexResponseModel,
  ragDocumentIndexResponseModel,
} from './RagDocumentIndexResponseModel';

export interface RagDocumentIndexesResponseModel {
  indexes: RagDocumentIndexResponseModel[];
}
/**
 * zurg schema for the RagDocumentIndexesResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragDocumentIndexesResponseModel: core.serialization.Schema<
  any,
  RagDocumentIndexesResponseModel
> = core.serialization.object({
  indexes: core.serialization.list(core.serialization.lazy(() => ragDocumentIndexResponseModel)),
});
export const ragDocumentIndexesResponseModelResponse = ragDocumentIndexesResponseModel;
export const ragDocumentIndexesResponseModelRequest = ragDocumentIndexesResponseModel;
