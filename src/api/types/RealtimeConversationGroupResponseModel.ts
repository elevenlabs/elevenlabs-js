import * as core from '../../core';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import {
  RealtimeConversationGroupSharingSummary,
  realtimeConversationGroupSharingSummary,
} from './RealtimeConversationGroupSharingSummary';

export interface RealtimeConversationGroupResponseModel {
  id: string;
  title: string;
  description?: string;
  accessInfo: ResourceAccessInfo;
  /** How widely a group is shared, besides its owner and workspace admins (who always have access). */
  sharing: RealtimeConversationGroupSharingSummary;
  createdAtUnixSecs: number;
}
/**
 * zurg schema for the RealtimeConversationGroupResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const realtimeConversationGroupResponseModel: core.serialization.Schema<
  any,
  RealtimeConversationGroupResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  title: core.serialization.string(),
  description: core.serialization.string().optional(),
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo),
  ),
  sharing: core.serialization.lazy(() => realtimeConversationGroupSharingSummary),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
});
export const realtimeConversationGroupResponseModelResponse =
  realtimeConversationGroupResponseModel;
export const realtimeConversationGroupResponseModelRequest = realtimeConversationGroupResponseModel;
