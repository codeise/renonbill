import React, {useEffect} from "react"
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
    const dotsData = [
        { x: 15, y: -400, z: 200 },
        { x: 20, y: -392, z: 260 },
        { x: 25, y: -385, z: 200 },
        { x: 30, y: -377, z: 280 },
        { x: 35, y: -369, z: 500 },
        { x: 40, y: -361, z: 500 },
        { x: 45, y: -353, z: 500 },
        { x: 50, y: -346, z: 500 },
        { x: 55, y: -338, z: 500 },
        { x: 60, y: -329, z: 500 },
        { x: 65, y: -321, z: 500 },
        { x: 70, y: -313, z: 500 },
        { x: 75, y: -305, z: 500 },
        { x: 80, y: -297, z: 500 },
        { x: 85, y: -305, z: 500 },
        { x: 90, y: -313, z: 500 },
        { x: 95, y: -321, z: 100 },
        { x: 100, y: -329, z: 200 },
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
                <Col sm="5">
                    <ScatterChart
                        width={500}
                        height={400}
                        margin={{
                            top: 20,
                            right: 20,
                            bottom: 20,
                            left: 20,
                        }}
                    >
                        <CartesianGrid />
                        <XAxis type="number" dataKey="x"  unit="yrs" domain={[0, 120]} tick={false} />
                        <YAxis type="number" dataKey="y" />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                        <Scatter data={dotsData} fill="#8884d8" />
                    </ScatterChart>
                </Col>
                <Col sm="5">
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