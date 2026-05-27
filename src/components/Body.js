import RestroCard, {withLabel} from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const RestroCardVeg = withLabel(RestroCard);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("https://namastedev.com/api/v1/listRestaurants");
      const json = await response.json();
      console.log("✅ Restaurant API JSON:", json);

      // ✅ Find the card that actually contains restaurants
      const cards = json?.data?.data?.cards || [];
      const restaurantCard = cards.find(
        (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
      );
        console.log(listOfRestaurants);
      const restaurants =
        restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

      console.log("✅ Extracted restaurants:", restaurants);

      setListOfRestaurants(restaurants);
      setFilteredRestaurants(restaurants);
    } catch (error) {
      console.error("❌ Error fetching restaurants:", error);
    }
  };
  const onlineStatus = useOnlineStatus();
  if(onlineStatus === false) {
    return <h1>OOPS! Looks like you're offline!! Please check your Internet Connection..</h1>
  }
  // 🔍 Search filter
  const handleSearch = () => {
    const filtered = listOfRestaurants.filter((res) =>
      res.info?.name?.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredRestaurants(filtered);
  };

  // ⭐ Top Rated filter
  const handleTopRated = () => {
    const filtered = listOfRestaurants.filter(
      (res) => parseFloat(res.info?.avgRating) > 4
    );
    setFilteredRestaurants(filtered);
  };

  // 🔄 Reset
  const handleReset = () => {
    setFilteredRestaurants(listOfRestaurants);
    setSearchText("");
  };

  if (listOfRestaurants.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="restro-body-container">
      {/* 🔍 Search + Filter */}
      <div className="filter_container">
        <div className="search">
          <input
            type="text"
            className="search-box"
            placeholder="Search Restaurants..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
          <button className="show-all-btn" onClick={handleReset}>
            Show All
          </button>
        </div>

        <div className="filter">
          <button className="filter_btn" onClick={handleTopRated}>
            Top Rated Restaurants
          </button>
        </div>
      </div>

      {/* 🍽️ Restaurant Cards */}
      <div className="restro-container">
        {filteredRestaurants.length > 0 ? (
          filteredRestaurants.map((restaurant) => (
            <Link
              key={restaurant.info.id}
              to={`/restaurants/${restaurant.info.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
            { 
              restaurant.info.veg ? <RestroCardVeg resData={restaurant}/> : <RestroCard resData={restaurant} />
            }
            </Link>
          ))
        ) : (
          <h3>No restaurants found!</h3>
        )}
      </div>
    </div>
  );
};

export default Body;
