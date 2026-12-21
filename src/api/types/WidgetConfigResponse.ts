import * as core from '../../core';
import { EmbedVariant, embedVariant } from './EmbedVariant';
import { WidgetPlacement, widgetPlacement } from './WidgetPlacement';
import { WidgetExpandable, widgetExpandable } from './WidgetExpandable';
import {
  WidgetConfigResponseAvatar,
  widgetConfigResponseAvatar,
} from './WidgetConfigResponseAvatar';
import { WidgetFeedbackMode, widgetFeedbackMode } from './WidgetFeedbackMode';
import { WidgetEndFeedbackConfig, widgetEndFeedbackConfig } from './WidgetEndFeedbackConfig';
import { AllowlistItem, allowlistItem } from './AllowlistItem';
import { WidgetStartCollapsed, widgetStartCollapsed } from './WidgetStartCollapsed';
import {
  WidgetConfigResponseSyntaxHighlightTheme,
  widgetConfigResponseSyntaxHighlightTheme,
} from './WidgetConfigResponseSyntaxHighlightTheme';
import { WidgetTextContents, widgetTextContents } from './WidgetTextContents';
import { WidgetStyles, widgetStyles } from './WidgetStyles';
import { WidgetLayout, widgetLayout } from './WidgetLayout';
import { FileInputConfig, fileInputConfig } from './FileInputConfig';
import {
  WidgetLanguagePresetResponse,
  widgetLanguagePresetResponse_3,
} from './WidgetLanguagePresetResponse';

