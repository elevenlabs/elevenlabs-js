import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyGreetingItem } from '../../api/types/ResellerWelcomeCopyGreetingItem';
import type { ResellerWelcomeCopyGreetingItem } from './ResellerWelcomeCopyGreetingItem';

export const ResellerWelcomeCopyGreeting: core.serialization.Schema<
  ResellerWelcomeCopyGreeting.Raw,
  ElevenLabs.ResellerWelcomeCopyGreeting
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyGreetingItem));

export declare namespace ResellerWelcomeCopyGreeting {
  export type Raw = ResellerWelcomeCopyGreetingItem.Raw[];
}
