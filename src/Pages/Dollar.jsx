import React from "react";
import './Card.css'
 const Data=[
    {
        id:1, images:"/images/quote.svg",para: "Donec imperdiet congue orci consequat mattis. Donec rutrum porttitor sollicitudin.Pellentesque id dolor tempor sapien feugiat ultrices.", image:"/images/testmonial (1).png",name:"Robert Thomson",own:"Business Owner"
    }
   
   
 ]
 

const Card=({images,para,image,name,own})=>{

    return(
        <>
        <section className="container-fluid">
             <div className="limit">
                 <div className="card">
          
           <img src={images}  className="img-fluid quote"  alt="" />
            <p>{para}</p>
            <img src={image}  className="Donec img-fluid"  alt="" />
            <h4>{name}</h4>
            <h6>{own}</h6>
          
        </div>

             </div>
        </section>
      
        
        
        </>
    )
}

const Dollar=()=>{
    return(
        <>
        <div className="">
            {
                Data.map((item)=>( 
                    <Card key={item.id}
                    images={item.images}
                    para={item.para}
                    image={item.image}
                    name={item.name}
                    own={item.own}
                  
                 
                    />
                ))
            }

        </div>

        
        </>
    )
    
}
export default Dollar;