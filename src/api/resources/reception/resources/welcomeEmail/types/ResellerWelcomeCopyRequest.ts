import * as core from '../../../../../../core';
import { BookingDetailRow, bookingDetailRow } from '../../../../../types/BookingDetailRow';
import {
  ResellerWelcomeCopyRequestSubjectItem,
  resellerWelcomeCopyRequestSubjectItem,
} from './ResellerWelcomeCopyRequestSubjectItem';
import {
  ResellerWelcomeCopyRequestHeadingItem,
  resellerWelcomeCopyRequestHeadingItem,
} from './ResellerWelcomeCopyRequestHeadingItem';
import {
  ResellerWelcomeCopyRequestGreetingItem,
  resellerWelcomeCopyRequestGreetingItem,
} from './ResellerWelcomeCopyRequestGreetingItem';
import {
  ResellerWelcomeCopyRequestIntroItem,
  resellerWelcomeCopyRequestIntroItem,
} from './ResellerWelcomeCopyRequestIntroItem';
import {
  ResellerWelcomeCopyRequestBodyItem,
  resellerWelcomeCopyRequestBodyItem,
} from './ResellerWelcomeCopyRequestBodyItem';
import {
  ResellerWelcomeCopyRequestCtaLabelItem,
  resellerWelcomeCopyRequestCtaLabelItem,
} from './ResellerWelcomeCopyRequestCtaLabelItem';
import {
  ResellerWelcomeCopyRequestClosingItem,
  resellerWelcomeCopyRequestClosingItem,
} from './ResellerWelcomeCopyRequestClosingItem';
import { ResellerWelcomeCopyRequest } from '../client/requests/ResellerWelcomeCopyRequest';

/**
 * A partner's welcome copy; subject, heading and button label cannot be blank.
 */
export type { ResellerWelcomeCopyRequest };
/**
 * zurg schema for the ResellerWelcomeCopyRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWelcomeCopyRequest_3 = core.serialization.object({
  detailsTable: core.serialization.property(
    'details_table',
    core.serialization.list(core.serialization.lazy(() => bookingDetailRow)).optional(),
  ),
  subject: core.serialization
    .list(core.serialization.lazy(() => resellerWelcomeCopyRequestSubjectItem))
    .optional(),
  heading: core.serialization
    .list(core.serialization.lazy(() => resellerWelcomeCopyRequestHeadingItem))
    .optional(),
  greeting: core.serialization
    .list(core.serialization.lazy(() => resellerWelcomeCopyRequestGreetingItem))
    .optional(),
  intro: core.serialization
    .list(core.serialization.lazy(() => resellerWelcomeCopyRequestIntroItem))
    .optional(),
  body: core.serialization
    .list(core.serialization.lazy(() => resellerWelcomeCopyRequestBodyItem))
    .optional(),
  ctaLabel: core.serialization.property(
    'cta_label',
    core.serialization
      .list(core.serialization.lazy(() => resellerWelcomeCopyRequestCtaLabelItem))
      .optional(),
  ),
  closing: core.serialization
    .list(core.serialization.lazy(() => resellerWelcomeCopyRequestClosingItem))
    .optional(),
});
export const resellerWelcomeCopyRequestResponse = resellerWelcomeCopyRequest_3;
export const resellerWelcomeCopyRequestRequest = resellerWelcomeCopyRequest_3;
