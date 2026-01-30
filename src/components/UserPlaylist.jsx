
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
//import { doctorList, updateUser, userDelete, userList } from "../api/userAPI";
import { Button, Form, Modal } from "react-bootstrap";
import { FaEdit, FaRegHeart } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { TbCameraPlus } from "react-icons/tb";
import { favourites, SongsList } from "../api/songAPI";
import './createplaylist.css'
import { useMemo } from "react";

const UserPlaylist = () => {
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [role, setRole] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [id, setId] = useState(null);
  const [preview, setPreview] = useState("");
  const [songsList, setSongsList] = useState([]);
  //const [songs, setSongs] = useState([]);

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);

  const fetchSongs = async () => {
    try {

      const res = await SongsList();
      console.log("SONGS  👉", res.data.Allsongs);
      setSongsList(res.data.Allsongs || []);

    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };

  // 🎵 remove duplicates
  // const uniqueSongs = [
  //   ...new Map(songsList.map(songn => [songn.song, songn])).values()
  // ];

  const addFavourite = async (songId) => {
  try {
    //const res = await axios.post("/api/favourites/add", { songId });
    const res = await favourites(songId);
    console.log(res.data)
    if (res.data.success) {

    toast.success("Added to favourites ❤️");
    }else{

    toast.error("Already in favourites");
    }
  } catch (err) {

    toast.error("Already favourite");
  }
};

  const handleEditSubmit = async (e) => {
              e.preventDefault();
              try {
  
                const formData = new FormData();
                formData.append("id", id);
                formData.append("name", name);
                formData.append("email", email);
                formData.append("address", address);
                formData.append("contactNumber", contactNumber);
                formData.append("role", role);
  
                if (imageFile) {
                  formData.append("imagePath", imageFile);
                }
  
                const res = await updateUser(id, formData);
                
                    console.log("update  ----",res.data)
                  if (res.data.success) {
                      toast.success("User detail updated successfully");
    
                      setShow(false);
                      fetchSongs();
                      
                  } else {
                    toast.error(res.data.msg);
                    setShow(false);
                  }
              } catch (error) {
                  console.log(error)
                  toast.error("Failed to update Doctors details");
                  setShow(false);
              } 
    }
  
  const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
      }
    };

  const handleShow = (user) => {
  
        setId(user._id);
        setName(user.name);
        setEmail(user.email);
        setAddress(user.address);
        setContactNumber(user.contactNumber)
        setImagePath(user.imagePath)
        setRole(user.role);
        setShow(true);
  
      console.log("modal", user.name, user.email ,user._id) ;
    }

    const deleteUser = async (userId) => {
      try {
          const res = await userDelete(userId);
          console.log(">>>", res.data);
          toast.success( res.data.msg)
          fetchSongs();
        
      } catch (error) {
          console.log("error ", error);
      }
    }

    const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  }

  useEffect(() => {
    fetchSongs();
  }, []);

  if (loading) return <p>Loading songs list...</p>;

  return (

    <>
    <div className="card shadow mt-5 mx-4 tabledivsong">
      <div className="card-header">
        <h4 className=" fw-bold ">Songs List</h4>
      </div>

      <div className="card-body">
        {songsList.length === 0 ? (
          <p className="text-center">No Users found</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                {/* <th>Created by</th> */}
                {/* <th>Playlist </th> */}
                <th>Song name</th>
                <th colSpan={2} >Artist name</th>
                <th style={{width:"25%"}}>Audio/Song</th>
                {/* <th colSpan={2}>Actions</th> */}
              </tr>
            </thead>
{/* 
audiofile: "1769191281767.mp3"
createdAt: "2026-01-23T18:01:22.118Z"
createdBy: 
    email: "admin@gmail.com"
    name: "Admin"
    _id: "6973b6d94dba480b833471e5"
    [[Prototype]]: Object
playlistId: 
    playlist: "Trending Songs 2025"
    _id: "6973b7544dba480b833471f6"
    [[Prototype]]: Object
song: "Fa9la"
updatedAt: "2026-01-23T18:01:22.118Z"
userID: "6973b6d94dba480b833471e5"
__v: 0
_id: "6973b7724dba480b833471fe"
 */}

            <tbody>
              {songsList.map((a, index) => (
                <tr key={a._id}>
                  <td>{index + 1}.</td>
                  {/* <td>{a.createdBy.name}</td> */}
                  {/* <td>{a.playlistId.playlist}</td> */}
                  <td>{a.song}</td>
                  <td>{a.artist}</td>
                  <td><FaRegHeart size={25} color="red" style={{cursor:"pointer"}} onClick={() => addFavourite(a._id)} /></td>
                  {/* http://localhost:7005/uploads/1769191281767.mp3 */}
                  <td><audio controls className="w-100">
                        <source src={a.audiofile} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                  </td>
                  
                  {/* <td><Button variant="info" onClick={() => handleShow(a)}> <FaEdit size={23}/> </Button></td>

                  <td><Button variant="danger" > <RiDeleteBin5Line onClick={() => deleteUser(a._id)} size={23}/> </Button></td>
                                 */}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>


        <div>
          <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}  >
          
                  <Modal.Header closeButton>
                    <Modal.Title>Edit User details</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                      <Form  onSubmit={handleEditSubmit}>

                      <div  style={{ justifySelf:"center" ,position:"relative"}}>
                        
                            <img src={preview || imagePath} alt="profile" className="rounded-circle border"
                            width="200" height="200" style={{ objectFit: "cover" }}  />
                            {/* Hidden File Input */}
                            <Form.Control type="file" name="imagePath" accept="image/*" className="d-none" id="profileImageUpload"
                             onChange={handleImageChange}/>
                        
                            {/* Camera Icon */}
                            <label htmlFor="profileImageUpload">
                              <TbCameraPlus size={35} className="bg-white rounded-circle p-1 shadow"
                                style={{ position: "absolute", bottom: "10px", right: "10px", cursor: "pointer",  }} />
                            </label>
                      </div>
                    
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>User Name </Form.Label>
                         <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)}  placeholder="Name" autoFocus />
                      </Form.Group>
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Email address</Form.Label>
                         <Form.Control type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="abc@gmail.com" autoFocus disabled />
                      </Form.Group>
          
                       <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Address</Form.Label>
                         <Form.Control type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123,city" autoFocus  />
                        </Form.Group>
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Contact No.</Form.Label>
                         <Form.Control type="text" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} placeholder="+91" autoFocus />
                      </Form.Group>
          
                      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                         <Form.Label>Role</Form.Label>
                         <Form.Control type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="User" autoFocus disabled />
                      </Form.Group>
          
                    <div style={{justifySelf:'end'}} className=''>
                      <Button variant="secondary" onClick={handleClose}>
                          Cancel
                      </Button>
                      <Button variant="primary" className="ms-2" type='submit'>Submit</Button>
                    </div>
                    </Form>
                  </Modal.Body>
                </Modal>
              </div>
          
    </>
  );
};

export default UserPlaylist;
