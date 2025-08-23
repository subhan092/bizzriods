import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import Herosection from "@/components/Herosection";
import RecentWork from "@/components/OurRecentwork";
import Services from "@/components/Services";
import TransformationStory from "@/components/Story-section";
import WhyChooseBizriods from "@/components/WhyChooseBizriods";



export default function Home() {
  return (
   <section className="">
    <Herosection/>
    <TransformationStory/>
    {/* <RecentWork/> */}
    <Services/>
    <WhyChooseBizriods/>
    <CTABanner/>
    <Footer/>
   </section>
  );
}
