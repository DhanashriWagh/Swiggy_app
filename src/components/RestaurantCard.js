import { CDN_URL } from "../utils/constant";

const RestroCard = ({ resData }) => {
  const { cloudinaryImageId, name, avgRating, cuisines, costForTwo, sla } = resData?.info;

  return (
    <div className="restro-card">
      <div className="restro-img-container">
        <img
          className="restro-img"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
        />
      </div>
      <div className="card-container">
        <div className="restro-name">
          <h3>{name}</h3>
          {avgRating ? (
            <div className="restro-rating">
              <span className="badge">{avgRating}</span>
            </div>
          ) : null}
        </div>
        <p>{cuisines?.join(", ")}</p>
        <div className="restro-cost">
          <h4>{costForTwo}</h4>
          <div className="restro-del-time">
            <span>{sla?.deliveryTime} Minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
};
// Higher order component
//input restro card output is restro card veg
export const withLabel = (RestroCard) => {
    return (props) => {
       return(
        <div>
            <label className="absolute bg-black text-white w-12 text-center">Veg</label>
            <RestroCard {...props}/>
        </div>
       )
    }
}

export default RestroCard;
