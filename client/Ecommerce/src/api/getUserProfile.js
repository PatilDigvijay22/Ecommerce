import axios from 'axios';

const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
console.log("Backend URL in fetchProduct.js:", backendURL);
const token = localStorage.getItem('token') || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzEyYmVkZDE4NmRhMWRmOTZhZWEyNyIsImlhdCI6MTc2NDgzMDI1OCwiZXhwIjoxNzY0ODQ4MjU4fQ.dSAt3AzhxaFFvx3-1S3YotVdo6m_VOfHCYrdWR67Zf0";


const getUserProfile = async () => {
    try{
        const response = await axios.get(`${backendURL}/api/user/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    }
    catch(error){
        console.error("Error fetching user profile:", error);
        throw error;     
    }
}

export{
    getUserProfile
}