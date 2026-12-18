import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptResponseModelRequest,
  dubbingTranscriptResponseModelResponse,
} from '../../api/types/DubbingTranscriptResponseModel';
import type { DubbingTranscriptUtterance } from './DubbingTranscriptUtterance';

export const DubbingTranscriptResponseModel: core.serialization.Schema<
  DubbingTranscriptResponseModel.Raw,
  ElevenLabs.DubbingTranscriptResponseModel
> = dubbingTranscriptResponseModelResponse;

export declare namespace DubbingTranscriptResponseModel {
  export interface Raw {
    language: string;
    utterances: DubbingTranscriptUtterance.Raw[];
  }
}
