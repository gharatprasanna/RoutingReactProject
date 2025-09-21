import React from "react";
import "./Client.css"
const Data=[
    {id:1, no:"42 +",name:"Countries Covered"},
    {id:2, no:"97 +",name:"Business Success"},
    {id:3, no:"2342",name:"Happy Client"},
    {id:4, no:"3245",name:"Business Done"}
]

function Countries(){
    return(
        <>
        <section>
            <div className="container-fluid  ">
                <div className="row client">
                {
                    Data.map((item)=>(
                        <div key={item.id} className=" col-sm-12 col-md-3 col-lg-3 d-md-flex justify-content-center align-items-center py-3 flex-column">
                            <h2 className="no">{item.no}</h2>
                            <p>{item.name}</p>

                        </div>

                    ))
                }
           </div>
                
            </div>
         
        </section>
        </>
    )
}
export default Countries;