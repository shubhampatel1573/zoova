import { Button } from "@/components/ui/button";

export default function Navbar(){
    return(
       <nav className="bg-[#080808] text-[#FFFFFF99] w-5xl mx-auto flex items-center justify-between py-2 px-6 m-2 rounded-3xl ">
        <div className="logo">
            AB
        </div>
        <div className="navBtn">
            <Button >Services</Button>
            <Button >About Us</Button>
            <Button >Contact Us</Button>
        </div>
       </nav>
    )
}