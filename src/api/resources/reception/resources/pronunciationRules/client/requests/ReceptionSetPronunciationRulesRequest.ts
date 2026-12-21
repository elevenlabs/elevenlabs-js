import {
  ReceptionPronunciationRule,
  receptionPronunciationRule,
} from '../../../../../../types/ReceptionPronunciationRule';

export interface ReceptionSetPronunciationRulesRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** The full list of pronunciation rules; sending it replaces the stored list. */
  rules: ReceptionPronunciationRule[];
}
