import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { libraryVoiceResponseCategory } from '../../api/types/LibraryVoiceResponseCategory';

export const LibraryVoiceResponseCategory: core.serialization.Schema<
  LibraryVoiceResponseCategory.Raw,
  ElevenLabs.LibraryVoiceResponseCategory
> = libraryVoiceResponseCategory;

export declare namespace LibraryVoiceResponseCategory {
  export type Raw = 'generated' | 'cloned' | 'premade' | 'professional' | 'famous' | 'high_quality';
}
