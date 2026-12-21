import * as core from '../../core';

export const LibraryVoiceResponseAddBlockedReason = {
  CustomRatesDisabledByWorkspace: 'custom_rates_disabled_by_workspace',
} as const;

export type LibraryVoiceResponseAddBlockedReason =
  (typeof LibraryVoiceResponseAddBlockedReason)[keyof typeof LibraryVoiceResponseAddBlockedReason];

export const libraryVoiceResponseAddBlockedReason: core.serialization.Schema<
  any,
  LibraryVoiceResponseAddBlockedReason
> = core.serialization.stringLiteral('custom_rates_disabled_by_workspace');
