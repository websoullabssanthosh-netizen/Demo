export default function top() {
  return (
    <div>
      {/* First Navbar - Envato Market */}
      <div className="flex items-center justify-between px-3 py-2 bg-neutral-700 sm:px-4 md:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-1">
          {/* Leaf Icon */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-lime-500 w-5 h-5 sm:w-6 sm:h-6"
          >
            <path
              d="M17.5 3C13.5 3 10 6.5 7.5 11C5 15.5 5 19 5 21C7 21 10.5 21 15 18.5C19.5 16 21 12.5 21 8.5C21 4.5 17.5 3 17.5 3Z"
              fill="currentColor"
            />
          </svg>
          {/* Text */}
          <span className="text-base font-medium sm:text-lg">
            <span className="text-white font-bold">envato</span>
            <span className="text-neutral-400"> market</span>
          </span>
        </div>

        {/* Buy Now Button */}
        <button className="bg-lime-500 hover:bg-lime-600 text-white text-xs font-medium px-3 py-1 rounded transition-colors sm:text-sm sm:px-5 sm:py-1.5">
          Buy now
        </button>
      </div>

      
    </div>








  )
}