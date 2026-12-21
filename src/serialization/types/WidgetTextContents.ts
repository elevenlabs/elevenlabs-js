import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetTextContentsRequest,
  widgetTextContentsResponse,
} from '../../api/types/WidgetTextContents';

export const WidgetTextContents: core.serialization.Schema<
  WidgetTextContents.Raw,
  ElevenLabs.WidgetTextContents
> = widgetTextContentsResponse;

export declare namespace WidgetTextContents {
  export interface Raw {
    main_label?: string | null;
    start_call?: string | null;
    start_chat?: string | null;
    new_call?: string | null;
    resume_call?: string | null;
    end_call?: string | null;
    end_chat?: string | null;
    mute_microphone?: string | null;
    change_language?: string | null;
    collapse?: string | null;
    expand?: string | null;
    expand_widget?: string | null;
    collapse_widget?: string | null;
    dismiss?: string | null;
    open_chat?: string | null;
    copied?: string | null;
    accept_terms?: string | null;
    dismiss_terms?: string | null;
    end_chat_confirmation_title?: string | null;
    end_chat_confirmation_description?: string | null;
    end_call_confirmation_title?: string | null;
    end_call_confirmation_description?: string | null;
    end_call_confirm?: string | null;
    cancel_end_confirmation?: string | null;
    listening_status?: string | null;
    speaking_status?: string | null;
    connecting_status?: string | null;
    reconnecting_status?: string | null;
    chatting_status?: string | null;
    queue_waiting_status?: string | null;
    queue_waiting_status_short?: string | null;
    input_label?: string | null;
    input_placeholder?: string | null;
    input_placeholder_text_only?: string | null;
    input_placeholder_new_conversation?: string | null;
    user_ended_conversation?: string | null;
    agent_ended_conversation?: string | null;
    conversation_id?: string | null;
    error_occurred?: string | null;
    queue_timed_out?: string | null;
    copy_id?: string | null;
    initiate_feedback?: string | null;
    request_follow_up_feedback?: string | null;
    thanks_for_feedback?: string | null;
    thanks_for_feedback_details?: string | null;
    follow_up_feedback_placeholder?: string | null;
    submit?: string | null;
    go_back?: string | null;
    send_message?: string | null;
    text_mode?: string | null;
    voice_mode?: string | null;
    voice_mode_label?: string | null;
    text_mode_label?: string | null;
    switched_to_text_mode?: string | null;
    switched_to_voice_mode?: string | null;
    copy?: string | null;
    download?: string | null;
    wrap?: string | null;
    agent_working?: string | null;
    agent_done?: string | null;
    agent_error?: string | null;
    attach_file?: string | null;
    remove_file?: string | null;
    file_upload_error?: string | null;
    file_type_unsupported?: string | null;
    file_too_large?: string | null;
    file_limit_reached?: string | null;
    typing_indicator?: string | null;
    thinking_status?: string | null;
    rich_content_unavailable?: string | null;
    carousel_previous?: string | null;
    carousel_next?: string | null;
    new_message?: string | null;
    new_messages?: string | null;
  }
}
