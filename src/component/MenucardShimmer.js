export default function MenucardShimmer() {
  return (
    <>
      {/* Search Box Placeholder */}
      <div className="w-[70%] mx-auto mt-15 mb-15 animate-pulse">
        <div className="w-full h-10 bg-gray-300 rounded-xl"></div>
      </div>

      {/* Veg / Non-Veg Buttons Placeholder */}
      <div className="w-[70%] mx-auto mt-15 mb-15 flex gap-4 animate-pulse">
        <div className="h-10 w-24 bg-gray-300 rounded-xl"></div>
        <div className="h-10 w-28 bg-gray-300 rounded-xl"></div>
      </div>

      {/* Menu Items Placeholder */}
      <div className="w-[70%] mx-auto">

        {Array(6).fill("").map((_, index) => (
          <div key={index} className="animate-pulse">

            <div className="flex w-full justify-between mb-2 pb-2">

              {/* LEFT SIDE (70%) */}
              <div className="w-[70%] space-y-3">

                {/* Name */}
                <div className="h-5 w-3/4 bg-gray-300 rounded"></div>

                {/* Price */}
                <div className="h-4 w-1/4 bg-gray-300 rounded"></div>

                {/* Rating */}
                <div className="h-4 w-1/3 bg-gray-300 rounded"></div>

                {/* Description */}
                <div className="h-4 w-full bg-gray-300 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-300 rounded"></div>

              </div>

              {/* RIGHT SIDE IMAGE */}
              <div className="relative">
                <div className="w-[170px] h-[158px] bg-gray-300 rounded-xl"></div>

                {/* ADD Button Placeholder */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-8 w-20 bg-gray-300 rounded-lg"></div>
              </div>

            </div>

            <hr className="mb-6 mt-4" />

          </div>
        ))}

      </div>
    </>
  );
}
