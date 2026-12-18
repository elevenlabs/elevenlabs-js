import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dateModelRequest, dateModelResponse } from '../../api/types/DateModel';

export const DateModel: core.serialization.Schema<DateModel.Raw, ElevenLabs.DateModel> =
  dateModelResponse;

export declare namespace DateModel {
  export interface Raw {
    year: number;
    month: number;
    day: number;
  }
}
