import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { embedVariant } from '../../api/types/EmbedVariant';

export const EmbedVariant: core.serialization.Schema<EmbedVariant.Raw, ElevenLabs.EmbedVariant> =
  embedVariant;

export declare namespace EmbedVariant {
  export type Raw = 'tiny' | 'compact' | 'full' | 'expandable';
}
