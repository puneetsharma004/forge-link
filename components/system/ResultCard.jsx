"use client";
import useUrlStore from "@/store/urlStore";
import {useState, useEffect, useRef} from "react";


export const ResultCard = () => {

    const timerRef = useRef(null);

    const redirectUrl = useUrlStore(
        (state) => state.redirectUrl
    );

    let [copying, setCopying] = useState(false)

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(redirectUrl)
            setCopying(true)
            clearTimeout(timerRef.current)
            timerRef.current = setTimeout(() => setCopying(false), 1000)
        } catch (err) {
            console.error("Clipboard write failed:", err)
        }
    }

    useEffect(() => {
        return () => clearTimeout(timerRef.current) // cleanup on unmount
    }, [])

    const handleShare = async () => {
        try {
            if (navigator.share) {
                await navigator.share(redirectUrl);
                console.log("Shared successfully");
            } else {
                // Fallback for desktop browsers
                await navigator.clipboard.writeText(redirectUrl);
                alert("Link copied to clipboard");
            }
        } catch (err) {
            console.error("Error sharing:", err);
        }
    };

    return (
        <section className="mb-8 md:mb-lg w-full">
            <div className="obsidian-card rounded-xl md:rounded-xl overflow-hidden ring-shadow md:ring-0 md:bg-surface-container-low">
                <div className="p-4 md:p-lg">
                    {/* Mobile Only Active Label */}
                    <div className="flex md:hidden items-center gap-2 mb-2">
                        <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest bg-primary-container/20 px-2 py-0.5 rounded border border-primary/30">Active</span>
                    </div>

                    <div className="flex justify-between items-center md:items-start mb-0 md:mb-md group">
                        <div>
                            <span className="hidden md:block font-label-sm text-label-sm text-primary uppercase tracking-widest mb-xs">Shortened URL</span>
                            <h3 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface font-bold tracking-tight">lf.link/modern-ui</h3>
                        </div>
                        
                        {/* Desktop Copy Button */}
                        <button onClick={handleCopy} className="hidden md:flex bg-primary text-on-primary font-label-md text-label-md px-lg py-md rounded-lg hover:brightness-110 active:scale-95 transition-all items-center gap-xs shadow-lg">
                            <span className="material-symbols-outlined text-[18px]">content_copy</span>
                            {copying? "COPIED" : "COPY"}
                        </button>

                        {/* Mobile Copy Button */}
                        <button className="md:hidden text-outline hover:text-primary transition-colors p-2 -mr-2">
                            <span className="material-symbols-outlined">content_copy</span>
                        </button>
                    </div>

                    <div className="hidden md:flex items-center gap-xs text-on-surface-variant">
                        <span className="material-symbols-outlined text-[14px]">subdirectory_arrow_right</span>
                        <p className="font-label-md text-label-md truncate max-w-full">{redirectUrl ? redirectUrl:'https://very-long-original-url.com/analytics/dashboard/2024'}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 md:flex border-t border-outline-variant md:p-md md:gap-md md:bg-surface-container-lowest">
                    {/* Mobile Only Copy (Bottom) */}
                    <button className="md:hidden flex flex-col items-center justify-center py-4 hover:bg-surface-container-high transition-colors text-on-surface-variant hover:text-on-surface">
                        <span className="material-symbols-outlined mb-1">copy_all</span>
                        <span className="font-label-md text-label-md">Copy</span>
                    </button>

                    <button onClick={()=>window.open(redirectUrl, "_blank", "noopener,noreferrer")} className="flex md:flex-1 flex-col md:flex-row border-x md:border border-outline-variant bg-transparent text-on-surface-variant hover:text-on-surface md:text-on-surface hover:bg-surface-container-high font-label-md text-label-md py-4 md:py-md md:rounded-lg transition-all justify-center items-center gap-1 md:gap-sm">
                        <span className="material-symbols-outlined md:text-[18px] mb-1 md:mb-0">open_in_new</span>
                        <span className="hidden md:inline">OPEN</span>
                        <span className="md:hidden">Open</span>
                    </button>

                    <button onClick={handleShare} className="flex md:flex-1 flex-col md:flex-row md:border border-outline-variant bg-transparent text-on-surface-variant hover:text-on-surface md:text-on-surface hover:bg-surface-container-high font-label-md text-label-md py-4 md:py-md md:rounded-lg transition-all justify-center items-center gap-1 md:gap-sm">
                        <span className="material-symbols-outlined md:text-[18px] mb-1 md:mb-0">share</span>
                        <span className="hidden md:inline">SHARE</span>
                        <span className="md:hidden">Share</span>
                    </button>
                </div>
            </div>
        </section>
    )
}
