import { useState } from "react";
import "./postEmployee.css";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const PostEmployee = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone:"",
        department:""
    })

const handleImputChange = (event) =>{
    const{name,value} = event.target;
    setFormData({
        ...formData,
        [name]:value,
    })
}

const navigate = useNavigate();
const HandleSubmit = async (e) =>{
    e.preventDefault();
    console.log(formData);
    try{
        const response = await fetch(`${process.env.REACT_APP_URL}/api/employee`,{
            method :"POST",
            headers: {"Content-type" :"application/json"},
            body: JSON.stringify(formData)

        });

        const data = await response.json();
        console.log("Employee created: ", data); 
        navigate("/")
    }catch(error){
        console.log("error creating employee: ", error.message);
    }

}

    return(
        <>
        <div className="center-form">
            <h1>Post new Employee</h1>
            <Form onSubmit={HandleSubmit}>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="text"
                    name="phone"
                    placeholder="Enter phone"
                    value={formData.phone}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="text"
                    name="department"
                    placeholder="Enter department"
                    value={formData.department}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">Post Employee </Button>
            </Form>
        </div>
        </>
    )
}
export default PostEmployee;
