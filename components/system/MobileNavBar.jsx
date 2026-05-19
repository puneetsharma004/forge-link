export const MobileNavBar = () => {
    return (
        <>
            {/* BottomNavBar */}
            <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-outline-variant px-margin-mobile h-16 flex justify-around items-center z-50 md:hidden">
                <button className="flex flex-col items-center justify-center w-16 h-full text-primary border-b-2 border-primary pb-1 transition-all duration-150 active:scale-95">
                    <span className="material-symbols-outlined">dashboard</span>
                    <span className="font-label-sm text-label-sm">Dashboard</span>
                </button>
                <button className="flex flex-col items-center justify-center w-16 h-full text-on-surface-variant hover:text-on-surface transition-all duration-150 active:scale-95">
                    <span className="material-symbols-outlined">monitoring</span>
                    <span className="font-label-sm text-label-sm">Analytics</span>
                </button>
                <button className="flex flex-col items-center justify-center w-16 h-full text-on-surface-variant hover:text-on-surface transition-all duration-150 active:scale-95">
                    <span className="material-symbols-outlined">settings</span>
                    <span className="font-label-sm text-label-sm">Settings</span>
                </button>
            </nav>

            {/* FAB for mobile - New Link */}
            <button className="fixed bottom-20 right-4 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg ring-1 ring-white/20 active:scale-90 transition-transform z-40 md:hidden">
                <span className="material-symbols-outlined">add</span>
            </button>
        </>
    )
}
