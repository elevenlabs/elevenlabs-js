import * as core from '../../core';
import {
  ListKnowledgeGapsParamsSmbToolType,
  listKnowledgeGapsParamsSmbToolType,
} from './ListKnowledgeGapsParamsSmbToolType';

export interface ListKnowledgeGapsParams {
  smbToolType?: ListKnowledgeGapsParamsSmbToolType;
}
/**
 * zurg schema for the ListKnowledgeGapsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listKnowledgeGapsParams: core.serialization.Schema<any, ListKnowledgeGapsParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listKnowledgeGapsParamsSmbToolType).optional(),
    ),
  });
export const listKnowledgeGapsParamsResponse = listKnowledgeGapsParams;
export const listKnowledgeGapsParamsRequest = listKnowledgeGapsParams;
