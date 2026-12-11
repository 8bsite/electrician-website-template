import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Rooms from '@/components/sections/Rooms';
import Tidy from '@/components/sections/Tidy';
import Charge from '@/components/sections/Charge';
import Landlords from '@/components/sections/Landlords';
import Prices from '@/components/sections/Prices';
import Team from '@/components/sections/Team';
import Faq from '@/components/sections/Faq';
import Night from '@/components/sections/Night';
import Reviews from '@/components/sections/Reviews';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Rooms />
        <Tidy />
        <Charge />
        <Landlords />
        <Prices />
        <Team />
        <Faq />
        <Night />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
