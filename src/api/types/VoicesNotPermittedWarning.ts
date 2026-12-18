import * as core from '../../core';
import {
  VoicesNotPermittedWarningType,
  voicesNotPermittedWarningType,
} from './VoicesNotPermittedWarningType';

export interface VoicesNotPermittedWarning {
  /** Identifies this warning; branch on it to read the other fields. */
  type: VoicesNotPermittedWarningType;
  /** Speakers whose voices were not permitted for cloning. The dub used a replacement voice for each of them; all other speakers are unaffected. */
  speakerIds: string[];
  /** Human-readable description of the warning, for display. The wording may change at any time, so we recommend branching on `type` instead. */
  message: string;
}
/**
 * zurg schema for the VoicesNotPermittedWarning model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voicesNotPermittedWarning: core.serialization.Schema<any, VoicesNotPermittedWarning> =
  core.serialization.object({
    type: core.serialization.lazy(() => voicesNotPermittedWarningType),
    speakerIds: core.serialization.property(
      'speaker_ids',
      core.serialization.list(core.serialization.string()),
    ),
    message: core.serialization.string(),
  });
export const voicesNotPermittedWarningResponse = voicesNotPermittedWarning;
export const voicesNotPermittedWarningRequest = voicesNotPermittedWarning;
