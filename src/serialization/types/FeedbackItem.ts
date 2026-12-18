import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const FeedbackItem: core.serialization.Schema<FeedbackItem.Raw, ElevenLabs.FeedbackItem> =
  core.serialization.unknown();

export declare namespace FeedbackItem {
  export type Raw = unknown;
}
