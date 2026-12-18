import "./Gallery.css";
import bicycle1 from "../../../assets/bicycle1 .jpg";
import bicycle2  from "../../../assets/bicycle2.jpg";
import bicycle3  from "../../../assets/bicycle3.jpg";
import bicycle4 from "../../../assets/bicycle4.jpg";
import bicycle5 from "../../../assets/bicycle5.jpg";
import bicycle6  from "../../../assets/bicycle6.jpg";


const bikes = [bicycle1, bicycle2, bicycle3, bicycle4, bicycle5, bicycle6];

function Gallery() {
  return (
    <div className="rent_model">
      <div className="rent_catalog">
        {bikes.map((src, index) => (
          <img key={index} src={src} alt={`Велосипед ${index + 1}`} />
        ))}
      </div>

    </div>
  )
}
export default Gallery;