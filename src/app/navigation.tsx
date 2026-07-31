'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";


export const  PageNavigation = () => {
    const pathName = usePathname();

    const checkPathName = (title:string) => {
        return !!(title === pathName)
    }
   
    return <>
        <Link href={"/image-carousel"} style={{color: checkPathName("/image-carousel") || checkPathName("/") ? 'green' : "red"}} >Image Carousel</Link>
        <Link href={"/boxes"} style={{color: checkPathName("/boxes") ? 'green' : "red"}} >Dynamic Boxes</Link>
      <Link href={"/tik-tok-toe"} style={{color: checkPathName('/tik-tok-toe') ? 'green': 'red'}} >Tik Tok Toe</Link>
      <Link href={"/otp-based"} style={{color: checkPathName('/otp-based') ? 'green': 'red'}} >OTP Based</Link>
    </>
}