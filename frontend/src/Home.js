import React, {useEffect} from "react"
import Container from "react-bootstrap/Container";
import {Tab, Tabs} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import UsersTable from "./UsersTable";
import Projects from "./Projects";

function Home(props) {
    const prefix = "Home_";

    return (
        <div className="gray-background vh-100">
            <Container>
                <Card className="mt-3">
                    <Card.Body className="h-100">
                        <Tabs defaultActiveKey="projects" id="uncontrolled-tab-example" className="border-bottom">
                            <Tab eventKey="projects" title="Projects">
                                <Projects prefix={prefix} {...props}/>
                            </Tab>
                            <Tab eventKey="users" title="UsersTable">
                                <UsersTable prefix={prefix} {...props}/>
                            </Tab>
                        </Tabs>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    )
}

export default Home