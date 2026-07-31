'use client'

import { useEffect, useState } from "react"
import { ActionWrapper, Card, CardWrapper, CShapeWrapper, ErrorTitle, InputField, SubmitButton, Wrapper } from "./index.styled"
import { BoxTypes } from "./box";

export const DynamicBoxes = () => {
    const [ size, setSize] = useState<number | string>();
    const [error , setError] = useState<string>('');
    const [data , setData] = useState<BoxTypes[]>([]);
    const [greenBoxes, setGreenBoxes] = useState<BoxTypes[]>([]);
    const [loading, setLoading] = useState<boolean>(false)
    const [isCShape, setIsCShape] = useState<boolean>(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value =  e.target.value;
        const numValue =  Number(value);
        setError('');
        setData([])
        if(!isNaN(numValue)){
        setSize(value);
        if(numValue > 25 || numValue <= 0) 
            setError('Please provide only numeric data under 25')
        }
        else {
            setError('Please provide only numeric data under 25')
        }
    }

    const generateBoxes = (numData: number) => {
        const boxes = []
        for(let ittretor = 0; ittretor < numData; ittretor++){
            boxes.push({color:'red',index:ittretor})
        }
        setData(boxes);
    }

    const handleClick = () => {
        const numData = Number(size);
        if(size && numData <= 25 && numData > 0){
            generateBoxes(numData)
        }
    }

    const handleBoxClick = ({index, color}: BoxTypes) => {
        const updatedData = [...data]
        updatedData[index] = {index, color : color === 'red' ? 'green' : 'red'};
        const updatedGreenBoxes = [...greenBoxes];
        if(updatedGreenBoxes.find(el => el.index === index)){
            setGreenBoxes((prevData) => prevData.filter(el => el.index !== index))
        }else if(color === 'red')
            setGreenBoxes([...updatedGreenBoxes,{index, color:'green'}])
        setData(updatedData);
    }

    const handleCShape = () => {
        setIsCShape((prevState) => !prevState)
    }

    useEffect(() => {
      let interval: any;
      if(greenBoxes.length >= Number(size)){
        const updatedBox = greenBoxes.reverse();
        const counter = {count : 1};
        setLoading(true);
        interval = setInterval(() => {
            if(counter.count > Number(size)){
                setGreenBoxes([]);
                setLoading(false);
                clearInterval(interval);
            }

            const index = updatedBox[counter.count - 1]?.index;
            setData((prevData) => {
                const updatedData = [...prevData];
                 updatedData[index] = {index, color: 'red'};
                 return updatedData;
            })

            counter.count++;
        },1000)
      }
      return () => clearInterval(interval);
    },[greenBoxes])

    const renderCard = (data:BoxTypes[]) => <>{data.map((item, index) => <Card 
                key={index}
                boxColor = {item.color}
                onClick={() => loading ? null : handleBoxClick(item)}
                setLoading={loading}
                />)}
                </>

    const renderCShape = (cShapeData:BoxTypes[], isMiddleRow?: boolean) => <CShapeWrapper isMiddleRow={isMiddleRow}>
        {renderCard(cShapeData)}
    </CShapeWrapper>

    const topCount = Math.ceil(Number(size) / 3)
    const middleCount = Number(size) - 2 * topCount;

    const topData = data.slice(0,topCount);
    const middleData = data.slice(topCount, topCount + middleCount)
    const lowerData = data.slice(topCount + middleCount)

    
    return <Wrapper>
        <ActionWrapper>
            <div style={{flex:2, marginLeft : 'auto', maxWidth: 400, textAlign:'left'}}>
            <InputField 
                type="text"
                maxLength={2}
                value={size}
                onChange={(e) => handleChange(e)}
                />
                {error && <ErrorTitle>{error}</ErrorTitle>}
                </div>
            <SubmitButton
                onClick={handleClick}
                disabled={!size || !!error}
            >Draw</SubmitButton>
             <SubmitButton
                onClick={handleCShape}
                disabled={!data.length || !!error}
            >{isCShape ? 'Hide C-Shape' : 'C-Shape'}</SubmitButton>
        </ActionWrapper>
        {!isCShape && size && !error && <CardWrapper>
            {renderCard(data)}
        </CardWrapper>}
        {isCShape && <>
        {renderCShape(topData)}
        {renderCShape(middleData, true)}
        {renderCShape(lowerData)}
        </>
        }
    </Wrapper>
}
