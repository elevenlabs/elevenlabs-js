import * as core from '../../core';
import { ExotelTransferOutputType, exotelTransferOutputType } from './ExotelTransferOutputType';
import {
  ExotelTransferOutputConfig,
  exotelTransferOutputConfig,
} from './ExotelTransferOutputConfig';

export interface ExotelTransferOutput {
  type: 'exotel';
  config: ExotelTransferOutputConfig;
}
/**
 * zurg schema for the ExotelTransferOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exotelTransferOutput: core.serialization.Schema<any, ExotelTransferOutput> =
  core.serialization.object({
    config: core.serialization.lazy(() => exotelTransferOutputConfig),
  }) as unknown as core.serialization.Schema<any, ExotelTransferOutput>;
export const exotelTransferOutputResponse = exotelTransferOutput;
export const exotelTransferOutputRequest = exotelTransferOutput;
