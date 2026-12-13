import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query';

import { fetchNoteById } from '@/lib/api';

import NoteDetailsClient from './NoteDetails.client';

export const dynamic = 'force-dynamic';

interface NotePageProps {
  params: Promise<{ id: string }>;
}

export default async function NoteDetails({
  params,
}: NotePageProps): Promise<React.JSX.Element> {
  const { id } = await params;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}
