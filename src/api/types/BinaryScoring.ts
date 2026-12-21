import * as core from '../../core';

export type BinaryScoring = {};
/**
 * zurg schema for the BinaryScoring model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const binaryScoring: core.serialization.Schema<any, BinaryScoring> =
  core.serialization.object({});
export const binaryScoringResponse = binaryScoring;
export const binaryScoringRequest = binaryScoring;
