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

//upadte playlist
export const updatePlaylist = (id,data)=>{
    return axiosInstance.put(`play/playlists/${id}` , data)
}
