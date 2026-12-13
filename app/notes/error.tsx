'use client';

interface ErrorProps {
  error: Error & { digest?: string };
  reset?: () => void;
}

export default function NotesError({ error }: ErrorProps): React.JSX.Element {
  return <p>Could not fetch the list of notes. {error.message}</p>;
}
