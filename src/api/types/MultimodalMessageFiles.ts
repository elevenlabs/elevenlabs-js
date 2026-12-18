import { MultimodalMessageFilesItem } from './MultimodalMessageFilesItem';

/**
 * Files attached to this message, at most 5. Each file must already have been uploaded via the conversation file upload endpoint.
 */
export type MultimodalMessageFiles = MultimodalMessageFilesItem[];
