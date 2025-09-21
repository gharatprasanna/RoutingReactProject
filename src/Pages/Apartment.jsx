import "./Apartment.css"
function Apartment(){
    return(
        <>
        <section>
            <div className="row Apartment">
                <div className=" col-12 col-md-6 col-lg-6 ">
                
                 <img src="/images/about.png" className="img-fluid Worker" alt="" />
                </div>
                <div className=" col-12 col-md-6 col-lg-6">
                 <h3>Why Choose Us?</h3>
                 <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt.</p>
                 <p>Apartments frequently or motionless.</p>
                 <p>Duis aute irure dolor in reprehenderit in voluptate.</p>
                 <p>Voluptatem quia voluptas sit aspernatur</p>
                 <button type="button" className="Get">About us</button>
                </div>
            </div>
        </section>
        </>
    )
}
export default Apartment;