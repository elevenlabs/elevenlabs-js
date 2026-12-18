import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { slaMetric } from '../../api/types/SlaMetric';

export const SlaMetric: core.serialization.Schema<SlaMetric.Raw, ElevenLabs.SlaMetric> = slaMetric;

export declare namespace SlaMetric {
  export type Raw = 'first_response' | 'resolution' | 'next_response';
}
