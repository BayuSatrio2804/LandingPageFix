import { HomeExperience } from "@/components/experience/HomeExperience";
import { siteContent } from "@/content/site-content";

export default function Home() {
  return <HomeExperience content={siteContent} />;
}
