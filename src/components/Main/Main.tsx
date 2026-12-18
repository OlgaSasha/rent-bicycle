
import "./Main.css";
import  Gallery from "./Gallery/Gallery";
import RentPanel from "./RentPanel/RentPanel";


function Main (){
  return (
   <>
     <div className= "container">
       <div className= "order_box">
         <RentPanel />
         <Gallery />
       </div>
     </div>




   </>
  )
}

export default Main;