import * as core from '../../core';

export interface AddTurnCommentRequestModel {
  /** Zero-based index of the transcript turn this comment refers to. */
  turnIndex: number;
  /** What went wrong at this turn. */
  comment: string;
}
/**
 * zurg schema for the AddTurnCommentRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addTurnCommentRequestModel: core.serialization.Schema<
  any,
  AddTurnCommentRequestModel
> = core.serialization.object({
  turnIndex: core.serialization.property('turn_index', core.serialization.number()),
  comment: core.serialization.string(),
});
export const addTurnCommentRequestModelResponse = addTurnCommentRequestModel;
export const addTurnCommentRequestModelRequest = addTurnCommentRequestModel;
