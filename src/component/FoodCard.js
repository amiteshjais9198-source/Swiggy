export default function FoodCard({ fooddata }) {
  return (
    <a href={fooddata.action.link} className="flex-shrink-0">
      <img
        className="w-36 h-45 object-cover "
        src={"https://media-assets.swiggy.com/swiggy/image/upload/" + fooddata?.imageId}
      />
    </a>
  );
}
