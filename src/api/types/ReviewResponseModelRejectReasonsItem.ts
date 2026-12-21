import * as core from '../../core';

export const ReviewResponseModelRejectReasonsItem = {
  LacksStructure: 'lacks_structure',
  DoesntOpen: 'doesnt_open',
  NotLiteraryWork: 'not_literary_work',
  LanguageNotSupported: 'language_not_supported',
  TooShort: 'too_short',
  Duplicate: 'duplicate',
  Promotional: 'promotional',
  FormattingIssues: 'formatting_issues',
  LowQuality: 'low_quality',
  MetadataIncomplete: 'metadata_incomplete',
  MetadataInaccurate: 'metadata_inaccurate',
  Typos: 'typos',
  ReviewError: 'review_error',
  Spam: 'spam',
  LegalViolation: 'legal_violation',
  ContentPolicy: 'content_policy',
  PublicDomain: 'public_domain',
  Other: 'other',
} as const;

export type ReviewResponseModelRejectReasonsItem =
  (typeof ReviewResponseModelRejectReasonsItem)[keyof typeof ReviewResponseModelRejectReasonsItem];

export const reviewResponseModelRejectReasonsItem: core.serialization.Schema<
  any,
  ReviewResponseModelRejectReasonsItem
> = core.serialization.enum_([
  'lacks_structure',
  'doesnt_open',
  'not_literary_work',
  'language_not_supported',
  'too_short',
  'duplicate',
  'promotional',
  'formatting_issues',
  'low_quality',
  'metadata_incomplete',
  'metadata_inaccurate',
  'typos',
  'review_error',
  'spam',
  'legal_violation',
  'content_policy',
  'public_domain',
  'other',
]);
