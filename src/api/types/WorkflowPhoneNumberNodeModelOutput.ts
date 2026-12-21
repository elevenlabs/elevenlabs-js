import * as core from '../../core';
import {
  WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem,
  workflowPhoneNumberNodeModelOutputCustomSipHeadersItem,
} from './WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem';
import {
  WorkflowPhoneNumberNodeModelOutputTransferDestination,
  workflowPhoneNumberNodeModelOutputTransferDestination,
} from './WorkflowPhoneNumberNodeModelOutputTransferDestination';
import { TransferTypeEnum, transferTypeEnum } from './TransferTypeEnum';
import { UuiTransferConfig, uuiTransferConfig } from './UuiTransferConfig';
import {
  WorkflowPhoneNumberNodeModelOutputPostDialDigits,
  workflowPhoneNumberNodeModelOutputPostDialDigits,
} from './WorkflowPhoneNumberNodeModelOutputPostDialDigits';
import {
  WorkflowPhoneNumberNodeModelOutputType,
  workflowPhoneNumberNodeModelOutputType,
} from './WorkflowPhoneNumberNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';
import {
  WorkflowPhoneNumberNodeModelOutputProviderConfigsItem,
  workflowPhoneNumberNodeModelOutputProviderConfigsItem,
} from './WorkflowPhoneNumberNodeModelOutputProviderConfigsItem';

export interface WorkflowPhoneNumberNodeModelOutput {
  /** Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference. */
  customSipHeaders: WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem[];
  transferDestination: WorkflowPhoneNumberNodeModelOutputTransferDestination;
  transferType: TransferTypeEnum;
  /** When True, a ringing tone is played on the original call leg while a SIP REFER transfer completes. The tone is carried over RTP to the SIP peer executing the REFER, so disable this if the receiving system (e.g. an SBC or contact center) should not hear it. When disabled the caller hears silence until the transfer completes. SIP REFER transfers only. */
  sipReferPlayDialtone: boolean;
  /** User-to-User Information (RFC 7433) to attach to SIP REFER transfers. Carries call context such as CRM identifiers or escalation reason across the transfer boundary. */
  uui?: UuiTransferConfig;
  /** DTMF digits to send after call connects (e.g., 'ww1234' for extension). Can be either a static value or a dynamic variable reference. Use 'w' for 0.5s pause. Only supported for Twilio transfers. */
  postDialDigits?: WorkflowPhoneNumberNodeModelOutputPostDialDigits;
  type: 'phone_number';
  /** Human-readable label for the node used throughout the UI. */
  label?: string;
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
  /** Per-provider transfer configuration. Mutually exclusive with a non-empty `transfer_destination`: when present, the configuration matching the call's telephony provider is executed and the legacy transfer fields are ignored. */
  providerConfigs: WorkflowPhoneNumberNodeModelOutputProviderConfigsItem[];
}
/**
 * zurg schema for the WorkflowPhoneNumberNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowPhoneNumberNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowPhoneNumberNodeModelOutput
> = core.serialization.object({
  customSipHeaders: core.serialization.property(
    'custom_sip_headers',
    core.serialization.list(
      core.serialization.lazy(() => workflowPhoneNumberNodeModelOutputCustomSipHeadersItem),
    ),
  ),
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => workflowPhoneNumberNodeModelOutputTransferDestination),
  ),
  transferType: core.serialization.property(
    'transfer_type',
    core.serialization.lazy(() => transferTypeEnum),
  ),
  sipReferPlayDialtone: core.serialization.property(
    'sip_refer_play_dialtone',
    core.serialization.boolean(),
  ),
  uui: core.serialization.lazy(() => uuiTransferConfig).optional(),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization.lazy(() => workflowPhoneNumberNodeModelOutputPostDialDigits).optional(),
  ),
  label: core.serialization.string().optional(),
  position: core.serialization.lazy(() => positionOutput),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()),
  ),
  providerConfigs: core.serialization.property(
    'provider_configs',
    core.serialization.list(
      core.serialization.lazy(() => workflowPhoneNumberNodeModelOutputProviderConfigsItem),
    ),
  ),
}) as unknown as core.serialization.Schema<any, WorkflowPhoneNumberNodeModelOutput>;
export const workflowPhoneNumberNodeModelOutputResponse = workflowPhoneNumberNodeModelOutput;
export const workflowPhoneNumberNodeModelOutputRequest = workflowPhoneNumberNodeModelOutput;
