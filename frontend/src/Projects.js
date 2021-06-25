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
                <div className="col-md-2">
                    <h3 className="mt-4">
                        Projects
                    </h3>

                </div>
                <div className="col-md-10">
                    <Button variant="primary" className="mt-add-button" size="sm" onClick={handleShow}>Add Project</Button>
                </div>
                {show ? <AddProjectModal handleClose={handleClose}/> : null}
            </div>
            <Table items={items} columns={columns}/>
        </Container>
    )
}

export default Projects