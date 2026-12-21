import * as core from '../../core';

/**
 * Allows the agent to play DTMF tones during a phone call.

This tool can be used to interact with automated phone systems, such as
navigating phone menus, entering extensions, or inputting numeric codes.
 */
export interface PlayDtmfToolConfig {
  /** Send DTMF tones as out-of-band RTP events (RFC 4733) instead of in-band audio. Only effective for SIP trunk imported numbers. */
  useOutOfBandDtmf?: boolean;
  /** If true, the agent will not generate further speech after playing DTMF tones. This prevents the agent's speech from interfering with IVR systems. */
  suppressTurnAfterDtmf?: boolean;
}
/**
 * zurg schema for the PlayDtmfToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const playDtmfToolConfig: core.serialization.Schema<any, PlayDtmfToolConfig> =
  core.serialization.object({
    useOutOfBandDtmf: core.serialization.property(
      'use_out_of_band_dtmf',
      core.serialization.boolean().optional(),
    ),
    suppressTurnAfterDtmf: core.serialization.property(
      'suppress_turn_after_dtmf',
      core.serialization.boolean().optional(),
    ),
  });
export const playDtmfToolConfigResponse = playDtmfToolConfig;
export const playDtmfToolConfigRequest = playDtmfToolConfig;
