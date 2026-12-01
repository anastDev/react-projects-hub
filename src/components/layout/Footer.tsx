import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import {Link} from "react-router";
import {staticRoutes} from "@/components/layout/header/staticRoutes.ts";
import {useAuth} from "@/hooks/useAuth.ts";
import {IoPerson} from "react-icons/io5";

const Footer = () => {
    const {isAuthenticated, userId} = useAuth();

    const routes = [
        ...staticRoutes,
        ...(isAuthenticated ? [{
            title: "Profile",
            path: `/profile/${userId}`,
            Icon: IoPerson
        }] : [])
    ];

    return (
        <footer className="mt-auto w-full border-t border-gray-100/20 px-6 text-center text-gray-100 lg:px-[1.6rem] lg:text-left">
            <div className="container mx-auto py-12">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-orange-400">Navigation</h3>
                        <ul className="space-y-2">
                            {routes.map((route) => (
                                <li key={route.title}>
                                    <Link
                                        to={route.path}
                                        className="text-gray-400 hover:text-orange-400 transition-colors"
                                    >
                                        {route.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-orange-400">Connect</h3>
                        <div className="flex justify-center gap-4 lg:justify-start">
                            <a href="https://www.linkedin.com/in/anastasia-mourouzidou/" className="text-gray-400 transition-colors hover:text-orange-400" aria-label="LinkedIn">
                                <FaLinkedin size="1.75rem" />
                            </a>
                            <a href="https://github.com/anastDev" className="text-gray-400 transition-colors hover:text-orange-400" aria-label="GitHub">
                                <FaGithub size="1.75rem" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-orange-400">About</h3>
                        <p className="text-sm text-gray-400">
                            A Full-stack developer building projects and learning along the way.
                        </p>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-800 pt-4 text-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Anastasia Mourouzidou. Built with React & TypeScript.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;