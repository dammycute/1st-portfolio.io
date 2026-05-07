import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const getSkills = async () => {
    const response = await axios.get(`${API_URL}/skills/`);
    return response.data;
};

export const getProjects = async () => {
    const response = await axios.get(`${API_URL}/projects/`);
    return response.data;
};

export const getExperience = async () => {
    const response = await axios.get(`${API_URL}/experience/`);
    return response.data;
};
