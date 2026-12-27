import { Question, QuestionCategory, Source } from '../../model/question';

/** History questions share the sources of their set instead of repeating them. */
type StoredQuestion = Omit<Question, 'category' | 'sources'> & {
  sources?: Source[];
  sourceGroup?: string;
};

/** Only the host needs the questions, so they are not part of the first download. */
export async function loadQuestions(): Promise<Question[]> {
  const [bible, creation, song, history, meeting, preaching, groups] = await Promise.all([
    import('./bible.json'),
    import('./creation.json'),
    import('./song.json'),
    import('./history.json'),
    import('./meeting.json'),
    import('./preaching.json'),
    import('./source-groups.json'),
  ]);
  const files: Record<QuestionCategory, unknown> = {
    bible: bible.default,
    creation: creation.default,
    song: song.default,
    history: history.default,
    meeting: meeting.default,
    preaching: preaching.default,
  };
  return Object.entries(files).flatMap(([category, questions]) =>
    (questions as StoredQuestion[]).map((question) =>
      complete(question, category as QuestionCategory, groups.default),
    ),
  );
}

function complete(
  { sourceGroup, sources, ...question }: StoredQuestion,
  category: QuestionCategory,
  groups: Record<string, Source[]>,
): Question {
  const shared = sourceGroup ? groups[sourceGroup] : [];
  return { ...question, category, sources: sources ?? shared } as Question;
}
