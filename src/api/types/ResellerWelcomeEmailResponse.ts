import * as core from '../../core';
import { ResellerWelcomeCopy, resellerWelcomeCopy } from './ResellerWelcomeCopy';
import {
  ResellerWelcomeEmailResponseLanguage,
  resellerWelcomeEmailResponseLanguage,
} from './ResellerWelcomeEmailResponseLanguage';
import { WelcomeEmailPreview, welcomeEmailPreview } from './WelcomeEmailPreview';

export interface ResellerWelcomeEmailResponse {
  copy: ResellerWelcomeCopy;
  isDefault: boolean;
  language: ResellerWelcomeEmailResponseLanguage;
  allowedPlaceholders: string[];
  /** What the dashboard preview needs besides the copy, worked out as the send would. */
  preview: WelcomeEmailPreview;
}
/**
 * zurg schema for the ResellerWelcomeEmailResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWelcomeEmailResponse: core.serialization.Schema<
  any,
  ResellerWelcomeEmailResponse
> = core.serialization.object({
  copy: core.serialization.lazy(() => resellerWelcomeCopy),
  isDefault: core.serialization.property('is_default', core.serialization.boolean()),
  language: core.serialization.lazy(() => resellerWelcomeEmailResponseLanguage),
  allowedPlaceholders: core.serialization.property(
    'allowed_placeholders',
    core.serialization.list(core.serialization.string()),
  ),
  preview: core.serialization.lazy(() => welcomeEmailPreview),
});
export const resellerWelcomeEmailResponseResponse = resellerWelcomeEmailResponse;
export const resellerWelcomeEmailResponseRequest = resellerWelcomeEmailResponse;
