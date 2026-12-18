import * as core from '../../core';
import {
  DubbingTranscriptUtterance,
  dubbingTranscriptUtterance,
} from './DubbingTranscriptUtterance';

export interface DubbingTranscriptResponseModel {
  language: string;
  utterances: DubbingTranscriptUtterance[];
}
/**
 * zurg schema for the DubbingTranscriptResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriptResponseModel: core.serialization.Schema<
  any,
  DubbingTranscriptResponseModel
> = core.serialization.object({
  language: core.serialization.string(),
  utterances: core.serialization.list(core.serialization.lazy(() => dubbingTranscriptUtterance)),
});
export const dubbingTranscriptResponseModelResponse = dubbingTranscriptResponseModel;
export const dubbingTranscriptResponseModelRequest = dubbingTranscriptResponseModel;
