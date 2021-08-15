import React, {useEffect} from "react"
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import Users from "./Users";
import Projects from "./Projects";
import Header from "./Header";
import {fetch} from "./commonFunctions";
import {keyValueUpdateAction} from "./actions";
import CityClimate from "./CityClimate";
import ThermalData from "./ThermalData";
import EnvelopeWindows from "./EnvelopeWindows";
import HeatingDHW from "./HeatingDHW";
import OtherThermalData from "./OtherThermalData";
import VariableCosts from "./VariableCosts";
import DefaultUncertainty from "./DefaultUncertainty";
import UncertainVariables from "./UncertainVariables";


function Home(props) {
    const prefix = "Home_"
    const current_user_constants = props.state[prefix + "current_user_constants"]
    const setUsersConstantsFileName = name => props.dispatch(keyValueUpdateAction(prefix + "Users_constants_file_name", name))
    const refetchConstants = props.state[prefix + "refetch_constants"];

    function fetchConstants() {
        fetch('http://127.0.0.1:8000/api/user_constants/' + localStorage.getItem("user_id"), "GET", {},
            props.dispatch, prefix + "current_user_constants")
            .then(r => {
                if (r.status === 200) {
                    setUsersConstantsFileName(r.data.file_name)
                } else if (r.status === 204) {
                    setUsersConstantsFileName("No file uploaded")
                }
            })
    }

    useEffect(() => {
        fetchConstants();
    }, [props.dispatch])

    useEffect(() => {
        if(refetchConstants){
            fetchConstants()
            props.dispatch(keyValueUpdateAction(prefix + "refetch_constants", false))
        }
    }, [refetchConstants])

    return (
        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>
                <Card.Body className="h-100 card-min-height" style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Header comboboxVisible={false}/>
                    <Tabs defaultActiveKey="projects" id="uncontrolled-tab-example" className="border-bottom mb-3 ml-0">
                        <Tab eventKey="projects" title="Projects">
                            <Projects prefix={prefix} state={props.state} dispatch={props.dispatch}/>
                        </Tab>
                        <Tab eventKey="users" title="Users">
                            <Users prefix={prefix} state={props.state} dispatch={props.dispatch}/>
                        </Tab>

                        <Tab eventKey="city_climate" title="City Climate">
                            <CityClimate
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.city_climate : []}/>
                        </Tab>
                        <Tab eventKey="thermal_data" title="Thermal Data">
                            <ThermalData
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.thermal_data : []}/>
                        </Tab>
                        <Tab eventKey="envelope_windows" title="Envelope Windows">
                            <EnvelopeWindows
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.envelope_windows : []}/>
                        </Tab>
                        <Tab eventKey="heating_dhw" title="Heating & DHW">
                            <HeatingDHW
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.heating_dhw : []}/>
                        </Tab>
                        <Tab eventKey="other_thermal_data" title="Other Thermal Data">
                            <OtherThermalData
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.other_thermal_data : []}/>
                        </Tab>
                        <Tab eventKey="variable_costs" title="Variable Costs">
                            <VariableCosts
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.variable_costs : []}/>
                        </Tab>
                        <Tab eventKey="default_uncertainty" title="Default Uncertainty">
                            <DefaultUncertainty
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.default_uncertainty : []}/>
                        </Tab>
                        <Tab eventKey="uncertain_variables" title="Uncertain Variables">
                            <UncertainVariables
                                data={current_user_constants && current_user_constants.data ?
                                    current_user_constants.data.uncertain_variables : []}/>
                        </Tab>
                    </Tabs>
                </Card.Body>
            </Card>
        </Container>
    )
}

export default Home