import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dummyToolResultModelRequest,
  dummyToolResultModelResponse,
} from '../../api/types/DummyToolResultModel';

export const DummyToolResultModel: core.serialization.Schema<
  DummyToolResultModel.Raw,
  ElevenLabs.DummyToolResultModel
> = dummyToolResultModelResponse;

export declare namespace DummyToolResultModel {
  export interface Raw {}
}
