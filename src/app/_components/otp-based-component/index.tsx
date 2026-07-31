'use client'

import { useRef, useState } from "react"
import { Card, OtpWrapper, SubmitButton, Wrapper } from "./index.styled"

export const OtpBasedComponent = ({size = 4}:{size?:number}) => {
    const [data, setData] = useState<string[]>(Array(size).fill(''));
    const focusRef = useRef<(HTMLInputElement | null)[]>([]);

    const handleFocus = (index: number) => {
        focusRef.current[index]?.focus();
    }

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;
        setData((prevData) => {
            const updatedData = [...data];
            updatedData[index] = value;
            return updatedData;
        });
        if(value && index < size - 1) handleFocus(index + 1)
    }

    const handleKeyDown = (e:React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if(e.key === "Backspace" && !data[index]){
            handleFocus(index - 1)
        }
    }

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        const value = e.clipboardData.getData('Text');
        if(!/^\d+$/.test(value)) return;

        const data = value.split('');
        const updatedData = data.slice(0,4);
        const restData = Array(size).fill('');
        const otp = [...updatedData,...restData].slice(0,4);
        setData(otp);
        handleFocus(updatedData.length - 1);
    }

    return <Wrapper>
        <OtpWrapper>
            {data.map((item,index) => <Card 
                key={index}
                type="text"
                maxLength={1}
                value = {item}
                ref= {(el) => {focusRef.current[index] = el}}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onChange={(e) => handleChange(e,index)}
                onPaste={(e) => handlePaste(e)}
            />)}

        </OtpWrapper>
        <SubmitButton>Submit</SubmitButton>
    </Wrapper>
}