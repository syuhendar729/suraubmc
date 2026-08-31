import { getAllHomeData } from "../../lib/home/queries";
import HomePageClient from "./HomePageClient";

export default async function HomePage() {
  const { hero, programs, ourPrograms, campaigns } = await getAllHomeData();

  const heroLeft = {
    title: hero.hero_left_title,
    description: hero.hero_left_description,
    buttonText: hero.hero_left_button_text,
    buttonLink: hero.hero_left_button_link,
    image: hero.hero_left_image,
  };

  const heroRight = {
    title: hero.hero_right_title,
    description: hero.hero_right_description,
    buttonText: hero.hero_right_button_text,
    buttonLink: hero.hero_right_button_link,
  };

  return (
    <HomePageClient
      heroLeft={heroLeft}
      heroRight={heroRight}
      programs={programs}
      ourPrograms={ourPrograms}
      campaigns={campaigns}
    />
  );
}
