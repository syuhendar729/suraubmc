import { getAllAboutData } from "../../../lib/about/queries";
import AboutPageClient from "./AboutPageClient";

export default async function AboutPage() {
  const { visionMission, sixValues, fivePillars, locations, history } =
    await getAllAboutData();

  const visionMissionData = {
    header: { label: visionMission.header_label, title: visionMission.header_title },
    cards: visionMission.cards,
    missions: visionMission.missions,
  };

  const sixValuesData = {
    header: {
      eyebrow: sixValues.header_eyebrow,
      title: sixValues.header_title,
      description: sixValues.header_description,
    },
    values: sixValues.values,
  };

  const fivePillarsData = {
    header: {
      label: fivePillars.header_label,
      title: fivePillars.header_title,
      description: fivePillars.header_description,
    },
    pillars: fivePillars.pillars,
  };

  const locationData = {
    header: {
      label: locations.header_label,
      title: locations.header_title,
      description: locations.header_description,
    },
    locations: locations.locations,
  };

  const historyData = {
    header: {
      label: history.header_label,
      title: history.header_title,
      content: history.content,
    },
    image: { src: history.image_src, alt: history.image_alt },
  };

  return (
    <AboutPageClient
      visionMissionData={visionMissionData}
      sixValuesData={sixValuesData}
      fivePillarsData={fivePillarsData}
      locationData={locationData}
      historyData={historyData}
    />
  );
}
