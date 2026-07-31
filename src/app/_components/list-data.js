"use client"

import { useEffect } from "react";

export const ListData = () => {

    const getData = async () => {
        try {
            const data = await fetch("https://pokeapi.co/api/v2/pokemon/").then(r => r.json());
            // const result = data.response();
            console.log("data",data);
        } catch(error){
            console.error("Error:- ", error)
        }
    }

    useEffect(() => {
        getData()
    },[])

    return <></>

}
