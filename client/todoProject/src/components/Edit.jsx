import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { getTodo, editTodo } from '../api/fetchApi';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

function Edit({ id }) {

    const [todo, setTodo] = useState({
        title: "", description: "", due_date: "", status: ""
    })
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    useEffect(() => {
        getTodo(id, header).then((res) => {
            console.log(res.data);
            setTodo(res.data)
        })
    }, [])

    const formSubmit = () => {
        editTodo(id, todo, header).then((res) => {
            console.log(res.data);
            toast("Todo updated")
            handleClose()
        })
    }

    return (
        <>
            <button className='btn btn-info' onClick={handleShow}>Edit</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Todo</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <FloatingLabel controlId="title" label="Title" className='mt-2'>
                        <Form.Control type="text" placeholder="title" value={todo.title} onChange={(e) => { setTodo({ ...todo, title: e.target.value }) }} />
                    </FloatingLabel>
                    <FloatingLabel controlId="description" label="Description" className='mt-2'>
                        <Form.Control type="text" placeholder="description" value={todo.description} onChange={(e) => { setTodo({ ...todo, description: e.target.value }) }} />
                    </FloatingLabel>
                    <FloatingLabel controlId="due date" label="Due Date" className='mt-2'>
                        <Form.Control type="date" placeholder="duedate" value={todo.due_date} onChange={(e) => { setTodo({ ...todo, due_date: e.target.value }) }} />
                    </FloatingLabel>
                    
                    <FloatingLabel controlId="status" label="Status" className='mt-2'>
                        <Form.Select aria-label="Default select example"  onChange={(e)=>{setTodo({...todo,status:e.target.value})}}>
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                        </Form.Select>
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

export default Edit