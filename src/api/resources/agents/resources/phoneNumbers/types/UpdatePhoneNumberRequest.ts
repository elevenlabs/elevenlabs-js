import * as core from '../../../../../../core';
import {
  InboundSipTrunkConfigRequestModel,
  inboundSipTrunkConfigRequestModel,
} from '../../../../../types/InboundSipTrunkConfigRequestModel';
import {
  OutboundSipTrunkConfigRequestModel,
  outboundSipTrunkConfigRequestModel,
} from '../../../../../types/OutboundSipTrunkConfigRequestModel';
import { LivekitStackType, livekitStackType } from '../../../../../types/LivekitStackType';

export interface UpdatePhoneNumberRequest {
  agentId?: string;
  label?: string;
  inboundTrunkConfig?: InboundSipTrunkConfigRequestModel;
  outboundTrunkConfig?: OutboundSipTrunkConfigRequestModel;
  livekitStack?: LivekitStackType;
  storeSipMessages?: boolean;
  /** Environment to use for resolving environment variables on calls to this number. */
  environment?: string;
  /** Agent branch to use for calls to this number. */
  branchId?: string;
}
/**
 * zurg schema for the UpdatePhoneNumberRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updatePhoneNumberRequest: core.serialization.Schema<any, UpdatePhoneNumberRequest> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
    label: core.serialization.string().optional(),
    inboundTrunkConfig: core.serialization.property(
      'inbound_trunk_config',
      core.serialization.lazy(() => inboundSipTrunkConfigRequestModel).optional(),
    ),
    outboundTrunkConfig: core.serialization.property(
      'outbound_trunk_config',
      core.serialization.lazy(() => outboundSipTrunkConfigRequestModel).optional(),
    ),
    livekitStack: core.serialization.property(
      'livekit_stack',
      core.serialization.lazy(() => livekitStackType).optional(),
    ),
    storeSipMessages: core.serialization.property(
      'store_sip_messages',
      core.serialization.boolean().optional(),
    ),
    environment: core.serialization.string().optional(),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  });
export const updatePhoneNumberRequestResponse = updatePhoneNumberRequest;
export const updatePhoneNumberRequestRequest = updatePhoneNumberRequest;
