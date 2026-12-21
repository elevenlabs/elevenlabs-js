import * as core from '../../core';
import { OpenAiTurnDetection, openAiTurnDetection } from './OpenAiTurnDetection';

export type OpenAiSessionConfigInputTurnDetection = OpenAiTurnDetection | string;

export const openAiSessionConfigInputTurnDetection: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputTurnDetection
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => openAiTurnDetection),
  core.serialization.string(),
]);
export const openAiSessionConfigInputTurnDetectionResponse = openAiSessionConfigInputTurnDetection;
export const openAiSessionConfigInputTurnDetectionRequest = openAiSessionConfigInputTurnDetection;
