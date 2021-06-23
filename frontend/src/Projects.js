import React from "react"

import BootstrapTable from 'react-bootstrap-table-next';

const columns = [{
    dataField: 'id',
    text: 'Product ID'
}, {
    dataField: 'name',
    text: 'Product Name'
}, {
    dataField: 'price',
    text: 'Product Price'
}];
const selectRow = {
    mode: 'checkbox',
    clickToSelect: true,
    classes: 'selection-row',
    bgColor: '#E3EBF3'
};
const products = [
    { id: 1, name: 'George', price: '2' },
    { id: 2, name: 'Jeffrey', price: '4' },
    { id: 3, name: 'Alice', price: '6' },
    { id: 4, name: 'Alice', price: '20' }
]

function Projects() {
    return (
        <BootstrapTable
            keyField='id'
            data={products}
            columns={columns}
            selectRow={selectRow}
        />
    )
}

export default Projects