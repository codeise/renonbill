import React, {useEffect, useState} from "react"
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import {XSquare} from "react-bootstrap-icons";
import DeleteUserModal from "./DeleteUserModal";
import AddUserModal from "./AddUserModal";
import {fetch} from "./commonFunctions";
import Table from "./Table";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

function Users(props) {
    const MySwal = withReactContent(Swal)

    const prefix = props.prefix + "Users_"
    const [showAdd, setAddShow] = useState(false);
    const [deleteID, setDeleteID] = useState(null)
    const users = props.state ? props.state[prefix + "users"] : null;
    const current_user = props.state ? props.state[prefix + "current_user"] : null;

    const handleDeleteClose = () => {
        setDeleteID(null)
    };
    const handleDeleteShow = (id) => {
        setDeleteID(id)
    };
    const handleDelete = (r) => {
        console.log(r)
        if (r.status !== 500) {
            fetchUsers().then(() => handleDeleteClose())
        } else {
            MySwal.fire({
                title: "Invalid Operation!",
                text: "The user has projects related to it and it can't be deleted!"
            })
        }
    }
    const handleAddClose = () => {
        setAddShow(false)
    };
    const handleAddShow = () => {
        setAddShow(true)
    };
    const handleAdd = () => {
        fetchUsers().then(() => handleAddClose())
    }
    const actions = [];
    if (current_user && current_user.data && current_user.data.is_superuser) {
        actions.push(<Button variant="primary" className="mt-add-button" size="sm" onClick={handleAddShow}>Add
            User</Button>);
    }
    const columns = [
        {
            name: 'ID',
            selector: 'id'
        },
        {
            name: 'User Name',
            selector: 'username'
        },
        {
            name: 'Email',
            selector: 'email'
        },
        {
            cell: row => {
                return current_user && current_user.data && current_user.data.is_superuser
                && (row.id !== current_user.data.id) ?
                    <Button variant="danger" size="sm" onClick={() => handleDeleteShow(row.id)}><XSquare/></Button>
                    : null
            },
            allowOverflow: true,
            button: true,
            width: '56px',
        }];

    function fetchUsers() {
        return fetch('http://127.0.0.1:8000/api/users/', "GET", {}, props.dispatch,
            prefix + "users")
    }

    useEffect(() => {
        if (props.dispatch) {
            fetch('http://127.0.0.1:8000/api/users/' + localStorage.getItem("user_id"), "GET", {},
                props.dispatch, prefix + "current_user").then(() => fetchUsers())
        }
    }, [props.dispatch])

    return (
        (users && !users.isLoading && current_user && !current_user.isLoading) ?
            <div>
                <div className="row">
                    {deleteID ? <DeleteUserModal deleteID={deleteID} handleClose={handleDeleteClose}
                                                 handleDelete={handleDelete}/> : null}
                </div>
                <div className="row">
                    {showAdd ? <AddUserModal handleClose={handleAddClose} handleSave={handleAdd}/> : null}
                </div>
                <Card style={{height: '100%'}} className="MuiPaper-elevation1 mt-4">

                    <Card.Body>
                        <div className="d-flex">
                            <div style={{width: "110px"}}>Current user:</div>
                            <div className="ml-3">{current_user.data.username}</div>
                        </div>
                        <div className="mt-4 d-flex">
                            <div style={{width: "110px"}}>Constants file:</div>
                            <div className="ml-3">constants1.xlsx</div>
                            <Button variant="warning" size="sm" className="constants-button">Upload new constants
                                file</Button>
                            <Button variant="warning" size="sm" className="constants-button">Download constants
                                file</Button>
                        </div>

                    </Card.Body>
                </Card>
                <Table
                    className="mt-4"
                    title="Users"
                    data={users.data}
                    columns={columns}
                    highlightOnHover
                    selectableRows={false}
                    theme="solarized"
                    actions={actions}
                />
            </div> : null
    )

}

export default Users