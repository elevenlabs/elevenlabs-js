import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { attachedSystemEvaluationRefSource } from '../../api/types/AttachedSystemEvaluationRefSource';

export const AttachedSystemEvaluationRefSource: core.serialization.Schema<
  AttachedSystemEvaluationRefSource.Raw,
  ElevenLabs.AttachedSystemEvaluationRefSource
> = attachedSystemEvaluationRefSource;

export declare namespace AttachedSystemEvaluationRefSource {
  export type Raw = 'system';
}
