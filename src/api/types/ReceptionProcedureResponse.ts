import * as core from '../../core';
import { StrippedStr } from './StrippedStr';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * A stored procedure plus whether the receptionist can actually run it.
 */
export interface ReceptionProcedureResponse {
  name: StrippedStr;
  trigger: StrippedStr;
  /** Step-by-step instructions, as markdown. */
  body?: string;
  /** ID of the procedure. */
  id?: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** When the procedure was last edited, as a Unix timestamp in seconds; unset until its first edit. */
  updatedAtUnix?: UnixTimestamp;
  /** Set when the procedure was copied from an integration's template; null for procedures you create. */
  sourceKey?: string;
  /** Tool API names the steps point at that the receptionist does not have. While non-empty the procedure is left off calls. */
  missingTools?: string[];
}
/**
 * zurg schema for the ReceptionProcedureResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionProcedureResponse: core.serialization.Schema<
  any,
  ReceptionProcedureResponse
> = core.serialization.object({
  name: core.serialization.string(),
  trigger: core.serialization.string(),
  body: core.serialization.string().optional(),
  id: core.serialization.string().optional(),
  createdAtUnix: core.serialization.property(
    'created_at_unix',
    core.serialization.number().optional(),
  ),
  updatedAtUnix: core.serialization.property(
    'updated_at_unix',
    core.serialization.number().optional(),
  ),
  sourceKey: core.serialization.property('source_key', core.serialization.string().optional()),
  missingTools: core.serialization.property(
    'missing_tools',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const receptionProcedureResponseResponse = receptionProcedureResponse;
export const receptionProcedureResponseRequest = receptionProcedureResponse;
