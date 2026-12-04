import { useState } from 'react';
import { Keyboard } from 'react-native';
import { useRecentSearchStore } from '../../store/recentSearchStore';

export type SearchMode = 'idle' | 'typing' | 'results';

/**
 * What the search screen shows: recent and trending searches until something
 * is typed, suggestions while typing, and results once a search is submitted.
 */
export function useSearchSession() {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const addRecent = useRecentSearchStore(s => s.add);

  const trimmed = text.trim();
  const mode: SearchMode =
    trimmed && trimmed !== submitted
      ? 'typing'
      : submitted !== null
      ? 'results'
      : 'idle';

  const changeText = (value: string) => {
    setText(value);
    if (!value.trim()) setSubmitted(null);
  };

  const submit = (query = trimmed) => {
    const clean = query.trim();
    setText(clean);
    setSubmitted(clean);
    if (clean) addRecent(clean);
    Keyboard.dismiss();
  };

  /** Show results for the current text even if nothing has been typed. */
  const showResults = () => setSubmitted(trimmed);

  return { text, submitted, mode, changeText, submit, showResults };
}
