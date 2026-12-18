import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { feedbackType } from '../../api/types/FeedbackType';

export const FeedbackType: core.serialization.Schema<FeedbackType.Raw, ElevenLabs.FeedbackType> =
  feedbackType;

export declare namespace FeedbackType {
  export type Raw = 'feedback';
}
