import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { libraryVoiceResponseAddBlockedReason } from '../../api/types/LibraryVoiceResponseAddBlockedReason';

export const LibraryVoiceResponseAddBlockedReason: core.serialization.Schema<
  LibraryVoiceResponseAddBlockedReason.Raw,
  ElevenLabs.LibraryVoiceResponseAddBlockedReason
> = libraryVoiceResponseAddBlockedReason;

export declare namespace LibraryVoiceResponseAddBlockedReason {
  export type Raw = 'custom_rates_disabled_by_workspace';
}
