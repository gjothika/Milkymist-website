import React from 'react'
import ice from "../assets/ice.avif"
import ice1 from "../assets/ice1.avif"
import ice2 from "../assets/ice2.avif"
import ice3 from "../assets/ice3.avif"
import ice4 from "../assets/ice4.avif"
import ice5 from "../assets/ice5.avif"
const Products = () => {
  return (
    <div><div className="row g-4 justify-content-center">
  <h1 className='update'>Latest Updates</h1>
  <div className="col-lg-4 col-md-6 col-sm-12 col1">
    <div className="card1 h-100">
      <img src={ice} className="d-block1 w-100 img-fluid" />
      <div className="card-footer">
        <button className="butto">New Launch</button>
      </div>
      <div className="card-body">
        <h5 className="card-title">Ice cream</h5>
        <p className="card-text">SugarFree Ice.png New Launch Ice cream Scoop into Happiness! Our latest Ice Cream creations are here to delight your taste buds – A frosty adventure awaits!</p>
      </div>
    </div>
  </div>
  <div className="col-lg-4 col-md-6 col-sm-12 col2">
    <div className="card1 h-100">
      <img src={ice1} className="d-block1 w-100 img-fluid" />
      <div className="card-footer">
        <button className="butto">New Launch</button>
      </div>
      <div className="card-body">
        <h5 className="card-title">Milk Shakes (Coffee, Butterscotch)</h5>
        <p className="card-text">Introducing our Coffee and Butterscotch milkshake variants—the ultimate pick-me-up for your day! Guaranteed to keep you refreshed all day, indulge in pure delight with every sip.</p>
      </div>
    </div>
  </div>
  <div className="col-lg-4 col-md-6 col-sm-12 col3">
    <div className="card1 h-100">
      <img src={ice2} className="d-block1 w-100 img-fluid" />
      <div className="card-footer">
        <button className="butto">New Launch</button>
      </div>
      <div className="card-body">
        <h5 className="card-title">Capella Chocolate</h5>
        <p className="card-text">Introducing Capella, our exceptional assortment of chocolate delights. Immerse yourself in the rich velvety goodness that promises to delight your taste buds with every bite.</p>
      </div>
    </div>
  </div>
</div>

<div className="row g-4 justify-content-center">
  <p className='para'></p>
  <div className="col-lg-4 col-md-6 col-sm-12 col1">
    <div className="card1 h-100">
      <img src={ice3} className="d-block1 w-100 img-fluid" />
      <div className="card-footer">
        <button className="butto">New Launch</button>
      </div>
      <div className="card-body">
        <h5 className="card-title">Greek Yogurt Honey & Fig</h5>
        <p className="card-text">Introducing our new Greek yogurt blend: creamy, probiotic-packed, with honey and figs for a sweet, healthy start to your day!</p>
      </div>
    </div>
  </div>
  <div className="col-lg-4 col-md-6 col-sm-12 col2">
    <div className="card1 h-100">
      <img src={ice4} className="d-block1 w-100 img-fluid" />

      <div className="card-footer">
        <button className="butto">New Launch</button>
      </div>
      <div className="card-body">
        <h5 className="card-title">SKYR Yogurt</h5>
        <p className="card-text">Milky Mist has launched Skyr Yogurt in two convenient sizes — 700g and 225g</p>
      </div>
    </div>
  </div>
  <div className="col-lg-4 col-md-6 col-sm-12 col3">
    <div className="card1 h-100">
      <img src={ice5} className="d-block1 w-100 img-fluid" />
      <div className="card-footer">
        <button className="butto">New Launch</button>
      </div>
      <div className="card-body">
        <h5 className="card-title">Greek Yogurt</h5>
        <p className="card-text">Greek Yogurt is now available in three refreshing flavors Blueberry, Mango, and Peach.</p>
      </div>
    </div>
  </div>
</div></div>
  )
}

export default Products