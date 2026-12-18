import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conflictSection } from '../../api/types/ConflictSection';

export const ConflictSection: core.serialization.Schema<
  ConflictSection.Raw,
  ElevenLabs.ConflictSection
> = conflictSection;

export declare namespace ConflictSection {
  export type Raw = 'conversation_config' | 'platform_settings' | 'procedures' | 'workflow';
}
