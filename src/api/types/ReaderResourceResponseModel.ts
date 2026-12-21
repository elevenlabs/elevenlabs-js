import * as core from '../../core';
import {
  ReaderResourceResponseModelResourceType,
  readerResourceResponseModelResourceType,
} from './ReaderResourceResponseModelResourceType';

export interface ReaderResourceResponseModel {
  /** The type of resource. */
  resourceType: ReaderResourceResponseModelResourceType;
  /** The ID of the resource. */
  resourceId: string;
}
/**
 * zurg schema for the ReaderResourceResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const readerResourceResponseModel: core.serialization.Schema<
  any,
  ReaderResourceResponseModel
> = core.serialization.object({
  resourceType: core.serialization.property(
    'resource_type',
    core.serialization.lazy(() => readerResourceResponseModelResourceType),
  ),
  resourceId: core.serialization.property('resource_id', core.serialization.string()),
});
export const readerResourceResponseModelResponse = readerResourceResponseModel;
export const readerResourceResponseModelRequest = readerResourceResponseModel;
