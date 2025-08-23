// app/about/page.js (or any page/section)
import AboutIntro from "@/components/AboutIntro.jsx";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import ProofSection from "@/components/ProofSection";
import TeamSection from "@/components/Teamsection";

export const metadata = {
  title: "About Us | Bizriods",
  description: "Learn more about Bizriods and our AI-powered mission.",
};

export default function AboutPage() {
  return (
    <section className="">
      <AboutIntro />
      <ProofSection/>
      <TeamSection/>
      <CTABanner/>
      <Footer/>
    </section>
  );
}
