import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetConfigResponseRequest,
  widgetConfigResponseResponse,
} from '../../api/types/WidgetConfigResponse';
import type { AllowlistItem } from './AllowlistItem';
import type { EmbedVariant } from './EmbedVariant';
import type { FileInputConfig } from './FileInputConfig';
import type { WidgetConfigResponseAvatar } from './WidgetConfigResponseAvatar';
import type { WidgetConfigResponseSyntaxHighlightTheme } from './WidgetConfigResponseSyntaxHighlightTheme';
import type { WidgetEndFeedbackConfig } from './WidgetEndFeedbackConfig';
import type { WidgetExpandable } from './WidgetExpandable';
import type { WidgetFeedbackMode } from './WidgetFeedbackMode';
import type { WidgetLanguagePresetResponse } from './WidgetLanguagePresetResponse';
import type { WidgetLayout } from './WidgetLayout';
import type { WidgetPlacement } from './WidgetPlacement';
import type { WidgetStartCollapsed } from './WidgetStartCollapsed';
import type { WidgetStyles } from './WidgetStyles';
import type { WidgetTextContents } from './WidgetTextContents';

export const WidgetConfigResponse: core.serialization.Schema<
  WidgetConfigResponse.Raw,
  ElevenLabs.WidgetConfigResponse
> = widgetConfigResponseResponse;

export declare namespace WidgetConfigResponse {
  export interface Raw {
    variant?: EmbedVariant.Raw | null;
    placement?: WidgetPlacement.Raw | null;
    expandable?: WidgetExpandable.Raw | null;
    avatar?: WidgetConfigResponseAvatar.Raw | null;
    feedback_mode?: WidgetFeedbackMode.Raw | null;
    end_feedback?: WidgetEndFeedbackConfig.Raw | null;
    bg_color?: string | null;
    text_color?: string | null;
    btn_color?: string | null;
    btn_text_color?: string | null;
    border_color?: string | null;
    focus_color?: string | null;
    border_radius?: number | null;
    btn_radius?: number | null;
    action_text?: string | null;
    start_call_text?: string | null;
    end_call_text?: string | null;
    expand_text?: string | null;
    listening_text?: string | null;
    speaking_text?: string | null;
    shareable_page_text?: string | null;
    shareable_page_show_terms?: boolean | null;
    terms_text?: string | null;
    terms_html?: string | null;
    terms_key?: string | null;
    show_avatar_when_collapsed?: boolean | null;
    disable_banner?: boolean | null;
    override_link?: string | null;
    markdown_link_allowed_hosts?: AllowlistItem.Raw[] | null;
    markdown_link_include_www?: boolean | null;
    markdown_link_allow_http?: boolean | null;
    mic_muting_enabled?: boolean | null;
    transcript_enabled?: boolean | null;
    text_input_enabled?: boolean | null;
    conversation_mode_toggle_enabled?: boolean | null;
    default_expanded?: boolean | null;
    always_expanded?: boolean | null;
    dismissible?: boolean | null;
    start_collapsed?: WidgetStartCollapsed.Raw | null;
    show_agent_status?: boolean | null;
    show_conversation_id?: boolean | null;
    strip_audio_tags?: boolean | null;
    syntax_highlight_theme?: WidgetConfigResponseSyntaxHighlightTheme.Raw | null;
    text_contents?: WidgetTextContents.Raw | null;
    styles?: WidgetStyles.Raw | null;
    show_resize_button?: boolean | null;
    end_confirmation_enabled?: boolean | null;
    mobile_fullscreen?: boolean | null;
    transcript_speech_sync_enabled?: boolean | null;
    layout?: WidgetLayout.Raw | null;
    language: string;
    supported_language_overrides?: string[] | null;
    language_presets?: Record<string, WidgetLanguagePresetResponse.Raw> | null;
    text_only?: boolean | null;
    supports_text_only?: boolean | null;
    first_message?: string | null;
    use_rtc?: boolean | null;
    file_input_config?: FileInputConfig.Raw | null;
  }
}
