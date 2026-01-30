import React, { useEffect } from 'react'
import { useState } from 'react';
import { Button, Form, Modal } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/userAPI';
import './register.css'
import { toast } from 'react-toastify';

const Register = () => {

    const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
    userImage: null,
  });

    const [show, setShow] = useState(false);
    
    const handleClose = () => setShow(false);
    //const handleShow = () => setShow(true);

    const navigate = useNavigate();

    const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      // [e.target.name]: e.target.value,
      [name]: files ? files[0] : value,
    });
  };

const handleSubmit = async (e) => {

    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("contactNumber", formData.contactNumber);
    data.append("address", formData.address);
    data.append("userImage", formData.userImage);
    console.log("Register Data:", formData);

    const res = await registerUser(formData);
    if (res.data.success) {
      toast.success(res.data.msg);
      navigate("/dashboard");
    } else {
      toast.error(res.data.msg);
    }
  };

  useEffect(() => {
          setShow(true);
    }, []);

  return (
     <div >

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} className='regdiv'  >
        <div className="modalcontent" style={{borderRadius:"20px"}}>
        <Modal.Header closeButton  >
          <Modal.Title  className="w-100 text-center">Register</Modal.Title>
        </Modal.Header>
        <Modal.Body  >
            <Form  onSubmit={handleSubmit}>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Name </Form.Label>
               <Form.Control type="text" name="name" placeholder="john" value={formData.name} onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
               <Form.Label>Email *</Form.Label>
               <Form.Control type="text" name="email" placeholder="email@gmail.com" value={formData.email} onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
               <Form.Label>Password *</Form.Label>
               <Form.Control type="password" name="password" placeholder="*****" value={formData.password} onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
               <Form.Label>Contact Number</Form.Label>
               <Form.Control type="text" name="contactNumber" placeholder='+91-' value={formData.contactNumber} onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
               <Form.Label>Address </Form.Label>
               <Form.Control type="text" name="address" placeholder="12 Abbey Road ,London" value={formData.address} onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
               <Form.Label>Profile picture</Form.Label>
               <Form.Control type="file" name="imagePath" placeholder=".jpg ,.jpeg ,.png" accept="image/*" onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
            </Form.Group> 

            <div style={{justifySelf:'end'}} className=''>
              <Button variant="secondary" onClick={handleClose} style={{backgroundColor: "#ffffff5e"}} >
                  Cancel
              </Button>
              <Button variant="success" className="ms-2" type='submit' style={{backgroundColor: "#ffffff5e"}}>Submit</Button>
            </div>
           
          </Form>

           <div className="text-center mt-4">
          <span className="text-light " style={{}}> Already have an account? </span>
          <Button variant="link" className="fw-bold text-decoration-none text-light"  onClick={() => navigate('/dashboard')} > Login
          </Button>
          </div>
          
        </Modal.Body>
        </div>

      </Modal>
 
    </div>
    
  )
}

export default Register