import * as core from '../../core';
import { WidgetConfigResponse, widgetConfigResponse_3 } from './WidgetConfigResponse';

export interface GetAgentEmbedResponseModel {
  agentId: string;
  widgetConfig: WidgetConfigResponse;
}
/**
 * zurg schema for the GetAgentEmbedResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentEmbedResponseModel: core.serialization.Schema<
  any,
  GetAgentEmbedResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  widgetConfig: core.serialization.property(
    'widget_config',
    core.serialization.lazy(() => widgetConfigResponse_3),
  ),
});
export const getAgentEmbedResponseModelResponse = getAgentEmbedResponseModel;
export const getAgentEmbedResponseModelRequest = getAgentEmbedResponseModel;
