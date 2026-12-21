import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionConversationsPageRequest,
  receptionConversationsPageResponse,
} from '../../api/types/ReceptionConversationsPage';
import type { ReceptionConversation } from './ReceptionConversation';

export const ReceptionConversationsPage: core.serialization.Schema<
  ReceptionConversationsPage.Raw,
  ElevenLabs.ReceptionConversationsPage
> = receptionConversationsPageResponse;

export declare namespace ReceptionConversationsPage {
  export interface Raw {
    conversations: ReceptionConversation.Raw[];
    next_cursor: string | null;
    has_more: boolean;
  }
}
