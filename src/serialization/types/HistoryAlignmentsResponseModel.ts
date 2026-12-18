import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  historyAlignmentsResponseModelRequest,
  historyAlignmentsResponseModelResponse,
} from '../../api/types/HistoryAlignmentsResponseModel';
import type { HistoryAlignmentResponseModel } from './HistoryAlignmentResponseModel';

export const HistoryAlignmentsResponseModel: core.serialization.Schema<
  HistoryAlignmentsResponseModel.Raw,
  ElevenLabs.HistoryAlignmentsResponseModel
> = historyAlignmentsResponseModelResponse;

export declare namespace HistoryAlignmentsResponseModel {
  export interface Raw {
    alignment: HistoryAlignmentResponseModel.Raw;
    normalized_alignment: HistoryAlignmentResponseModel.Raw;
  }
}
