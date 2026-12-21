import * as core from '../../core';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import { TestType, testType } from './TestType';
import { AgentTestEntityType, agentTestEntityType } from './AgentTestEntityType';
import {
  AgentTestFolderPathSegmentResponseModel,
  agentTestFolderPathSegmentResponseModel,
} from './AgentTestFolderPathSegmentResponseModel';
import {
  ConversationInitiationSource,
  conversationInitiationSource,
} from './ConversationInitiationSource';

export interface UnitTestSummaryResponseModel {
  /** The ID of the test */
  id: string;
  /** Name of the test */
  name: string;
  /** The access information of the test */
  accessInfo?: ResourceAccessInfo;
  /** Creation time of the test in unix seconds */
  createdAtUnixSecs: number;
  /** Last update time of the test in unix seconds */
  lastUpdatedAtUnixSecs: number;
  type: TestType;
  entityType?: AgentTestEntityType;
  /** The ID of the parent folder */
  folderParentId?: string;
  /** The folder path segments from root to this entity */
  folderPath?: AgentTestFolderPathSegmentResponseModel[];
  /** Number of direct children (tests and subfolders) for folders only */
  childrenCount?: number;
  /** Channel the test simulates the conversation as. Null for folders or default behavior. */
  conversationInitiationSource?: ConversationInitiationSource;
}
/**
 * zurg schema for the UnitTestSummaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const unitTestSummaryResponseModel: core.serialization.Schema<
  any,
  UnitTestSummaryResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo).optional(),
  ),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  lastUpdatedAtUnixSecs: core.serialization.property(
    'last_updated_at_unix_secs',
    core.serialization.number(),
  ),
  type: core.serialization.lazy(() => testType),
  entityType: core.serialization.property(
    'entity_type',
    core.serialization.lazy(() => agentTestEntityType).optional(),
  ),
  folderParentId: core.serialization.property(
    'folder_parent_id',
    core.serialization.string().optional(),
  ),
  folderPath: core.serialization.property(
    'folder_path',
    core.serialization
      .list(core.serialization.lazy(() => agentTestFolderPathSegmentResponseModel))
      .optional(),
  ),
  childrenCount: core.serialization.property(
    'children_count',
    core.serialization.number().optional(),
  ),
  conversationInitiationSource: core.serialization.property(
    'conversation_initiation_source',
    core.serialization.lazy(() => conversationInitiationSource).optional(),
  ),
});
export const unitTestSummaryResponseModelResponse = unitTestSummaryResponseModel;
export const unitTestSummaryResponseModelRequest = unitTestSummaryResponseModel;
