import Link from "next/link";

export const Header = () => {
    return (
        <header className="w-full sticky top-0 z-50 bg-background border-b border-outline-variant flex justify-between items-center h-16 px-4 md:px-margin-desktop max-w-[1440px] mx-auto">
            <div className="flex items-center gap-sm md:gap-xl">
                <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface">LinkForge</h1>
                <nav className="hidden md:flex items-center gap-md">
                    <Link className="font-body-md text-body-md text-primary border-b-2 border-primary pb-1 transition-colors" href="#">Dashboard</Link>
                    <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors px-2 py-1 rounded" href="#">Analytics</Link>
                    <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors px-2 py-1 rounded" href="#">Settings</Link>
                </nav>
            </div>
            <div className="flex items-center gap-md">
                <button className="material-symbols-outlined cursor-pointer text-on-surface-variant hover:text-on-surface p-2 rounded-full hover:bg-surface-container transition-all active:scale-95">account_circle</button>
            </div>
        </header>
    )
}
