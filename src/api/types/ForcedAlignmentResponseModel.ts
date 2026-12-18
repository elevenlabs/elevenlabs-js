import * as core from '../../core';
import {
  ForcedAlignmentCharacterResponseModel,
  forcedAlignmentCharacterResponseModel,
} from './ForcedAlignmentCharacterResponseModel';
import {
  ForcedAlignmentWordResponseModel,
  forcedAlignmentWordResponseModel,
} from './ForcedAlignmentWordResponseModel';

/**
 * Model representing the response from the aligner service.
 */
export interface ForcedAlignmentResponseModel {
  /** List of characters with their timing information. */
  characters: ForcedAlignmentCharacterResponseModel[];
  /** List of words with their timing information. */
  words: ForcedAlignmentWordResponseModel[];
  /** The average alignment loss/confidence score for the entire transcript, calculated from all characters. */
  loss: number;
}
/**
 * zurg schema for the ForcedAlignmentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const forcedAlignmentResponseModel: core.serialization.Schema<
  any,
  ForcedAlignmentResponseModel
> = core.serialization.object({
  characters: core.serialization.list(
    core.serialization.lazy(() => forcedAlignmentCharacterResponseModel),
  ),
  words: core.serialization.list(core.serialization.lazy(() => forcedAlignmentWordResponseModel)),
  loss: core.serialization.number(),
});
export const forcedAlignmentResponseModelResponse = forcedAlignmentResponseModel;
export const forcedAlignmentResponseModelRequest = forcedAlignmentResponseModel;
