import React, { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { HouseFill, CollectionPlayFill, MusicNoteBeamed } from 'react-bootstrap-icons';
import './dashboard.css'
import { Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getloggedUser, loginUser } from "../api/userAPI";
import Home from "../components/Home";
import CreatePlaylist from "../components/CreatePlaylist";
import AddSong from "../components/AddSong";
import AllSong from "../components/AllSong";
import AllPlaylist from "../components/AllPlaylist";
import AllUsers from "../components/AllUsers";

import PlaylistSongs from "../components/PlaylistSongs";
import { IoPeople, IoSearchSharp } from "react-icons/io5";
import { PiMusicNotesPlusBold, PiMusicNotesPlusFill } from "react-icons/pi";
import { TbPlaylistAdd } from "react-icons/tb";
import Search from "../components/Search";
import UserPlaylist from "../components/UserPlaylist";
import UserLibrary from "../components/UserLIbrary";


const Dashboard = () => {

    const [user,setUser] = useState()
    const [show, setShow] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false)
    const [searchquery, setSearchQuery] = useState("");

    const [activePage, setActivePage] = useState("dashboard");

      const handleClose = () => setShow(false);
      //const handleShow = () => setShow(true);

      const navigate = useNavigate()

      const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
    setFormData({
         ...formData,
         [e.target.name]: e.target.value,
        });
    };

    
  function handleLogout(){
    localStorage.removeItem('token')
    navigate("/dashboard", { replace: true });
    setUser(null);
    window.location.reload(); // optional but clean
  }

      const handleSubmit = async (e) => {
          e.preventDefault();
      
           if (!formData.email || !formData.password) {
                toast.error("Email and password are required");
                return;
           }
            try {
                console.log("Login Data: ", formData);
                const res = await loginUser(formData)

                console.log(res.data.msg)
                    if(res.data.success){

                        console.log(res.data.user)
                        toast.success(res.data.msg)
                        localStorage.setItem('token',res.data.token)
                        setShow(false);
                        setUser(res.data.user)
  
                       // fetchUser();
                      
                        navigate('/dashboard')
                    }else{
                        toast.error(res.data.msg)
                        console.log(error)
                        setShow(false);
                    }
                    
            } catch (error) {
               // console.log(error.response?.data?.msg)
                toast.error(error.response?.data?.msg || "Failed to login for User" );
                navigate('/register')
                setShow(false);
            } 
        };
    async function fetchUser(){
      const res = await getloggedUser()
      console.log(res.data)
      if(res.data.success){
        setUser(res.data.user)
      }
    }

    
      const USER_MENU = [
        { name: "Home", key: "HOME", icon: <HouseFill /> },
        { name: "Search", key: "SEARCH", icon: <IoSearchSharp /> },
        { name: "Playlists", key: "PLAYLISTS", icon: <CollectionPlayFill /> },
        { name: "Library", key: "LIBRARY", icon: <MusicNoteBeamed /> },
        
      ];

      const ADMIN_MENU = [
        { name: "Dashboard", key: "ADMIN_HOME", icon: <HouseFill /> },
        { name: "Search", key: "SEARCH", icon: <IoSearchSharp /> },
        { name: "Create Playlist", key: "CREATE_PLAYLIST", icon: <TbPlaylistAdd size={22}/> },
        { name: "Add Song", key: "ADD_SONG", icon: <PiMusicNotesPlusFill size={18}/> },
        { name: "All Playlists", key: "ALL_PLAYLISTS", icon: <CollectionPlayFill /> },
        { name: "All Songs", key: "ALL_SONGS", icon: <MusicNoteBeamed /> },

      ];

     const sidebarMenu = user?.role === "Admin" ? ADMIN_MENU : USER_MENU;

       // 🔥 OPEN MODAL WHEN PAGE LOADS
     useEffect(() => {
      setShow(true);

      if (localStorage.getItem("token")) {
        setShow(false);
        fetchUser();
      }
    }, []);

    useEffect(() => {
      if (searchquery.trim()) {
        setActivePage("SEARCH");
      }
    }, [searchquery]);


      // useEffect(() => {
      //   if (searchQuery.trim()) {
      //     setActivePage("SEARCH");
      //   }
      // }, [searchQuery]);

  return (
    
<>
   

    <div className="container-fluid vh-100 bg-dark text-white dashdiv pb-5" style={{}}>
      <div className="row h-auto pt-2">

        {/* Sidebar */}
        <aside className="col-md-2 d-none d-md-block p-3 sidediv">
          <h4 className="text-light fw-bold mb-4">MYMusix</h4>
          {/* <ul className="nav flex-column gap-3 p-2">
            <li className="nav-item d-flex align-items-center gap-2 text-light hover-text">
              <HouseFill /> Home
            </li>
            <li className="nav-item d-flex align-items-center gap-2 text-light" >
              <Search /> Search
            </li>
            <li className="nav-item d-flex align-items-center gap-2 text-light">
              <CollectionPlayFill /> Your Library
            </li>
          </ul> */}
          <ul className="nav flex-column gap-3 p-2">
          {sidebarMenu.map((item, index) => (
            <li
              key={index}
              className={`nav-item d-flex align-items-center gap-2 hover-text
                ${activePage === item.key ? "text-success" : "text-light"}`}
              style={{ cursor: "pointer" }}
              onClick={() => setActivePage(item.key)} >
              {item.icon}
              {item.name}
            </li>
            
          ))}
        </ul>

          <hr className="text-light" />

          {/* <small className="text-light">PLAYLISTS</small>
          <ul className="list-unstyled mt-2 small p-2">
            <li className="mb-3">Liked Songs</li>
            <li className="mb-3">Top Hits</li>
            <li className="mb-3">Daily Mix</li>
            <li className="mb-3">Workout</li>
          </ul> */}
          {user?.role === "Admin" ? (
          <div>
           <small className="text-light">USERS</small>
          <ul className="list-unstyled mt-2 small p-2">
            
            <li className="mb-3" style={{ cursor: "pointer" }} onClick={() => setActivePage("ALL_USERS")}><IoPeople size={20}/> Users List</li>
           
          </ul>
          </div>
           ) : (

            <p className="text-center"></p>
           )}
        </aside>

        {/* Main Content */}
        <main className="col-md-10 px-2">

          {/* Top Navbar */}
          <nav className="navbar navbar-dark px-4 sticky-top">
            <input type="text" className="form-control w-50 rounded-pill  border-0 text-white"
            value={searchquery}  onChange={(e) => setSearchQuery(e.target.value)}  placeholder="Search songs or artists" style={{ backgroundColor: "#ffffff5e"}}  />

            {/* <div className="rounded-circle bg-success text-dark fw-bold d-flex align-items-center justify-content-center" style={{ width: 45, height: 45 }}>
               {/* {user?.name.charAt(0).toUpperCase()} /}
               <img src={user?.imagePath} alt={user?.name} width={45} height={45} style={{borderRadius:"30px"}} />
               {/* S{user?.name} /}
            </div> */}

            <div className="position-relative">
            <div
              className="rounded-circle bg-success d-flex align-items-center justify-content-center"
              style={{ width: 45, height: 45, cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setShowDropdown(!showDropdown);
              }} >
            <img src={user?.imagePath} alt={user?.name} width={45} height={45} style={{ borderRadius: "50%", objectFit: "cover" }} />
          </div>

        {showDropdown && (
          <div
            className="position-absolute end-0 mt-2 bg-dark text-white rounded shadow"
            style={{ width: "200px", zIndex: 1000 }}  >
            <button className="dropdown-item text-white py-2"
              onClick={() => { setShowDropdown(false);
                navigate(`/getUserInfo`);  }}  > 👤 Profile Details </button>

            <button className="dropdown-item text-white py-2" onClick={handleLogout} > 🚪 Logout </button>
            <button className="dropdown-item text-white py-2" onClick={() => {
                setShowDropdown(false);
                navigate(`/editprofile`);  }} > ⚙ Settings </button>
          </div>
        )}
      </div>

          </nav>

          
          <div className="content-area">
            {user?.role === "User" && activePage === "HOME" && <Home   />}
            {user?.role === "User" && activePage === "PLAYLISTS" && <UserPlaylist />}
            {user?.role === "User" && activePage === "LIBRARY" && <UserLibrary />}
            {/* {user?.role === "User" && activePage === "HOME" && <Home searchQuery={searchQuery} />} */}


            {user?.role === "Admin" && activePage === "ADMIN_HOME" && <Home  />}
            {user?.role === "Admin" && activePage === "ADD_SONG" && <AddSong />}
            {user?.role === "Admin" && activePage === "CREATE_PLAYLIST" && <CreatePlaylist />}
            {user?.role === "Admin" && activePage === "ALL_PLAYLISTS" && <AllPlaylist />}
            {user?.role === "Admin" && activePage === "ALL_SONGS" && <AllSong />}
            {user?.role === "Admin" && activePage === "ALL_USERS" && <AllUsers />}
                                       {activePage === "SEARCH" && (<Search searchquery={searchquery} 
                                        onPlay={(song) => {
                                                        setCurrentSong(song);
                                                        setShowPlayer(true);
                                                      }} />)} 
          </div>

        </main>
      </div>
    </div>


    <div>
      
        {/* <Button variant="primary" onClick={handleShow}>
          Launch static backdrop modal
        </Button> */}

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} style={{borderRadius:"20px"}} >
        <div className="modalcontent" style={{borderRadius:"20px"}}>
        <Modal.Header closeButton  >
          <Modal.Title  className="w-100 text-center">Login</Modal.Title>
        </Modal.Header>
        <Modal.Body  >
            <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label>Email Id *</Form.Label>
               <Form.Control type="text" name="email" placeholder="myemail@gmail.com" value={formData.email} onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
               
               {/* <Form.Control type="text" value={specialist} onChange={(e) => setSpecialist(e.target.value)}  placeholder="Eg. Orthopedics" autoFocus /> */}
            </Form.Group>
             <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
               <Form.Label>Password *</Form.Label>
               <Form.Control type="password" name="password" placeholder="*****" value={formData.password} onChange={handleChange} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
               
               {/* <Form.Control type="text" value={fees} onChange={(e) => setFees(e.target.value)} placeholder="* in INR *" autoFocus /> */}
            </Form.Group> 
          <div style={{justifySelf:'end'}} className=''>
            <Button variant="secondary" onClick={handleClose} style={{backgroundColor: "#ffffff5e"}} >
                Cancel
            </Button>
            <Button variant="primary" className="ms-2" type='submit' style={{backgroundColor: "#ffffff5e"}}>Submit</Button>
          </div>
          </Form>

            <div className="text-center mt-4">
              <span className="text-light" style={{}}>  Don’t have an account?  </span>
              <Button variant="link" className="fw-semibold text-decoration-none text-light" onClick={() => navigate('/register')} > Register </Button>
          </div>
          
        </Modal.Body>
        </div>

      </Modal>
 
    </div>
    
    </>
  

  
  )
}

export default Dashboard


const UserHome = () => (
  <>
    {/* <section className="p-4">
      <h4 className="mb-3">Popular Songs</h4>
      <div className="row g-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div className="col-6 col-md-3 col-lg-2" key={i}>
            <div className="card bg-black text-white">
              <div className="card-img-top bg-secondary" style={{ height: 140 }} />
              <div className="card-body p-2">
                <h6>Song {i + 1}</h6>
                <small>Artist</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section> */}

    {/* <section className="p-4">
      <h4 className="mb-3">Albums</h4>
      <div className="row g-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div className="col-6 col-md-3 col-lg-2" key={i}>
            <div className="card bg-black text-white">
              <div className="card-img-top bg-secondary" style={{ height: 140 }} />
              <div className="card-body p-2">
                <h6>Album {i + 1}</h6>
                <small>Artist</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section> */}
  </>
);



// Dashboard compoenets