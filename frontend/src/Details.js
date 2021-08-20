import {Col} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import DataTable from "react-data-table-component";
import Row from "react-bootstrap/Row";
import React from "react";
import {detailsColumns, energyBalanceColumns} from "./tables_columns";
import {conditionalDetailsCellStyles, conditionalRowStyles, detailsStyles, tableStyles} from "./common_styles";
import {detailsData, energyBalanceData} from "./mock_data";
import CasesTable from "./CasesTable";

function Details(props) {
    const prefix = props.prefix + "Details_"
    const {dispatch, state, project_id} = props

    return <Row>
        <Col sm="12">
            <Card>
                <CasesTable state={state} dispatch={dispatch} prefix={prefix} project_id={project_id}/>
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