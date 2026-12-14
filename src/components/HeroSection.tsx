import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import profileNightHero from "@/assets/profile-gallery/profile-night-hero.jpg";
import profileNight1 from "@/assets/profile-gallery/profile-night-1.jpg";
import profileNight2 from "@/assets/profile-gallery/profile-night-2.jpg";
import profileNight3 from "@/assets/profile-gallery/profile-night-3.jpg";
import profileFace1 from "@/assets/profile-gallery/profile-face-1.jpg";
import profileFace2 from "@/assets/profile-gallery/profile-face-2.jpg";
import profileFace3 from "@/assets/profile-gallery/profile-face-3.jpg";
import profileFace9 from "@/assets/profile-gallery/profile-face-9.jpg";
import type { SiteSettings } from "@/features/portfolio-content/content-types";

interface HeroSectionProps {
  settings: SiteSettings;
}

const portraitGallery = [
  profileNightHero,
  profileNight1,
  profileNight2,
  profileNight3,
  profileFace1,
  profileFace2,
  profileFace3,
  profileFace9,
] as const;

const HeroSection = ({ settings }: HeroSectionProps) => (
  <OrbitHero
    className="orbit-portfolio"
    brand="Pacoel"
    titleLine1="Building digital"
    titleLine2="things that matter."
    subtitle={"I’m Achmad Rizqi Mubarok, a software engineer in Surabaya.\nI turn thoughtful ideas into useful, accessible digital products."}
    primaryCta="Explore my work"
    secondaryCta="Get in touch"
    primaryHref="#projects"
    secondaryHref="#contact"
    profileImage={settings.profileImageUrl ?? profileNightHero}
    profileImageAlt={settings.profileImageAlt || `${settings.displayName}, ${settings.role}`}
    profileGallery={portraitGallery}
    ringSeconds={46}
  />
);

export default HeroSection;
