'use client';

interface ErrorProps {
  error: Error & { digest?: string };
  reset?: () => void;
}

export default function NoteDetailsError({
  error,
}: ErrorProps): React.JSX.Element {
  return <p>Could not fetch note details. {error.message}</p>;
}
