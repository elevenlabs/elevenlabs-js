import * as core from '../../core';

export interface WidgetTextContents {
  /** Call to action displayed inside the compact and full variants. */
  mainLabel?: string;
  /** Text and ARIA label for the start call button. */
  startCall?: string;
  /** Text and ARIA label for the start chat button (text only) */
  startChat?: string;
  /** Text and ARIA label for the new call button. Displayed when the caller already finished at least one call in order ot start the next one. */
  newCall?: string;
  /** Text and ARIA label for the button that resumes the conversation. */
  resumeCall?: string;
  /** Text and ARIA label for the end call button. */
  endCall?: string;
  /** Text and ARIA label for the end chat button. */
  endChat?: string;
  /** ARIA label for the mute microphone button. */
  muteMicrophone?: string;
  /** ARIA label for the change language dropdown. */
  changeLanguage?: string;
  /** ARIA label for the collapse button. */
  collapse?: string;
  /** ARIA label for the expand button. */
  expand?: string;
  /** ARIA label for the header button that expands the widget. */
  expandWidget?: string;
  /** ARIA label for the header button that collapses the widget back to its compact size. */
  collapseWidget?: string;
  /** ARIA label for the button that hides a dismissible widget. */
  dismiss?: string;
  /** ARIA label for the launcher button that reopens a dismissed widget. */
  openChat?: string;
  /** Text displayed when the user copies a value using the copy button. */
  copied?: string;
  /** Text and ARIA label for the accept terms button. */
  acceptTerms?: string;
  /** Text and ARIA label for the cancel terms button. */
  dismissTerms?: string;
  /** Title displayed in the confirmation dialog before ending a chat. */
  endChatConfirmationTitle?: string;
  /** Description displayed in the confirmation dialog before ending a chat. */
  endChatConfirmationDescription?: string;
  /** Title displayed in the confirmation dialog before ending a call. */
  endCallConfirmationTitle?: string;
  /** Description displayed in the confirmation dialog before ending a call. */
  endCallConfirmationDescription?: string;
  /** Text and ARIA label for the button that confirms ending a call. */
  endCallConfirm?: string;
  /** Text and ARIA label for the button that cancels ending a chat or call. */
  cancelEndConfirmation?: string;
  /** Status displayed when the agent is listening. */
  listeningStatus?: string;
  /** Status displayed when the agent is speaking. */
  speakingStatus?: string;
  /** Status displayed when the agent is connecting. */
  connectingStatus?: string;
  /** Status displayed when the agent is reconnecting. */
  reconnectingStatus?: string;
  /** Status displayed when the agent is chatting (text only) */
  chattingStatus?: string;
  /** Status displayed while waiting in the queue for an available agent. */
  queueWaitingStatus?: string;
  /** Short status displayed while waiting for an available agent. */
  queueWaitingStatusShort?: string;
  /** ARIA label for the text message input. */
  inputLabel?: string;
  /** Placeholder text for the text message input. */
  inputPlaceholder?: string;
  /** Placeholder text for the text message input (text only) */
  inputPlaceholderTextOnly?: string;
  /** Placeholder text for the text message input when starting a new conversation (text only) */
  inputPlaceholderNewConversation?: string;
  /** Information message displayed when the user ends the conversation. */
  userEndedConversation?: string;
  /** Information message displayed when the agent ends the conversation. */
  agentEndedConversation?: string;
  /** Text label used next to the conversation ID. */
  conversationId?: string;
  /** Text label used when an error occurs. */
  errorOccurred?: string;
  /** Error message displayed when the queue wait times out. */
  queueTimedOut?: string;
  /** Text and ARIA label used for the copy ID button. */
  copyId?: string;
  /** Text displayed to prompt the user for feedback. */
  initiateFeedback?: string;
  /** Text displayed to request additional feedback details. */
  requestFollowUpFeedback?: string;
  /** Text displayed to thank the user for providing feedback. */
  thanksForFeedback?: string;
  /** Additional text displayed explaining the value of user feedback. */
  thanksForFeedbackDetails?: string;
  /** Placeholder text for the follow-up feedback input field. */
  followUpFeedbackPlaceholder?: string;
  /** Text and ARIA label for the submit button. */
  submit?: string;
  /** Text and ARIA label for the go back button. */
  goBack?: string;
  /** Text and ARIA label for the send message button. */
  sendMessage?: string;
  /** Text and ARIA label for the switch to text mode button. */
  textMode?: string;
  /** Text and ARIA label for the switch to voice mode button. */
  voiceMode?: string;
  /** Label for the voice option in the conversation mode toggle. */
  voiceModeLabel?: string;
  /** Label for the text option in the conversation mode toggle. */
  textModeLabel?: string;
  /** Toast notification displayed when switching to text mode. */
  switchedToTextMode?: string;
  /** Toast notification displayed when switching to voice mode. */
  switchedToVoiceMode?: string;
  /** Text and ARIA label for the copy button. */
  copy?: string;
  /** Text and ARIA label for the download button. */
  download?: string;
  /** Text and ARIA label for the wrap toggle button. */
  wrap?: string;
  /** Status text displayed when the agent is processing a tool call. */
  agentWorking?: string;
  /** Status text displayed when the agent finishes processing a tool call. */
  agentDone?: string;
  /** Status text displayed when the agent encounters an error during a tool call. */
  agentError?: string;
  /** Text and ARIA label for the attach file button. */
  attachFile?: string;
  /** ARIA label for the remove file button. */
  removeFile?: string;
  /** Error message displayed when a file fails to upload. */
  fileUploadError?: string;
  /** Error message displayed when an unsupported file type is selected. Followed by the list of accepted types. */
  fileTypeUnsupported?: string;
  /** Error message displayed when a file exceeds the maximum size limit. */
  fileTooLarge?: string;
  /** Error message displayed when the maximum number of files for a conversation is reached. */
  fileLimitReached?: string;
  /** Status text displayed while the agent is typing. */
  typingIndicator?: string;
  /** Status text displayed while the agent is thinking. */
  thinkingStatus?: string;
  /** Fallback message displayed when rich content cannot be rendered. */
  richContentUnavailable?: string;
  /** ARIA label for the previous button in a rich content carousel. */
  carouselPrevious?: string;
  /** ARIA label for the next button in a rich content carousel. */
  carouselNext?: string;
  /** Label for the button that scrolls to one new message. */
  newMessage?: string;
  /** Label for the button that scrolls to new messages. Keep the count placeholder from the default, which is replaced with the number of messages. */
  newMessages?: string;
}
/**
 * zurg schema for the WidgetTextContents model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetTextContents: core.serialization.Schema<any, WidgetTextContents> =
  core.serialization.object({
    mainLabel: core.serialization.property('main_label', core.serialization.string().optional()),
    startCall: core.serialization.property('start_call', core.serialization.string().optional()),
    startChat: core.serialization.property('start_chat', core.serialization.string().optional()),
    newCall: core.serialization.property('new_call', core.serialization.string().optional()),
    resumeCall: core.serialization.property('resume_call', core.serialization.string().optional()),
    endCall: core.serialization.property('end_call', core.serialization.string().optional()),
    endChat: core.serialization.property('end_chat', core.serialization.string().optional()),
    muteMicrophone: core.serialization.property(
      'mute_microphone',
      core.serialization.string().optional(),
    ),
    changeLanguage: core.serialization.property(
      'change_language',
      core.serialization.string().optional(),
    ),
    collapse: core.serialization.string().optional(),
    expand: core.serialization.string().optional(),
    expandWidget: core.serialization.property(
      'expand_widget',
      core.serialization.string().optional(),
    ),
    collapseWidget: core.serialization.property(
      'collapse_widget',
      core.serialization.string().optional(),
    ),
    dismiss: core.serialization.string().optional(),
    openChat: core.serialization.property('open_chat', core.serialization.string().optional()),
    copied: core.serialization.string().optional(),
    acceptTerms: core.serialization.property(
      'accept_terms',
      core.serialization.string().optional(),
    ),
    dismissTerms: core.serialization.property(
      'dismiss_terms',
      core.serialization.string().optional(),
    ),
    endChatConfirmationTitle: core.serialization.property(
      'end_chat_confirmation_title',
      core.serialization.string().optional(),
    ),
    endChatConfirmationDescription: core.serialization.property(
      'end_chat_confirmation_description',
      core.serialization.string().optional(),
    ),
    endCallConfirmationTitle: core.serialization.property(
      'end_call_confirmation_title',
      core.serialization.string().optional(),
    ),
    endCallConfirmationDescription: core.serialization.property(
      'end_call_confirmation_description',
      core.serialization.string().optional(),
    ),
    endCallConfirm: core.serialization.property(
      'end_call_confirm',
      core.serialization.string().optional(),
    ),
    cancelEndConfirmation: core.serialization.property(
      'cancel_end_confirmation',
      core.serialization.string().optional(),
    ),
    listeningStatus: core.serialization.property(
      'listening_status',
      core.serialization.string().optional(),
    ),
    speakingStatus: core.serialization.property(
      'speaking_status',
      core.serialization.string().optional(),
    ),
    connectingStatus: core.serialization.property(
      'connecting_status',
      core.serialization.string().optional(),
    ),
    reconnectingStatus: core.serialization.property(
      'reconnecting_status',
      core.serialization.string().optional(),
    ),
    chattingStatus: core.serialization.property(
      'chatting_status',
      core.serialization.string().optional(),
    ),
    queueWaitingStatus: core.serialization.property(
      'queue_waiting_status',
      core.serialization.string().optional(),
    ),
    queueWaitingStatusShort: core.serialization.property(
      'queue_waiting_status_short',
      core.serialization.string().optional(),
    ),
    inputLabel: core.serialization.property('input_label', core.serialization.string().optional()),
    inputPlaceholder: core.serialization.property(
      'input_placeholder',
      core.serialization.string().optional(),
    ),
    inputPlaceholderTextOnly: core.serialization.property(
      'input_placeholder_text_only',
      core.serialization.string().optional(),
    ),
    inputPlaceholderNewConversation: core.serialization.property(
      'input_placeholder_new_conversation',
      core.serialization.string().optional(),
    ),
    userEndedConversation: core.serialization.property(
      'user_ended_conversation',
      core.serialization.string().optional(),
    ),
    agentEndedConversation: core.serialization.property(
      'agent_ended_conversation',
      core.serialization.string().optional(),
    ),
    conversationId: core.serialization.property(
      'conversation_id',
      core.serialization.string().optional(),
    ),
    errorOccurred: core.serialization.property(
      'error_occurred',
      core.serialization.string().optional(),
    ),
    queueTimedOut: core.serialization.property(
      'queue_timed_out',
      core.serialization.string().optional(),
    ),
    copyId: core.serialization.property('copy_id', core.serialization.string().optional()),
    initiateFeedback: core.serialization.property(
      'initiate_feedback',
      core.serialization.string().optional(),
    ),
    requestFollowUpFeedback: core.serialization.property(
      'request_follow_up_feedback',
      core.serialization.string().optional(),
    ),
    thanksForFeedback: core.serialization.property(
      'thanks_for_feedback',
      core.serialization.string().optional(),
    ),
    thanksForFeedbackDetails: core.serialization.property(
      'thanks_for_feedback_details',
      core.serialization.string().optional(),
    ),
    followUpFeedbackPlaceholder: core.serialization.property(
      'follow_up_feedback_placeholder',
      core.serialization.string().optional(),
    ),
    submit: core.serialization.string().optional(),
    goBack: core.serialization.property('go_back', core.serialization.string().optional()),
    sendMessage: core.serialization.property(
      'send_message',
      core.serialization.string().optional(),
    ),
    textMode: core.serialization.property('text_mode', core.serialization.string().optional()),
    voiceMode: core.serialization.property('voice_mode', core.serialization.string().optional()),
    voiceModeLabel: core.serialization.property(
      'voice_mode_label',
      core.serialization.string().optional(),
    ),
    textModeLabel: core.serialization.property(
      'text_mode_label',
      core.serialization.string().optional(),
    ),
    switchedToTextMode: core.serialization.property(
      'switched_to_text_mode',
      core.serialization.string().optional(),
    ),
    switchedToVoiceMode: core.serialization.property(
      'switched_to_voice_mode',
      core.serialization.string().optional(),
    ),
    copy: core.serialization.string().optional(),
    download: core.serialization.string().optional(),
    wrap: core.serialization.string().optional(),
    agentWorking: core.serialization.property(
      'agent_working',
      core.serialization.string().optional(),
    ),
    agentDone: core.serialization.property('agent_done', core.serialization.string().optional()),
    agentError: core.serialization.property('agent_error', core.serialization.string().optional()),
    attachFile: core.serialization.property('attach_file', core.serialization.string().optional()),
    removeFile: core.serialization.property('remove_file', core.serialization.string().optional()),
    fileUploadError: core.serialization.property(
      'file_upload_error',
      core.serialization.string().optional(),
    ),
    fileTypeUnsupported: core.serialization.property(
      'file_type_unsupported',
      core.serialization.string().optional(),
    ),
    fileTooLarge: core.serialization.property(
      'file_too_large',
      core.serialization.string().optional(),
    ),
    fileLimitReached: core.serialization.property(
      'file_limit_reached',
      core.serialization.string().optional(),
    ),
    typingIndicator: core.serialization.property(
      'typing_indicator',
      core.serialization.string().optional(),
    ),
    thinkingStatus: core.serialization.property(
      'thinking_status',
      core.serialization.string().optional(),
    ),
    richContentUnavailable: core.serialization.property(
      'rich_content_unavailable',
      core.serialization.string().optional(),
    ),
    carouselPrevious: core.serialization.property(
      'carousel_previous',
      core.serialization.string().optional(),
    ),
    carouselNext: core.serialization.property(
      'carousel_next',
      core.serialization.string().optional(),
    ),
    newMessage: core.serialization.property('new_message', core.serialization.string().optional()),
    newMessages: core.serialization.property(
      'new_messages',
      core.serialization.string().optional(),
    ),
  });
export const widgetTextContentsResponse = widgetTextContents;
export const widgetTextContentsRequest = widgetTextContents;
