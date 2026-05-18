"use client"

import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group"
import { Link, ClipboardList, X } from "lucide-react"
import {useRef, useState} from "react";
import { toast } from "sonner"
export const PasteBox = () => {
    const inputRef = useRef(null);
    let [inputText, setInputText] = useState("")
    let url = null
    let hostname =  ""
    let articleName = ""
    let newUrl = ``
    //add configuraton that it checks whether the url is of medium.com or not in the expresion
    let expression = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/
    const re = new RegExp(expression);
    let result = re.test(inputText)

    if(result){
        try{
            url = new URL(inputText)
            hostname =  url.hostname.split(".")[0]
            articleName = url.pathname.split("/")[1]
            //for mobile
            // newUrl = `https://freedium-mirror.cfd/https://medium.com/@${hostname}/${articleName}`
            //for desktop
            newUrl = `https://freedium-mirror.cfd/${url.href}`
        }
        catch (err){
            console.error(err)
            toast.error("result error")

        }
    } else {
        toast.error("invalid URL")
    }

    let handlePaste = async ()=>{
        let text = await navigator.clipboard.readText()
        try{
            if(text !== ""){
                inputRef.current.value = text
                setInputText(text)
            } else {
                toast.error("Failed to read clipboard contents")
            }

        } catch (error) {
            console.log('Failed to read clipboard contents: ')

        }
    }

    let handleTyping = (e) =>{
        setInputText(e.target.value)
        console.log(inputText)

    }

    //here we do not need else because we are only showiong the button when there is a text in the input
    let handleClear = () =>{
        if(inputRef.current && inputRef.current.value){
            inputRef.current.value = "";
            setInputText("")
        }
    }

    let handleGo =()=>{
        window.open(newUrl)
        console.log(newUrl)
        console.log(hostname)
        console.log(url)
        console.log(articleName)
    }

    return (
        <>
            <section>
                <div className="grid w-full max-w-xl gap-6">
                    <InputGroup>
                        <InputGroupInput ref={inputRef} onChange={(e)=>handleTyping(e)} placeholder="Paste your Medium URL here ..." />
                        <InputGroupAddon align="inline-start">
                            <Link className="text-muted-foreground" />
                        </InputGroupAddon>

                        <InputGroupAddon align="inline-end">
                            {inputText && <InputGroupButton onClick={handleClear} variant="secondary"   > <X /></InputGroupButton> }

                        </InputGroupAddon>

                        <InputGroupAddon align="inline-end">
                            <InputGroupButton onClick={handlePaste} variant="secondary"   > <ClipboardList />Paste</InputGroupButton>
                        </InputGroupAddon>
                        {
                            result ?
                        <InputGroupAddon align="inline-end">
                        <InputGroupButton onClick={handleGo} variant="secondary"   > <ClipboardList />Redirect</InputGroupButton>
                        </InputGroupAddon>
                                : <></>
                        }
                    </InputGroup>
                </div>
            </section>
        </>
    )
}



