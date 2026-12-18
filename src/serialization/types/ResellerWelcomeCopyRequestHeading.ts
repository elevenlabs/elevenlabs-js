import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyRequestHeadingItem } from '../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestHeadingItem';
import type { ResellerWelcomeCopyRequestHeadingItem } from '../resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestHeadingItem';

export const ResellerWelcomeCopyRequestHeading: core.serialization.Schema<
  ResellerWelcomeCopyRequestHeading.Raw,
  ElevenLabs.ResellerWelcomeCopyRequestHeading
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyRequestHeadingItem));

export declare namespace ResellerWelcomeCopyRequestHeading {
  export type Raw = ResellerWelcomeCopyRequestHeadingItem.Raw[];
}
