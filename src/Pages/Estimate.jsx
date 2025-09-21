import "./Free.css";

function Estimate() {
  return (
    <>
      <section>
        <div className="Free row d-md-flex d-lg-flex p-4">
          <div className="col-md-6">
            <h2 className="text-white">Get free Estimate</h2>
            <p className="text-white">
              Esteem spirit temper too say adieus who direct esteem. It look estee
              luckily or picture placing.
            </p>
            <div>
              <button type="button" className="call">+10 672 457 356</button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="d-md-flex gap-2 mb-2">
              <input type="text" className="form-control me-2 name " placeholder="Your Name" />
              <input type="email" className="form-control name" placeholder="Email" />
            </div>

            <div className="d-md-flex gap-2 mb-2">
              <select className="form-control me-2">
                <option>Product Type</option>
                <option value="1">Small</option>
                <option value="2">Standard</option>
                <option value="3">High</option>
              </select>
              <select className="form-control">
                <option>Product Size</option>
                <option value="1">M</option>
                <option value="2">L</option>
                <option value="3">XL</option>
              </select>
            </div>

            <div className="d-md-flex gap-2 mb-2">
              <select className="form-control me-2">
                <option>City of Departure</option>
                <option value="1">Departure</option>
                <option value="2">Departure</option>
                <option value="3">Departure</option>
              </select>
              <select className="form-control">
                <option>Delivery City</option>
                <option value="1">Delivery</option>
                <option value="2">Delivery</option>
                <option value="3">Delivery</option>
              </select>
            </div>

            <div className="mb-2">
              <textarea className="form-control" placeholder="Message"></textarea>
            </div>

            <div>
              <button className="Sendbtn ">Send Estimate</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Estimate;
