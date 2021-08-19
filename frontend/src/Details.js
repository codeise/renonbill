import {Col} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import DataTable from "react-data-table-component";
import Row from "react-bootstrap/Row";
import React from "react";
import {cases_table_columns, detailsColumns, energyBalanceColumns} from "./tables_columns";
import {conditionalDetailsCellStyles, conditionalRowStyles, detailsStyles, tableStyles} from "./common_styles";
import {detailsData, energyBalanceData, uvData} from "./mock_data";

function Details(props) {
    return <Row>
        <Col sm="12">
            <Card>
                <DataTable
                    disabled={props.tableDisabled}
                    data={props.data}
                    columns={cases_table_columns}
                    title={""}
                    customStyles={tableStyles}
                    theme="solarized"
                    noHeader={true}
                    selectableRows={false}
                />
            </Card>
            <Card className="mt-3">
                <DataTable
                    data={detailsData}
                    columns={detailsColumns}
                    customStyles={detailsStyles}
                    conditionalRowStyles={conditionalDetailsCellStyles}
                    noHeader={true}
                />
            </Card>
            <Card className="mt-4">
                <DataTable
                    data={energyBalanceData}
                    columns={energyBalanceColumns}
                    customStyles={detailsStyles}
                    conditionalRowStyles={conditionalRowStyles}
                    noHeader={true}
                />
            </Card>


        </Col>
    </Row>
}

export default Details