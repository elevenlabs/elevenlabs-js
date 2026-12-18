import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { analysisItemKind } from '../../api/types/AnalysisItemKind';

export const AnalysisItemKind: core.serialization.Schema<
  AnalysisItemKind.Raw,
  ElevenLabs.AnalysisItemKind
> = analysisItemKind;

export declare namespace AnalysisItemKind {
  export type Raw = 'evaluation' | 'data_collection';
}
