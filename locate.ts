// locate.ts
import { DocumentLocationResolver } from 'sanity/presentation';
import { map } from 'rxjs';

export const locate: DocumentLocationResolver = ({ id, type }, context) => {

  if (type === 'blog') { // change 'post' to 'blog' to match your document type
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{slug, title}`, // Make sure these fields match your schema
      { id },
      { perspective: 'previewDrafts' }
    );

    return doc$.pipe(
      map(doc => {
        if (!doc || !doc.slug?.current) return null;
        return {
          locations: [
            { title: doc.title || 'Untitled', href: `/${doc.slug.current}` }
          ],
        };
      })
    );
  }
  return null;
};
