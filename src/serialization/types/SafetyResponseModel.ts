import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  safetyResponseModelRequest,
  safetyResponseModelResponse,
} from '../../api/types/SafetyResponseModel';

export const SafetyResponseModel: core.serialization.Schema<
  SafetyResponseModel.Raw,
  ElevenLabs.SafetyResponseModel
> = safetyResponseModelResponse;

export declare namespace SafetyResponseModel {
  export interface Raw {
    is_blocked_ivc?: boolean | null;
    is_blocked_non_ivc?: boolean | null;
    ignore_safety_evaluation?: boolean | null;
  }
}
