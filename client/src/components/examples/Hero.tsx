import Hero from "../Hero";
import heroImage from "@assets/generated_images/Container_port_aerial_view_ac373f7e.png";

export default function HeroExample() {
  return (
    <Hero
      backgroundImage={heroImage}
      title="Customized Shipping Solutions for Projects & ODCs"
      subtitle="26+ years of expertise delivering reliable, efficient shipping and logistics services worldwide"
      primaryCTA={{ text: "Request Quote", href: "/enquiry" }}
      secondaryCTA={{ text: "View Services", href: "/services" }}
    />
  );
}
