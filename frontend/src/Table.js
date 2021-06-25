import React from "react"
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import DataTable from 'react-data-table-component';

function Table(props) {
    const actions = (
        <Button variant="primary" className="mt-add-button" size="sm" onClick={props.handleShow}>Add Project</Button>
    );
    return (
        <Card style={{height: '100%'}} className="MuiPaper-elevation1 mt-4">
            <DataTable
                title="Projects"
                data={props.items}
                columns={props.columns}
                highlightOnHover
                theme="solarized"
                actions={actions}
            />
        </Card>
    )

}

export default Table