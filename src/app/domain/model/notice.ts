import { Lesson } from './question';

export type NoticeTone = 'good' | 'bad' | 'info';

export interface Notice {
  id: number;
  tone: NoticeTone;
  title: string;
  text: string;
  lesson?: Lesson;
}

export type NoticeContent = Omit<Notice, 'id'>;
