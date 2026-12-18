import * as core from '../../core';
import {
  ShareOptionResponseModelType,
  shareOptionResponseModelType,
} from './ShareOptionResponseModelType';

export interface ShareOptionResponseModel {
  /** The name of the principal. */
  name: string;
  /** The ID of the principal. */
  id: string;
  /** The type of the principal: user, group, or service account (under 'key'). */
  type: ShareOptionResponseModelType;
}
/**
 * zurg schema for the ShareOptionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const shareOptionResponseModel: core.serialization.Schema<any, ShareOptionResponseModel> =
  core.serialization.object({
    name: core.serialization.string(),
    id: core.serialization.string(),
    type: core.serialization.lazy(() => shareOptionResponseModelType),
  });
export const shareOptionResponseModelResponse = shareOptionResponseModel;
export const shareOptionResponseModelRequest = shareOptionResponseModel;
