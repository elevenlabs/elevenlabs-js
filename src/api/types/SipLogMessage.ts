import * as core from '../../core';
import { SipLogMessageDirection, sipLogMessageDirection } from './SipLogMessageDirection';

export interface SipLogMessage {
  callId: string;
  phoneNumbers: string[];
  localAddress: string;
  remoteAddress: string;
  transport: string;
  rawMessage: string;
  errorMessage: string;
  direction: SipLogMessageDirection;
  createdAtUnixMicro: number;
}
/**
 * zurg schema for the SipLogMessage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipLogMessage: core.serialization.Schema<any, SipLogMessage> =
  core.serialization.object({
    callId: core.serialization.property('call_id', core.serialization.string()),
    phoneNumbers: core.serialization.property(
      'phone_numbers',
      core.serialization.list(core.serialization.string()),
    ),
    localAddress: core.serialization.property('local_address', core.serialization.string()),
    remoteAddress: core.serialization.property('remote_address', core.serialization.string()),
    transport: core.serialization.string(),
    rawMessage: core.serialization.property('raw_message', core.serialization.string()),
    errorMessage: core.serialization.property('error_message', core.serialization.string()),
    direction: core.serialization.lazy(() => sipLogMessageDirection),
    createdAtUnixMicro: core.serialization.property(
      'created_at_unix_micro',
      core.serialization.number(),
    ),
  });
export const sipLogMessageResponse = sipLogMessage;
export const sipLogMessageRequest = sipLogMessage;
