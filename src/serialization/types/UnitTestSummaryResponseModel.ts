import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestSummaryResponseModelRequest,
  unitTestSummaryResponseModelResponse,
} from '../../api/types/UnitTestSummaryResponseModel';
import type { AgentTestEntityType } from './AgentTestEntityType';
import type { AgentTestFolderPathSegmentResponseModel } from './AgentTestFolderPathSegmentResponseModel';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { ResourceAccessInfo } from './ResourceAccessInfo';
import type { TestType } from './TestType';

export const UnitTestSummaryResponseModel: core.serialization.Schema<
  UnitTestSummaryResponseModel.Raw,
  ElevenLabs.UnitTestSummaryResponseModel
> = unitTestSummaryResponseModelResponse;

export declare namespace UnitTestSummaryResponseModel {
  export interface Raw {
    id: string;
    name: string;
    access_info?: ResourceAccessInfo.Raw | null;
    created_at_unix_secs: number;
    last_updated_at_unix_secs: number;
    type: TestType.Raw;
    entity_type?: AgentTestEntityType.Raw | null;
    folder_parent_id?: string | null;
    folder_path?: AgentTestFolderPathSegmentResponseModel.Raw[] | null;
    children_count?: number | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
  }
}
