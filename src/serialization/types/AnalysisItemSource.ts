import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { analysisItemSource } from '../../api/types/AnalysisItemSource';

export const AnalysisItemSource: core.serialization.Schema<
  AnalysisItemSource.Raw,
  ElevenLabs.AnalysisItemSource
> = analysisItemSource;

export declare namespace AnalysisItemSource {
  export type Raw = 'user' | 'system';
}
