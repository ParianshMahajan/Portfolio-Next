import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Stack } from "@/components/sections/Stack";
import { Impact } from "@/components/sections/Impact";
import { Community } from "@/components/sections/Community";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Work />
      <Stack />
      <Impact />
      <Community />
      <Resume />
      <Contact />
    </>
  );
}
