import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyHeadingItem } from '../../api/types/ResellerWelcomeCopyHeadingItem';
import type { ResellerWelcomeCopyHeadingItem } from './ResellerWelcomeCopyHeadingItem';

export const ResellerWelcomeCopyHeading: core.serialization.Schema<
  ResellerWelcomeCopyHeading.Raw,
  ElevenLabs.ResellerWelcomeCopyHeading
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyHeadingItem));

export declare namespace ResellerWelcomeCopyHeading {
  export type Raw = ResellerWelcomeCopyHeadingItem.Raw[];
}
