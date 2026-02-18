  export default function DineCard({Restdata}){


    return(
       <div >
        <a target="_blank" href={Restdata.cta.link}>
        <div className="relative">
            <img className="w-[326.67px] h-[189px] object-cover " src={"https://media-assets.swiggy.com/swiggy/image/upload/"+Restdata?.info?.mediaFiles?.[0].url}></img>
            <p className="absolute bottom-2 left-3 text-[20px]  max-w-[77%] truncate text-[20px] font-bold text-white z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">{Restdata?.info?.name}</p>
          <div className="absolute bottom-2 right-3 z-10  gap-[2px] bg-[#1DB954] text-white text-[14px] font-bold px-[6px] py-[2px] rounded-full shadow-md">
  ★ {Restdata?.info?.rating?.value}
</div>

               <div className="absolute bottom-0 left-0 w-full h-[50px] bg-gradient-to-t from-black/85 via-black/40 to-transparent rounded-b-lg pointer-events-none"></div>
        </div>
        </a>

        
       </div>
    )
  }