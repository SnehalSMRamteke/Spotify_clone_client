import React, { useEffect, useState } from "react";
import { Card, Form, Button, Row, Col, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { PlaysList } from "../api/playlistAPI";
import { saveSong } from "../api/songAPI";
import "./createplaylist.css";


const AddSong = () => {
  const [playlists, setPlaylists] = useState([]);
  const [playlistId, setPlaylistId] = useState("");
  const [audiofile, setAudiofile] = useState(null);
  const [songImage, setSongImage] = useState(null);
  const [song, setSong] = useState("");
  const [artist, setArtist] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch doctors list
  const fetchPlaylists = async () => {
    try {
      const res = await PlaysList();
      console.log(res.data.Allplays)
      if (res.data.success) {
        setPlaylists(res.data.Allplays);
      }
    } catch (error) {
      toast.error("Failed to load doctors");
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, []);

  // 🔹 Submit appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!playlistId || !song) {
      toast.error("Please select playlist and add song");
      return;
    }

    try {
      setLoading(true);

    const formData = new FormData();
    formData.append("playlistId", playlistId);
    formData.append("song", song);
    formData.append("artist", artist);
    formData.append("audiofile", audiofile); 
    formData.append("songImage", songImage); 

      const res = await saveSong( formData );
    //  console.log(doctorId, dateTime )

      if (res.data.success) {
          toast.success("Song added successfully");
          setPlaylistId("");
          setSong("");
          setArtist("");
          setAudiofile(null);
          setSongImage(null);
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to Add song");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row className="justify-content-center mt-5 ">
      <Col md={6} lg={5}  className="formsongcontent px-0">
        <Card className="shadow-lg border-0 rounded-4 px-4 cardsongdiv text-light">
          <Card.Body>
            <h4 className="text-center mb-4 fw-bold">
              Add Songs
            </h4>
              <hr className="text-light" />


            <Form onSubmit={handleSubmit}>
              {/* Doctor Select */}
              <Form.Group className="mb-3">
                  <Form.Label>Select Playlist</Form.Label>
                    <Form.Select value={playlistId} onChange={(e) => setPlaylistId(e.target.value)} >
                      <option value="">-- Select Playlist --</option>
                      {playlists.map((play) => (
                        <option key={play._id} value={play._id} >
                                &nbsp; 
                        {play.playlist.charAt(0).toUpperCase() + play.playlist.slice(1)}
                        </option>
                      ))}
                    </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Song Name</Form.Label>
                <Form.Control type="text" name="song" value={song} onChange={(e) => setSong(e.target.value)}  placeholder="XYZ"  className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
             </Form.Group>

             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Artist Name</Form.Label>
                <Form.Control type="text" name="artist" value={artist} onChange={(e) => setArtist(e.target.value)}  placeholder="XYZ"  className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
             </Form.Group>

              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Upload Song </Form.Label>
                <Form.Control type="file" name="audiofile" accept="audio/*" onChange={(e) => setAudiofile(e.target.files[0])} placeholder="XYZ"  className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
             </Form.Group>

             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Upload Song Image </Form.Label>
                <Form.Control type="file" name="songImage" placeholder=".jpg ,.jpeg ,.png" accept="image/*" onChange={(e) => setSongImage(e.target.files[0])} className="inputform" style={{ backgroundColor: "#ffffff5e"}}  />
             </Form.Group>

              <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading} >
                {loading ? <Spinner size="sm" /> : "Add Song"}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default AddSong;
