import React, {useEffect} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import {
    ComposedChart,
    BarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
    ResponsiveContainer, Area,
} from 'recharts';
import Line from "antd/es/progress/Line";

function FinancialAnalysisTab(props) {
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

    return (
        <div>
            <Row>
                <Col sm="5">

                    <BarChart
                        width={400}
                        height={300}
                        data={negativeData}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}

                    >
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="name" tick={false}/>
                        <YAxis domain={[-4500, -500]}/>
                        <Tooltip/>
                        <ReferenceLine y={0} stroke="#000"/>
                        <Bar dataKey="pv" fill="#8884d8"/>
                    </BarChart>
                </Col>
                <Col sm="5">
                    hello
                </Col>
            </Row>
            <Row>
                <Col sm="12">
                        <ComposedChart
                        layout="vertical"
                        width={300}
                        height={400}
                        data={verticalData}
                        margin={{
                            top: 20,
                            right: 20,
                            bottom: 20,
                            left: 20,
                        }}
                        /*barCategoryGap="10%"*/
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" tick={false}/>
                        <YAxis dataKey="name" type="category" scale="band" tick={false}/>
                        <Tooltip />
                        <Bar dataKey="pv" fill="#413ea0" />
                    </ComposedChart>
                </Col>
            </Row>
        </div>
    )
}

export default FinancialAnalysisTab