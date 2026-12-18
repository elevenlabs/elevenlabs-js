import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { usersSortBy } from '../../api/types/UsersSortBy';

export const UsersSortBy: core.serialization.Schema<UsersSortBy.Raw, ElevenLabs.UsersSortBy> =
  usersSortBy;

export declare namespace UsersSortBy {
  export type Raw = 'last_contact_unix_secs' | 'conversation_count' | 'average_sentiment_score';
}
