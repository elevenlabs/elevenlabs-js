import * as core from '../../core';
import { ExotelTransferInputConfig, exotelTransferInputConfig } from './ExotelTransferInputConfig';

export interface ExotelTransferInput {
  config: ExotelTransferInputConfig;
}
/**
 * zurg schema for the ExotelTransferInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exotelTransferInput: core.serialization.Schema<any, ExotelTransferInput> =
  core.serialization.object({
    config: core.serialization.lazy(() => exotelTransferInputConfig),
  });
export const exotelTransferInputResponse = exotelTransferInput;
export const exotelTransferInputRequest = exotelTransferInput;
