// app/case-study/[title]/page.js
import CaseStudyHero from '@/components/CaseStudyHero';
import caseStudies from '@/app/data/Casestudies.json';
import ProblemSection from '@/components/ProblemSection';
import AIInjectionSection from '@/components/AiInjectionSection';
import ResultsSection from '@/components/ResultsSection';
import Footer from '@/components/Footer';

export async function generateStaticParams() {
  return caseStudies.map((item) => ({
    title: item.title.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({ params }) {
  const caseStudy = caseStudies.find(
    (item) => item.title.toLowerCase().replace(/\s+/g, "-") === params.title
  );

  if (!caseStudy) {
    return {
      title: "Case Study Not Found | Bizriods",
      description: "The requested case study does not exist.",
    };
  }

  return {
    title: `${caseStudy.title} | Bizriods`,
    description: caseStudy.problem,
  };
}

// ✅ Main Page (SSG)
export default function CaseStudyDetail({ params }) {
  const caseStudy = caseStudies.find(
    (item) => item.title.toLowerCase().replace(/\s+/g, "-") === params.title
  );

  if (!caseStudy) return <h1>Case Study Not Found</h1>;

  return (
    <article>
      <CaseStudyHero caseStudy={caseStudy} />
      <ProblemSection caseStudy={caseStudy} />
      <AIInjectionSection caseStudy={caseStudy} />
      <ResultsSection caseStudy={caseStudy} />
      <Footer />
    </article>
  );
}
