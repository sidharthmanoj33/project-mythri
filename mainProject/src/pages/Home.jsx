import React from 'react';
import { Col, Row, Card, Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import img1 from '../assets/lovehands.png';
import img3 from '../assets/Ambedhkarr.png'
import img4 from'../assets/leadermale.jpg'
import img5 from '../assets/leaderfemale.jpg'
function Home() {
  return (
    <Container fluid className="text-light bg-primary min-vh-100">
      {/* Hero Section */}
      <Row className="min-vh-100 d-flex align-items-center justify-content-center text-center">
        <Col lg={6} className="d-flex flex-column align-items-center">
          <h1 style={{ fontFamily: "Roboto, sans-serif", fontSize: '80px' }}>
            JOIN <span className="text-warning">HANDS</span> MAKE A <span className="text-warning">DIFFERENCE</span>
          </h1>
          <p>
            Connect with meaningful volunteer opportunities, contribute to social causes, and be a part of positive change in your community. Start your journey today!
          </p>
          <Link to="/login">
            <Button variant="danger">Get Started</Button>
          </Link>
        </Col>
        <Col lg={6} className="text-center">
          <img className="img-fluid" src={img1} alt="Helping Hands" />
        </Col>
      </Row>

      {/* Why Volunteer Section */}
      <section className="  my-5">
      <Container>
        <Row className="align-items-center">
          {/* Cards Section */}
          <Col lg={7} md={12} className="mb-4">
            <Row className="g-4">
              <Col md={6}>
                <Card style={{  height: '80%',width:'80%' }}>
                <div style={{backgroundColor:'pink',borderRadius:'1200px',width:'80px',height:'130px'}} className='mt-1 ms-3 '><i  class="fa-solid fa-people-group fa-3x"></i></div>
                  <Card.Body>
                    <Card.Title></Card.Title>
                    <Card.Text className='fw-bold'>
                      Engage in community
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card style={{ height: '80%',width:'80%' }}>
                <div style={{backgroundColor:'pink',borderRadius:'1200px',width:'80px',height:'130px'}} className='mt-1 ms-3 '><i  class="fa-solid fa-hexagon-nodes fa-3x"></i></div>
                  <Card.Body>
                    <Card.Title></Card.Title>
                    <Card.Text className='fw-bold'>
                      Serve with compassion,
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card style={{ height: '80%',width:'80%' }}>
                <div style={{backgroundColor:'pink',borderRadius:'1200px',width:'80px',height:'130px'}} className='mt-1 ms-3 '><i  class="fa-solid fa-lightbulb fa-3x"></i></div>
                  <Card.Body>
                    <Card.Title></Card.Title>
                    <Card.Text className='fw-bold'> 
                      Share idea and creativity
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card className='' style={{  height: '80%',width:'80%' }}>
                <div style={{backgroundColor:'pink',borderRadius:'1200px',width:'80px',height:'130px'}} className='mt-1 ms-3 '><i  class="fa-solid fa-bullhorn fa-3x"></i></div>
                  <Card.Body>
                    <Card.Title></Card.Title>
                    <Card.Text className='text-center fw-bold'>
                      Access information and news
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>

          {/* Text Section */}
          <Col lg={5} md={12} className="text-center">
            <h1 className="fw-bold">
              Why <span className="text-warning">Maitri</span>?
            </h1>
            <p className="fw-bold">
              Volunteering is more than just service—it’s a way to give back, grow, and create lasting change. By joining
              Mythri, you become part of a local government initiative dedicated to community development. Your efforts
              help improve public spaces, support the underprivileged, and strengthen civic engagement.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
    <section>
        <Row>
          <Col lg={6}>
        
        <h5 style={{marginTop:'100px',marginLeft:'100px',fontStyle:'italic'}}> <span style={{fontSize:'30px'}}>"</span> <span className='text-warning '>Maitheri</span> is fellow feeling to all beings;not only to one who is a friend <br/> but also to one who is a foe:<br/>not only to man but to all living being thr same happiness which one seeks for oneself,<br/>to keep the mind impartial ,open to all with affection for all and hatred for none <span style={{fontSize:'30px'}}>"</span> .<br/><br /><span className='fw-bold'>-Dr B.R Ambedhkar</span></h5>
          </Col>
          <Col lg={6}>
          <img src={img3} alt="" />
          </Col>
        </Row>

        
       
      </section>

      {/* Volunteer Testimonials */}
      <section className="container d-flex flex-column align-items-center text-center mt-5 md-4">
  <h1>Listen to Our Visionaries..</h1>
  <div className="d-flex flex-wrap justify-content-center gap-4 my-5">
    <div className="col-md-6 col-lg-3 col-sm-12 d-flex ">
      <Card style={{ width: '58rem', height: '500px' }}>
        <Card.Img style={{ borderRadius: '30rem', marginLeft: '70px', marginTop: '20px' }} variant="top" className="rounded-circle w-50" src={img4} />
        <Card.Body>
          <Card.Text>"Maitri is a remarkable initiative that empowers communities through volunteerism and service. It strengthens the bond between citizens and local governance, fostering collective growth and development. I wholeheartedly support this platform in creating a more compassionate and engaged society." <br /><span className='fw-bold'>-hon.local self goverannace minister</span></Card.Text>
        </Card.Body>
      </Card>
    </div>
    <div className="col-md-6 col-lg-3 col-sm-12 d-flex ">
      <Card style={{ width: '58rem', height: '500px' }}>
        <Card.Img style={{ borderRadius: '30rem', marginLeft: '70px', marginTop: '20px' }} variant="top" className="rounded-circle w-50" src={img5} />
        <Card.Body>
          <Card.Text>"Maitri is a powerful platform that brings citizens together to create a stronger, more connected community. Volunteer efforts play a vital role in city development, and this initiative encourages active participation for a better tomorrow. I applaud Maitri for inspiring service and social change."<br /><span className='fw-bold'>-district collector</span></Card.Text>
        </Card.Body>
      </Card>
    </div>
    <div className="col-md-6 col-lg-3 col-sm-12 d-flex ">
      <Card style={{ width: '58rem', height: '500px' }}>
        <Card.Img style={{ borderRadius: '30rem', marginLeft: '70px', marginTop: '20px' }} variant="top" className="rounded-circle w-50" src={img4} />
        <Card.Body>
          <Card.Text>"Maitri bridges the gap between citizens and community service, enabling meaningful participation in local development. Volunteerism is the backbone of a progressive society, and this platform encourages individuals to contribute where it matters most. I commend this initiative for fostering social responsibility and positive change."<br /><span className='fw-bold'>-Mayor</span></Card.Text>
        </Card.Body>
      </Card>
    </div>
  </div>
</section>

    </Container>
  );
}

export default Home;
