import * as core from '../../core';

/**
 * Configuration for DTMF (keypad) input collection during phone calls.
 */
export interface DtmfInputConfig {
  /** Timeout in seconds to wait for additional DTMF digits */
  dtmfInputTimeout?: number;
  /** If true, pressing # immediately completes DTMF input */
  hashTerminator?: boolean;
  /** If true, replace the caller's DTMF (keypad) entries with a redaction marker in the transcript, conversation log and analysis. Digits the agent repeats back or passes to a tool are not affected. */
  redactInput?: boolean;
}
/**
 * zurg schema for the DtmfInputConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dtmfInputConfig: core.serialization.Schema<any, DtmfInputConfig> =
  core.serialization.object({
    dtmfInputTimeout: core.serialization.property(
      'dtmf_input_timeout',
      core.serialization.number().optional(),
    ),
    hashTerminator: core.serialization.property(
      'hash_terminator',
      core.serialization.boolean().optional(),
    ),
    redactInput: core.serialization.property(
      'redact_input',
      core.serialization.boolean().optional(),
    ),
  });
export const dtmfInputConfigResponse = dtmfInputConfig;
export const dtmfInputConfigRequest = dtmfInputConfig;
