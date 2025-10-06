import React from 'react'
 
 const Work = ({heading,first_heading,second_heading,third_heading,right_one,right_second,right_third})=> {
    // console.log(heading)
  return(
    <div className="workExperience-bar">
    <h2>{heading}</h2>
    <div className="ubdate_wrapper">
       <div className="ubdate_bar">
           <div className="ubdate_date">
               <h3>{first_heading}</h3>
               <p>July 2015 - Present</p>
               <div className="icon_absolute">
               {
                 heading == 'Work Experience' ?
                 <i class="fa-solid fa-graduation-cap icon"></i>:
                 <i class="fa-solid fa-briefcase icon"></i>
               }
               </div>
           </div>
           <div className='ubdate_content'>
              <h4>  {right_one}</h4>
              <p>Lorem ipsum Occaecat do esse ex et dolor culpa nisi ex in magna consectetur nisi cupidatat laboris esse eiusmod deserunt aute do quis velit esse sed Ut proident cupidatat nulla esse cillum laborum occaecat nostrud sit dolor incididunt amet est occaecat nisi.</p>
           </div>
       </div>
       <div className="ubdate_bar">
           <div className="ubdate_date">
               <h3>{second_heading}</h3>
               <p>July 2015 - Present</p>
               <div className="icon_absolute">
               {
                 heading == 'Work Experience' ?
                 <i class="fa-solid fa-graduation-cap icon"></i>:
                 <i class="fa-solid fa-briefcase icon"></i>
               }
               </div>
           </div>
           <div className='ubdate_content'>
              <h4>  {right_second}</h4>
              <p>Lorem ipsum Occaecat do esse ex et dolor culpa nisi ex in magna consectetur nisi cupidatat laboris esse eiusmod deserunt aute do quis velit esse sed Ut proident cupidatat nulla esse cillum laborum occaecat nostrud sit dolor incididunt amet est occaecat nisi incididunt.</p>
           </div>
       </div>
       <div className="ubdate_bar">
           <div className="ubdate_date">
               <h3>{third_heading}</h3>
               <p>July 2015 - Present</p>
               <div className="icon_absolute">
               {
                 heading == 'Work Experience' ?
                 <i class="fa-solid fa-graduation-cap icon"></i>:
                 <i class="fa-solid fa-briefcase icon"></i>
               }
               </div>
           </div>
           <div className='ubdate_content lastcontant'>
              <h4>  {right_third}</h4>
              <p>Lorem ipsum Occaecat do esse ex et dolor culpa nisi ex in magna consectetur nisi cupidatat laboris esse eiusmod deserunt aute do quis velit esse sed Ut proident cupidatat nulla esse cillum laborum occaecat nostrud sit dolor incididunt amet est occaecat nisi incididunt.</p>
           </div>
       </div>
    </div>
  </div>
  )
}
function ResumeUbdate() {
  return (
    <>
    <div className="resume-bg">
    <section className='resumeContainer'>
       <div className="resume-richtext" id='resume'>
         <h5>Resume</h5>
         <h2>More of my credentials.</h2>
         <p>Lorem ipsum Do commodo in proident enim in dolor cupidatat adipisicing dolore officia nisi aliqua incididunt Ut veniam lorem ipsum Consectetur ut in in eu do.</p>
       </div>
       <Work heading='Work Experience' first_heading='UI Designer' second_heading='Front-end Developer' third_heading='Web Designer' right_one='Awesome Studio' right_second='Super Cool Agency' right_third='Great Designs Studio' />
       <Work heading='Education' first_heading='Master Degree' second_heading='Bachelor Degree' third_heading='Bachelor Degree' right_one='University of Life' right_second='State Design University' right_third='Design College' />
       



      </section>
  
  
    </div>
    </>
  )
}

export default ResumeUbdate