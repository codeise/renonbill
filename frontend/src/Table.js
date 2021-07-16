import React from "react"
import Card from "react-bootstrap/Card";
import DataTable from 'react-data-table-component';

function Table(props) {
    return (
        <Card style={{height: '100%'}} className="MuiPaper-elevation1 mt-4">
            <DataTable
                {...props}
                highlightOnHover
                theme="solarized"
                selectableRows
                selectableRowsHighlight
            />
        </Card>
    )

}

export default Table