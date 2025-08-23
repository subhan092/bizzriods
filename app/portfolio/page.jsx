import CaseStudiesSection from '@/components/CaseStudies'
import PortfolioBanner from '@/components/Portfolio-banner'
import caseStudies from '@/app/data/Casestudies.json';

import React from 'react'
import Footer from '@/components/Footer';

export const metadata = {
  title: "Portfolio | Bizriods",
  description: "Real Results AI at Work"
};



const page = () => {
  return (
    <section>
        <PortfolioBanner/>
        <CaseStudiesSection  caseStudies={caseStudies} />
        <Footer/>
    </section>
  )
}

export default page