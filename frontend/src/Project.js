import React, {useEffect, useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {getErrorsHTML} from "./commonFunctions";
import {keyValueUpdateAction} from "./actions";
import {Col} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import {
    addCase,
    deleteCase,
    deselectAllCases,
    editCase,
    fetchCases, loadDefaultInput,
    updateSelectedCases,
    validateCase
} from "./Services/Case";
import Button from "react-bootstrap/Button";
import Header from "./Header";
import _ from "lodash";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";
import {BarChart, Bar} from 'recharts';
import Typography from "@material-ui/core/Typography";
import EditCaseFinancialAnalysis from "./EditCaseFinancialAnalysis";

const data = [
    {
        name: 'Page A',
        uv: 4000,
        pv: 2400,
        amt: 2400,
    },
    {
        name: 'Page B',
        uv: 3000,
        pv: 1398,
        amt: 2210,
    },
    {
        name: 'Page C',
        uv: 2000,
        pv: 9800,
        amt: 2290,
    },
    {
        name: 'Page D',
        uv: 2780,
        pv: 3908,
        amt: 2000,
    },
    {
        name: 'Page E',
        uv: 1890,
        pv: 4800,
        amt: 2181,
    },
    {
        name: 'Page F',
        uv: 2390,
        pv: 3800,
        amt: 2500,
    },
    {
        name: 'Page G',
        uv: 3490,
        pv: 4300,
        amt: 2100,
    },
    {
        name: 'Page D',
        uv: 2000,
        pv: 4300,
        amt: 1700,
    },
    {
        name: 'Page E',
        uv: 5500,
        pv: 3000,
        amt: 2500,
    },
    {
        name: 'Page F',
        uv: 5500,
        pv: 3000,
        amt: 2500,
    },
    {
        name: 'Page G',
        uv: 5000,
        pv: 3000,
        amt: 2500,
    },
    {
        name: 'Page H',
        uv: 4000,
        pv: 3000,
        amt: 2500,
    },
];

let columns = [
    {
        name: 'n',
        selector: 'table_index',
        sortable: true
    },
    {
        name: 'n dw',
        selector: 'common_params.dwelling_count',
        sortable: true
    },
    {
        name: 'n flo',
        selector: 'common_params.floor_count',
        sortable: true
    },
    {
        name: 'Country',
        selector: 'common_params.country',
        sortable: true
    },
    {
        name: 'City',
        selector: 'common_params.city',
        sortable: true
    },
    {
        name: 'Build. Type',
        selector: 'common_params.building_type',
        sortable: true
    },
    {
        name: 'Year',
        selector: 'common_params.building_year',
        sortable: true
    },
    {
        name: 'Floor Area',
        selector: 'common_params.floor_area',
        sortable: true
    },
];
let energyColumns = [
    {
        name: 'Energy khw',
        selector: 'energy',
    },
    {
        name: 'exp.values',
        selector: 'exp',
    },
    {
        name: '95% confidence',
        selector: 'confidence',
    },

];
let billColumns = [
    {
        name: 'Bill €',
        selector: 'bill',
        format: (row, index) => row.bill === "Bill At Risk" ? <div style={{fontWeight: 500}}>{row.bill}</div> : row.bill
    },
    {
        name: 'exp.values',
        selector: 'exp',
    },
    {
        name: '95% confidence',
        selector: 'confidence',
    },

];
let investColumns = [
    {
        name: 'Invest. €',
        selector: 'invest'
    },
    {
        name: 'exp.values',
        selector: 'exp',
    },
    {
        name: '95% confidence',
        selector: 'confidence',
    },
]
let detailsColumns = [
    {
        name: '',
        selector: 'vertical_column',
        format: (row, index) => row.vertical_column ?
            <div style={{fontWeight: 500}}>{row.vertical_column}</div> : row.vertical_column,
        minWidth: "150px",
        style: {
            backgroundColor: "rgb(150 145 132 / 8%)"
        }
    },
    {
        name: 'heating',
        selector: 'current_heating',
        format: (row, index) => row.current_heating === 'current' ?
            <div style={{fontWeight: 500}}>{row.current_heating}</div> : row.current_heating,
        center: true

    },
    {
        name: 'DHW',
        selector: 'current_dhw',
        format: (row, index) => row.current_dhw === 'current' ?
            <div style={{fontWeight: 500}}>{row.current_dhw}</div> : row.current_dhw,
        center: true
    },
    {
        name: 'heating',
        selector: 'planned_heating',
        format: (row, index) => row.planned_heating === 'planned' ?
            <div style={{fontWeight: 500}}>{row.planned_heating}</div> : row.planned_heating,
        style: {
            backgroundColor: "rgb(150 145 132 / 8%)"
        },
        center: true
    },
    {
        name: 'DHW',
        selector: 'planned_dhw',
        format: (row, index) => row.planned_dhw === 'planned' ?
            <div style={{fontWeight: 500}}>{row.planned_dhw}</div> : row.planned_dhw,
        style: {
            backgroundColor: "rgb(150 145 132 / 8%)"
        },
        center: true
    },
    {
        name: 'heating',
        selector: 'savings_heating',
        format: (row, index) => row.savings_heating === 'savings' ?
            <div style={{fontWeight: 500}}>{row.savings_heating}</div> : row.savings_heating,
        center: true
    },
    {
        name: 'DHW',
        selector: 'savings_dhw',
        format: (row, index) => row.savings_dhw === 'savings' ?
            <div style={{fontWeight: 500}}>{row.savings_dhw}</div> : row.savings_dhw,
        center: true
    },
    {
        name: '',
        selector: 'unit',
        center: true,
        style: {
            backgroundColor: "rgb(150 145 132 / 8%)"
        }
    },
]
let energyBalanceColumns = [
    {
        name: "", selector: "row_name",
        format: (row, index) => row.row_name === 'Heating' || row.row_name === 'Hot water' ?
            <div style={{fontSize: "14px", fontWeight: 500}}>{row.row_name}</div> :
            <div style={{fontWeight: 500}}>{row.row_name}</div>,
        minWidth: "380px"

    },
    {name: "current", selector: "current", center: true},
    {name: "planned", selector: "planned", center: true},
    {name: "difference", selector: "difference", center: true},
    {unit: "", selector: "unit", center: true},

]

const customStyles = {
    table: {
        style: {
            backgroundColor: "transparent",
        },
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            minHeight: '40px',
        }
    },
    headCells: {
        style: {
            fontSize: '14px',
            fontWeight: 600,
        },
    },
    headRow: {
        style: {
            backgroundColor: '#e6ebff',
            minHeight: '45px',
        },
    },
    header: {
        style: {
            fontSize: '16px',
            minHeight: '48px',
        },
    },
    cells: {
        style: {
            backgroundColor: "transparent",
            fontSize: '12px',
            /* paddingLeft: '8px', // override the cell padding for data cells
             paddingRight: '8px',*/
        },
    }
};
const energyStyles = {
    table: {
        style: {
            backgroundColor: "transparent",
        },
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            minHeight: '26px',
        }
    },
    headCells: {
        style: {
            fontSize: '13px',
            fontWeight: 500,
        },
    },
    headRow: {
        style: {
            backgroundColor: '#e6ebff',
            minHeight: '32px',
        },
    },
    cells: {
        style: {
            backgroundColor: "transparent",
            fontSize: '12px',
            /*   paddingLeft: '8px', // override the cell padding for data cells
               paddingRight: '8px',*/
        },
    }
};
const detailsStyles = {
    table: {
        style: {
            backgroundColor: "transparent",
        },
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            minHeight: '33px',
        }
    },
    headCells: {
        style: {
            fontSize: '14px',
            fontWeight: 500,
        },
    },
    headRow: {
        style: {
            backgroundColor: '#e6ebff',
            minHeight: '35px',
        },
    },
    header: {
        style: {
            fontSize: '16px',
            minHeight: '40px',
        },
    },
    cells: {
        style: {
            backgroundColor: "transparent",
            fontSize: '12px',
            textAlign: 'center'
        },
    }
};

