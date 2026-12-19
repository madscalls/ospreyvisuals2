import { lazy, Suspense, useEffect, useState } from 'react';
import PageHeading from '../../components/PageHeading/PageHeading.jsx';
import './Design.css';

// The studio (and three.js, ~600 KB) loads only on this page, and only in the browser: the saved
// copy search engines read has the heading and a short description.
const Studio = lazy(() => import('../../studio/Studio.jsx'));

/**
 * /design: the Mockup Studio. Customers put their own pictures and text on a yard sign, sticker,
 * van or pickup, see it in 3D, and send it to Nick and the team.
 */
export default function Design() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="page-design">
      <PageHeading id="design-title" eyebrow="Mockup studio" title="Design it." accent="See it." divider={false}>
        <p>
          Put your logo and artwork on a yard sign, sticker, van or truck, spin it around in 3D, and send it to our team. We'll take it from
          there.
        </p>
      </PageHeading>
      {mounted ? (
        <Suspense fallback={<p className="page-design__loading">Loading the studio…</p>}>
          <Studio />
        </Suspense>
      ) : (
        <p className="page-design__loading">Loading the studio…</p>
      )}
    </div>
  );
}
