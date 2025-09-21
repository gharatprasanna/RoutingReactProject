import React from "react";
import "./Live.css"
function Transportation(){
 const Data=[
    {id:1, image:"/images/airplane.png",name:"Transportation",para:"Esteem spirit temper too say adieus who direct esteem. It look estee luckily or picture placing drawing."},
    {id:2, image:"/images/live.png",name:"Live Monitoring",para:"Esteem spirit temper too say adieus who direct esteem. It look estee luckily or picture placing drawing."},
    {id:3,image:"/images/world.png",name:"Worldwide Service",para:"Esteem spirit temper too say adieus who direct esteem. It look estee luckily or picture placing drawing."},
 ]



    return(
        <>
        <section>
            <div className="row pt-5 p-5">{
                Data.map((item)=>(
                <div key={item.id} className="col-sm-12 col-md-4 col-md-4 ">
                    <img src={`${item.image}`} alt=""/> 
                    <h3 className="Live">{item.name}</h3>
                    <p className="direct">{item.para}</p>
                </div>


            ) )              
                }
                
            </div>
        </section>
        
        
        
        
        </>
    )
}
export default Transportation;