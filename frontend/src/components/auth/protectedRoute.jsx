import React, { useEffect } from 'react'
import useAuthStore from '../../lib/store/authStore'
import { useQuery } from '@tanstack/react-query'
import { Navigate,useLocation } from 'react-router'
import { Loader2 } from 'lucide-react'
import api from '../../lib/api/apiClient'

const protectedRoute = ({ children }) => {

    const {user,setAuth,clearAuth,token}=useAuthStore()
   
    const {data,isLoading,error,isError,isSuccess} =useQuery({
        queryKey:['currentUser'],
        queryFn:async()=>{
            const response =await api.get('/auth/me',{
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
               return response.data
        },
        retry:1
    })

//error case
useEffect(()=>{
    if(isError){
        clearAuth();
    }

},[isError,error,clearAuth]);

//sucsess case

useEffect(()=>{
    if(isSuccess && data){
     setAuth(data,token)
    }
    

},[isSuccess,data,setAuth,token])


if(isLoading){
    return( <div className='flex h-screen items-center justify-center'><Loader2 className='animate-spin'/></div> )
}

        if(isError){
            return <Navigate to="/Login" state={{from:location}} replace />
        }
        if(!user){
               return <Navigate to="/Login" state={{from:location}} replace />
        }


  return children
}

export default protectedRoute
