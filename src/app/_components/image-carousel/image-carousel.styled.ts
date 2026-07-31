import styled from "styled-components";


export const Wrapper = styled.div`
    display:flex;
    align-items:center;
    justify-content:center;
    flex-direction:column;
`

export const ImageWrapper = styled(Wrapper)`
    margin-top: 25px;
    flex-direction:row;
    position: relative;
`

export const Img = styled.img`
    height:400px;
    width:300px;
`

export const NextButton = styled.button`
    position: absolute;
    padding: 5px 10px;
    cursor: pointer;
    right: 0
`

export const PrevButton = styled(NextButton)`
    left: 0 ;
    right: auto;
`

export const Title = styled.h2`
    margin-top: 20px;
`