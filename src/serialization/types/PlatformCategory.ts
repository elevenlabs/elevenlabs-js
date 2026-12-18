import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { platformCategory } from '../../api/types/PlatformCategory';

export const PlatformCategory: core.serialization.Schema<
  PlatformCategory.Raw,
  ElevenLabs.PlatformCategory
> = platformCategory;

export declare namespace PlatformCategory {
  export type Raw =
    | 'voice'
    | 'silence'
    | 'burst'
    | 'asr'
    | 'text_message'
    | 'reception'
    | 'v3_addon'
    | 'v4_addon'
    | 'rag_addon'
    | 'other';
}
