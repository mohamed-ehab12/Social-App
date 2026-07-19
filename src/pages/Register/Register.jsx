import React, { useState } from 'react'
import { Alert, Button, Checkbox, Label, Radio, TextInput } from "flowbite-react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; 
import axios from 'axios';
import { RotatingLines } from 'react-loader-spinner';
import { useNavigate } from 'react-router-dom';

export default function Register() {``
  // Msg 
  const [responseMsg, setResponseMsg] = useState()
  const [loading, setLoading] = useState()
 const navigate = useNavigate()
  // Schema
  const registerSchema = z.object({
    name: z.string().min(3, "min chars 3").max(10, "max chars 10"),
    email: z.string().email("Invalid email"),
    password: z.string().regex(
     /^.{8,}$/,
      "Password must contain uppercase, lowercase, number and special char"
    ),
    rePassword: z.string(),
    dateOfBirth: z.string().refine((date) => new Date(date) < new Date(), {
      message: "Date must be in the past"
    }),
    gender: z.string().min(1, "Gender is required")
  }).refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"]
  });

  // validation
  const { register, handleSubmit, formState } = useForm({
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      dateOfBirth: '',
      gender: '',
      password: '',
      rePassword: '',
    }
  })

  // send data
 async function sendData(values) {
  setLoading(true);
  try {
    const { data } = await axios.post('https://route-posts.routemisr.com/users/signup ', values); 
    console.log("API Response:", data);

    if (data.success) {
      setResponseMsg(data.message); 

      setTimeout(() => {
        navigate('/Login');
      }, 2000);

    } else {
      setResponseMsg(data.message || 'Something went wrong'); 
    }

  } catch (err) {  
    console.log("API Error:", err.response?.data);

    if (err.response?.data?.errors) {
      const errorMsg = Object.values(err.response.data.errors).join(", ");
      setResponseMsg(errorMsg);
    } else {
      setResponseMsg('Something went wrong');
    }

  } finally {
    setLoading(false);
  }
} 
  return <>
    <form onSubmit={handleSubmit(sendData)} className="flex w-full md:w-[75%] mx-auto p-4 bg-gray-600 flex-col gap-4">
      
      {/* name */}
      <div>
        <Label htmlFor="name">Name</Label>
        <TextInput {...register('name')} id="name" type="text" />
        {formState.errors.name && (
          <p className="text-red-500 text-sm">{formState.errors.name.message}</p>
        )}
      </div>

      {/* email */}
      <div>
        <Label htmlFor="email1">Your Email</Label>
        <TextInput {...register('email')} id="email1" type="email" placeholder="name@flowbite.com" />
        {formState.errors.email && (
          <p className="text-red-500">{formState.errors.email.message}</p>
        )}
      </div>

      {/* password */}
      <div>
        <Label htmlFor="password1">Your Password</Label>
        <TextInput {...register('password')} id="password1" type="text" />
        {formState.errors.password && (
          <p className="text-red-500">{formState.errors.password.message}</p>
        )}
      </div>

      {/* RE password */}
      <div>
        <Label htmlFor="rePassword">Re-enter Password</Label>
        <TextInput {...register('rePassword')} id="rePassword" type="text" />
        {formState.errors.rePassword && (
          <p className="text-red-500">{formState.errors.rePassword.message}</p>
        )}
      </div>

      {/* DOB */}
      <div>
        <Label htmlFor="dateOfBirth">Date of Birth</Label>
        <TextInput {...register('dateOfBirth')} id="dateOfBirth" type="date" />
        {formState.errors.dateOfBirth && (
          <p className="text-red-500">{formState.errors.dateOfBirth.message}</p>
        )}
      </div>

      {/* gender */}
      <div className="flex items-center gap-2">
        <Radio id="male" {...register('gender')} value="male" defaultChecked />
        <Label htmlFor="male">Male</Label>
      </div>
      <div className="flex items-center gap-2">
        <Radio id="female" {...register('gender')} value="female" {...register('gender')} />
        <Label htmlFor="female">Female</Label>
      </div>

      {/* response message */}
      {responseMsg && (
        <Alert color={responseMsg.type}>
          {responseMsg.text}
        </Alert>
      )}

      {/* remember me */}
      <div className="flex items-center gap-2">
        <Checkbox id="remember" />
        <Label htmlFor="remember">Remember me</Label>
      </div>

      {/* submit button */}
      <Button type="submit">
        {loading ? (
          <RotatingLines
            visible={true}
            height="40"
            width="40"
            color="#09c"
            strokeWidth="5"
            animationDuration="0.75"
            ariaLabel="rotating-lines-loading"
          />
        ) : 'Submit'}
      </Button>

    </form>
  </>
}

