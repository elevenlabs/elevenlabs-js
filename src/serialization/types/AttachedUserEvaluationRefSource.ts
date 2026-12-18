import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { attachedUserEvaluationRefSource } from '../../api/types/AttachedUserEvaluationRefSource';

export const AttachedUserEvaluationRefSource: core.serialization.Schema<
  AttachedUserEvaluationRefSource.Raw,
  ElevenLabs.AttachedUserEvaluationRefSource
> = attachedUserEvaluationRefSource;

export declare namespace AttachedUserEvaluationRefSource {
  export type Raw = 'user';
}
