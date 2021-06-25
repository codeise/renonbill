import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Table from "./Table";
import AddProjectModal from "./AddProjectModal";
import * as Icon from 'react-bootstrap-icons';

const columns = [{
    name:'ID',
    selector: 'id'
}, {
    name:'Project Name',
    selector: 'name'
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

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <Container>
            <div className="row">

                {show ? <AddProjectModal handleClose={handleClose}/> : null}
            </div>
            <Table items={items} columns={columns} handleShow={handleShow}/>
        </Container>
    )
}

export default Projects