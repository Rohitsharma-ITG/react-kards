import React from 'react'

function Portfolio() {
  return (
    <>
    <section className="portfoilo_wrap">
    <div className="resume-richtext" id='portfolio'>
         <h5>Portfolio</h5>
         <h2>Check Out Some of My Works.</h2>
         <p>Lorem ipsum Do commodo in proident enim in dolor cupidatat adipisicing dolore officia nisi aliqua incididunt Ut veniam lorem ipsum Consectetur ut in in eu do.</p>
       </div>
       <div className="portfolio_inner">
        <div className="portfolio_half">
            <div className="longimgdiv">
                <div className="portfolio_img_div">
                    <img src="../src/assets/portfolio-one.png" alt="PORTFOLIO IMAGE" />
                    <div className="portfolio-title">
		     					       <h3>Liberty</h3>	     					    
		     					    	 <p>Graphic Design </p>
                    </div>
                </div>
            </div>
            <div className="shortimgdiv">
                <div className="portfolio_img_div">
                    <img src="../src/assets/portfolio_two.png" alt="PORTFOLIO IMAGE" />
                    <div className="portfolio-title">
		     					       <h3>Beetle</h3>	     					    
		     					    	 <p>Branding </p>
                    </div>
                </div>
            </div>
            <div className="shortimgdiv">
                <div className="portfolio_img_div">
                    <img src="../src/assets/portfolio_three.png" alt="PORTFOLIO IMAGE" />
                    <div className="portfolio-title">
		     					       <h3>Salad</h3>	     					    
		     					    	 <p>Branding </p>
                    </div>
                </div>
            </div>
        </div>
        <div className="portfolio_half">
            <div className="shortimgdiv">
                <div className="portfolio_img_div">
                    <img src="../src/assets/portfolio_four.png" alt="PORTFOLIO IMAGE" />
                    <div className="portfolio-title">
		     					       <h3>Shutterbug</h3>	     					    
		     					    	 <p>Web Design</p>
                    </div>
                </div>
            </div>
            <div className="shortimgdiv">
                <div className="portfolio_img_div">
                    <img src="../src/assets/portfolio_five.png" alt="PORTFOLIO IMAGE" />
                    <div className="portfolio-title">
		     					       <h3>Clouds</h3>	     					    
		     					    	 <p>
                                          Web Design</p>
                    </div>
                </div>
            </div>
            <div className="longimgdiv">
                <div className="portfolio_img_div">
                    <img src="../src/assets/portfolio_six.png" alt="PORTFOLIO IMAGE" />
                    <div className="portfolio-title">
		     					       <h3>Lighthouse</h3>	     					    
		     					    	 <p>Web Development</p>
                    </div>
                </div>
            </div>
        </div>
       </div>
    </section>
    </>
  )
}

export default Portfolio