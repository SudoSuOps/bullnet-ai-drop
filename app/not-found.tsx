import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: { absolute: 'Not found | BullNet' },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main>
        <section className="drophead">
          <div className="wrap gap">
            <p className="idx mono"><b>404</b><span>BullNet</span></p>
            <h1>Page not found</h1>
            <p className="lede">This address is not a page on this site.</p>
            <p><a className="btn" href="/">Home</a></p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
