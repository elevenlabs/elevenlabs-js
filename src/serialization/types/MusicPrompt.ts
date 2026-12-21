import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { musicPromptRequest, musicPromptResponse } from '../../api/types/MusicPrompt';
import type { SongSection } from './SongSection';

export const MusicPrompt: core.serialization.Schema<MusicPrompt.Raw, ElevenLabs.MusicPrompt> =
  musicPromptResponse;

export declare namespace MusicPrompt {
  export interface Raw {
    positive_global_styles: string[];
    negative_global_styles: string[];
    sections: SongSection.Raw[];
  }
}
