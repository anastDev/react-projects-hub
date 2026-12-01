import {NavDesktop} from "@/components/layout/header/components/NavDesktop.tsx";
import {NavMobile} from "@/components/layout/header/components/NavMobile.tsx";
import {staticRoutes} from "@/components/layout/header/staticRoutes.ts";

const Header = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 h-16 px-6 pt-4 pb-2 lg:px-[1.6rem]">
            <nav className="flex h-full items-center justify-center">
                <NavDesktop routes={staticRoutes} />
                <NavMobile routes={staticRoutes} />
            </nav>
        </header>
    );
};

export default Header;