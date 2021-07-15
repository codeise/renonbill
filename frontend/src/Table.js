import React from "react"
import Card from "react-bootstrap/Card";
import DataTable, {createTheme} from 'react-data-table-component';

function Table(props) {
    createTheme('solarized', {
        striped: {
            default:  '#eaeaea'// ENTER YOU NEW COLOR HERE
        },
    })
    return (
        <Card style={{height: '100%'}} className="MuiPaper-elevation1 mt-4">
            <DataTable
                striped={true}
                title={props.title}
                data={props.items}
                columns={props.columns}
                highlightOnHover
                theme="solarized"
                customStyles={props.customStyles}
                actions={props.actions}
                selectableRows
                selectableRowsHighlight
            />
        </Card>
    )

}

export default Table