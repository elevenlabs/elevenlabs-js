import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fieldConflictRequest, fieldConflictResponse } from '../../api/types/FieldConflict';
import type { ConflictSection } from './ConflictSection';

export const FieldConflict: core.serialization.Schema<FieldConflict.Raw, ElevenLabs.FieldConflict> =
  fieldConflictResponse;

export declare namespace FieldConflict {
  export interface Raw {
    path: string;
    section: ConflictSection.Raw;
    base_value?: unknown | null;
    source_value?: unknown | null;
    target_value?: unknown | null;
    id?: string | null;
    accepts_custom_value?: boolean | null;
  }
}
