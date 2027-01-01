import { Lesson } from './question';

export type NoticeTone = 'good' | 'bad' | 'info';

/** How far a Bible student has come. */
export interface StudyProgress {
  /** How many of the stages are behind. */
  stage: number;
  stages: string[];
}

export interface Notice {
  id: number;
  tone: NoticeTone;
  title: string;
  text: string;
  lesson?: Lesson;
  /** What the die showed, when it decided. */
  die?: number;
  /** The life event it tells about. */
  lifeEventId?: string;
  study?: StudyProgress;
}

export type NoticeContent = Omit<Notice, 'id'>;
