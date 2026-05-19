export const DetailsGrid = () => {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-gutter w-full space-y-4 md:space-y-0">
            {/* Custom Slug Card */}
            <div className="obsidian-card md:bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-lg flex flex-col gap-4 md:gap-md">
                <div className="flex items-center gap-4 md:gap-sm text-on-surface">
                    <div className="md:w-auto md:h-auto md:bg-transparent w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">edit_note</span>
                    </div>
                    <div>
                        <h4 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold">Custom Slug</h4>
                        <p className="md:hidden font-body-sm text-body-sm text-on-surface-variant">Personalize your short link</p>
                    </div>
                </div>

                {/* Desktop Input */}
                <div className="hidden md:block relative">
                    <div className="absolute left-md top-1/2 -translate-y-1/2 text-outline-variant font-label-md">lf.link/</div>
                    <input className="w-full bg-surface-container border border-outline-variant rounded-lg pl-20 pr-md py-md text-on-surface focus:ring-1 focus:ring-primary focus:border-primary font-label-md outline-none" type="text" defaultValue="modern-ui"/>
                </div>

                {/* Mobile Input */}
                <div className="md:hidden flex gap-2">
                    <span className="flex-1 bg-surface-container rounded-lg px-4 py-3 text-on-surface font-label-md text-label-md flex items-center border border-outline-variant">
                        modern-ui
                    </span>
                    <button className="w-12 h-12 flex items-center justify-center border border-outline-variant rounded-lg hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined">settings</span>
                    </button>
                </div>

                <p className="hidden md:block text-on-surface-variant font-body-sm">Customize the path to make your links more memorable and brand-aligned.</p>
            </div>

            {/* Insights Card */}
            <div className="obsidian-card md:bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-lg flex flex-col gap-4 md:gap-md">
                <div className="flex items-center gap-4 md:gap-sm text-on-surface">
                    <div className="md:w-auto md:h-auto md:bg-transparent w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                        <span className="material-symbols-outlined text-tertiary md:text-primary">insights</span>
                    </div>
                    <div>
                        <h4 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold">Insights</h4>
                        <p className="md:hidden font-body-sm text-body-sm text-on-surface-variant">Real-time performance</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 md:gap-md">
                    <div className="bg-surface-container-low md:bg-surface-container p-4 md:p-md rounded-lg border border-outline-variant">
                        <span className="font-label-sm text-label-sm text-outline md:text-on-surface-variant uppercase block mb-1 md:mb-xs">Created</span>
                        <span className="font-body-md text-body-md text-on-surface md:font-bold">Oct 24, 2024</span>
                    </div>
                    <div className="bg-surface-container-low md:bg-surface-container p-4 md:p-md rounded-lg border border-outline-variant">
                        <span className="font-label-sm text-label-sm text-outline md:text-on-surface-variant uppercase block mb-1 md:mb-xs">Clicks</span>
                        <span className="font-headline-lg-mobile md:font-body-md text-headline-lg-mobile md:text-body-md text-primary md:text-on-surface md:font-bold">1,204</span>
                    </div>
                </div>

                <button className="hidden md:flex text-primary font-label-md text-label-md items-center gap-xs hover:underline mt-auto">
                    View detailed analytics
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
            </div>

            {/* QR Code Section (Mobile Only) */}
            <div className="md:hidden obsidian-card rounded-lg p-4 flex items-center justify-between col-span-1">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                        <div className="w-10 h-10 bg-[radial-gradient(circle,rgba(0,0,0,1)_0%,rgba(255,255,255,1)_0%,rgba(0,0,0,1)_100%)] opacity-80"></div>
                    </div>
                    <span className="text-on-surface font-body-md">Download QR Code</span>
                </div>
                <button className="p-2 text-outline-variant hover:text-on-surface">
                    <span className="material-symbols-outlined">download</span>
                </button>
            </div>
        </section>
    )
}
