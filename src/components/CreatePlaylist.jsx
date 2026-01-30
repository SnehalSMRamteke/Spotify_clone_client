import React, { useEffect, useState } from "react";
import { Card, Form, Button, Row, Col, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { savePlaylist } from "../api/playlistAPI";
import './createplaylist.css'


const CreatePlaylist = () => {
 
  const [playlist, setPlaylist] = useState("");
  const [playlistcover, setPlaylistcover] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
   
  }, []);

  // 🔹 Submit playlist
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("playlist", playlist);
      formData.append("playlistcover", playlistcover)

      const res = await savePlaylist(formData);
        console.log(res ,"res")

      if (res.data.success) {
          toast.success("Playlist created successfully");
          setPlaylist("");
          setPlaylistcover(null);
          
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to create appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row className="justify-content-center mt-5 ">
      <Col md={6} lg={6} className="formcontent px-0">
        <Card className="shadow-lg border-0 rounded-4 carddiv text-light">
          <Card.Body>
            <h4 className="text-center mb-4 fw-bold text-light">
              Create Playlist
            </h4>
              <hr className="text-light" />

            <Form onSubmit={handleSubmit}>  
              
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                    <Form.Label>Playlist Name</Form.Label>
                    <Form.Control type="text" name="playlist" value={playlist} onChange={(e) => setPlaylist(e.target.value)} placeholder="XYZ"  className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
                    
                </Form.Group>
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                    <Form.Label>Playlist Cover</Form.Label>
                    <Form.Control type="file" name="playlistcover" onChange={(e) => setPlaylistcover(e.target.files[0])} placeholder="XYZ"  className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
                    
                </Form.Group>
             
              <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading} >
                {loading ? <Spinner size="sm" /> : "Create Playlist"}
              </Button> 
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default CreatePlaylist;
