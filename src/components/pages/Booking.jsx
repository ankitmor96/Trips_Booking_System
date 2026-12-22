import { useParams } from "react-router-dom"
import { trips } from "../../data/Trips";
import {
    Container,
    Row,
    Col,
    Button,
    Image,
    ListGroup,
    Card,
    Badge,
    Accordion,
    FloatingLabel,
    Form
} from "react-bootstrap"




const Booking = () => {

    const { id } = useParams();

    const trip = trips.find((t) => t.id === Number(id));

    return (
        <>


            <Container>
                <Row className="mt-3">
                    <Col lg={6}>
                        <Card className="rounded-5 ">
                            <Image src={trip.image} className="rounded-5" ></Image>
                        </Card>
                        <h1 className="text-center mt-3">{trip.name}</h1>

                        <div className="d-flex gap-2 justify-content-center ">
                            <Badge>₹{trip.price} </Badge>
                            <Badge bg="secondary">{trip.duration}</Badge>
                            <Badge bg="success">{trip.rating}</Badge>
                            <Badge bg="warning">{trip.difficulty}</Badge>
                        </div>
                    </Col>


                    <Col lg={6}>
                        <Card style={{ height: "400px", width: "100%" }} className="rounded-5 p-4">
                            <Row>

                                <Col lg={6}>

                                    <FloatingLabel
                                        controlId="floatingInput"
                                        label="Name"
                                        className="mb-3"
                                    >
                                        <Form.Control type="text" placeholder="enter your name" />
                                    </FloatingLabel>

                                </Col>
                                <Col lg={6}>

                                    <FloatingLabel
                                        controlId="floatingInput"
                                        label="Email address"
                                        className="mb-3"
                                    >
                                        <Form.Control type="email" placeholder="name@example.com" />
                                    </FloatingLabel>

                                </Col>

                                <Col lg={6}>

                                    <FloatingLabel
                                        controlId="floatingInput"
                                        label="Mobile Number"
                                        className="mb-3"
                                    >
                                        <Form.Control type="number" placeholder="enter your nuber" />
                                    </FloatingLabel>

                                </Col>

                                <Col lg={6}>

                                    <FloatingLabel
                                        controlId="floatingInput"
                                        label="Date"
                                        className="mb-3"
                                    >
                                        <Form.Control type="date" placeholder="Enter Start Date" />
                                    </FloatingLabel>

                                </Col>

                                <Col lg={6}>

                                    <FloatingLabel
                                        controlId="floatingInput"
                                        label="Memder Of Person"
                                        className="mb-3"
                                    >
                                        <Form.Control type="number" placeholder="enter member" />
                                    </FloatingLabel>

                                </Col>
                                <Col lg={6}>

                                    <FloatingLabel
                                        controlId="floatingInput"
                                        label="Grand Total"
                                        className="mb-3"
                                    >
                                        <Form.Control type="number" placeholder="enter total" />
                                    </FloatingLabel>

                                </Col>
                                <Col>
                                    <FloatingLabel
                                        controlId="floatingInput"
                                        label="Description"
                                        className="mb-3"

                                    >
                                        <Form.Control type="text" placeholder="enter description" style={{ height: "100px" }} />
                                    </FloatingLabel>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </Container>

        </>
    )
};

export default Booking;