# NoteHub

A simple and efficient application designed for managing personal notes.
Built with **Next.js (App Router)**, TypeScript, CSS Modules, Axios and
TanStack Query (React Query). Supports both SSR (server prefetch with
hydration) and CSR.

## Routes

- `/` — home page with general information about the app.
- `/notes` — list of notes with keyword search, pagination, creation
  (modal form) and deletion. Data is prefetched on the server and
  hydrated on the client (`app/notes/Notes.client.tsx`).
- `/notes/[id]` — details of a single note (`app/notes/[id]/NoteDetails.client.tsx`,
  id obtained via `useParams()`).

## Environment

Create a token via `POST https://notehub-public.goit.study/api/auth`
(body: `{ "email": "student@notehub.app" }`) and set it in `.env.local`
(copy `.env.example`):

```
NEXT_PUBLIC_NOTEHUB_TOKEN=your_token_here
```

On Vercel add the same variable in **Settings → Environment Variables**.

## Scripts

```bash
npm install
npm run dev     # development server
npm run build   # production build
npm run start   # production server
npm run format  # format code with Prettier
```

## Project structure

```
app/          routes, layout, global styles, loading/error boundaries
components/   Header, Footer, TanStackProvider, NoteList, NoteForm,
              SearchBox, Pagination, Modal (each in its own folder
              with a .tsx and a .module.css file)
lib/          API functions based on axios (lib/api.ts + lib/api/ modules)
types/        shared types (types/note.ts)
```
