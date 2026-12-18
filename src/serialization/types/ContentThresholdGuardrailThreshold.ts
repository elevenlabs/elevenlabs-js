import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contentThresholdGuardrailThresholdRequest,
  contentThresholdGuardrailThresholdResponse,
} from '../../api/types/ContentThresholdGuardrailThreshold';
import type { Threshold2 } from './Threshold2';

export const ContentThresholdGuardrailThreshold: core.serialization.Schema<
  ContentThresholdGuardrailThreshold.Raw,
  ElevenLabs.ContentThresholdGuardrailThreshold
> = contentThresholdGuardrailThresholdResponse;

export declare namespace ContentThresholdGuardrailThreshold {
  export type Raw = number | Threshold2.Raw;
}
