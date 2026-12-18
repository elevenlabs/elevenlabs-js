import * as core from '../../core';
import {
  OpenAimcpToolRequireApproval,
  openAimcpToolRequireApproval,
} from './OpenAimcpToolRequireApproval';

export interface OpenAimcpTool {
  serverLabel: string;
  serverUrl: string;
  authorization?: string;
  allowedTools?: string[];
  requireApproval?: OpenAimcpToolRequireApproval;
}
/**
 * zurg schema for the OpenAimcpTool model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAimcpTool: core.serialization.Schema<any, OpenAimcpTool> =
  core.serialization.object({
    serverLabel: core.serialization.property('server_label', core.serialization.string()),
    serverUrl: core.serialization.property('server_url', core.serialization.string()),
    authorization: core.serialization.string().optional(),
    allowedTools: core.serialization.property(
      'allowed_tools',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    requireApproval: core.serialization.property(
      'require_approval',
      core.serialization.lazy(() => openAimcpToolRequireApproval).optional(),
    ),
  });
export const openAimcpToolResponse = openAimcpTool;
export const openAimcpToolRequest = openAimcpTool;