const conditionalRowStyles = [
    {
        when: row => row.bill === "Total",
        style: {
            color: "#f15252",
        },

    },
    {
        when: row => row.energy === "Total",
        style: {
            color: "#f15252",
        },

    },
    {
        when: row => row.bill === "Bill At Risk",
        style: {
            backgroundColor: '#f0f3fd',
        },

    },
    {
        when: row => row.vertical_column,
        style: {
            minWidth: "350px"
        },

    },
    {
        when: row => row.row_name === "Heating" || row.row_name === "Hot water",
        style: {
            backgroundColor: '#f0f3fd',
        },

    },
]
const conditionalDetailsCellStyles = [
    {
        when: row => row.planned_heating,
        style: {
            /* backgroundColor: 'rgba(63, 195, 128, 0.9)',*/
        },

    }
]

function Project(props) {
    const MySwal = withReactContent(Swal)

    const prefix = "Project_"
    const id = props.match.params.id;
    const cases = {
        ...props.state[prefix + "cases"], data: props.state[prefix + "cases"].data.map((c, i) => {
            return {...c, table_index: i + 1}
        })
    }
    const energyData = [
        {energy: "lost", exp: 0, confidence: "90%"},
        {energy: "fuel", exp: 0, confidence: "70%"},
        {energy: "electric", exp: 0, confidence: "70%"},
        {energy: "Total", exp: 0, confidence: "70%"},
    ]
    const billData = [
        {bill: "fuel", exp: 0, confidence: "--%"},
        {bill: "electric", exp: 0, confidence: "--%"},
        {bill: "Total", exp: 0, confidence: "--%"},
        {bill: "Bill At Risk"},
        {bill: "VaR", exp: "0 [0]"},
        {bill: "CVaR", exp: "0 [0]"},
    ]
    const investData = [
        {invest: "intervention cost", exp: 0, confidence: "--%"},
        {invest: "VaR", exp: "0 [0]"},
        {invest: "CVaR", exp: "0 [0]"}
    ]
    const detailsData = [
        {
            vertical_column: "energy losses",
            current_heating: -408,
            current_dhw: 1526,
            planned_heating: 1609,
            planned_dhw: 1526,
            savings_heating: -2016,
            savings_dhw: 0,
            unit: "kWh"
        },
        {
            vertical_column: "fuel consumption",
            current_heating: 0,
            current_dhw: 2137,
            planned_heating: 0,
            planned_dhw: 0,
            savings_heating: 0,
            savings_dhw: 2137,
            unit: "kWh"
        },
        {
            vertical_column: "electric consumption",
            current_heating: 0,
            current_dhw: 0,
            planned_heating: 445,
            planned_dhw: 377,
            savings_heating: -445,
            savings_dhw: -377,
            unit: "kWh"
        },
        {
            vertical_column: "solar consumption",
            current_heating: 0,
            current_dhw: 0,
            planned_heating: 0,
            planned_dhw: 0,
            savings_heating: 0,
            savings_dhw: 0,
            unit: "kWh"
        },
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
            current_heating: 0,
            current_dhw: 151,
            planned_heating: 0,
            planned_dhw: 0,
            savings_heating: 0,
            savings_dhw: 151,
            unit: "€"
        },
        {
            vertical_column: "electric energy bill",
            current_heating: 0,
            current_dhw: 0,
            planned_heating: 68,
            planned_dhw: 58,
            savings_heating: -68,
            savings_dhw: -58,
            unit: "€"
        },
        {
            vertical_column: "energy bill",
            current_heating: 0,
            current_dhw: 151,
            planned_heating: 68,
            planned_dhw: 58,
            savings_heating: -68,
            savings_dhw: 93,
            unit: "€"
        },
        {
            vertical_column: "intervention cost",
            current_heating: "",
            current_dhw: "",
            planned_heating: "",
            planned_dhw: "",
            savings_heating: "",
            savings_dhw: "21618 ",
            unit: " €"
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
    const energyBalanceData = [
        {
            row_name: "Ewall = outward heat transfer (external walls)",
            current: 409,
            planned: 2425,
            difference: -2016,
            unit: "kWh"
        },
        {
            row_name: "Ewin = heat transfer across windows (conduction/convection)",
            current: 686,
            planned: 686,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "Efloor = heat transfer through the floor",
            current: 0,
            planned: 0,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "Eroof = heat transfer through the roof",
            current: 0,
            planned: 0,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "Ev = heat transfer due to ventilation (air exchange)",
            current: 571,
            planned: 571,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "Eis = internal heat source due to persons and equipment",
            current: -980,
            planned: -980,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "Eswin = solar radiation across the windows",
            current: -1093,
            planned: -1093,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "Heating",
            current: "",
            planned: "",
            difference: "",
            unit: ""
        },
        {
            row_name: "Ed = needed thermal energy",
            current: -408,
            planned: 1609,
            difference: -2016,
            unit: "kWh"
        },
        {
            row_name: "Ef = consumed fuel energy",
            current: 0,
            planned: 0,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "Eel = consumed electric energy",
            current: 0,
            planned: 445,
            difference: -445,
            unit: "kWh"
        },
        {
            row_name: "Hot water",
            current: "",
            planned: "",
            difference: "",
            unit: ""
        },
        {
            row_name: "DHW Ed = needed thermal energy",
            current: 1526,
            planned: 1526,
            difference: 0,
            unit: "kWh"
        },
        {
            row_name: "DHW Ef = consumed fuel energy",
            current: 2137,
            planned: 0,
            difference: 2137,
            unit: "kWh"
        },
        {
            row_name: "DHW Eel = consumed electric energy",
            current: 0,
            planned: 377,
            difference: -377,
            unit: "kWh"
        },

    ]
    const [tableDisabled, setTableDisabled] = useState(false)
    const temporaryCase = props.state[prefix + "EditCase_temporaryCase"]
    const inputsDisabled = cases.selected.length !== 1;

    function onClickSave(e) {
        const errors = validateCase(temporaryCase)
        const caseToEdit = cases.selected[0];

        const heating_current = props.state["Project_EquipmentSetup_heating_current"]
        const heating_planned = props.state["Project_EquipmentSetup_heating_planned"]
        const dhw_current = props.state["Project_EquipmentSetup_dhw_current"];
        const dhw_planned = props.state["Project_EquipmentSetup_dhw_planned"];
        const envelope_current = props.state["Project_EquipmentSetup_envelope_current"]
        const envelope_planned = props.state["Project_EquipmentSetup_envelope_planned"]

        const envelope_default_flag = props.state["Project_EquipmentSetup_envelope_default"]

        if (Object.keys(errors).length === 0) {
            props.dispatch(keyValueUpdateAction("Project_EditCase_validationErrors", {}))
            const current = {
                ...heating_current,
                ...dhw_current,
                ...envelope_current,
                window_flag: envelope_default_flag,
            }
            const planned = {
                ...heating_planned,
                ...dhw_planned,
                ...envelope_planned,
                window_flag: envelope_default_flag,
            }
            editCase(caseToEdit.id, caseToEdit.project_id, temporaryCase, current, planned).then(r => {
                if (r.status !== 200) {
                    MySwal.fire({
                        title: "Errors occurred!",
                        html: getErrorsHTML(r.data)
                    })
                } else {
                    fetchCases(caseToEdit.project_id, props.dispatch)
                        .then(() => {
                            deselectAllCases(props.dispatch)
                            loadDefaultInput(props.state, props.dispatch)
                            props.dispatch(keyValueUpdateAction("Project_lastAddedCaseID", null))
                        })
                }
            })
        } else {
            props.dispatch(keyValueUpdateAction("Project_EditCase_validationErrors", errors))
        }
    }

    function onClickCancel(e = null) {
        const caseToEdit = cases.selected[0];
        deselectAllCases(props.dispatch)
        loadDefaultInput(props.state, props.dispatch)
        const lastAddedCaseID = props.state["Project_lastAddedCaseID"];
        if (lastAddedCaseID) {
            deleteCase(lastAddedCaseID).then(r => {
                props.dispatch(keyValueUpdateAction("Project_lastAddedCaseID", null))
                props.dispatch(keyValueUpdateAction("Project_EditCase_validationErrors", {}))
                fetchCases(caseToEdit.project_id, props.dispatch)
            })
        }
    }

    const actions = (
        <div style={{zIndex: 1000}}>
            {!inputsDisabled ?
                <Button onClick={onClickSave} style={{zIndex: 1000}}
                        className="rb-button rb-green-button mr-3">&nbsp;&nbsp;Save&nbsp;&nbsp;</Button> : null}
            {!inputsDisabled ?
                <Button onClick={onClickCancel} style={{zIndex: 1000}}
                        className="rb-button rb-red-button">Cancel</Button> : null}
            {inputsDisabled ?
                <Button variant="primary" size="sm" className="rb-button rb-green-button" onClick={addEmptyCase}
                        style={{zIndex: 1000}}>Add
                    Case</Button> : null}
        </div>


    );

    useEffect(() => {
        if (props.dispatch) fetchCases(id, props.dispatch)
    }, [props.dispatch])

    useEffect(() => {
        setTableDisabled(cases.selected.length === 1 && !_.isEqual(cases.selected[0].common_params, temporaryCase))
    }, [cases.selected, temporaryCase])

    function addEmptyCase() {
        addCase(id, {}).then(r => {
            if (r.status === 201) {
                updateSelectedCases(props.dispatch, cases.selectedCount + 1, cases.selected.concat(r.data))
                props.dispatch(keyValueUpdateAction(prefix + "lastAddedCaseID", r.data.id))
            }
        }).then(() => fetchCases(id, props.dispatch))
    }

    function onSelectedRowsChange(o) {
        if (o.selectedCount === 0) {
            loadDefaultInput(props.state, props.dispatch)
        }
        updateSelectedCases(props.dispatch, o.selectedCount, o.selectedRows)
    }

    return (
        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>

                <Card.Body className="h-100 card-min-height"
                           style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Header comboboxVisible={true}/>
                    <Tabs defaultActiveKey="caseDefinition" id="tabs1" className="border-bottom mb-3 ml-0">
                        <Tab eventKey="caseDefinition" title="Case Definition" tabClassName="tab-text-color">
                            <Table
                                disabled={tableDisabled}
                                onSelectedRowsChange={onSelectedRowsChange}
                                data={cases.data}
                                columns={columns}
                                actions={actions}
                                title={""}
                                customStyles={customStyles}
                                selectableRowSelected={r => cases.selected.filter(c => c.id === r.id).length > 0}
                                selectableRows={true}
                                selectableRowsOnClick={true}
                                theme="solarized"
                                fixedHeader={true}
                                fixedHeaderScrollHeight={"30vh"}
                            />
                            <Row className="mt-3">
                                <Col sm="5">
                                    <EditCase caseToEdit={cases.selected.length === 1 ? cases.selected[0] : null}
                                              dispatch={props.dispatch} state={props.state}
                                              inputsDisabled={inputsDisabled}
                                              prefix={prefix}/>
                                </Col>
                                <Col sm="7">
                                    <EquipmentSetup caseToEdit={cases.selected.length === 1 ? cases.selected[0] : null}
                                                    dispatch={props.dispatch} state={props.state} prefix={prefix}
                                                    inputsDisabled={inputsDisabled}/>
                                </Col>
                            </Row>
                            <Row className="mt-3">
                                <Col sm="5">
                                </Col>
                                <Col sm="7">
                                    <EditCaseFinancialAnalysis inputsDisabled={inputsDisabled} dispatch={props.dispatch}
                                                               state={props.state} prefix={prefix}/>
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="details" title="Details">
                            <Row>
                                <Col sm="12">
                                    <Card>
                                        <DataTable
                                            disabled={tableDisabled}
                                            data={cases.data}
                                            columns={columns}
                                            title={""}
                                            customStyles={customStyles}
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
                        </Tab>
                        <Tab eventKey="engineeringAnalysis" title="Engineering Analysis">
                            <Row>
                                <Col sm="7">
                                    <div className="graphs-title">Energy (Planned)</div>
                                    <Row>

                                        <Col sm="4">
                                            <Typography color="textSecondary" className="graph-small-title">
                                                needed
                                            </Typography>
                                            <Card style={{width: "100%"}}>

                                                <BarChart width={180} height={180} data={data}>
                                                    <Bar dataKey="uv" fill="#8884d8"/>
                                                </BarChart>
                                            </Card>
                                            <div className="d-flex">
                                                <Typography color="textSecondary" className="graph-small-title">
                                                    {/*<div className="d-flex">*/}
                                                    {/*    <div className="mr-2">mean</div>*/}
                                                    {/*    <div className="mr-3 important-results">3132</div>*/}
                                                    {/*    <div className="mr-2">CB95%</div>*/}
                                                    {/*    <div className="important-results">3132</div>*/}
                                                    {/*</div>*/}
                                                </Typography>
                                            </div>
                                        </Col>
                                        <Col sm="4">
                                            <Typography color="textSecondary" className="graph-small-title">
                                                fuel
                                            </Typography>
                                            <Card style={{width: "100%"}}>
                                                <BarChart width={180} height={180} data={data}>
                                                    <Bar dataKey="uv" fill="#8884d8"/>
                                                </BarChart>
                                            </Card>
                                            <div className="d-flex">
                                                <Typography color="textSecondary" className="graph-small-title">
                                                    {/*<div className="d-flex">*/}
                                                    {/*    <div className="mr-2">mean</div>*/}
                                                    {/*    <div className="mr-3 important-results">3132</div>*/}
                                                    {/*    <div className="mr-2">CB95%</div>*/}
                                                    {/*    <div className="important-results">3132</div>*/}
                                                    {/*</div>*/}
                                                </Typography>
                                            </div>
                                        </Col>
                                        <Col sm="4">
                                            <Typography color="textSecondary" className="graph-small-title">
                                                electric
                                            </Typography>
                                            <Card style={{width: "100%"}}>
                                                <BarChart width={180} height={180} data={data}>
                                                    <Bar dataKey="uv" fill="#8884d8"/>
                                                </BarChart>
                                            </Card>
                                            <div className="d-flex">
                                                <Typography color="textSecondary" className="graph-small-title">
                                                    {/*<div className="d-flex">*/}
                                                    {/*    <div className="mr-2">mean</div>*/}
                                                    {/*    <div className="mr-3 important-results">3132</div>*/}
                                                    {/*    <div className="mr-2">CB95%</div>*/}
                                                    {/*    <div className="important-results">3132</div>*/}
                                                    {/*</div>*/}
                                                </Typography>
                                            </div>
                                        </Col>
                                    </Row>
                                    <div className="graphs-title mt-2">Bill (Planned)</div>
                                    <Row>
                                        <Col sm="4">
                                            <Typography color="textSecondary" className="graph-small-title">
                                                fuel
                                            </Typography>
                                            <Card style={{width: "100%"}}>
                                                <BarChart width={180} height={180} data={data}>
                                                    <Bar dataKey="uv" fill="#8884d8"/>
                                                </BarChart>
                                            </Card>
                                            <div className="d-flex">
                                                {/*<Typography color="textSecondary" className="graph-small-title">*/}
                                                {/*    <div className="d-flex">*/}
                                                {/*        <div className="mr-2">mean</div>*/}
                                                {/*        <div className="mr-3 important-results">3132</div>*/}
                                                {/*        <div className="mr-2">CB95%</div>*/}
                                                {/*        <div className="important-results">3132</div>*/}
                                                {/*    </div>*/}
                                                {/*</Typography>*/}
                                            </div>
                                        </Col>
                                        <Col sm="4">
                                            <Typography color="textSecondary" className="graph-small-title">
                                                electric
                                            </Typography>
                                            <Card style={{width: "100%"}}>
                                                <BarChart width={180} height={180} data={data}>
                                                    <Bar dataKey="uv" fill="#8884d8"/>
                                                </BarChart>
                                            </Card>
                                            <div className="d-flex">
                                                {/*<Typography color="textSecondary" className="graph-small-title">*/}
                                                {/*    <div className="d-flex">*/}
                                                {/*        <div className="mr-2">mean</div>*/}
                                                {/*        <div className="mr-3 important-results">3132</div>*/}
                                                {/*        <div className="mr-2">CB95%</div>*/}
                                                {/*        <div className="important-results">3132</div>*/}
                                                {/*    </div>*/}
                                                {/*</Typography>*/}
                                            </div>
                                        </Col>
                                        <Col sm="4">
                                            <Typography color="textSecondary" className="graph-small-title">
                                                energy bill
                                            </Typography>
                                            <Card style={{width: "100%"}}>
                                                <BarChart width={180} height={180} data={data}>
                                                    <Bar dataKey="uv" fill="#8884d8"/>
                                                </BarChart>
                                            </Card>
                                            <div className="d-flex">
                                                {/*<Typography color="textSecondary" className="graph-small-title">*/}
                                                {/*    <div className="d-flex">*/}
                                                {/*        <div className="mr-2">mean</div>*/}
                                                {/*        <div className="mr-3 important-results">3132</div>*/}
                                                {/*        <div className="mr-2">CB95%</div>*/}
                                                {/*        <div className="important-results">3132</div>*/}
                                                {/*    </div>*/}
                                                {/*</Typography>*/}
                                            </div>
                                        </Col>
                                    </Row>
                                    <div className="graphs-title mt-2">Intervention costs</div>
                                    <Row>
                                        <Col sm="4">
                                            <Card style={{width: "100%"}} className="mt-2">
                                                <BarChart width={180} height={180} data={data}>
                                                    <Bar dataKey="uv" fill="#8884d8"/>
                                                </BarChart>
                                            </Card>
                                            <div className="d-flex">
                                                <Typography color="textSecondary" className="graph-small-title">
                                                    {/*<div className="d-flex">*/}
                                                    {/*    <div className="mr-2">mean</div>*/}
                                                    {/*    <div className="mr-3 important-results">3132</div>*/}
                                                    {/*    <div className="mr-2">CB95%</div>*/}
                                                    {/*    <div className="important-results">3132</div>*/}
                                                    {/*</div>*/}
                                                </Typography>
                                            </div>
                                        </Col>
                                    </Row></Col>
                                <Col sm="5">
                                    <Row className="mt-1">
                                        <Col sm="4">
                                            <Button className="equipment-modal-button rb-button rb-purple-button"
                                                    onClick={() => {
                                                        console.log("Monte Carlo Analysis ran")
                                                    }}>Run Monte Carlo Analysis</Button>


                                        </Col>
                                        <Col sm="4">
                                            <Form.Control size="sm" type="number" min={0}
                                                          placeholder="number of runs"/>
                                        </Col>
                                        <Col sm="4">
                                            <div className="d-flex">
                                                <div className="small-combobox">
                                                    <ComboBox
                                                        options={["current", "planned", "savings"]}/>

                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                    <div className="mt-4">
                                        <Card>
                                            <DataTable
                                                data={energyData}
                                                columns={energyColumns}
                                                customStyles={energyStyles}
                                                noHeader={true}
                                                conditionalRowStyles={conditionalRowStyles}
                                            />
                                        </Card>
                                        <Card className="mt-4">
                                            <DataTable
                                                data={billData}
                                                columns={billColumns}
                                                customStyles={energyStyles}
                                                noHeader={true}
                                                conditionalRowStyles={conditionalRowStyles}
                                            />
                                        </Card>
                                        <Card className="mt-4">
                                            <DataTable
                                                data={investData}
                                                columns={investColumns}
                                                customStyles={energyStyles}
                                                noHeader={true}
                                                conditionalRowStyles={conditionalRowStyles}
                                            />
                                        </Card>
                                    </div>
                                </Col>

                            </Row>
                        </Tab>
                        <Tab eventKey="financialAnalysis" title="Financial Analysis">
                            <Row>
                                <Col sm="5">

                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="projectRating" title="Project Rating">
                            <Row>
                                <Col sm="5">

                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="nonEnergyBenefits" title="Non Energy Benefits">
                            <Row>
                                <Col sm="5">

                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="report" title="Report">
                            <Row>
                                <Col sm="5">

                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                    </Tabs>
                </Card.Body>
            </Card>

        </Container>
    )
}

export default Project