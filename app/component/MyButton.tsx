import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button"

export default function MyButton({text})   {
    return (
        <div className="flex justify-start">
                                <Button className="group   items-center  rounded-full bg-gray-300 px-6 py-3 text-black transition-all duration-300 hover:bg-white hover:gap-4 sm:px-7 sm:py-3.5 md:px-8 md:py-4">
                                    <span className="text-sm  ">{text}</span>
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
                                </Button>
                            </div>     
        
    )
}