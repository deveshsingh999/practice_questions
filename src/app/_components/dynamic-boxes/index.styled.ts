import styled from "styled-components";


export const Wrapper = styled.div`
    margin: 10px;
`

export const ActionWrapper = styled.div`
    display: flex;
    flex-direction : row;
    justify-content: space-around;
    gap: 20px;
`

export const InputField = styled.input`
    padding: 7px 10px;
    background-color: #fff;
    width: 200px;
    border-radius: 5px;
    color: green;
    font-size: 18px;
    text-align: center;
`

export const ErrorTitle = styled.div`
    color : red;
    margin-top: 4px;
`

export const SubmitButton = styled.button`
    padding: 10px 10px;
    cursor: pointer;
    height: 40px;
    width: 100px;
    max-width: 150px;
    text-align: center;
    flex: 1;
    border-radius: 5px;
`

export const CardWrapper = styled.div`
    margin: 20px;
    display: flex;
    flex-direction: row;
    gap: 5px;
    
    `
    
    export const Card = styled.div<{boxColor: string;setLoading: boolean}>`
    cursor: ${({setLoading}) => setLoading ? 'not-allowed' : 'pointer'};
    background-color: ${({boxColor}) => boxColor};
    aspect-ratio: 1/1;
    max-height: 50px;
    max-width: 50px;
    flex: 1 1 clamp(20px, 7vw, 50px);
`

export const CShapeWrapper = styled.div<{isMiddleRow?:boolean}>`
    display: flex;
    flex-direction: ${({isMiddleRow}) => isMiddleRow ? 'column' : 'row'};
    margin: 5px;
    gap: 5px;
`

