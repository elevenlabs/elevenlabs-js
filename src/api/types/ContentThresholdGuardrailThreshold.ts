import * as core from '../../core';
import { Threshold2, threshold2 } from './Threshold2';

export type ContentThresholdGuardrailThreshold = number | Threshold2;

export const contentThresholdGuardrailThreshold: core.serialization.Schema<
  any,
  ContentThresholdGuardrailThreshold
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => threshold2),
]);
export const contentThresholdGuardrailThresholdResponse = contentThresholdGuardrailThreshold;
export const contentThresholdGuardrailThresholdRequest = contentThresholdGuardrailThreshold;
