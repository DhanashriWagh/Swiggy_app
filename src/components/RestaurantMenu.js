import { useParams } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import Shimmer from "./Shimmer";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import { useState } from "react";
import { CDN_URL } from "../utils/constant";
import {addItem} from "../utils/cartSlice"
import { useDispatch } from "react-redux";
const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);
  const[activeAcc, setActiveAcc] = useState(null);
  const dispatch = useDispatch();


  if (resInfo === null) return <Shimmer />;

  // ✅ Safely extract restaurant info
  const restaurantInfo = resInfo?.cards?.find(
    (c) => c?.card?.card?.info
  )?.card?.card?.info;

  // ✅ Extract menu categories
  const categories =
    resInfo?.cards
      ?.find((c) => c.groupedCard)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards
      ?.filter(
        (c) =>
          c?.card?.card?.["@type"] ===
          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
      );

  const name = restaurantInfo?.name || "Unknown Restaurant";
  const area = restaurantInfo?.areaName;
  const rating = restaurantInfo?.avgRating;
  const locality = restaurantInfo?.locality;
  const costForTwo = restaurantInfo?.costForTwoMessage;
  const cuisines = restaurantInfo?.cuisines?.join(", ");
  
  const handleToggle = (index) => {
    setActiveAcc(activeAcc === index ? null : index);
  }
  const handleAddItem = (item) => {
    dispatch(addItem(item));
  }
  return (
    <div className="menu max-w-3xl mx-auto my-8 p-6 bg-white">
      <h1 className="text-2xl font-bold mb-6">{name}</h1>
      <div className="border rounded-lg p-5 mb-8 shadow-lg shadow-gray-400/50">
        <h2 className="flex my-2 font-bold float-left to-red-500 m-0 items-center w-full"><FaStar className="text-green-800"/><b className="mx-2">{rating} ({ restaurantInfo?.totalRatingsString}) - {costForTwo}</b></h2>
        <p className="font-bold text-sm mb-2">Outlet <span className="text-gray-500">{locality}</span></p>
        <p className="font-bold text-sm">{restaurantInfo?.sla?.slaString}</p>
      </div>

   {/* ✅ Render all categories */}
   {/* Accordion Categories */}
    <div className="accordion">
       {categories?.map((category, index) => (
        <div className="accordion-item">
          <button key={index} className="accordion-title" onClick={() => handleToggle(index)}>{category?.card?.card?.title}
          <span className="accordian-arrow-btn"><FaChevronDown /></span>
          </button>
          {activeAcc === index && (
            <div className="accordion-content">{category?.card?.card?.itemCards?.map((item) => {
            const itemInfo = item?.card?.info;
            return(
                <div className="grid grid-cols-2 border-b-2 p-2">
                    <div>
                        <h2 className="font-semi-bold text-lg"><b>{itemInfo.name}</b></h2>
                        <p className="!text-left font-semibold !text-black">₹{itemInfo.price / 100}</p>
                        <p className="!text-left my-2">{itemInfo.description}</p>
                    </div>
                    <div className="flex justify-end items-center">
                        <button className="bg-green-600 text-white rounded-md w-20 h-10 font-bold" onClick={()=>handleAddItem(item)}>Add</button>
                    </div>
                </div>
            )
          })}</div>
          )
           }
        </div>
       ))}
    </div>
    </div>
  );
};

export default RestaurantMenu;
