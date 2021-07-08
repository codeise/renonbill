import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Table from "./Table";
import AddProjectModal from "./AddProjectModal";
import {BoxArrowUp, FolderSymlink} from "react-bootstrap-icons";
import {Tab, Tabs} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import UsersTable from "./UsersTable";

const columns = [
    {
        name: 'ID',
        selector: 'id'
    },
    {
        name: 'Project Name',
        selector: 'name'
    },
    {
        cell: row => <Button variant="success" size="sm"><FolderSymlink/></Button>,
        allowOverflow: true,
        button: true,
        width: '56px', // custom width for icon button
    },
    {
        cell: row => <Button variant="warning" size="sm"><BoxArrowUp/></Button>,
        allowOverflow: true,
        button: true,
        width: '56px', // custom width for icon button
    }];

const items = [
    {id: 1, name: 'Project1'},
    {id: 2, name: 'Project2'},
    {id: 3, name: 'Project3'},
    {id: 4, name: 'Project4'},
    {id: 5, name: 'Project5'},
]



function Projects() {
    const [show, setShow] = useState(false);

    const handleClose = () => {setShow(false)};
    const handleShow = () => {setShow(true)};
    const actions = (
        <Button variant="primary" className="mt-add-button" size="sm" onClick={handleShow}>Add Project</Button>
    );

    return (
        <div className="gray-background vh-100">

            <Container>
                <div className="row">
                    {show ? <AddProjectModal handleClose={handleClose}/> : null}
                </div>
                <Card className="mt-3">
                    <Card.Body className="h-100">
                        <Tabs defaultActiveKey="projects" id="uncontrolled-tab-example" className="border-bottom">
                            <Tab eventKey="projects" title="Projects">
                                    <Table items={items} columns={columns} actions={actions} title="Projects" handleShow={handleShow}/>
                            </Tab>
                            <Tab eventKey="users" title="Users">
                               <UsersTable/>
                            </Tab>
                        </Tabs>
                    </Card.Body>
                </Card>

            </Container>
        </div>
    )
}

export default Projects