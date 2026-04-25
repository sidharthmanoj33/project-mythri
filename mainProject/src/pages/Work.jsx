import React, { useState, useEffect } from 'react';
import { Button, Card, Modal, Form } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // ✅ Import Toast CSS
import { deleteWorkAPI, getWorksAPI, registerWorkAPI } from '../Components/services/allApi';

function Work() {
  const [workList, setWorkList] = useState([]); 
  const [workType, setWorkType] = useState('skilled'); 
  const [showModal, setShowModal] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [name, setName] = useState('');
  const [experience, setExperience] = useState('');

  // ✅ Retrieve `isAdmin` & token from sessionStorage
  const isAdmin = JSON.parse(sessionStorage.getItem("isAdmin"));
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const fetchWorks = async () => {
      try {
        const response = await getWorksAPI();
        setWorkList(response.data);
      } catch (error) {
        console.error("Error fetching work data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchWorks();
  }, []);

  const filteredWorks = workList.filter(work => work.workType === workType);

  const handleShow = (work) => {
    setSelectedWork(work);
    setShowModal(true);
    setName('');
    setExperience('');
  };

  const handleDelete = async (workId) => {
    try {
      await deleteWorkAPI(workId);
      setWorkList(prevWorks => prevWorks.filter(work => work._id !== workId));
      toast.success("Work deleted successfully! 🗑️");
    } catch (error) {
      console.error("Error deleting work:", error);
      toast.error("Failed to delete work ❌");
    }
  };

  const handleClose = () => setShowModal(false);

  // ✅ Handle Work Registration
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!selectedWork) return;

    const reqBody = {
        workId: selectedWork._id,
        userName: name.trim(),
        experience: selectedWork.workType === 'skilled' ? experience.trim() : '',
    };

    const reqHeader = {
        Authorization: `Bearer ${token}`
    };

    try {
        const response = await registerWorkAPI(reqBody, reqHeader);

        // 🔥 If backend returns a success but user was already registered
        if (response.data.message === "User already registered for this work.") {
            toast.warning("⚠️ You are already registered for this work.");
            return;
        }

        // ✅ Successful registration
        toast.success("🎉 Work registered successfully!");
        handleClose();
    } catch (error) {
        console.error("❌ Error registering for work:", error.response?.data || error.message);

        // 🔥 Show backend message if available, otherwise show a generic error
        toast.error(error.response?.data?.message || "❌ Registration failed. Please try again.");
    }
};



  return (
    <div style={{ minHeight: '100vh' }} className="bg-primary w-100 mt-5">
      <div className="container p-4">
        <h1 className="text-center text-light mt-4">Available Volunteer Work</h1>

        <div className="mt-3 text-center">
          <button className={`btn me-3 fw-bold ${workType === 'skilled' ? 'btn-warning' : 'btn-light'}`} onClick={() => setWorkType('skilled')}>
            Skilled Work
          </button>
          <button className={`btn fw-bold ${workType === 'unskilled' ? 'btn-warning' : 'btn-light'}`} onClick={() => setWorkType('unskilled')}>
            Unskilled Work
          </button>
        </div>

        {loading ? (
          <p className="text-white text-center mt-4">Loading works...</p>
        ) : (
          <div className="mt-4 d-flex flex-wrap justify-content-center gap-3 p-4">
            {filteredWorks.length === 0 ? (
              <p className="text-white">No works available in this category.</p>
            ) : (
              filteredWorks.map((work) => (
                <Card key={work._id} style={{ width: '300px', height: '230px', backgroundColor:'#fadadd' }}>
                  <Card.Body>
                    <Card.Title className='fw-bold'>{work.workName}</Card.Title>
                    <Card.Text className='fw-bold text-info'><i className="fa-solid fa-location-dot" style={{color:'#18ed1d'}}></i> {work.workPlace}</Card.Text>
                    <Card.Text className='fw-bold'>Type: {work.workType}</Card.Text>
                    <div className="d-flex justify-content-between">
                    <Button 
  variant="primary" 
  onClick={() => handleShow(work)} 
  disabled={work.workStatus === 'completed'}
>
  {work.workStatus === 'completed' ? 'Completed' : 'Register'}
</Button>

                      {isAdmin && (
                        <Button variant="light" onClick={() => handleDelete(work._id)}>
                          <i className="fa-solid fa-trash" style={{ color: "#ed0c0c" }}></i>
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              ))
            )}
          </div>
        )}
      </div>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Register for {selectedWork?.workName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleRegister}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
            </Form.Group>

            {selectedWork?.workType === 'skilled' && (
              <Form.Group className="mb-3">
                <Form.Label>Professional Experience</Form.Label>
                <Form.Control type="text" placeholder="Enter your experience" value={experience} onChange={(e) => setExperience(e.target.value)} required />
              </Form.Group>
            )}

            <Button variant="primary" type="submit" className="w-100">
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* ✅ Toast Notification Container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover />
    </div>
  );
}

export default Work;
