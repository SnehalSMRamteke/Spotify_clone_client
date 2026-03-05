import axiosInstance from "./axiosInstance"

//create playlist
export const savePlaylist = (data) => {
  return axiosInstance.post("play/createPlaylist", data, {headers: {
    "Content-Type": "multipart/form-data",
  }},);
};

//get playlist
export const PlaysList = (data)=>{
    return axiosInstance.get("play/playlists" ,data)
}

//get playlist of one user
export const PlaysListUser = (data)=>{
  return axiosInstance.get("play/playlistsuser" ,data)
}

//upadte playlist
export const updatePlaylist = (id,data)=>{
    return axiosInstance.put(`play/playlists/${id}` , data)
}

//delete playlist
export const userplaylistdelete = ( id ,data)=>{
    return axiosInstance.delete(`play/playlists/${id}` , data)
}

//get playlist ♥
export const playlistfav = ()=>{
   return axiosInstance.get(`play/playlistsuser`)
}

