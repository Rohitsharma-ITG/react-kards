import React from 'react'



import Slider from 'react-slick'; // Import Slider from react-slick

// Import slick carousel styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

  














function Sliderr() {

    const settings = {
        dots: true, 
        infinite: true, 
        speed: 500, 
        slidesToShow: 3, 
        slidesToScroll: 3, 
        arrows:false,
        responsive: [
            {
              breakpoint: 990,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 2, 
              }
            },
            {
              breakpoint: 700,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1, 
              }
            }
          ]
      };

  return (
    <>
     <section className="slider-bg">
    <div className="slider-wrapper">
    <div className="resume-richtext" id='Services'>
         <h5>Services</h5>
         <h2>What Can I Do For You?</h2>
         <p>Lorem ipsum Do commodo in proident enim in dolor cupidatat adipisicing dolore officia nisi aliqua incididunt Ut veniam lorem ipsum Consectetur ut in in eu do.</p>
       </div>
     <div className="slider-container">
     <div className="slider_main">
     <Slider {...settings}>
        <div className="slides">
            <div className="slide_icon">
            <i class="fa-solid fa-earth-americas"></i>
            </div>
            <h3>Webdesign</h3>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
            </p>
        </div>
        <div className="slides">
            <div className="slide_icon">
            <i class="fa-solid fa-window-maximize"></i>
            </div>
            <h3>Web Development</h3>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
            </p>
        </div>
        <div className="slides">
            <div className="slide_icon">
            <i class="fa-solid fa-brush"></i>
            </div>
            <h3>Branding</h3>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
            </p>
        </div>
        <div className="slides">
            <div className="slide_icon">
            <i class="fa-solid fa-toggle-on"></i>
            </div>
            <h3>UI/UX Design</h3>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
            </p>
        </div>
        <div className="slides">
            <div className="slide_icon">
            <i class="fa-solid fa-image"></i>
            </div>
            <h3>Graphics Design</h3>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
            </p>
        </div>
        <div className="slides">
            <div className="slide_icon">
            <i class="fa-solid fa-comments-dollar"></i>
            </div>
            <h3>Consultancy</h3>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
            </p>
        </div>
        </Slider>
       </div>
     </div>
    </div>
     </section>

    </>
  )
}

export default Sliderr