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
}

export type NoticeContent = Omit<Notice, 'id'>;
