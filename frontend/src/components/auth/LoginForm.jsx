import React, { useState } from 'react'

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from '@/components/ui/card'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {useFormStatus} from 'react-dom'
import { Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router'

import api from '../../lib/api/apiClient'
import { useMutation } from '@tanstack/react-query'
import useAuthStore from '../../lib/store/authStore'



function SubmitButton (){

   const {pending}= useFormStatus()
    return (
        <Button type="submit" className="w-full cursor-pointer">
            {pending? (<span className='flex -items-center gap-2'><Loader2 /> creating acount...</span>): ("LogIn") }
        </Button>
    )
}





const LoginForm = () => {

    const navigate=useNavigate()
    const [isLoading,setIsLoading]=useState()
    

    const { setAuth } =useAuthStore()



const [formValues, setFormValues] = useState({
       
        email: '',
        password: '',
       
    })
    const [error, setError] = useState(null)

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormValues({
            ...formValues,
            [name]: value
        })
    }

     const loginMutation = useMutation({
        mutationFn: async (credentials) => {
            const response = await api.post('/auth/login', credentials)
            return response.data
        },
      onSuccess: (data) => {
    if (data.success && data.token && data.user) {
        setAuth(data.user, data.token);
        navigate('/dashboard');
    }
},
       onError: (err) => {
    console.error("err", err)

    if (
        err?.response &&
        err.response.data &&
        err.response.data.message
    ) {
        setError(err.response.data.message)
    } else {
        setError("An error occurred during registration")
    }
}
    })

     const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        if ( !formValues.email || !formValues.password) {
            setError('All fields are required')
            return
        }

        loginMutation.mutate({
            
            email: formValues.email,
            password: formValues.password
        })
    }












  return (
    <Card className="w-full border-border">
        <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-xl text-center">
                    signIn
            </CardTitle>
            <CardDescription className="text-center">
                enter your credentials to access your acount
            </CardDescription>
            <form onSubmit={handleSubmit}>
                <CardContent className='space-y-4 pt-0'>
                 {
                        error&&(
                            <div className='p-3 bg-destructive/10 text-destructive text-sm rounded-md'>
                                {error}
                            </div>
                        )
                    }


               <div className='space-y-2'>
                    <div className='text-sm font-medium text-left'>
                        email
                    </div>
                    <Input name="email"  placeholder="john@gmail.com"  required value={formValues.email}  onChange={handleInputChange}   />


              </div>


               <div className='space-y-2'>
                    <div className='text-sm font-medium text-left'>
                        password
                    </div>
                    <Input name="password"  type="password"  placeholder="*****"  required value={formValues.password}  onChange={handleInputChange}  />


              </div>



              
               <div className='py-6 '>
                    <SubmitButton/>

                </div>
                </CardContent>
               
                <CardFooter className="flex justify-center pt-0">
                    <div className='text-center text-sm'> don't have an acount ? <a onClick={()=>navigate('/register')} className='text-primary hover:underline cursor-pointer'>sign up</a></div>
                </CardFooter>
            </form>

        </CardHeader>

    </Card>
  )
}

export default LoginForm
