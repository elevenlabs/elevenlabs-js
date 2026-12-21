import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { directPublishingReadResponseModelGenreItem } from '../../api/types/DirectPublishingReadResponseModelGenreItem';

export const DirectPublishingReadResponseModelGenreItem: core.serialization.Schema<
  DirectPublishingReadResponseModelGenreItem.Raw,
  ElevenLabs.DirectPublishingReadResponseModelGenreItem
> = directPublishingReadResponseModelGenreItem;

export declare namespace DirectPublishingReadResponseModelGenreItem {
  export type Raw =
    | 'Fantasy'
    | 'Romance'
    | 'Science Fiction'
    | 'Mystery and Thriller'
    | 'Action and Adventure'
    | 'Dystopia'
    | 'Business and Economics'
    | 'Technology'
    | 'Christian & Inspirational'
    | 'Horror'
    | 'Biography and Memoir'
    | 'Education and Learning'
    | 'History'
    | "Children's Literature"
    | 'Young Adult'
    | 'Fairy Tales and Folklore'
    | 'Fan Fiction'
    | 'General Fiction'
    | 'Health and Wellness'
    | 'Historical Fiction'
    | 'Humor'
    | 'Literary Classics'
    | 'Philosophy'
    | 'Poetry'
    | 'Politics and Government'
    | 'Psychology'
    | 'Science and Nature'
    | 'Self-Help'
    | 'Spirituality and Religion'
    | 'Travel'
    | 'True Crime'
    | 'Other';
}
