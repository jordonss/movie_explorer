'use client';

import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

interface NoteFormProps {
  movieId: number;
}

export default function NoteForm({ movieId }: NoteFormProps) {
  const [note, setNote] = useState('');

  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: async (text: string) => {
      await new Promise(resolve => setTimeout(resolve, 800));
      localStorage.setItem(`note-${movieId}`, text);
      return text;
    },
  });

const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
  e.preventDefault();
  mutate(note);
};

  return (
    <div className="mt-8 max-w-xl">
      <h2 className="text-xl font-semibold text-white mb-3">Заметка к фильму</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Напишите свои мысли о фильме..."
          rows={4}
          disabled={isPending}
          className="w-full px-4 py-3 bg-zinc-800 text-white placeholder-zinc-500 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500 resize-none disabled:opacity-50 transition-colors"
        />

        <button
          type="submit"
          disabled={isPending || note.trim() === ''}
          className="self-start px-6 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
        >
          {isPending ? 'Сохранение...' : 'Сохранить заметку'}
        </button>

        {isSuccess && (
          <p className="text-green-400 text-sm">✓ Заметка сохранена</p>
        )}
      </form>
    </div>
  );
}