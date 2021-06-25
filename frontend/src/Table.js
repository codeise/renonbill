import React from "react"
import BootstrapTable from 'react-bootstrap-table-next';
import DataTable from 'react-data-table-component';
import Card from "react-bootstrap/Card";

function Table(props) {
    /*const selectRow = {
        mode: props.multiselect ? 'checkbox' : 'radio',
        clickToSelect: true,
        classes: 'selection-row',
        bgColor: '#E3EBF3'
    }*/
    return (
        /* <BootstrapTable
             keyField='id'
             data={props.products}
             columns={props.columns}
             selectRow={selectRow}
             className="mt-2"
         />    )*/
        <Card style={{height: '100%'}} className="MuiPaper-elevation1">
            <DataTable
                title="Projects"
                data={props.items}
                columns={props.columns}
                highlightOnHover
                theme="solarized"
            />
        </Card>
    )

}

export default Table