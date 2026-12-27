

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
import React, { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import api from '../../lib/api/apiClient'







const RegisterForm = () => {




 // State for form values
    const [formValues, setFormValues] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [error, setError] = useState(null)

    const registerMutation = useMutation({
        mutationFn: async (userData) => {
            const response = await api.post('/auth/register', userData)
            return response.data
        },
        onSuccess: () => {
            navigate('/login')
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

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormValues({
            ...formValues,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        if (!formValues.name || !formValues.email || !formValues.password) {
            setError('All fields are required')
            return
        }

        if (formValues.password !== formValues.confirmPassword) {
            setError('Passwords do not match')
            return
        }

        registerMutation.mutate({
            name: formValues.name,
            email: formValues.email,
            password: formValues.password
        })
    }






    const navigate=useNavigate();
  return (
    <Card className="w-full border-border">
        <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-xl text-center">
                    create an acount 
            </CardTitle>
            <CardDescription className="text-center">
                enter your details to register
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
                        Full name
                    </div>
                    <Input name="name"  placeholder="john doe"  required  value={formValues.name}  onChange={handleInputChange} />



              </div>


               <div className='space-y-2'>
                    <div className='text-sm font-medium text-left'>
                        email
                    </div>
                    <Input name="email"  placeholder="john@gmail.com"  required value={formValues.email}  onChange={handleInputChange} />


              </div>


               <div className='space-y-2'>
                    <div className='text-sm font-medium text-left'>
                        password
                    </div>
                    <Input name="password"  type="password"  placeholder="*****"  required value={formValues.password}  onChange={handleInputChange} />
 


              </div>



              
               <div className='space-y-2'>
                    <div className='text-sm font-medium text-left'>
                        Confirmpassword
                    </div>
                    <Input name="confirmPassword"  placeholder="******"  type="password" required value={formValues.confirmPassword}  onChange={handleInputChange} />
 


              </div>
               <div className='py-6 px-6'>
                   <Button type="submit" className="w-full cursor-pointer">
            {registerMutation.isPending? (<span className='flex items-center gap-2'><Loader2 /> creating acount...</span>): ("create acount") }
        </Button>
                </div>
                </CardContent>
               
                <CardFooter className="flex justify-center pt-0">
                    <div className='text-center text-sm'>already have an acount ? <a onClick={()=>navigate('/Login')} className='text-primary hover:underline cursor-pointer'>sign in</a></div>
                </CardFooter>
            </form>

        </CardHeader>

    </Card>
  )
}

export default RegisterForm
