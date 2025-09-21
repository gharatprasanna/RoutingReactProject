import React from "react";
import "./Land.css";


function Land() {
  const Data = [
    { id: 1, image: "/images/1.png", name: "Ocean Freight", para: "Esteem spirit temper too say adieus who direct esteem." },
    { id: 2, image: "/images/2.png", name: "Land Transport", para: "Esteem spirit temper too say adieus who direct esteem." },
    { id: 3, image: "/images/3.png", name: "Air Freight", para: "Esteem spirit temper too say adieus who direct esteem." },
  ];

  return (
    <>
      <section >
        <div className="row pt-lg-5 p-lg-5 land w-100">
          {Data.map((item) => (
            <div key={item.id} className="col-sm-12 col-md-4 p-lg-4 Land">
              <img src={item.image} alt={item.name} className="img-fluid" />
              <h3>{item.name}</h3>
              <p>{item.para}</p>
            </div>
          ))}
        </div>

       
      </section>
       
        
    </>
  );
}

export default Land;
