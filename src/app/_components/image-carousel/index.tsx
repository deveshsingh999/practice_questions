'use client'

import { useEffect, useRef, useState } from "react"
import { ImageWrapper, Img, NextButton, PrevButton, Title, Wrapper } from "./image-carousel.styled"
import { imageUrls } from "./utils";

export const ImageCarouselComponent = () => {
    const [index, setIndex] = useState<number>(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const imageCounts = imageUrls.length;

  
    const handleNext = () => {
        setIndex((oldIndex) => (oldIndex + 1) % imageCounts)
        handleReset()
    }

    const handlePrev = () => {
        setIndex((oldIndex) => oldIndex === 0 ? imageCounts - 1 : oldIndex - 1)
        handleReset()
    }

    const startInterval = () => {
        setIndex((oldIndex) => (oldIndex + 1) % imageCounts)
    }


    const handleReset = () => {
        if(intervalRef.current)
        clearInterval(intervalRef.current);
        restartInterval()
    }

    const restartInterval = () => {
        intervalRef.current = setInterval(startInterval, 3000);
    }

    useEffect(() => {
        restartInterval();
        return () => {if(intervalRef.current) clearInterval(intervalRef.current)};
    },[])

    const imageUrl = imageUrls[index];
    return <Wrapper>
        <ImageWrapper>
            <PrevButton onClick={handlePrev}>Prev</PrevButton>
            <Img src={imageUrl}/>
            <NextButton onClick={handleNext} >Next</NextButton>
        </ImageWrapper>
        <Title>{index + 1} / {imageCounts}</Title>
    </Wrapper>
}