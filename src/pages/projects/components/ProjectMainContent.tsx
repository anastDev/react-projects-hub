import {motion} from "framer-motion";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {projectData} from "@/pages/projects/data/projects.ts";
import {MiniProjectCard} from "@/pages/projects/components/MiniProjectCard.tsx";
import {stagger} from "motion";

export const ProjectMainContent = () => {
    const mainProjects = projectData.filter((p) => p.category === "main");

    return (
        <main className="w-full flex-grow px-6 pt-24 pb-20 lg:px-[1.6rem]">
            <div className="container mx-auto">

                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/react-projects-hub/#/" className="text-gray-400 hover:text-orange-400">
                                Home
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator className="text-gray-400" />
                        <BreadcrumbItem>
                            <BreadcrumbPage className="text-gray-400">My Projects</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                {/* Intro  */}
                <motion.div
                    className="mt-10 mb-12 lg:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <span className="mb-4 block font-mono text-xs uppercase tracking-[0.15em] text-orange-400">
                        Projects
                    </span>
                    <h1
                        className="mb-2 text-2xl font-medium text-gray-100 lg:text-3xl"
                        style={{ fontFamily: "'DM Serif Display', serif" }}
                    >
                        Everything I&apos;ve built so far
                    </h1>
                    <p className="max-w-2xl text-sm leading-relaxed text-gray-400 lg:text-base">
                        Projects built while learning to solve{" "}
                        <span className="text-orange-400">real-world problems</span>. Spanning web apps, data
                        tools and backend systems — each project reflects a step in my journey across{" "}
                        <span className="text-orange-400">modern technologies</span>.
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { delayChildren: stagger(0.15) } } }}
                >
                    {mainProjects.map((project) => (
                        <MiniProjectCard key={project.projectName} {...project} />
                    ))}
                </motion.div>

                {/* Divider */}
                <div className="mt-20 flex justify-center">
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-orange-300 to-transparent" />
                </div>
            </div>
        </main>
    );
};

export default ProjectMainContent;