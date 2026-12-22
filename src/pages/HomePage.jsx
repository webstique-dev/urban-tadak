import { useRef } from 'react';
import HomeHero from '../components/home/HomeHero';
import HomeIntro from '../components/home/HomeIntro';
import HomePromises from '../components/home/HomePromises';
import HomeMenuSlider from '../components/home/HomeMenuSlider';
import HomeExperience from '../components/home/HomeExperience';
import HomeGallery from '../components/home/HomeGallery';
import HomeStories from '../components/home/HomeStories';
import HomeTestimonials from '../components/home/HomeTestimonials';
import HomeReservation from '../components/home/HomeReservation';
import HomeMobileBar from '../components/home/HomeMobileBar';
import { useScrollMotion } from '../lib/motion';

export default function HomePage() {
  const rootRef = useRef(null);
  useScrollMotion(rootRef);

  return (
    <div ref={rootRef} className="ut bg-ut-paper text-ut-ink overflow-x-clip">
      <HomeHero />
      <HomeIntro />
      <HomePromises />
      <HomeMenuSlider />
      <HomeExperience />
      <HomeGallery />
      <HomeStories />
      <HomeTestimonials />
      <HomeReservation />
      <HomeMobileBar />
    </div>
  );
}
