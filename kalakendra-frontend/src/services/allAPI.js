import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"

// API Calls
export const registerAPI = (reqBody) => {
    return commonAPI('POST', `${serverURL}/api/register`, reqBody, {})
}

export const loginAPI = (reqBody) => {
    return commonAPI('POST', `${serverURL}/api/login`, reqBody, {})
}

export const GoogleLoginAPI = (reqBody) => {
    return commonAPI('POST', `${serverURL}/api/google-login`, reqBody, {})
}

export const getArtistProfileAPI = (reqHeader) => {
  return commonAPI("GET", `${serverURL}/api/artist/profile`, {}, reqHeader);
};

export const updateArtistAPI = (reqBody, reqHeader) => {
    return commonAPI('PUT', `${serverURL}/api/updateArtist`, reqBody, reqHeader);
}

export const getAllArtistsAPI = (searchKey = "", reqHeader) => {
    return commonAPI("GET", `${serverURL}/api/artist/all?search=${searchKey}`, "", reqHeader);
};


// Get a single artist by ID
export const getArtistByIdAPI = (id, reqHeader) => {
    return commonAPI("GET", `${serverURL}/api/artist/${id}`, "", reqHeader);
};



//---------------------------------AdminProfile-------------------------------
export const updateAdminAPI = (reqBody, reqHeader) => {
    return commonAPI('PUT', `${serverURL}/api/updateAdmin`, reqBody, reqHeader)
}

export const getAdminDetailsAPI = (reqHeader) => {
    return commonAPI('GET', `${serverURL}/api/admin-Details`, "", reqHeader)
}

