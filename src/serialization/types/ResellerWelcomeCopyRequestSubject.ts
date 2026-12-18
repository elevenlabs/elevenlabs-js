import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyRequestSubjectItem } from '../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestSubjectItem';
import type { ResellerWelcomeCopyRequestSubjectItem } from '../resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestSubjectItem';

export const ResellerWelcomeCopyRequestSubject: core.serialization.Schema<
  ResellerWelcomeCopyRequestSubject.Raw,
  ElevenLabs.ResellerWelcomeCopyRequestSubject
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyRequestSubjectItem));

export declare namespace ResellerWelcomeCopyRequestSubject {
  export type Raw = ResellerWelcomeCopyRequestSubjectItem.Raw[];
}
