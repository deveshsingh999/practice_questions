import styled from "styled-components";


export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`

export const Title = styled.h4`
    margin: 10px;
`

export const GridWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(3,100px);
`

export const Card = styled.div<{isDisabled: boolean}>`
    background-color: #ccc;
    border: 1px solid #C0C0C0;
    height: 100px;
    display:flex;
    justify-content: center;
    align-items: center;
    font-size: 25px;
    cursor: ${({isDisabled}) => isDisabled ? 'not-allowed' : 'pointer'};
`

export const ResetButton = styled.button`
    margin: 10px;
    padding: 5px 10px;
    cursor: pointer;
`