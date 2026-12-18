import * as core from '../../core';
import { PhoneNumberTransfer, phoneNumberTransfer } from './PhoneNumberTransfer';
import { TransferRuleOutput, transferRuleOutput } from './TransferRuleOutput';

export interface TransferToNumberToolConfigOutput {
  transfers: PhoneNumberTransfer[];
  /** Per-provider transfer configuration. Mutually exclusive with `transfers`: a tool sets exactly one of the two. When present, the configuration matching the call's telephony provider is offered to the agent and executed. */
  transferRules?: TransferRuleOutput[];
  /** Whether to play a message to the client while they wait for transfer. Defaults to true for backward compatibility. */
  enableClientMessage?: boolean;
}
/**
 * zurg schema for the TransferToNumberToolConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToNumberToolConfigOutput: core.serialization.Schema<
  any,
  TransferToNumberToolConfigOutput
> = core.serialization.object({
  transfers: core.serialization.list(core.serialization.lazy(() => phoneNumberTransfer)),
  transferRules: core.serialization.property(
    'transfer_rules',
    core.serialization.list(core.serialization.lazy(() => transferRuleOutput)).optional(),
  ),
  enableClientMessage: core.serialization.property(
    'enable_client_message',
    core.serialization.boolean().optional(),
  ),
});
export const transferToNumberToolConfigOutputResponse = transferToNumberToolConfigOutput;
export const transferToNumberToolConfigOutputRequest = transferToNumberToolConfigOutput;
