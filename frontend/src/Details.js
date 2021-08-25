import {Col} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import DataTable from "react-data-table-component";
import Row from "react-bootstrap/Row";
import React, {useEffect} from "react";
import {detailsColumns, energyBalanceColumns} from "./tables_columns";
import {conditionalDetailsCellStyles, conditionalRowStyles, detailsStyles, tableStyles} from "./common_styles";
import CasesTable from "./CasesTable";
import {fetchConsumptionData} from "./CoreFunctions";
import {units_currencies_map, units_map_indices} from "./constants";

function Details(props) {
    const prefix = props.prefix + "Details_"
    const {dispatch, state, project_id} = props
    const consumptionData = state[prefix + "consumptionData"]
    const unit_option = state["Project_params"].unit_option
    const unit_name = units_map_indices[unit_option];
    const currency_name = units_currencies_map[unit_option];

    const {
        current_heating_en_losses,
        current_dhw_en_losses,
        planned_heating_en_losses,
        planned_dhw_en_losses,
        saved_heating_en_losses,
        saved_dhw_en_losses,
        current_heating_fuel_en_consumption,
        current_dhw_fuel_en_consumption,
        planned_heating_fuel_en_consumption,
        planned_dhw_fuel_en_consumption,
        saved_heating_fuel_en_consumption,
        saved_dhw_fuel_en_consumption,
        current_heating_electric_en_consumption,
        current_dhw_electric_en_consumption,
        planned_heating_electric_en_consumption,
        planned_dhw_electric_en_consumption,
        saved_heating_electric_en_consumption,
        saved_dhw_electric_en_consumption,
        current_heating_solar_en_exploitation,
        current_dhw_solar_en_exploitation,
        planned_heating_solar_en_exploitation,
        planned_dhw_solar_en_exploitation,
        saved_heating_solar_en_exploitation,
        saved_dhw_solar_en_exploitation,
        current_heating_primary_en_consumption,
        current_dhw_primary_en_consumption,
        planned_heating_primary_en_consumption,
        planned_dhw_primary_en_consumption,
        saved_heating_primary_en_consumption,
        saved_dhw_primary_en_consumption,
        current_heating_fuel_en_bill,
        current_dhw_fuel_en_bill,
        planned_heating_fuel_en_bill,
        planned_dhw_fuel_en_bill,
        saved_heating_fuel_en_bill,
        saved_dhw_fuel_en_bill,
        current_heating_electric_en_bill,
        current_dhw_electric_en_bill,
        planned_heating_electric_en_bill,
        planned_dhw_electric_en_bill,
        saved_heating_electric_en_bill,
        saved_dhw_electric_en_bill,
        current_heating_en_bill,
        current_dhw_en_bill,
        planned_heating_en_bill,
        planned_dhw_en_bill,
        saved_heating_en_bill,
        saved_dhw_en_bill,
    } = consumptionData;

    const detailsData = [
        {
            vertical_column: "energy losses",
            current_heating: current_heating_en_losses,
            current_dhw: current_dhw_en_losses,
            planned_heating: planned_heating_en_losses,
            planned_dhw: planned_dhw_en_losses,
            savings_heating: saved_heating_en_losses,
            savings_dhw: saved_dhw_en_losses,
            unit: unit_name
        },
        {
            vertical_column: "fuel consumption",
            current_heating: current_heating_fuel_en_consumption,
            current_dhw: current_dhw_fuel_en_consumption,
            planned_heating: planned_heating_fuel_en_consumption,
            planned_dhw: planned_dhw_fuel_en_consumption,
            savings_heating: saved_heating_fuel_en_consumption,
            savings_dhw: saved_dhw_fuel_en_consumption,
            unit: unit_name
        },
        {
            vertical_column: "electric consumption",
            current_heating: current_heating_electric_en_consumption,
            current_dhw: current_dhw_electric_en_consumption,
            planned_heating: planned_heating_electric_en_consumption,
            planned_dhw: planned_dhw_electric_en_consumption,
            savings_heating: saved_heating_electric_en_consumption,
            savings_dhw: saved_dhw_electric_en_consumption,
            unit: unit_name
        },
        {
            vertical_column: "solar consumption",
            current_heating: current_heating_solar_en_exploitation,
            current_dhw: current_dhw_solar_en_exploitation,
            planned_heating: planned_heating_solar_en_exploitation,
            planned_dhw: planned_dhw_solar_en_exploitation,
            savings_heating: saved_heating_solar_en_exploitation,
            savings_dhw: saved_dhw_solar_en_exploitation,
            unit: unit_name
        },
        // {
        //     vertical_column: "primary consumption",
        //     current_heating: current_heating_primary_en_consumption,
        //     current_dhw: current_dhw_primary_en_consumption,
        //     planned_heating: planned_heating_primary_en_consumption,
        //     planned_dhw: planned_dhw_primary_en_consumption,
        //     savings_heating: saved_heating_primary_en_consumption,
        //     savings_dhw: saved_dhw_primary_en_consumption,
        //     unit: ""
        // },
        {
            vertical_column: "",
            current_heating: "",
            current_dhw: "",
            planned_heating: "",
            planned_dhw: "",
            savings_heating: "",
            savings_dhw: "",
            unit: ""
        },
        {
            vertical_column: "fuel energy bill",
            current_heating: current_heating_fuel_en_bill,
            current_dhw: current_dhw_fuel_en_bill,
            planned_heating: planned_heating_fuel_en_bill,
            planned_dhw: planned_dhw_fuel_en_bill,
            savings_heating: saved_heating_fuel_en_bill,
            savings_dhw: saved_dhw_fuel_en_bill,
            unit: currency_name
        },
        {
            vertical_column: "electric energy bill",
            current_heating: current_heating_electric_en_bill,
            current_dhw: current_dhw_electric_en_bill,
            planned_heating: planned_heating_electric_en_bill,
            planned_dhw: planned_dhw_electric_en_bill,
            savings_heating: saved_heating_electric_en_bill,
            savings_dhw: saved_dhw_electric_en_bill,
            unit: currency_name
        },
        {
            vertical_column: "energy bill",
            current_heating: current_heating_en_bill,
            current_dhw: current_dhw_en_bill,
            planned_heating: planned_heating_en_bill,
            planned_dhw: planned_dhw_en_bill,
            savings_heating: saved_heating_en_bill,
            savings_dhw: saved_dhw_en_bill,
            unit: currency_name
        },
        {
            vertical_column: "intervention cost",
            current_heating: "",
            current_dhw: "",
            planned_heating: "",
            planned_dhw: "",
            savings_heating: "",
            savings_dhw: "21618 ",
            unit: currency_name
        },
        {
            vertical_column: "",
            current_heating: "current",
            current_dhw: "current",
            planned_heating: "planned",
            planned_dhw: "planned",
            savings_heating: "savings",
            savings_dhw: "savings",
            unit: ""
        },
    ]

    useEffect(() => {
        fetchConsumptionData(dispatch, props.project_id)
    }, [])

    return <Row>
        <Col sm="12">
            <Card>
                <CasesTable state={state} dispatch={dispatch} prefix={"Project_"} project_id={project_id}
                            disableUI={true}
                            onSelectedRowsChange={o => {
                                let case_ids
                                if (o.selectedCount > 0) {
                                    case_ids = o.selectedRows.map(row => row.id)
                                } else {
                                    case_ids = null
                                }

                                fetchConsumptionData(dispatch, props.project_id, case_ids)
                            }}/>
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
            {/*<Card className="mt-4">*/}
            {/*    <DataTable*/}
            {/*        data={energyBalanceData}*/}
            {/*        columns={energyBalanceColumns}*/}
            {/*        customStyles={detailsStyles}*/}
            {/*        conditionalRowStyles={conditionalRowStyles}*/}
            {/*        noHeader={true}*/}
            {/*    />*/}
            {/*</Card>*/}


        </Col>
    </Row>
}

export default Details