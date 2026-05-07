import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Trust from "../trust";


export default function hero_section() {

  let slides: Array<{ id: number; year: number; image: string; title: string; description: string }> = [
    {
      id: 1,
      year: 2006,
      image: "/slideimage1.jpg",
      title: "Mobile App",
      description: "[uxora lab]",
    },
    { id: 2, year: 2007, image: "/slideimage2.jpg", title: "Web App", description: "[uxora lab]" },
    { id: 3, year: 2008, image: "/slideimage3.jpg", title: "Desktop App", description: "[uxora lab]" }]

  return (
    <div className="min-h-screen bg-[#1a1a1a] relative overflow-hidden">
      
      {/* Background concentric circles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[200vw] h-[200vw] md:w-[150vw] md:h-[150vw]">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-white/5"
              style={{
                transform: `scale(${0.1 + i * 0.1})`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 pt-12 md:pt-16 lg:pt-20 pb-8">

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left text */}
          <div className="order-1 lg:order-1 text-center lg:text-left">
            <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-light leading-tight">
              Designing Digital
              <br />
              Experiences That Shape
              <br />
              Modern Brands.
            </h1>
          </div>

          {/* Center card with carousel */}
          <div className="order-3 lg:order-2 flex flex-col items-center">

            <Carousel className="w-[280px] md:w-[340px] lg:w-[380px]">

              <CarouselContent>
                {slides.map((slide, index) => {
                  return (
                    <CarouselItem key={index} >
                      <div className=" mb-8 md:mb-12">
                        <span className="text-white/60 text-sm tracking-wider">Year {slide.year}</span>
                      </div>

                      <div className="bg-[#f5f5f5] rounded-2xl ">
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            className="object-cover"
                            priority
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between w-[280px] md:w-[340px] lg:w-[380px] mt-4">
                        <span className="text-white text-lg md:text-xl font-medium">{slide.title}</span>
                        <span className="text-white/60 text-sm">[uxora lab]</span>
                      </div>
                    </CarouselItem>
                  )
                })}




              </CarouselContent>
              <CarouselPrevious className="left-0 md:-left-12 border-white/20 bg-transparent text-white/60 hover:bg-white/10 hover:text-white hover:border-white/40" />
              <CarouselNext className="right-0 md:-right-12 border-white/20 bg-transparent text-white/60 hover:bg-white/10 hover:text-white hover:border-white/40" />
            </Carousel>


          </div>

          {/* Right text */}
          <div className="order-2 text-center lg:text-right">
            <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-xs mx-auto lg:ml-auto lg:mr-0">
              Lorem ipsum dolor sit amet, consectetur
              <br className="hidden md:block" />
              adipiscing elit. Ut elit.
            </p>
          </div>
        </div>

        {/* Large bottom text */}
        <div className="mt-16 md:mt-24 lg:mt-32 ">
          <h2 className=" text-white text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-light tracking-tight text-center  whitespace-nowrap overflow-hidden">
            Uxora Studio
          </h2>
        </div>
      </div>

      {/* trusted by */}
      <section className=" bg-[#1a1a1a] py-6 md:py-8 px-4 md:px-8 lg:px-16">
        <div className=" max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-around text-center md:text-left gap-6 md:gap-8 lg:gap-12">
          {/* Left text */}
          <p className="text-white text-sm md:text-base font-light leading-relaxed shrink-0">
            Trusted By Thousands From
            <br />
            Leading Brands.
          </p>

          {/* Logo pills */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
            {/* Logo 1 - Star */}
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5">
              <span className="text-white/60 text-sm">★</span>
              <span className="text-white/60 text-sm font-medium tracking-wider">LOGO</span>
            </div>

            {/* Logo 2 - LOUI with bars */}
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5">
              <div className="flex gap-0.5">
                <span className="w-0.5 h-4 bg-white/60 rounded-full"></span>
                <span className="w-0.5 h-4 bg-white/60 rounded-full"></span>
                <span className="w-0.5 h-4 bg-white/60 rounded-full"></span>
                <span className="w-0.5 h-4 bg-white/60 rounded-full"></span>
              </div>
              <span className="text-white/60 text-sm font-medium tracking-wider">LOUI</span>
              <span className="text-white/40 text-[10px]">IPSUM</span>
            </div>

            {/* Logo 3 - IPSUM */}
            <div className="hidden lg:block flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5">
              <span className="text-white/60 text-sm font-medium tracking-wider">IPSUM</span>
              <span className="text-white/60 text-lg">·</span>
            </div>

            {/* Logo 4 - BOGO with border */}
            <div className="hidden lg:block flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5">
              <div className="border border-white/40 rounded px-1.5 py-0.5">
                <span className="text-white/60 text-xs font-medium tracking-wider">BOGO</span>
              </div>
            </div>

            {/* Logo 5 - LOGO with infinity */}
            <div className="hidden lg:block flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5">
              <span className="text-white/60 text-sm">∞</span>
              <span className="text-white/60 text-sm font-medium tracking-wider">LOGO</span>
            </div>
          </div>
        </div>
      </section>
      {/* end of trusted by section */}

    {/* about us section */}
      <section className="  text-center md:text-left container m-auto  bg-[#1a1a1a] px-6 md:px-12 lg:px-20 py-16 md:py-24">
        {/* Top section */}
        <div className="    flex  flex-col items-center lg:flex-row lg:items-start lg:justify-around gap-8 lg:gap-16 mb-16 md:mb-24">
          {/* About Us label */}
          <div className=" flex items-center  gap-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="text-white/60 text-sm tracking-wide">(ABOUT US)</span>
          </div>

          {/* Headline and button */}
          <div className="flex-1 max-w-2xl">
            <h2 className=" text-white   sm:text-3xl md:text-3xl lg:text-4xl font-light leading-tight mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </h2>
            <Button
              variant="outline"
              className="rounded-full border-white/20 bg-gray-300 text-dark hover:bg-white/10 hover:text-white px-6 py-5 text-sm"
            >
              Learn More
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Stats section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 lg:gap-8 mb-12">
          {/* Image */}
          <div className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/about-us-img.jpg"
              alt="Designer working with screens"
              fill
              className="object-contain"
            />
          </div>

          {/* 35+ Years stat */}
          <div className="my-3">

            <div className="lg:mb-8 bg-[#252525] rounded-2xl p-6 md:p-8 flex flex-col justify-center border border-white/10">
              <span className="text-white text-5xl md:text-6xl lg:text-5xl font-light mb-4">35+</span>
              <h3 className="text-white text-lg md:text-xl font-medium mb-3">Year Of Experience</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit.
              </p>
            </div>
            {/* Trusted section and Our Services */}
            <div className="hidden lg:block   flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              {/* Avatar stack */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[{ image: "/people1.jpg" }, { image: "/people2.jpg" }, { image: "/people3.jpg" }].map((src, index) => (
                    <div
                      key={index}
                      className="relative w-10 h-10 rounded-full border-2 border-[#1a1a1a] overflow-hidden"
                    >
                      <Image
                        src={src.image}
                        alt={`Person ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-white text-sm">
                  Trusted By Over <span className="text-amber-400">208K+</span>
                  <br />
                  Peoples Worldwide
                </p>
              </div>
              </div>
            </div>


          {/* 99% stat */}
          <div className="mb-6 lg:mb-18 flex flex-col justify-center">
            <span className="text-white text-5xl md:text-6xl lg:text-5xl font-light mb-4">99%</span>
            <h3 className="text-white text-lg md:text-xl font-medium mb-3">Client Worldwide</h3>
            <p className=" text-sm  text-white/50 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit.
            </p>
          </div>
        </div>

        {/* duplicate Trusted section and Our Services */}
        <div className="block lg:hidden   flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Avatar stack */}
          <Trust />
        </div>

        <div className="flex flex-row justify-center md:justify-end my-10">
          <div className=" text-center flex items-center  gap-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="text-white/60 text-sm tracking-wide">(OUR SERVICES)</span>
          </div>

        </div>

      </section>
    {/* end of about us section  */}
      
    </div>
  );
}