export interface WidgetConfigResponse {
  variant?: EmbedVariant;
  placement?: WidgetPlacement;
  expandable?: WidgetExpandable;
  /** The avatar of the widget */
  avatar?: WidgetConfigResponseAvatar;
  feedbackMode?: WidgetFeedbackMode;
  /** Configuration for feedback collected at the end of the conversation */
  endFeedback?: WidgetEndFeedbackConfig;
  /** The background color of the widget */
  bgColor?: string;
  /** The text color of the widget */
  textColor?: string;
  /** The button color of the widget */
  btnColor?: string;
  /** The button text color of the widget */
  btnTextColor?: string;
  /** The border color of the widget */
  borderColor?: string;
  /** The focus color of the widget */
  focusColor?: string;
  /** The border radius of the widget */
  borderRadius?: number;
  /** The button radius of the widget */
  btnRadius?: number;
  /** The action text of the widget */
  actionText?: string;
  /** The start call text of the widget */
  startCallText?: string;
  /** The end call text of the widget */
  endCallText?: string;
  /** The expand text of the widget */
  expandText?: string;
  /** The text to display when the agent is listening */
  listeningText?: string;
  /** The text to display when the agent is speaking */
  speakingText?: string;
  /** The text to display when sharing */
  shareablePageText?: string;
  /** Whether to show terms and conditions on the shareable page */
  shareablePageShowTerms?: boolean;
  /** The text to display for terms and conditions */
  termsText?: string;
  /** The HTML to display for terms and conditions */
  termsHtml?: string;
  /** The key to display for terms and conditions */
  termsKey?: string;
  /** Whether to show the avatar when the widget is collapsed */
  showAvatarWhenCollapsed?: boolean;
  /** Whether to disable the banner */
  disableBanner?: boolean;
  /** The override link for the widget */
  overrideLink?: string;
  /** List of allowed hostnames for clickable markdown links. Use { hostname: '*' } to allow any domain. Empty means no links are allowed. */
  markdownLinkAllowedHosts?: AllowlistItem[];
  /** Whether to automatically include www. variants of allowed hosts */
  markdownLinkIncludeWww?: boolean;
  /** Whether to allow http:// in addition to https:// for allowed hosts */
  markdownLinkAllowHttp?: boolean;
  /** Whether to enable mic muting */
  micMutingEnabled?: boolean;
  /** Whether the widget should show the conversation transcript as it goes on */
  transcriptEnabled?: boolean;
  /** Whether the user should be able to send text messages */
  textInputEnabled?: boolean;
  /** Whether to enable the conversation mode toggle in the widget */
  conversationModeToggleEnabled?: boolean;
  /** Whether the widget should be expanded by default */
  defaultExpanded?: boolean;
  /** Whether the widget should always be expanded */
  alwaysExpanded?: boolean;
  /** Whether the widget can be dismissed by the user */
  dismissible?: boolean;
  startCollapsed?: WidgetStartCollapsed;
  /** Whether to show agent working/done/error status during tool use */
  showAgentStatus?: boolean;
  /** Whether to show the conversation ID after disconnection. */
  showConversationId?: boolean;
  /** Whether to strip audio markup from messages. */
  stripAudioTags?: boolean;
  /** Theme for code block syntax highlighting. Defaults to auto-detection by the widget when not set. */
  syntaxHighlightTheme?: WidgetConfigResponseSyntaxHighlightTheme;
  textContents?: WidgetTextContents;
  styles?: WidgetStyles;
  /** Whether to show the resize button */
  showResizeButton?: boolean;
  /** Whether to ask the user to confirm before ending a chat or call */
  endConfirmationEnabled?: boolean;
  /** Whether the widget opens fullscreen on mobile */
  mobileFullscreen?: boolean;
  /** Whether voice call transcripts are revealed as the agent speaks */
  transcriptSpeechSyncEnabled?: boolean;
  layout?: WidgetLayout;
  language: string;
  supportedLanguageOverrides?: string[];
  /** Language presets for the widget */
  languagePresets?: Record<string, WidgetLanguagePresetResponse>;
  /** Whether the agent uses text-only mode */
  textOnly?: boolean;
  /** Whether the agent can be switched to text-only mode */
  supportsTextOnly?: boolean;
  firstMessage?: string;
  /** Whether to use WebRTC for conversation connections */
  useRtc?: boolean;
  fileInputConfig?: FileInputConfig;
}
/**
 * zurg schema for the WidgetConfigResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetConfigResponse_3: core.serialization.Schema<any, WidgetConfigResponse> =
  core.serialization.object({
    variant: core.serialization.lazy(() => embedVariant).optional(),
    placement: core.serialization.lazy(() => widgetPlacement).optional(),
    expandable: core.serialization.lazy(() => widgetExpandable).optional(),
    avatar: core.serialization.lazy(() => widgetConfigResponseAvatar).optional(),
    feedbackMode: core.serialization.property(
      'feedback_mode',
      core.serialization.lazy(() => widgetFeedbackMode).optional(),
    ),
    endFeedback: core.serialization.property(
      'end_feedback',
      core.serialization.lazy(() => widgetEndFeedbackConfig).optional(),
    ),
    bgColor: core.serialization.property('bg_color', core.serialization.string().optional()),
    textColor: core.serialization.property('text_color', core.serialization.string().optional()),
    btnColor: core.serialization.property('btn_color', core.serialization.string().optional()),
    btnTextColor: core.serialization.property(
      'btn_text_color',
      core.serialization.string().optional(),
    ),
    borderColor: core.serialization.property(
      'border_color',
      core.serialization.string().optional(),
    ),
    focusColor: core.serialization.property('focus_color', core.serialization.string().optional()),
    borderRadius: core.serialization.property(
      'border_radius',
      core.serialization.number().optional(),
    ),
    btnRadius: core.serialization.property('btn_radius', core.serialization.number().optional()),
    actionText: core.serialization.property('action_text', core.serialization.string().optional()),
    startCallText: core.serialization.property(
      'start_call_text',
      core.serialization.string().optional(),
    ),
    endCallText: core.serialization.property(
      'end_call_text',
      core.serialization.string().optional(),
    ),
    expandText: core.serialization.property('expand_text', core.serialization.string().optional()),
    listeningText: core.serialization.property(
      'listening_text',
      core.serialization.string().optional(),
    ),
    speakingText: core.serialization.property(
      'speaking_text',
      core.serialization.string().optional(),
    ),
    shareablePageText: core.serialization.property(
      'shareable_page_text',
      core.serialization.string().optional(),
    ),
    shareablePageShowTerms: core.serialization.property(
      'shareable_page_show_terms',
      core.serialization.boolean().optional(),
    ),
    termsText: core.serialization.property('terms_text', core.serialization.string().optional()),
    termsHtml: core.serialization.property('terms_html', core.serialization.string().optional()),
    termsKey: core.serialization.property('terms_key', core.serialization.string().optional()),
    showAvatarWhenCollapsed: core.serialization.property(
      'show_avatar_when_collapsed',
      core.serialization.boolean().optional(),
    ),
    disableBanner: core.serialization.property(
      'disable_banner',
      core.serialization.boolean().optional(),
    ),
    overrideLink: core.serialization.property(
      'override_link',
      core.serialization.string().optional(),
    ),
    markdownLinkAllowedHosts: core.serialization.property(
      'markdown_link_allowed_hosts',
      core.serialization.list(core.serialization.lazy(() => allowlistItem)).optional(),
    ),
    markdownLinkIncludeWww: core.serialization.property(
      'markdown_link_include_www',
      core.serialization.boolean().optional(),
    ),
    markdownLinkAllowHttp: core.serialization.property(
      'markdown_link_allow_http',
      core.serialization.boolean().optional(),
    ),
    micMutingEnabled: core.serialization.property(
      'mic_muting_enabled',
      core.serialization.boolean().optional(),
    ),
    transcriptEnabled: core.serialization.property(
      'transcript_enabled',
      core.serialization.boolean().optional(),
    ),
    textInputEnabled: core.serialization.property(
      'text_input_enabled',
      core.serialization.boolean().optional(),
    ),
    conversationModeToggleEnabled: core.serialization.property(
      'conversation_mode_toggle_enabled',
      core.serialization.boolean().optional(),
    ),
    defaultExpanded: core.serialization.property(
      'default_expanded',
      core.serialization.boolean().optional(),
    ),
    alwaysExpanded: core.serialization.property(
      'always_expanded',
      core.serialization.boolean().optional(),
    ),
    dismissible: core.serialization.boolean().optional(),
    startCollapsed: core.serialization.property(
      'start_collapsed',
      core.serialization.lazy(() => widgetStartCollapsed).optional(),
    ),
    showAgentStatus: core.serialization.property(
      'show_agent_status',
      core.serialization.boolean().optional(),
    ),
    showConversationId: core.serialization.property(
      'show_conversation_id',
      core.serialization.boolean().optional(),
    ),
    stripAudioTags: core.serialization.property(
      'strip_audio_tags',
      core.serialization.boolean().optional(),
    ),
    syntaxHighlightTheme: core.serialization.property(
      'syntax_highlight_theme',
      core.serialization.lazy(() => widgetConfigResponseSyntaxHighlightTheme).optional(),
    ),
    textContents: core.serialization.property(
      'text_contents',
      core.serialization.lazy(() => widgetTextContents).optional(),
    ),
    styles: core.serialization.lazy(() => widgetStyles).optional(),
    showResizeButton: core.serialization.property(
      'show_resize_button',
      core.serialization.boolean().optional(),
    ),
    endConfirmationEnabled: core.serialization.property(
      'end_confirmation_enabled',
      core.serialization.boolean().optional(),
    ),
    mobileFullscreen: core.serialization.property(
      'mobile_fullscreen',
      core.serialization.boolean().optional(),
    ),
    transcriptSpeechSyncEnabled: core.serialization.property(
      'transcript_speech_sync_enabled',
      core.serialization.boolean().optional(),
    ),
    layout: core.serialization.lazy(() => widgetLayout).optional(),
    language: core.serialization.string(),
    supportedLanguageOverrides: core.serialization.property(
      'supported_language_overrides',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    languagePresets: core.serialization.property(
      'language_presets',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => widgetLanguagePresetResponse_3),
        )
        .optional(),
    ),
    textOnly: core.serialization.property('text_only', core.serialization.boolean().optional()),
    supportsTextOnly: core.serialization.property(
      'supports_text_only',
      core.serialization.boolean().optional(),
    ),
    firstMessage: core.serialization.property(
      'first_message',
      core.serialization.string().optional(),
    ),
    useRtc: core.serialization.property('use_rtc', core.serialization.boolean().optional()),
    fileInputConfig: core.serialization.property(
      'file_input_config',
      core.serialization.lazy(() => fileInputConfig).optional(),
    ),
  });
export const widgetConfigResponseResponse = widgetConfigResponse_3;
export const widgetConfigResponseRequest = widgetConfigResponse_3;
