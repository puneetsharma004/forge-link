"use client"

import { useRef, useState, useCallback, useMemo } from "react";
import { toast } from "sonner"
import useUrlStore from "@/store/urlStore";
const URL_REGEX = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/



const buildRedirectUrl = (rawUrl, setRedirectUrl) => {
    const parsed = new URL(rawUrl)
    const hostname = parsed.hostname.split(".")[0]

    let finalUrl;
    finalUrl = hostname === "medium"
        ? `https://freedium-mirror.cfd/${parsed.href}`
        : `https://freedium-mirror.cfd/https://medium.com/@${hostname}${parsed.pathname}`;

    setRedirectUrl(finalUrl);

    return finalUrl
}



export const PasteBox = () => {
    const setRedirectUrl = useUrlStore(
        (state) => state.setRedirectUrl
    );
    const inputRef = useRef(null);
    let [inputText, setInputText] = useState("")

    const { isValidUrl, redirectUrl } = useMemo(() => {
        if (!URL_REGEX.test(inputText)) {
            return { isValidUrl: false, redirectUrl: null }
        }
        try {
            return { isValidUrl: true, redirectUrl: buildRedirectUrl(inputText, setRedirectUrl) }
        } catch {
            return { isValidUrl: false, redirectUrl: null }
        }
    }, [inputText])

    let handlePaste = useCallback(async () => {
        try {
            const text = await navigator.clipboard.readText()
            if (text) {
                if (inputRef.current) {
                    inputRef.current.value = text
                }
                setInputText(text)
            } else {
                toast.error("Clipboard is empty")
            }
        } catch (error) {
            console.log('Failed to read clipboard. Check browser permissions.')
            toast.error("Failed to read clipboard")
        }
    }, [])

    const handleClear = useCallback(() => {
        setInputText("")
    }, [])

    const handleGo = useCallback(() => {
        if (redirectUrl) {
            window.open(redirectUrl, "_blank", "noopener,noreferrer")
        }
    }, [redirectUrl])

    return (
        <section className="mb-lg w-full">
            <div className="relative group custom-focus bg-surface-container-lowest border border-outline-variant rounded-lg p-xs transition-all duration-200">
                <div className="flex items-center">
                    <span className="material-symbols-outlined text-outline-variant ml-md">link</span>
                    <input 
                        ref={inputRef}
                        className="w-full bg-transparent border-none outline-none focus:ring-0 text-on-surface placeholder:text-outline-variant font-body-md py-md px-md" 
                        placeholder="https://medium.com/..." 
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && isValidUrl) {
                                handleGo();
                            }
                        }}
                    />
                    
                    {inputText && (
                        <button 
                            onClick={handleClear}
                            className="mr-2 text-outline-variant hover:text-on-surface transition-colors p-2 flex items-center justify-center rounded-full"
                            title="Clear"
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>close</span>
                        </button>
                    )}
                    
                    {isValidUrl ? (
                        <button 
                            onClick={handleGo}
                            className="mr-xs bg-primary hover:brightness-110 text-on-primary font-label-md text-label-md px-lg py-sm rounded border border-primary transition-all active:scale-95 shadow-lg whitespace-nowrap"
                        >
                            REDIRECT
                        </button>
                    ) : (
                        <button 
                            onClick={handlePaste}
                            className="mr-xs bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-md text-label-md px-lg py-sm rounded border border-outline-variant transition-all active:scale-95 whitespace-nowrap"
                        >
                            PASTE
                        </button>
                    )}
                </div>
            </div>
        </section>
    )
}
