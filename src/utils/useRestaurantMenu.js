import { useEffect, useState } from "react";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    fetchData();
  }, [resId]); // Re-fetch if route changes

  const fetchData = async () => {
    try {
      const data = await fetch(
        `https://namastedev.com/api/v1/listRestaurantMenu/${resId}`
      );

      const json = await data.json(); // ✅ FIXED
      setResInfo(json?.data);
    } catch (err) {
      console.error("❌ Error fetching menu:", err);
    }
  };

  return resInfo;
};

export default useRestaurantMenu;
