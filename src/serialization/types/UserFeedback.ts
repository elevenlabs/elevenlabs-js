import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userFeedbackRequest, userFeedbackResponse } from '../../api/types/UserFeedback';
import type { UserFeedbackScore } from './UserFeedbackScore';

export const UserFeedback: core.serialization.Schema<UserFeedback.Raw, ElevenLabs.UserFeedback> =
  userFeedbackResponse;

export declare namespace UserFeedback {
  export interface Raw {
    score: UserFeedbackScore.Raw;
    time_in_call_secs: number;
  }
}
