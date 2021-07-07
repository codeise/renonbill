import React from "react"
import Card from "react-bootstrap/Card";
import DataTable from 'react-data-table-component';
import Button from "react-bootstrap/Button";
import {BoxArrowUp, FolderSymlink} from "react-bootstrap-icons";

const users = [
    {id: 1, name: 'Sejma'},
    {id: 2, name: 'Muratcan'},
    {id: 3, name: 'Muhamed'},
    {id: 4, name: 'Amir'},
    {id: 5, name: 'Edin'},
]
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
        cell: row => <Button variant="success" size="sm"><FolderSymlink/></Button>,
        allowOverflow: true,
        button: true,
        width: '56px', // custom width for icon button
    }];

const actions = (
    <Button variant="primary" className="mt-add-button" size="sm">Add User</Button>
);
function UsersTable() {

    return (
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
    )

}

export default UsersTable