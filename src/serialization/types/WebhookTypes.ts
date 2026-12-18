import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookTypes } from '../../api/types/WebhookTypes';

export const WebhookTypes: core.serialization.Schema<WebhookTypes.Raw, ElevenLabs.WebhookTypes> =
  webhookTypes;

export declare namespace WebhookTypes {
  export type Raw =
    | 'project_conversion_status'
    | 'chapter_conversion_status'
    | 'post_call_transcription'
    | 'post_call_transcription_otel'
    | 'post_call_audio'
    | 'post_call_unredacted_transcription'
    | 'post_call_unredacted_transcription_otel'
    | 'post_call_unredacted_audio'
    | 'post_call_analysis'
    | 'call_initiation_failure'
    | 'conversation_initiation_client_data'
    | 'answering_machine_detection'
    | 'voice_removal_notice'
    | 'voice_removal_notice_withdrawn'
    | 'voice_removed'
    | 'speech_to_text_transcription'
    | 'webhook_error'
    | 'speech_to_text_batch'
    | 'agent_qa_evaluation_completed'
    | 'convai_alerting_notification'
    | 'flows_generation'
    | 'flows_template_run'
    | 'dubbing_project_ready'
    | 'dubbing_project_failed'
    | 'dubbing_language_completed'
    | 'dubbing_language_failed'
    | 'support_ticket_message_added';
}
