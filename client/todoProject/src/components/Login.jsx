import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { userLogin } from '../api/fetchApi';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

function Login() {

    const [user,setUser]=useState({
        username:"",password:""
    })

    const navigate=useNavigate()

    const formSubmit=()=>{
        const {username,password}=user
        if(!username || !password){
            toast("Invalid input")
        }
        else{
            userLogin(user).then((res)=>{
                console.log(res.data);
                toast("Data added")
                sessionStorage.setItem("token",res.data.token)
                navigate('home')
               
            }).catch((err)=>{
                toast("Invalid username or password")
            })
        }
    }


  return (
    <div className='d-flex justify-content-center align-items-center mt-5'>
            <div className='w-50 p-3 border shadow'>
                <FloatingLabel controlId="username" label="Username" className='mt-2'>
                    <Form.Control type="text" placeholder="username" onChange={(e)=>{setUser({...user,username:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="Password" label="Password" className='mt-2'>
                    <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                </FloatingLabel>

                <div className='d-flex justify-content-center mt-2'>
                    <button className='btn btn-info mx-2' onClick={formSubmit}>Login</button>
                    <Link className='btn btn-info' to={'register'}>SignUp</Link>
                </div>

            </div>
        </div>
  )
}

export default Login