import {
  EvaluationResultFilter,
  evaluationResultFilter,
} from '../../../../../../../../types/EvaluationResultFilter';
import {
  TextSearchMessagesRequestExcludeStatusesItem,
  textSearchMessagesRequestExcludeStatusesItem,
} from '../../types/TextSearchMessagesRequestExcludeStatusesItem';
import {
  TextSearchMessagesRequestSummaryMode,
  textSearchMessagesRequestSummaryMode,
} from '../../types/TextSearchMessagesRequestSummaryMode';
import {
  ConversationInitiationSource,
  conversationInitiationSource,
} from '../../../../../../../../types/ConversationInitiationSource';
import {
  ConversationProduct,
  conversationProduct,
} from '../../../../../../../../types/ConversationProduct';
import {
  MessageSearchSortBy,
  messageSearchSortBy,
} from '../../../../../../../../types/MessageSearchSortBy';

export interface TextSearchMessagesRequest {
  /** The search query text for full-text and fuzzy matching */
  textQuery: string;
  /** Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource. */
  agentId?: string;
  /** Filter conversations where any of these agents participated. Can not exceed 50 values. */
  visitedAgentIds?: string | string[];
  /** Filter conversations where any of these agent branches participated. Can not exceed 50 values. */
  visitedAgentBranchIds?: string | string[];
  /** Filter conversations where any of these procedures were triggered. Can not exceed 50 values. */
  triggeredProcedureIds?: string | string[];
  /** The result of the success evaluation */
  callSuccessful?: EvaluationResultFilter;
  /** Unix timestamp (in seconds) to filter conversations up to this start date. */
  callStartBeforeUnix?: number;
  /** Unix timestamp (in seconds) to filter conversations after to this start date. */
  callStartAfterUnix?: number;
  /** Minimum call duration in seconds. */
  callDurationMinSecs?: number;
  /** Maximum call duration in seconds. */
  callDurationMaxSecs?: number;
  /** Maximum overall rating (1-5). */
  ratingMax?: number;
  /** Minimum overall rating (1-5). */
  ratingMin?: number;
  /** Filter conversations with user feedback comments. */
  hasFeedbackComment?: boolean;
  /** Filter conversations by the user ID who initiated them. */
  userId?: string;
  /** Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success */
  evaluationParams?: string | string[];
  /** Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. */
  dataCollectionParams?: string | string[];
  /** Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed. */
  dynamicVariableParams?: string | string[];
  /** Filter conversations by tool names used during the call. */
  toolNames?: string | string[];
  /** Filter conversations by tool names that had successful calls. */
  toolNamesSuccessful?: string | string[];
  /** Filter conversations by tool names that had errored calls. */
  toolNamesErrored?: string | string[];
  /** Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name. */
  toolIds?: string | string[];
  /** Filter conversations by IDs of tools that had successful calls. */
  toolIdsSuccessful?: string | string[];
  /** Filter conversations by IDs of tools that had errored calls. */
  toolIdsErrored?: string | string[];
  /** Also match tool calls that never ran. */
  includeInvalidToolCalls?: boolean;
  /** Filter conversations by detected main language (language code). */
  mainLanguages?: string | string[];
  /** Filter conversations by agent phone number IDs. */
  phoneNumberIds?: string | string[];
  /** Filter conversations by agent WhatsApp number IDs. */
  whatsappPhoneNumberIds?: string | string[];
  /** Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views. */
  excludeStatuses?:
    | TextSearchMessagesRequestExcludeStatusesItem
    | TextSearchMessagesRequestExcludeStatusesItem[];
  /** Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several. */
  terminationReasons?: string | string[];
  /** Number of results per page. Max 50. */
  pageSize?: number;
  /** Whether to include transcript summaries in the response. */
  summaryMode?: TextSearchMessagesRequestSummaryMode;
  conversationInitiationSource?: ConversationInitiationSource;
  textOnly?: boolean;
  /** Restrict results to a single conversation product surface. */
  conversationProductType?: ConversationProduct;
  /** Filter conversations by branch ID. */
  branchId?: string;
  /** Filter conversations by version ID. */
  versionId?: string;
  /** Filter conversations by topic IDs assigned during topic discovery. */
  topicIds?: string | string[];
  /** Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time. */
  sortBy?: MessageSearchSortBy;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
