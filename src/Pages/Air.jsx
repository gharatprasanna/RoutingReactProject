import React from "react";
import "./Land.css";


function Air() {
  const Data = [
    { id: 1, image: "/images/1.png", name: "Ocean Freight", para: "Esteem spirit temper too say adieus who direct esteem." },
    { id: 2, image: "/images/2.png", name: "Land Transport", para: "Esteem spirit temper too say adieus who direct esteem." },
    { id: 3, image: "/images/3.png", name: "Air Freight", para: "Esteem spirit temper too say adieus who direct esteem." },
    { id: 3, image: "/images/4.png", name: "Air Freight", para: "Esteem spirit temper too say adieus who direct esteem." },
    { id: 3, image: "/images/5.png", name: "Air Freight", para: "Esteem spirit temper too say adieus who direct esteem." },
    { id: 3, image: "/images/6.png", name: "Air Freight", para: "Esteem spirit temper too say adieus who direct esteem." },
  ];

  return (
    <>
      <section>
        <div className="row pt-lg-5 p-lg-5">
          {Data.map((item) => (
            <div key={item.id} className=" col-12 col-sm-12 col-md-4 p-lg-3 Land">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.para}</p>
            </div>
          ))}
        </div>

       
      </section>
       
        
    </>
  );
}

export default Air;
