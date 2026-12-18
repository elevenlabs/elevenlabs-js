import * as core from '../../core';
import { IntakeQuestionKind, intakeQuestionKind } from './IntakeQuestionKind';
import { StrippedStr } from './StrippedStr';

/**
 * A question the receptionist asks before booking or ordering this item.
 */
export interface ReceptionIntakeQuestion {
  /** Stable identifier referenced by stored answers. Survives label edits so history stays attributable to the right question. */
  id?: string;
  label: StrippedStr;
  /** Answer shape for a per-item intake question. */
  kind?: IntakeQuestionKind;
  /** Allowed answers for `kind='choice'`. Must be empty for the other kinds. */
  options?: StrippedStr[];
  /** Enforced on the booking page. On calls the receptionist asks, but still books if the caller won't answer. */
  required?: boolean;
  /** Retired questions are deactivated rather than deleted, so answers already stored against them keep resolving. */
  isActive?: boolean;
}
/**
 * zurg schema for the ReceptionIntakeQuestion model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionIntakeQuestion: core.serialization.Schema<any, ReceptionIntakeQuestion> =
  core.serialization.object({
    id: core.serialization.string().optional(),
    label: core.serialization.string(),
    kind: core.serialization.lazy(() => intakeQuestionKind).optional(),
    options: core.serialization.list(core.serialization.string()).optional(),
    required: core.serialization.boolean().optional(),
    isActive: core.serialization.property('is_active', core.serialization.boolean().optional()),
  });
export const receptionIntakeQuestionResponse = receptionIntakeQuestion;
export const receptionIntakeQuestionRequest = receptionIntakeQuestion;
