import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { songSectionRequest, songSectionResponse } from '../../api/types/SongSection';
import type { SectionSource } from './SectionSource';

export const SongSection: core.serialization.Schema<SongSection.Raw, ElevenLabs.SongSection> =
  songSectionResponse;

export declare namespace SongSection {
  export interface Raw {
    section_name: string;
    positive_local_styles: string[];
    negative_local_styles: string[];
    duration_ms: number;
    lines: string[];
    source_from?: SectionSource.Raw | null;
  }
}
