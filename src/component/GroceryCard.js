export default function GroceryCard({ grocery }) {
  return (
    <div className=" w-36 flex flex-col items-center"  >
    <a href={grocery.action.link}  >
      <img className="w-36 h-45 object-cover  " src={ "https://media-assets.swiggy.com/swiggy/image/upload/" +grocery?.imageId} />
    </a>
    <h1 className="mt-2 text-[20px] text-center text-black font-medium">{grocery?.action?.text} </h1>
    </div>
  );
}
