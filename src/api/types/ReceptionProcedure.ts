import * as core from '../../core';
import { StrippedStr } from './StrippedStr';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * A standard operating procedure (SOP) the receptionist can run on calls.
 */
export interface ReceptionProcedure {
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
}
/**
 * zurg schema for the ReceptionProcedure model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionProcedure: core.serialization.Schema<any, ReceptionProcedure> =
  core.serialization.object({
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
  });
export const receptionProcedureResponse1 = receptionProcedure;
export const receptionProcedureRequest = receptionProcedure;
