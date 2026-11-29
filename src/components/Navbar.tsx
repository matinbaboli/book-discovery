"use client"

import Image from "next/image"
import { Button } from "./ui/button"
import Link from "next/link"

const Navbar = () => {
    return (
        <nav className="w-full h-16 flex justify-center items-center gap-6 border-b border-black/15 bg-white fixed z-50">
            <Button variant="ghost" size="icon-lg">
                <Link href="./AiSearch">
                    <Image src="/icons/ai-book-search.svg" alt="ai-book-search-icon" 
                    width={36} 
                    height={36} 
                    />
                </Link>
            </Button>
            <div className="w-20 h-16 flex justify-center items-center rounded-full translate-y-7 bg-white shadow-[0px_1px_0px_0px_rgba(0,0,0,0.15)]">
                <Link href="./">
                    <Image src="/icons/main-logo.svg" alt="profile-icon" 
                    width={45} 
                    height={45} 
                    />
                </Link>
            </div>
            <Button variant="ghost" size="icon-lg">
                <Link href="./dashboard">
                    <Image src="/icons/profile.svg" alt="profile-icon" 
                    width={36} 
                    height={36} 
                    />
                </Link>
            </Button>
        </nav>
    )
}

export default Navbar