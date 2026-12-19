import OfferComponent from "./OfferComponent";

export default function OfferCarousal() {
  
  const Offers = [{
    category : "Bus",
    title : "Save up to Rs 300 on bus tickets",
    validity : "Valid till 31 Oct",
    code : "BUS300",
    imageUrl : "https://st.redbus.in/Images/INDOFFER/Sampleimages/sampleimage1.png"
  }]; 
  
  return (
    <>
        <div>
          {Offers.map((data)=>(<OfferComponent OfferData={data}/>))}
        </div>
    </>
  );
}
