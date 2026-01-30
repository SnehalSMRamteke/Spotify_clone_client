
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { TbCameraPlus } from "react-icons/tb";
import { PlaysList, updatePlaylist } from "../api/playlistAPI";
import './createplaylist.css'

const AllPlaylist = () => {
  
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [playlist, setPlaylist] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [id, setId] = useState(null);
  const [preview, setPreview] = useState("");
  const [playlists, setPlaylists] = useState([]);

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);

  const fetchPlaylist = async () => {
    try {

      const res = await PlaysList();
       
      console.log("Playlist  👉", res.data.Allplays);

      // console.log("USERS  👉", res.data.usersAll.imagePath);
      // console.log("USERS  👉", res.data.usersAll._doc);
      setPlaylists(res.data.Allplays || []);

    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };


  const handleEditSubmit = async (e) => {
              e.preventDefault();
              try {
  
                const formData = new FormData();
                formData.append("id", id);
                formData.append("playlist", playlist);
                //formData.append("createdBy", createdBy);
  
  
                const res = await updatePlaylist(id,{playlist});
  
                //const res = await updateDoctor(id, { specialist, fees, name,email , address , contactNumber , imagePath ,userID});
                  console.log("update  ----",res.data)
                  if (res.data.success) {
                      toast.success("Playlist detail updated successfully");
    
                      setShow(false);
                      fetchPlaylist();
                      
                  } else {
                    toast.error(res.data.msg);
                    setShow(false);
                  }
              } catch (error) {
                  console.log(error)
                  toast.error("Failed to update playlist details");
                  setShow(false);
              } 
    }
  
  // const handleImageChange = (e) => {
  //     const file = e.target.files[0];
  //     if (file) {
  //       setImageFile(file);
  //       setPreview(URL.createObjectURL(file));
  //     }
  //   };

  const handleShow = (play) => {
  
        setId(play._id);
        setPlaylist(play.playlist);
        //setCreatedBy(play.createdBy);
        
        setShow(true);
  
      console.log("modal", play.playlist ,play._id) ;
    }

    const deleteUser = async (userId) => {
      try {
          const res = await userDelete(userId);
          console.log(">>>", res.data);
          toast.success( res.data.msg)
          fetchPlaylist();
        
      } catch (error) {
          console.log("error ", error);
      }
    }

  useEffect(() => {
    fetchPlaylist();
  }, []);

  if (loading) return <p>Loading users list...</p>;

  return (

    <>
    <div className="card shadow mt-5 mx-4 tablediv text-light">
      <div className="card-header">
        <h4 className=" fw-bold ">Songs Playlist</h4>
      </div>

      <div className="card-body text-light">
        {playlists.length === 0 ? (
          <p className="text-center text-light">No Users found</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Playlist name</th>
                <th>Created by</th>
                <th colSpan={2}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {playlists.map((a, index) => (
                <tr key={a._id}>
                  <td>{index + 1}.</td>
                  <td>{a.playlist}</td>
                  <td>{a.createdBy.name}</td>

                  <td> <Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={23}/> </Button></td>

                  {/* <td><Button variant="danger" > <RiDeleteBin5Line onClick={() => deleteUser(a._id)} size={23}/> </Button></td> */}
                                
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>


        <div>
          <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} className="text-light modalplayedit" >
            <div className="modalplayeditdiv">
                  <Modal.Header closeButton className="text-light">
                    <Modal.Title>Edit Playlist details</Modal.Title>
                  </Modal.Header>
                  
                  <Modal.Body>
                      <Form  onSubmit={handleEditSubmit} className="text-light">

                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Playlist Name </Form.Label>
                         <Form.Control type="text" value={playlist} onChange={(e) => setPlaylist(e.target.value)}  placeholder="Name" autoFocus />
                      </Form.Group>
          
                    <div style={{justifySelf:'end'}} className=''>
                      <Button variant="secondary" onClick={handleClose}>
                          Cancel
                      </Button>
                      <Button variant="primary" className="ms-2" type='submit'>Submit</Button>
                    </div>
                    </Form>
                  </Modal.Body>
                  </div>
                </Modal>
              </div>
          
    </>
  );
};

export default AllPlaylist;
