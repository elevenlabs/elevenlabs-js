import * as core from '../../core';
import { BookingDetailRow, bookingDetailRow } from './BookingDetailRow';
import {
  ResellerWelcomeCopySubjectItem,
  resellerWelcomeCopySubjectItem,
} from './ResellerWelcomeCopySubjectItem';
import {
  ResellerWelcomeCopyHeadingItem,
  resellerWelcomeCopyHeadingItem,
} from './ResellerWelcomeCopyHeadingItem';
import {
  ResellerWelcomeCopyGreetingItem,
  resellerWelcomeCopyGreetingItem,
} from './ResellerWelcomeCopyGreetingItem';
import {
  ResellerWelcomeCopyIntroItem,
  resellerWelcomeCopyIntroItem,
} from './ResellerWelcomeCopyIntroItem';
import {
  ResellerWelcomeCopyBodyItem,
  resellerWelcomeCopyBodyItem,
} from './ResellerWelcomeCopyBodyItem';
import {
  ResellerWelcomeCopyCtaLabelItem,
  resellerWelcomeCopyCtaLabelItem,
} from './ResellerWelcomeCopyCtaLabelItem';
import {
  ResellerWelcomeCopyClosingItem,
  resellerWelcomeCopyClosingItem,
} from './ResellerWelcomeCopyClosingItem';

export interface ResellerWelcomeCopy {
  detailsTable?: BookingDetailRow[];
  subject?: ResellerWelcomeCopySubjectItem[];
  heading?: ResellerWelcomeCopyHeadingItem[];
  greeting?: ResellerWelcomeCopyGreetingItem[];
  intro?: ResellerWelcomeCopyIntroItem[];
  body?: ResellerWelcomeCopyBodyItem[];
  ctaLabel?: ResellerWelcomeCopyCtaLabelItem[];
  closing?: ResellerWelcomeCopyClosingItem[];
}
/**
 * zurg schema for the ResellerWelcomeCopy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWelcomeCopy: core.serialization.Schema<any, ResellerWelcomeCopy> =
  core.serialization.object({
    detailsTable: core.serialization.property(
      'details_table',
      core.serialization.list(core.serialization.lazy(() => bookingDetailRow)).optional(),
    ),
    subject: core.serialization
      .list(core.serialization.lazy(() => resellerWelcomeCopySubjectItem))
      .optional(),
    heading: core.serialization
      .list(core.serialization.lazy(() => resellerWelcomeCopyHeadingItem))
      .optional(),
    greeting: core.serialization
      .list(core.serialization.lazy(() => resellerWelcomeCopyGreetingItem))
      .optional(),
    intro: core.serialization
      .list(core.serialization.lazy(() => resellerWelcomeCopyIntroItem))
      .optional(),
    body: core.serialization
      .list(core.serialization.lazy(() => resellerWelcomeCopyBodyItem))
      .optional(),
    ctaLabel: core.serialization.property(
      'cta_label',
      core.serialization
        .list(core.serialization.lazy(() => resellerWelcomeCopyCtaLabelItem))
        .optional(),
    ),
    closing: core.serialization
      .list(core.serialization.lazy(() => resellerWelcomeCopyClosingItem))
      .optional(),
  });
export const resellerWelcomeCopyResponse = resellerWelcomeCopy;
export const resellerWelcomeCopyRequest = resellerWelcomeCopy;
