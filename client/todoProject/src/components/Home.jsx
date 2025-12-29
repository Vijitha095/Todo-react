import React, { useEffect, useState } from 'react'
import { todoList,deleteTodo } from '../api/fetchApi'
import { Link } from 'react-router-dom'
import Add from './Add'
import { toast } from 'react-toastify'
import Edit from './Edit'

function Home() {

    const [todo, setTodo] = useState([])

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        'Content-type': 'application/json'
    }

    useEffect(() => {
        todoList(header).then((res) => {
            console.log(res.data);
            setTodo(res.data)
        })
    }, [])

    const dataDelete=(id)=>{
        deleteTodo(id,header).then((res)=>{
            console.log(res.data);
            toast("Todo deleted")
        })
    }


    return (
        <div className='d-flex flex-column justify-content-center align-items-center'>
            <div className='w-75 p-3 mt-4'>
                <h3 className='text-center'>Todos List</h3>
                <table className='table table-bordered table-primary text-dark table-striped table-hover'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>TITLE</th>
                            <th>DESCRIPTION</th>
                            <th>ADDED DATE</th>
                            <th>DUE DATE</th>
                            <th>STATUS</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            todo.length > 0 ?
                                todo.map((res) => 
                                    <tr>
                                        <td>{res.id}</td>
                                        <td>{res.title}</td>
                                        <td>{res.description}</td>
                                        <td>{res.added_date}</td>
                                        <td>{res.due_date}</td>
                                        <td>{res.status}</td>
                                        <td>
                                            <button className='btn btn-danger' onClick={()=>{dataDelete(res.id)}}>Delete</button>
                                            <Edit id={res.id}/> 
                                        </td>
                                    </tr>
                                )
                                : <h5>No todos</h5>
                        }
                    </tbody>
                </table>
            </div>

                            {/* <Link className='btn btn-info' to={'/add'}>+Add Todo</Link> */}
                           <Add/>
        </div>
    )
}

export default Home