import React from 'react'
import pic1 from "../assets/pic1.avif"
import pic2 from "../assets/pic2.avif"
import pic3 from "../assets/pic3.avif"
const Ethos = () => {
  return (
    <div>
      <h1 className='ethos'>Our Ethos</h1>
      <div className="row g-4 justify-content-center">
  <div className="col-lg-4 col-md-6 col-sm-12 col4">
    <div className="card1 h-100">
      <img src={pic1} className="d-block2 img-fluid" alt="pic" />
      <div className="card-body">
        <h5 className="card-title">Assured Quality</h5>
        <p className="card-text">To deliver top quality products is Milky Mist’s utmost priority. At every stage of the production process, strict monitoring and quality control are ensured by a advanced machinery and operational efficiency.</p>
      </div>
    </div>
  </div>
  <div className="col-lg-4 col-md-6 col-sm-12 col5">
    <div className="card1 h-100">
      <img src={pic2} className="d-block2 img-fluid" alt="pic" />
      <div className="card-body">
        <h5 className="card-title">Capitalising Community</h5>
        <p className="card-text">Milky Mist has developed a structured milk procurement system that ensures a steady supply of high-quality raw milk. Our manufacturing facility in Perundurai, Erode District, Tamil Nadu, benefits from strong ties with the region’s dairy farming community, supporting consistent and efficient sourcing practices.</p>
      </div>
    </div>
  </div>
  <div className="col-lg-4 col-md-6 col-sm-12 col6">
    <div className="card1 h-100">
      <img src={pic3} className="d-block2 img-fluid" alt="pic" />
      <div className="card-body">
        <h5 className="card-title">Green Energy</h5>
        <p className="card-text">The best gift we can give the future generations is the green earth. We generate renewable energy - 24 MW from solar plants and 2 MW from wind plant situated in Tamil Nadu</p>
      </div>
    </div>
  </div>
</div></div>
  )
}

export default Ethos