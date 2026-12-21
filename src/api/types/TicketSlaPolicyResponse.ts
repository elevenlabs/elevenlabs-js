import * as core from '../../core';
import {
  TicketSlaPolicyTargetOutput,
  ticketSlaPolicyTargetOutput,
} from './TicketSlaPolicyTargetOutput';

export interface TicketSlaPolicyResponse {
  id: string;
  name: string;
  description?: string;
  targets: TicketSlaPolicyTargetOutput[];
  archived: boolean;
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
}
/**
 * zurg schema for the TicketSlaPolicyResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSlaPolicyResponse: core.serialization.Schema<any, TicketSlaPolicyResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    targets: core.serialization.list(core.serialization.lazy(() => ticketSlaPolicyTargetOutput)),
    archived: core.serialization.boolean(),
    createdAtUnixSecs: core.serialization.property(
      'created_at_unix_secs',
      core.serialization.number(),
    ),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number(),
    ),
  });
export const ticketSlaPolicyResponseResponse = ticketSlaPolicyResponse;
export const ticketSlaPolicyResponseRequest = ticketSlaPolicyResponse;
