import Image from "next/image";
export default function Trust() {
    return (
        <div className=" lg:block   flex flex-col md:flex-row md:items-center md:justify-between gap-8">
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
                    
    );
}