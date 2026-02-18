export default function Shimmer() {

  return (
    <div className="flex flex-wrap w-[85%] container mx-auto justify-center mt-15 gap-5">
      
      {Array(12).fill("").map((_, index) => (
        <div key={index} className="w-[273px] animate-pulse" >

          {/* Image Skeleton */}
          <div className="w-full h-[181.4px] bg-gray-300 rounded-xl mt-3"></div>

          <div className="w-[95%] mx-auto mt-3 space-y-3">

            {/* Restaurant Name */}
            <div className="h-5 bg-gray-300 rounded w-3/4"></div>

            {/* Rating + Time */}
            <div className="flex gap-3">
              <div className="h-4 w-10 bg-gray-300 rounded"></div>
              <div className="h-4 w-16 bg-gray-300 rounded"></div>
            </div>

            {/* Cuisines */}
            <div className="h-4 bg-gray-300 rounded w-full"></div>

            {/* Locality */}
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>

          </div>
        </div>
      ))}

    </div>
  );
}
