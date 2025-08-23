import Image from "next/image";
import Link from "next/link";

const RecentWork = () => {
  const projects = [
    {
      name: "E-Commerce Growth Platform",
      image: "/projects/project1.jpg",
      description:
        "A scalable multi-vendor platform enabling businesses to reach global audiences.",
      link: "/case-studies/ecommerce-growth",
    },
    {
      name: "AI Resume Screening Tool",
      image: "/projects/project2.jpg",
      description:
        "Leveraging AI & NLP to streamline recruitment for enterprise HR teams.",
      link: "/case-studies/ai-resume-tool",
    },
    {
      name: "SaaS Project Management",
      image: "/projects/project3.jpg",
      description:
        "A cloud-based task automation platform for cross-team collaboration.",
      link: "/case-studies/project-management",
    },
  ];

  return (
    <section className="bg-[#F9FAFB] py-16 space-y-8 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Our Recent Work
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Discover how we’ve helped businesses scale, innovate, and stay ahead
          of the competition.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative w-full h-52">
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 flex flex-col justify-between h-[230px]">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {project.name}
                </h3>
                <p className="mt-3 text-gray-600 text-sm">
                  {project.description}
                </p>
              </div>
              <Link
                href={project.link}
                className="mt-4 inline-block text-red-500 font-semibold hover:underline"
              >
                View Case Study →
              </Link>
            </div>
          </div>
        ))}
      </div>
   <div className="w-full flex justify-center">
   <Link href="/portfolio">
      <button className="px-6 py-3 cursor-pointer bg-[#FF3030]  text-white rounded-lg font-medium hover:bg-[#e12727] transition duration-300">
        Explore More
      </button>
    </Link>
   </div>
    </section>
  );
};

export default RecentWork;
