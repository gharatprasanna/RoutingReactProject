function Footer(){
    const Data=[
        {id:1,name:"Air Transportation"},
        {id:2,name:"Ocean Freight"},
        {id:3,name:"Ocean Cargo"},
        {id:4,name:"Logistics"},
        {id:5,name:"Warehouse Moving"}
    ]
    const Data1=[
        {id:1,name:"About"},
        {id:2,name:"News"},
        {id:3,name:"Testimonials"},
        {id:4,name:"Why Us?"},
       
    ]
    const Data2=[
           {id:1,name:"Chemicals"},
        {id:2,name:"Automotive"},
        {id:3,name:"Consumer Goods"},
        {id:4,name:"Life Science"},
        {id:5,name:"Foreign Trade"},
        

    ]
    return(
        <>
        <section>
               
        <div className="row">
                <div className="col-sm-12 col-lg-3 col-md-3">
                    <h2>Services</h2>
              {
                    
                    Data.map((item)=>(
                        <ul key={item.id}>

                        <li>{item.name}</li> 
                           

                        </ul>

                    ))
                }

            </div>

         
             <div className="col-sm-12 col-lg-3 col-md-3">
                <h2>Company</h2>
              {
                    
                    Data1.map((item)=>(
                        <ul key={item.id}>

                        <li>{item.name}</li> 
                           

                        </ul>

                    ))
                }

            </div>


                <div className="col-sm-12 col-lg-3 col-md-3">
                    <h2>Industries</h2>
              {
                    
                    Data2.map((item)=>(
                        <ul key={item.id}>

                        <li>{item.name}</li> 
                           

                        </ul>

                    ))
                }

            </div>


        <div className="col-sm-12 col-lg-3 col-md-3">
          
           
    <div className="input-group">
  <input type="text" className="form-control" placeholder="Enter Your mail" />
  <div className="input-group-append">
    <button className="btn btn-outline-danger" type="button">Subscribe</button>
   
   
  </div>
    <p>Esteem spirit temper too say adieus who direct esteem esteems luckily.</p>
</div>

        </div>




        </div>
        </section>
        </>
    )
}
export default Footer;