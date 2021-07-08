import React, {useState} from "react"
import Card from "react-bootstrap/Card";
import DataTable from 'react-data-table-component';
import Button from "react-bootstrap/Button";
import {XSquare} from "react-bootstrap-icons";
import DeleteUserModal from "./DeleteUserModal";
import AddUserModal from "./AddUserModal";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";


const users = [
    {id: 1, name: 'Sejma', email: 'sejmacicak@gmail.com', constants: 'file.txt'},
    {id: 2, name: 'Muratcan', email: 'muratcanuzuner@gmail.com', constants: 'file1.txt'},
    {id: 3, name: 'Muhamed', email: 'muhamedcicak@gmail.com', constants: 'file2.txt'},
    {id: 4, name: 'Amir', email: 'amircicak@gmail.com', constants: 'file3.txt'},
    {id: 5, name: 'Edin', email: 'edindzeko@gmail.com', constants: 'file4.txt'},
]

function UsersTable() {
    const [showDelete, setDeleteShow] = useState(false);
    const handleDeleteClose = () => {
        setDeleteShow(false)
    };
    const handleDeleteShow = () => {
        setDeleteShow(true)
    };
    const [showAdd, setAddShow] = useState(false);
    const handleAddClose = () => {
        setAddShow(false)
    };
    const handleAddShow = () => {
        setAddShow(true)
    };
    const actions = (
        <Button variant="primary" className="mt-add-button" size="sm" onClick={handleAddShow}>Add User</Button>
    );
    const columns = [
        {
            name: 'ID',
            selector: 'id'
        },
        {
            name: 'User Name',
            selector: 'name'
        },
        {
            name: 'Email',
            selector: 'email'
        },
        {
            name: 'Constants',
            selector: 'constants'
        },
        {
            cell: row => <Button variant="danger" size="sm" onClick={handleDeleteShow}><XSquare/></Button>,
            allowOverflow: true,
            button: true,
            width: '56px', // custom width for icon button
        }];

    return (
        <div>
            <div className="row">
                {showDelete ? <DeleteUserModal handleClose={handleDeleteClose}/> : null}
            </div>
            <div className="row">
                {showAdd ? <AddUserModal handleClose={handleAddClose}/> : null}
            </div>
            <Card style={{height: '100%'}} className="MuiPaper-elevation1 mt-4">

                <Card.Body>
                    <div className="d-flex">
                        <div style={{width:"110px"}}>Current user: </div>
                        <div className="ml-3">Sejma</div>

                    </div>
                    <div className="mt-4 d-flex">
                        <div  style={{width:"110px"}}>Constants file:</div>
                        <div className="ml-3">test.xlsx</div>
                        <Button variant="warning" size="sm" className="constants-button">Upload new constants file</Button>
                        <Button variant="warning" size="sm" className="constants-button">Download constants file</Button>
                    </div>

                </Card.Body>
            </Card>
            <Card style={{height: '100%'}} className="MuiPaper-elevation1 mt-4">
                <DataTable
                    title="Users"
                    data={users}
                    columns={columns}
                    highlightOnHover
                    theme="solarized"
                    actions={actions}
                    selectableRowsHighlight
                />
            </Card>
        </div>
    )

}

export default UsersTable