import * as core from '../../core';
import { ConflictSection, conflictSection } from './ConflictSection';

export interface FieldConflict {
  /** Identifier of the conflicting field relative to its section: a dot-path within conversation_config/platform_settings (e.g. `tts.voice_id`), a procedure id, or a workflow path: `nodes.<id>`, `edges.<id>`, or the name of a top-level workflow setting. */
  path: string;
  section: ConflictSection;
  /** Value at the common ancestor (merge base). */
  baseValue?: unknown;
  /** Value on the source branch tip. */
  sourceValue?: unknown;
  /** Value on the target branch tip. */
  targetValue?: unknown;
  /** Stable identifier of this conflict within a merge. */
  id?: string;
  /** Whether a resolution of this conflict may use `custom` with a `custom_value` instead of keeping a side. */
  acceptsCustomValue?: boolean;
}
/**
 * zurg schema for the FieldConflict model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const fieldConflict: core.serialization.Schema<any, FieldConflict> =
  core.serialization.object({
    path: core.serialization.string(),
    section: core.serialization.lazy(() => conflictSection),
    baseValue: core.serialization.property('base_value', core.serialization.unknown().optional()),
    sourceValue: core.serialization.property(
      'source_value',
      core.serialization.unknown().optional(),
    ),
    targetValue: core.serialization.property(
      'target_value',
      core.serialization.unknown().optional(),
    ),
    id: core.serialization.string().optional(),
    acceptsCustomValue: core.serialization.property(
      'accepts_custom_value',
      core.serialization.boolean().optional(),
    ),
  });
export const fieldConflictResponse = fieldConflict;
export const fieldConflictRequest = fieldConflict;
