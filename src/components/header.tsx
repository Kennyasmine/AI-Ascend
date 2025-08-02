import { GraduationCap } from "lucide-react";
import Link from "next/link";
import navItems from "../app/lib/constants/navitems";
import clsx from "clsx";
import Button from "./ui/button";


const Header = () => {
    return (
        <div className="sticky top-0 z-50 w-full border-b bg-gray-100">
            <div className="container flex h-16 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <GraduationCap className="h-6 w-6" />
                        <span className="hidden font-bold sm:inline-block">
                            AI Learn Ascend
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        {navItems.map((item) => (
                            <Link 
                                key={item.href}
                                href={item.href}
                                className={clsx('transition-colors hover:text-primary')}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* <div className="flex flex-1 items-center justify-between space-x-2 md:hidden">
                    <Link href="/" className="flex items-center space-x-2">
                        <GraduationCap className="h-6 w-6" />
                        <span className="font-bold">AI Learn Ascend</span>
                    </Link>
                </div> */}

                <div className="flex flex-1 items-center justify-end space-x-2">
                    <div className="hidden md:flex items-center space-x-1">
                        <Button variant="solid">Log in</Button>
                        <Button variant="solid">Sign up</Button>
                    </div>
                </div>

                <div className="fixed bottom-0 left-0 z-50 w-full border-t md:hidden">
                    <div className="grid h-16 grid-cols-4">
                        {navItems.map((item) => (
                            <Link 
                                key={item.href}
                                href={item.href}
                                className={clsx('flex flex-col items-center justify-center gap-1 text-xs transition-colors')}
                            >
                                <item.icon className="h-5 w-5" />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;