import React from "react"
import BootstrapTable from 'react-bootstrap-table-next';

function Table(props) {
    const selectRow = {
        mode: props.multiselect ? 'checkbox' : 'radio',
        clickToSelect: true,
        classes: 'selection-row',
        bgColor: '#E3EBF3'
    }
    return (
        <BootstrapTable
            keyField='id'
            data={props.products}
            columns={props.columns}
            selectRow={selectRow}
            className="mt-2"
        />    )
}

export default Table