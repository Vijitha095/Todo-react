import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { todoCreate } from '../api/fetchApi';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Add() {

    const [show, setShow] = useState(false);
    const [todo, setTodo] = useState({
        title:"",description:"",due_date:""
    });

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

   
    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    const formSubmit=()=>{
        const {title,description,due_date}=todo
        if(!title || !description || !due_date){
            toast("Invalid input")
        }
        else{
            todoCreate(todo,header).then((res)=>{
                console.log(res.data);
                toast("Todo added")
                handleClose()
            })
        }
    }

    return (
        <>
            <button className='btn btn-info' onClick={handleShow}>+Add Todo</button>


            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Todo</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <FloatingLabel controlId="title" label="Title" className='mt-2'>
                        <Form.Control type="text" placeholder="title" onChange={(e)=>{setTodo({...todo,title:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="description" label="Description" className='mt-2'>
                        <Form.Control type="text" placeholder="description" onChange={(e)=>{setTodo({...todo,description:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="due date" label="Due Date" className='mt-2'>
                        <Form.Control type="date" placeholder="duedate" onChange={(e)=>{setTodo({...todo,due_date:e.target.value})}}/>
                    </FloatingLabel>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={formSubmit}> 
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Add