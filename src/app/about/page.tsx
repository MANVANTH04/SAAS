import AboutHero from "@/components/about/AboutHero";
import Story from "@/components/about/Story";
import Timeline from "@/components/about/Timeline";
import MissionVision from "@/components/about/MissionVision";
import Team from "@/components/about/Team";
import Stats from "@/components/about/Stats";
import Backers from "@/components/about/Backers";
import Press from "@/components/about/Press";
import Careers from "@/components/about/Careers";
import ContactInfo from "@/components/about/ContactInfo";
import { Separator } from "@/components/ui/separator";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-24 md:gap-32">
      <AboutHero />
      <Story />
      <Timeline />
      <MissionVision />
      <Team />
      <Stats />
      <div className="container">
        <Separator />
      </div>
      <Backers />
      <div className="container">
        <Separator />
      </div>
      <Press />
      <Careers />
      <ContactInfo />
    </div>
  );
}