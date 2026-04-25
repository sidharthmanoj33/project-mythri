import React from 'react'
import { Link } from 'react-router-dom'
function Footer() {
  return (
    <div  className='container-fluid' style={{backgroundColor:'#23395d'}}>
    <div className='row  text-light'>
      <div  className='col-md-6 col-lg-3 col-sm-12 mt-5'>
        <p className='mt-4'>Pastelón is a classic Puerto Rican dish made with layers of thinly-sliced plantains, ground beef, and cheese. It's a great casserole to make for a potluck</p>
        <p>code is licensed by luminar</p>
        <p>currently v5.3.2</p>
      </div>
      <div className='col-md-6 col-lg-3 col-sm-12 mt-5'>
          <h5>Links</h5>
        <div className='mt-4'>
        <Link to={'/'} className='text-decoration-none'>Home</Link><br />
        <Link to={'/Auth'} className='text-decoration-none'>Login</Link><br />
        <Link to={'/Auth'} className='text-decoration-none'>Register</Link></div>
      </div>
      <div className='col-md-6 col-lg-3 col-sm-12 mt-5'>
        <h5>Guides</h5>
        <div className='mt-4 text-white'>
          <a href=" " className='text-decoration-none  text-white'> React</a><br />
          <a href=" " className='text-decoration-none'> React Bootstrap</a><br />
          <a href=" " className='text-decoration-none'> React Router</a>
        </div>
      </div>
      <div className='col-md-6 col-lg-3 col-sm-12 mt-5'>
        <h5>Contact Us</h5>
        <div className='mt-4'>
          <input type="text"  placeholder='enter email'/> <button className='rounded bg-warning ms-2' style={{width:'40px'}}><i class="fa-solid fa-arrow-right"></i></button>
        </div>
        <div className='d-flex mt-4' style={{gap:'10px'}}>
          <a href="" className='text-white'><i class="fa-brands fa-facebook"></i></a>
          <a href=""><i class="fa-brands fa-twitter"></i></a>
          <a href=""><i class="fa-brands fa-github"></i></a>
          <a href=""><i class="fa-brands fa-linkedin"></i></a>
          <a href=""><i class="fa-brands fa-instagram"></i></a>
          <a href=""><i class="fa-solid fa-phone"></i></a>
        </div>

      </div>

    </div>
    <center>
      <h1 style={{fontSize:'1rem'}}>Copyright@september2024Batch,ProjectFair,Built with react</h1>
    </center>

  </div>
  
  )
}

export default Footer