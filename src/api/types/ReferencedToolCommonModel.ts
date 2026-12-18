import * as core from '../../core';
import {
  ReferencedToolCommonModelType,
  referencedToolCommonModelType,
} from './ReferencedToolCommonModelType';

/**
 * Reference to a tool for unit test evaluation.
 */
export interface ReferencedToolCommonModel {
  /** The ID of the tool */
  id: string;
  /** The type of the tool */
  type: ReferencedToolCommonModelType;
}
/**
 * zurg schema for the ReferencedToolCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const referencedToolCommonModel: core.serialization.Schema<any, ReferencedToolCommonModel> =
  core.serialization.object({
    id: core.serialization.string(),
    type: core.serialization.lazy(() => referencedToolCommonModelType),
  });
export const referencedToolCommonModelResponse = referencedToolCommonModel;
export const referencedToolCommonModelRequest = referencedToolCommonModel;
