import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import img6 from '../assets/women.avif';
import { addCompletedWorkDetailsAPI, deleteCompletedWorkAPI, getCompletedWorksDetailsAPI } from '../Components/services/allApi';
import { useEffect } from 'react';
import SERVER_URL from '../Components/services/server_url';
import { toast, ToastContainer } from "react-toastify";
function Gallery() {
  const [show, setShow] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const isAdmin = sessionStorage.getItem('isAdmin') === 'true';
  const [workName, setWorkName] = useState('');
const [completionDate, setCompletionDate] = useState('');
const [additionalDescription, setAdditionalDescription] = useState('');
const [workImages, setWorkImages] = useState([]);
const [completedWorks, setCompletedWorks] = useState([]);
useEffect(() => {
  fetchCompletedWorks();
}, []);

const fetchCompletedWorks = async () => {
  try {
    const response = await getCompletedWorksDetailsAPI();
    setCompletedWorks(response.data);
  } catch (error) {
    console.error("Error fetching completed works:", error);
  }
};

const handleAddCompletedWork = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append("workName", workName);
    formData.append("completionDate", completionDate);
    formData.append("additionalDescription", additionalDescription);
    for (let i = 0; i < workImages.length; i++) {
      formData.append("workImages", workImages[i]);
    }

    await addCompletedWorkDetailsAPI(formData);
    setWorkName('');
    setCompletionDate('');
    setAdditionalDescription('');
    setWorkImages([]);
    fetchCompletedWorks(); // refresh list

    toast.success("Work added successfully!");
  } catch (error) {
    console.error("Error adding completed work:", error);
    toast.error("Failed to add work. Please try again.");
  }
};
const handleDeleteWork = async (id) => {
  try {
    await deleteCompletedWorkAPI(id);
    fetchCompletedWorks(); // refresh after delete
    toast.success("Work deleted successfully!");
  } catch (error) {
    console.error("Error deleting work:", error);
    toast.error("Failed to delete work. Please try again.");
  }
};
  return (
    <div style={{ minHeight: '100vh', marginTop: '0px' }} className='container bg-primary w-100 min-vh-100'>
      <div>
        <h3 style={{ marginTop: '100px' }} className='fw-bold text-light'>
          Chronicle of Changes; <br /> Our little <span className='text-warning'>Volunteer</span> Efforts
        </h3>
      </div>
      {isAdmin && (
  <div style={{minHeight:'300px'}} className='mt-4 p-3 bg-light rounded w-50'>
    <h4>Add Completed Work Details</h4>
    <form onSubmit={handleAddCompletedWork}>
  <div className="mb-2">
    <label className="form-label">Work Name</label>
    <input
      type="text"
      className="form-control"
      placeholder="Enter work name"
      value={workName}
      onChange={(e) => setWorkName(e.target.value)}
    />
  </div>

  <div className="mb-2">
    <label className="form-label">Completion Date</label>
    <input
      type="date"
      className="form-control"
      value={completionDate}
      onChange={(e) => setCompletionDate(e.target.value)}
    />
  </div>

  <div className="mb-2">
    <label className="form-label">Additional Description</label>
    <textarea
      className="form-control"
      rows="3"
      placeholder="Details..."
      value={additionalDescription}
      onChange={(e) => setAdditionalDescription(e.target.value)}
    ></textarea>
  </div>

  <div className="mb-2">
    <label className="form-label">Upload Images</label>
    <input
      type="file"
      multiple
      className="form-control"
      onChange={(e) => setWorkImages(e.target.files)}
    />
  </div>

  <Button variant="success" type="submit">Submit</Button>
  
</form>

  </div>
)}

      
<div className="row mt-4">
  {completedWorks.map((work, index) => (
    <div key={index} className="col-12 col-md-6 col-lg-3 d-flex justify-content-center mb-4">
      <Card
        style={{ width: '18rem', cursor: 'pointer' }}
        onClick={() => {
          setSelectedWork(work);
          setShow(true);
        }}
      >
        <Card.Img
          variant="top"
          src={work.workImages && work.workImages.length > 0 ? `${SERVER_URL}/${work.workImages[0]}` : img6}
          style={{ height: '200px', objectFit: 'cover' }}
        />
     <Card.Body>
  <Card.Title className="d-flex justify-content-between align-items-center">
    {work.workName}
    {isAdmin && (
      <i
        className="fa-solid fa-trash"
        style={{ color: '#ec0909', cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation(); // prevent modal from opening
          handleDeleteWork(work._id);
        }}
        title="Delete Work"
      ></i>
    )}
  </Card.Title>
  <h6>
    Date:{' '}
    <span className="fw-bold text-warning">
      {new Date(work.completionDate).toLocaleDateString()}
    </span>
  </h6>
</Card.Body>

      
      </Card>
    </div>
  ))}
</div>

{/* Modal outside map */}
<Modal show={show} onHide={handleClose}>
  <Modal.Header closeButton>
    <Modal.Title>{selectedWork?.workName}</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    {selectedWork && (
      <>
        <p>
          <strong>Date:</strong>{' '}
          {new Date(selectedWork.completionDate).toLocaleDateString()}
        </p>
        <p>{selectedWork.additionalDescription}</p>

        <div className="d-flex flex-wrap gap-2 mt-3">
          {selectedWork.workImages &&
            selectedWork.workImages.map((img, idx) => (
              <img
                key={idx}
                src={`${SERVER_URL}/${img}`}
                alt={`work-img-${idx}`}
                style={{
                  width: '100px',
                  height: '100px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                }}
              />
            ))}
        </div>

        {isAdmin && (
          <div className="mt-3 text-end">
            <Button
              variant="danger"
              onClick={() => {
                handleDeleteWork(selectedWork._id);
                handleClose();
              }}
            >
              Delete Work
            </Button>
          </div>
        )}
      </>
    )}
  </Modal.Body>
</Modal>
<ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick pauseOnFocusLoss draggable pauseOnHover />

    </div>
    
  );
}

export default Gallery;
