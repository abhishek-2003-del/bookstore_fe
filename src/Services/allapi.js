import axiosConfig from "./axiosConfig"
import { baseUrl } from "./baseUrl"


export const registerUser = async (reqBody)=>{
    return await axiosConfig('post',baseUrl+'/registerUser',reqBody)
}

export const loginUser = async (reqBody)=>{
    return await axiosConfig('post',baseUrl+'/loginUser',reqBody)
}

export const googleLoginApi = async (reqBody)=>{
    return await axiosConfig('post',baseUrl+'/googleLogin',reqBody)
}

export const addBook = async (reqBody,reqHeader)=>{
    return await axiosConfig('post',baseUrl+'/addBook',reqBody,reqHeader)
}

export const getLimitedBook = async ()=>{
    return await axiosConfig('get',baseUrl+'/limitedBooks',"")
}

export const getAllBooks = async (reqHeader) =>{
    return await axiosConfig('get',baseUrl+'/getBook',"",reqHeader)
}

export const getSingleBook = async (id,reqHeader) =>{
    return await axiosConfig('get',`${baseUrl}/singleBook/${id}`,"",reqHeader)
} 

export const getUserDetails = async (reqHeader) =>{
    return await axiosConfig('get',`${baseUrl}/userDetails`,"",reqHeader)
}

export const updateProfile = async (id,reqBody,reqHeader)=>{
    return await axiosConfig('patch',`${baseUrl}/${id}/updateProfile`,reqBody,reqHeader)
}

export const applyJob = async (reqBody,reqHeader)=>{
    return await axiosConfig('post',baseUrl+'/applyjob',reqBody,reqHeader)
}


export const buyBook = async(reqBody,reqHeader)=>{
    return await axiosConfig('post',baseUrl+'/buybook',reqBody,reqHeader)
}