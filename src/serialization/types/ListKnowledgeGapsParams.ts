import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listKnowledgeGapsParamsRequest,
  listKnowledgeGapsParamsResponse,
} from '../../api/types/ListKnowledgeGapsParams';
import type { ListKnowledgeGapsParamsSmbToolType } from './ListKnowledgeGapsParamsSmbToolType';

export const ListKnowledgeGapsParams: core.serialization.Schema<
  ListKnowledgeGapsParams.Raw,
  ElevenLabs.ListKnowledgeGapsParams
> = listKnowledgeGapsParamsResponse;

export declare namespace ListKnowledgeGapsParams {
  export interface Raw {
    smb_tool_type?: ListKnowledgeGapsParamsSmbToolType.Raw | null;
  }
}
