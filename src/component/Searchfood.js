import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Restinfo from "./Restinfo";

export default function Searchfood() {

  const { id } = useParams();

  const [searchText, setSearchText] = useState("");
  const [allItems, setAllItems] = useState([]);

  useEffect(() => {

    async function fetchMenu() {
      try {

        const menuApi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;

        const proxyUrl =
          "https://cold-sunset-1674.amiteshjais9198.workers.dev/?url=" +
          encodeURIComponent(menuApi);

        const response = await fetch(proxyUrl);

        if (!response.ok) {
          console.log("Status:", response.status);
          return;
        }

        const text = await response.text();

        if (!text) {
          console.log("Empty response");
          return;
        }

        const data = JSON.parse(text);

        // 🔥 Find REGULAR section safely
        const cards = data?.data?.cards || [];

const grouped = cards.find((c) => c?.groupedCard);

const sections =
grouped?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

        let items = [];

        sections.forEach((section) => {

          const card = section?.card?.card;

          // Direct itemCards
          if (Array.isArray(card?.itemCards)) {
            items.push(...card.itemCards);
          }

          // Nested categories
          if (Array.isArray(card?.categories)) {
            card.categories.forEach((cat) => {
              if (Array.isArray(cat?.itemCards)) {
                items.push(...cat.itemCards);
              }
            });
          }

        });

        // 🔥 Remove duplicate dishes by id
        const uniqueItems = [
          ...new Map(
            items.map((item) => [item?.card?.info?.id, item])
          ).values()
        ];

        setAllItems(uniqueItems);

      } catch (err) {
        console.error("Fetch error:", err);
      }
    }

    if (id) {
      fetchMenu();
    }

  }, [id]);

  // 🔎 Search Logic
  const filteredItems =
    searchText.length >= 2
      ? allItems.filter((item) =>
          item?.card?.info?.name
            ?.toLowerCase()
            .includes(searchText.toLowerCase())
        )
      : [];

  return (
    <div className="w-[70%] mx-auto mt-45 mb-10">

      {/* Search Input */}
      <input
        className="w-full pl-4 py-2 text-xl border-2 rounded-xl"
        placeholder="Search dishes..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {/* Results */}
      <div className="mt-8">

        {
          filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <Restinfo
                key={item?.card?.info?.id + "-" + index}
                nope={item?.card?.info}
              />
            ))
          ) : searchText.length >= 2 ? (
            <p className="text-center text-gray-500 mt-6">
              No dishes found
            </p>
          ) : null
        }

      </div>

    </div>
  );
}
