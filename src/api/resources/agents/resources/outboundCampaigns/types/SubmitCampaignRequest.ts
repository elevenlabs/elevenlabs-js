import * as core from '../../../../../../core';
import {
  SubmitCampaignRecipient,
  submitCampaignRecipient,
} from '../../../../../types/SubmitCampaignRecipient';
import { PolicyConfigInput, policyConfigInput } from '../../../../../types/PolicyConfigInput';
import { CampaignVariant, campaignVariant } from '../../../../../types/CampaignVariant';
import {
  SubmitCampaignRequestChannelConfig,
  submitCampaignRequestChannelConfig,
} from './SubmitCampaignRequestChannelConfig';

export interface SubmitCampaignRequest {
  /** The campaign's name. */
  callName: string;
  /** The agent that places the calls. */
  agentId: string;
  /** Who to call. Each recipient becomes a lead of the campaign. */
  recipients: SubmitCampaignRecipient[];
  /** When to start calling; omit to start now. Calls still wait for the next calling window. */
  scheduledTimeUnix?: number;
  /** IANA timezone to read the calling windows in, overriding the policy's. */
  timezone?: string;
  /** The agent branch to call with. */
  branchId?: string;
  /** The environment to resolve the agent's environment variables in. */
  environment?: string;
  /** The most calls to place at once. */
  targetConcurrencyLimit?: number;
  /** Makes the request safe to retry: a repeat with the same key returns the campaign it created. */
  idempotencyKey?: string;
  /** Policy to snapshot onto the campaign. When set, it wins over the workspace default and any per-agent override; when omitted, the workspace configuration must exist and supplies the policy. */
  policy?: PolicyConfigInput;
  /** `simple` runs one attempt per recipient with always-on calling windows and nothing collected, and cannot be combined with `policy`. `advanced` uses `policy` or the workspace configuration, and is the default for voice campaigns. */
  variant?: CampaignVariant;
  channelConfig: SubmitCampaignRequestChannelConfig;
}
/**
 * zurg schema for the SubmitCampaignRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitCampaignRequest: core.serialization.Schema<any, SubmitCampaignRequest> =
  core.serialization.object({
    callName: core.serialization.property('call_name', core.serialization.string()),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    recipients: core.serialization.list(core.serialization.lazy(() => submitCampaignRecipient)),
    scheduledTimeUnix: core.serialization.property(
      'scheduled_time_unix',
      core.serialization.number().optional(),
    ),
    timezone: core.serialization.string().optional(),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    environment: core.serialization.string().optional(),
    targetConcurrencyLimit: core.serialization.property(
      'target_concurrency_limit',
      core.serialization.number().optional(),
    ),
    idempotencyKey: core.serialization.property(
      'idempotency_key',
      core.serialization.string().optional(),
    ),
    policy: core.serialization.lazy(() => policyConfigInput).optional(),
    variant: core.serialization.lazy(() => campaignVariant).optional(),
    channelConfig: core.serialization.property(
      'channel_config',
      core.serialization.lazy(() => submitCampaignRequestChannelConfig),
    ),
  });
export const submitCampaignRequestResponse = submitCampaignRequest;
export const submitCampaignRequestRequest = submitCampaignRequest;
