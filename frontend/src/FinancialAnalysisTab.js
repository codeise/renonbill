import React, {useEffect, useState} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import {
    ComposedChart,
    ScatterChart,
    BarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
    ResponsiveContainer, Area, Scatter,
} from 'recharts';
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import DataTable from "react-data-table-component";
import MonteCarloSetupModal from "./MonteCarloSetupModal";
import {conditionalRowStyles} from "./common_styles";
import {getPropsAreEqualFunction} from "./commonFunctions";

function getVarsFromState(state, prefix) {
    return state
}

const FinancialAnalysisTab = React.memo(function (props) {
    const negativeData = [
        {
            name: '',
            pv: -3000,
        },
        {
            name: '',
            pv: -3100,
        },
        {
            name: '',
            pv: -3150,
        },
        {
            name: '',
            pv: -3150,

        },
        {
            name: '',
            pv: -3100,
        },
        {
            name: '',
            pv: -3000,
        },
        {
            name: '',
            pv: -2800,
        },
        {
            name: '',
            pv: -2650,
        },
        {
            name: '',
            pv: -2500,
        },
        {
            name: '',
            pv: -2300,
        },
        {
            name: '',
            pv: -2100,
        },
        {
            name: '',
            pv: -1900,
        },
        {
            name: '',
            pv: -1600,
        },
        {
            name: '',
            pv: -1200,
        },
        {
            name: '',
            pv: -1000,
        },
        {
            name: '',
            pv: -1900,
        },
        {
            name: '',
            pv: -2400,
        },
        {
            name: '',
            pv: -2800,
        },
        {
            name: '',
            pv: -3400,
        },
        {
            name: '',
            pv: -4000,
        },
    ];
    const verticalData = [
        {
            name: 'Page A',
            pv: 0,
        },
        {
            name: 'Page B',
            pv: 100,
        },
        {
            name: 'Page C',
            pv: 100,
        },
        {
            name: 'Page D',
            pv: 100,
        },
        {
            name: 'Page E',
            pv: 0,
        },
        {
            name: 'Page F',
            pv: 350,
        },
        {
            name: 'Page G',
            pv: 150,
        },
        {
            name: 'Page H',
            pv: 230,
        },
        {
            name: 'Page I',
            pv: 230,
        },
        {
            name: 'Page J',
            pv: 230,
        },
        {
            name: 'Page K',
            pv: 300,
        },
        {
            name: 'Page L',
            pv: 100,
        },
        {
            name: 'Page M',
            pv: 150,
        },
        {
            name: 'Page N',
            pv: 250,
        },
        {
            name: 'Page O',
            pv: 650,
        },
        {
            name: 'Page P',
            pv: 450,
        },
        {
            name: 'Page R',
            pv: 300,
        },
        {
            name: 'Page S',
            pv: 450,
        },
        {
            name: 'Page T',
            pv: 250,
        },
        {
            name: 'Page U',
            pv: 400,
        },
        {
            name: 'Page V',
            pv: 700,
        },
        {
            name: 'Page Z',
            pv: 600,
        },
        {
            name: 'x',
            pv: 550,
        },
        {
            name: 'x1',
            pv: 700,
        },
        {
            name: 'x2',
            pv: 550,
        },
        {
            name: 'x3',
            pv: 700,
        },
        {
            name: 'x4',
            pv: 500,
        },
        {
            name: 'x5',
            pv: 400,
        },
        {
            name: 'x6',
            pv: 450,
        },
        {
            name: 'x7',
            pv: 300,
        },
        {
            name: 'x8',
            pv: 350,
        },
        {
            name: 'x9',
            pv: 370,
        },
        {
            name: 'x10',
            pv: 400,
        },
    ];
    const dotsData = [
        {x: 15, y: -400, z: 200},
        {x: 20, y: -392, z: 260},
        {x: 25, y: -385, z: 200},
        {x: 30, y: -377, z: 280},
        {x: 35, y: -369, z: 500},
        {x: 40, y: -361, z: 500},
        {x: 45, y: -353, z: 500},
        {x: 50, y: -346, z: 500},
        {x: 55, y: -338, z: 500},
        {x: 60, y: -329, z: 500},
        {x: 65, y: -321, z: 500},
        {x: 70, y: -313, z: 500},
        {x: 75, y: -305, z: 500},
        {x: 80, y: -297, z: 500},
        {x: 85, y: -305, z: 500},
        {x: 90, y: -313, z: 500},
        {x: 95, y: -321, z: 100},
        {x: 100, y: -329, z: 200},
    ];
    const greenDotsData = [

        {x: 55, y: -417, z: 500},
        {x: 60, y: -409, z: 500},
        {x: 65, y: -401, z: 500},
        {x: 70, y: -393, z: 500},
        {x: 75, y: -385, z: 500},
        {x: 82, y: -415, z: 500},

    ];

    const values = [
        {npv: -119788 + " Є", irr: ".%", pi: "-.16", pbp: 11.1, dpbp: -1.2},

    ]
    const mcValues = [
        {type: "NPV", expValues: -119560, confidence: "± " + 7919, symbol: "Є"},
        {type: "IRR", expValues: -.1, confidence: "±.", symbol: "%"},
        {type: "PI", expValues: -.14, confidence: "± " + .54},
        {type: "PBP", expValues: 10.9, confidence: "± " + 6.77, symbol: "yrs."},
        {type: "DPBP", expValues: -2.7, confidence: "± " + 28.52, symbol: "yrs."},

    ]
    const mcRiskValues = [
        {type: "NPV", var: "-172200 [-52639]", cvar: "-183545 [-63985]", symbol: "Є"},
        {type: "IRR", var: ". [.1]", cvar: "-1.94 [-1.84]", symbol: "%"},
        {type: "DPBP", var: "4.7 [7.4]", cvar: "6.0 [8.8]", symbol: "yrs."},
    ]
    let npvColumns = [
        {
            name: 'NPV',
            selector: 'npv',
        },
        {
            name: 'IRR',
            selector: 'irr',
        },
        {
            name: 'PI',
            selector: 'pi',
        },
        {
            name: 'PBP',
            selector: 'pbp',
        },
        {
            name: 'DPBP',
            selector: 'dpbp',
        },


    ];
    let mcNpvColumns = [
        {
            name: '',
            selector: 'type',
            maxWidth: "73px",
            minWidth: "73px"
        },
        {
            name: 'exp.values',
            selector: 'expValues',
            minWidth: "135px"
        },
        {
            name: '99% confidence',
            selector: 'confidence',
            minWidth: "135px"
        },
        {
            name: '',
            selector: 'symbol',
            maxWidth: "57px",
            minWidth: "57px"
        },

    ];
    let mcNpvRiskColumns = [
        {
            name: '',
            selector: 'type',
            maxWidth: "73px",
            minWidth: "73px"
        },
        {
            name: 'VaR',
            selector: 'var',
        },
        {
            name: 'CVaR',
            selector: 'cvar',
        },
        {
            name: '',
            selector: 'symbol',
            maxWidth: "57px",
            minWidth: "57px"
        },

    ];
    const styles = {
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

    const [showMonteCarlo, setShowMonteCarlo] = useState(false);
    const handleMonteCarloClose = () => {
        setShowMonteCarlo(false)
    }
    const handleMonteCarloShow = () => {
        setShowMonteCarlo(true)
    };

    return (
        <div>
            <Row>
                <Col sm="6">
                    <Card className="npv-graph">
                        <Card.Header className="graph-header">NPV</Card.Header>
                        <div className="mt-3">
                            <BarChart width={500} height={350} data={negativeData}>
                                <CartesianGrid strokeDasharray="3 3"/>
                                <XAxis dataKey="name" height={8} tick={false}/>
                                <YAxis domain={[-4500, -500]}/>
                                <Tooltip/>
                                <ReferenceLine y={0} stroke="#000"/>
                                <Bar dataKey="pv" fill="#8884d8"/>
                            </BarChart>
                        </div>
                    </Card>
                    <div className="graph-small-title fa-text">
                        <div className="d-flex">
                            <div className="">intervention cost</div>
                            &nbsp;&nbsp;
                            <div className="important-results">0</div>
                            <div className="ml-auto mr-5">yrs.</div>
                        </div>
                        <div className="d-flex">
                            <div className="">investment cost</div>
                            &nbsp;&nbsp;&nbsp;
                            <div className="important-results">0</div>
                        </div>

                    </div>

                </Col>
                <Col sm="6">
                    <div className="d-flex">
                        <Button className="fa-small-button rb-button rb-purple-button"
                                onClick={() => {
                                    console.log("hello")
                                }}>Run</Button>
                        <div style={{width: "50px"}} className="ml-2 mr-2">
                            <Form.Control placeholder="0" size="sm" onChange={() => {
                                console.log("changed")
                            }} type="number" min={0}/></div>
                        <Form.Label>time horizon, yrs.</Form.Label>
                        <div className="ml-auto">
                            <Button className="rb-button rb-purple-button"
                                    onClick={handleMonteCarloShow}>Monte Carlo Setup</Button>
                        </div>

                    </div>
                    <Card className="mt-4">
                        <DataTable
                            data={values}
                            columns={npvColumns}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>
                    <div className="d-flex mt-4">
                        <div className="flex-even">
                            <Card className="p-3 mr-3">
                                <Form.Check checked='' onChange={() => {
                                    console.log("changed")
                                }} label="Tax Incentive" className="mb-1"/>
                                <div className="form-group d-flex mt-2">
                                    <div style={{width: "50px"}}>
                                        <Form.Control type="number" size="sm" min={0}/>
                                    </div>
                                    <Form.Label className="ml-2">amount %</Form.Label>
                                </div>
                                <div className="form-group d-flex mt-2">
                                    <div style={{width: "50px"}}>
                                        <Form.Control type="number" size="sm" min={0}/>
                                    </div>
                                    <Form.Label className="ml-2">refund time, yrs.</Form.Label>
                                </div>
                            </Card>
                        </div>
                        <div className="flex-even">
                            <Card className="p-3">
                                <div className="d-flex">
                                    <Form.Check checked='' onChange={() => {
                                        console.log("changed")
                                    }} label="Loan" className="mr-4"/>
                                    <div style={{width: "50px", marginTop: "-5px"}}>
                                        <Form.Control type="number" size="sm" min={0}/>
                                    </div>
                                    <Form.Label className="ml-2">loan rate, %</Form.Label>
                                </div>
                                <div className="form-group d-flex mt-2">
                                    <div style={{width: "50px"}}>
                                        <Form.Control type="number" size="sm" min={0}/>
                                    </div>
                                    <Form.Label className="ml-2">loan amount, %</Form.Label>
                                </div>
                                <div className="form-group d-flex mt-2">
                                    <div style={{width: "50px"}}>
                                        <Form.Control type="number" size="sm" min={0}/>
                                    </div>
                                    <Form.Label className="ml-2">refund time, yrs.</Form.Label>
                                </div>
                            </Card>
                        </div>
                    </div>

                </Col>
            </Row>
            <Row className="mt-3">
                <Col sm="8" style={{maxWidth: "60%"}}>
                </Col>
                <Col sm="4" style={{minWidth: "40%"}}>

                </Col>

            </Row>
            <Row>
                <Col sm="8" style={{maxWidth: "60%"}}>

                    <Card>
                        <Card.Header className="graph-header">MC NPV</Card.Header>
                        <div className="d-flex">
                            <ScatterChart
                                width={450}
                                height={390}
                                margin={{
                                    top: 20,
                                    right: 20,
                                    bottom: 20,
                                    left: 20,
                                }}
                            >
                                <CartesianGrid/>
                                <XAxis type="number" dataKey="x" height={1} unit="yrs" domain={[0, 120]} tick={false}/>
                                <YAxis type="number" width={45} dataKey="y"/>
                                <Tooltip cursor={{strokeDasharray: '3 3'}}/>
                                <Scatter data={dotsData} fill="#8884d8"/>
                                <Scatter data={greenDotsData} fill="#47B371"/>
                            </ScatterChart>

                            <ComposedChart
                                layout="vertical"
                                width={160}
                                height={390}
                                data={verticalData}
                                margin={{
                                    top: 20,
                                    bottom: -10
                                }}

                            >
                                <CartesianGrid/>
                                <XAxis type="number" tick={false}/>
                                <YAxis width={0} dataKey="name" type="category" scale="band" tick={false}/>
                                <Tooltip/>
                                <Bar dataKey="pv" fill="#8884d8"/>
                            </ComposedChart>
                        </div>
                    </Card>

                    <div className="d-flex">
                        <div className="yrs-label graph-small-title">yrs.</div>
                        <div className="graph-small-title fa-text">
                            <div className="d-flex" style={{marginLeft: "-30px"}}>
                                <div className="">Loss risk</div>
                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <div className="important-results">100.0</div>
                                &nbsp; %
                            </div>
                            <div className="d-flex" style={{marginLeft: "-30px"}}>
                                <div className="">Cond. loss</div>
                                &nbsp;&nbsp;
                                <div className="important-results">-1195</div>
                                &nbsp; €
                            </div>
                        </div>
                    </div>

                </Col>
                <Col sm="4" style={{minWidth: "40%"}}>
                    <div className="mb-4">
                        <Card>
                            <Card.Body>
                                <div className="d-flex mb-3">
                                    <div className="fa-title">Monte Carlo Analysis</div>
                                    <div style={{width: "70px"}} className="ml-4 mr-2">
                                        <Form.Control value="1500" size="sm" type="number" min={0} onChange={() => {
                                            console.log("changed")
                                        }}/>
                                    </div>
                                </div>
                                <Button className="fa-small-button rb-button rb-purple-button"
                                        onClick={() => {
                                            console.log("hello")
                                        }}>Run</Button>
                                <Button className="fa-small-button rb-button rb-purple-button ml-3"
                                        onClick={() => {
                                            console.log("hello")
                                        }}>Stop</Button>
                            </Card.Body>
                        </Card>
                    </div>
                    <Card style={{height: "max-content"}}>
                        <DataTable
                            data={mcValues}
                            columns={mcNpvColumns}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>
                    <Card className="mt-4" style={{height: "max-content"}}>
                        <DataTable
                            data={mcRiskValues}
                            columns={mcNpvRiskColumns}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>
                </Col>
                {
                    showMonteCarlo ? <MonteCarloSetupModal dispatch={props.dispatch} state={props.state}
                                                           handleClose={handleMonteCarloClose}/> : null
                }

            </Row>

        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default FinancialAnalysisTab