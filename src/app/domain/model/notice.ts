import { Lesson } from './question';

export type NoticeTone = 'good' | 'bad' | 'info';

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
  /** How far the Bible student has come. */
  studyStage?: number;
}

export type NoticeContent = Omit<Notice, 'id'>;
