import * as core from '../../core';

export interface TurnCommentRequestModel {
  /** Zero-based index of the transcript turn this comment refers to. */
  turnIndex: number;
  /** What went wrong at this turn. */
  comment: string;
}
/**
 * zurg schema for the TurnCommentRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const turnCommentRequestModel: core.serialization.Schema<any, TurnCommentRequestModel> =
  core.serialization.object({
    turnIndex: core.serialization.property('turn_index', core.serialization.number()),
    comment: core.serialization.string(),
  });
export const turnCommentRequestModelResponse = turnCommentRequestModel;
export const turnCommentRequestModelRequest = turnCommentRequestModel;
