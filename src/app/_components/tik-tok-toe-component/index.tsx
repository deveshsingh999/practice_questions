'use client'

import { useEffect, useState } from "react"
import { Card, GridWrapper, ResetButton, Title, Wrapper } from "./index.styled"
import { winnerPatters } from "./utils"

export const TikTokToeComponent = ({length=3}:{length?: number}) => {
    const [data, setData] = useState<string[]>(Array(length * length).fill(''))
    const [turn , setTurn] = useState<string>('X');
    const [winner, setWinner] = useState<string>('');

    const checkWinner = (index: number, playerTurn: string): boolean => {
        const updatedData = [...data]
        updatedData[index] = playerTurn;
        for(let one of winnerPatters){
            const [a, b, c] = one;
            if(updatedData[a-1] && updatedData[a-1] === updatedData[b-1] && updatedData[b-1] === updatedData[c-1]){
                return true
        }
    }
        return false
    }

    const handleClick = (index: number) => {
        if(data[index]) return 

        const isWinner = checkWinner(index, turn);
        setData((prevData) => {
            const updatedData = [...prevData]
            updatedData[index] = turn;
            return updatedData
        })
        if(isWinner){
            setWinner(turn)
        }else {
        setTurn(turn === 'X' ? 'O' : 'X')
    }
    }

    const resetBoard = () => {
        setData(Array(length*length).fill(''));
        setTurn('X')
        setWinner('')
    }

    useEffect(() => {
        let timmer: any; 
        if(!data.some((e) => !e) && !winner){
             timmer =  setTimeout(resetBoard, 3000);
        }

        return () => clearTimeout(timmer)
    },[data])



    const message = `Player ${turn} ${winner ? "win's" : "turn"}!` 

    return <Wrapper>
        <Title>{message}</Title>
        <GridWrapper>
            {data.map((item, index) => {
                const isDisabled = !!(winner || item)
                return <Card isDisabled={isDisabled} key={index} onClick={() => isDisabled ? null : handleClick(index)}>{item}</Card>
                }
            )}
        </GridWrapper>
        <ResetButton onClick={resetBoard}>Reset</ResetButton>
    </Wrapper>
}