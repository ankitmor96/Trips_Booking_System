import { useNavigate, useParams } from "react-router-dom"
import { trips } from "../../data/Trips";
import { useContext, useEffect, useState } from "react";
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
import { authContext } from "../../context/authContext";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../config/firebase";



const Booking = () => {

    const { id } = useParams();

    const trip = trips.find((t) => t.id === Number(id));

    const { user } = useContext(authContext);

    const [booking, setBooking] = useState({
        id:user.uid,
        name: user.name,
        email: user.email,
        mobile: "",
        date: "",
        members: 1,
        total: trip.price,
        description: ""
    });


    const navigate = useNavigate();

    useEffect(() => {
        setBooking((prev) => {
            return {
                ...prev,
                total: trip.price * Number(booking.members)
            }

        });
    }, [booking.members, trip.price]);

    const handleChange = (field, e) => {
        setBooking((p) => {
            return {
                ...p,
                [field]: e.target.value
            }
        })

    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const bookingData = {
                ...booking,
                members: Number(booking.members),
                total: trip.price * Number(booking.members),
                tripId: trip.id,
                tripName: trip.name,
                userId: user.uid,
                createdAt: new Date()
            };

            const AddBooking = await addDoc(
                collection(db, "bookings"),
                bookingData
            );

            navigate("/trips");
            
            console.log(AddBooking);
            console.log("Booking Successfully Saved");

        } catch (error) {

            console.error("Booking Error:", error);

        }

    };

    return (
        <>


            <form onSubmit={handleSubmit}>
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
                                            <Form.Control type="text" placeholder="enter your name" value={booking.name}
                                                onChange={(e) => handleChange("name", e)} />
                                        </FloatingLabel>

                                    </Col>
                                    <Col lg={6}>

                                        <FloatingLabel
                                            controlId="floatingInput"
                                            label="Email address"
                                            className="mb-3"

                                        >
                                            <Form.Control type="email" placeholder="name@example.com" value={booking.email}
                                                onChange={(e) => handleChange("email", e)}
                                            />
                                        </FloatingLabel>

                                    </Col>

                                    <Col lg={6}>

                                        <FloatingLabel
                                            controlId="floatingInput"
                                            label="Mobile Number"
                                            className="mb-3"

                                        >
                                            <Form.Control type="number" placeholder="enter your nuber" value={booking.mobile}
                                                onChange={(e) => handleChange("mobile", e)} />
                                        </FloatingLabel>

                                    </Col>

                                    <Col lg={6}>

                                        <FloatingLabel
                                            controlId="floatingInput"
                                            label="Date"
                                            className="mb-3"

                                        >
                                            <Form.Control type="date" placeholder="Enter Start Date" value={booking.date}
                                                onChange={(e) => handleChange("date", e)}
                                            />
                                        </FloatingLabel>

                                    </Col>

                                    <Col lg={6}>

                                        <FloatingLabel
                                            controlId="floatingInput"
                                            label="Memder Of Person"
                                            className="mb-3"

                                        >
                                            <Form.Control type="number" placeholder="enter member" value={booking.members}
                                                onChange={(e) => handleChange("members", e)}
                                            />
                                        </FloatingLabel>

                                    </Col>
                                    <Col lg={6}>

                                        <FloatingLabel
                                            controlId="floatingInput"
                                            label="Grand Total"
                                            className="mb-3"
                                        >
                                            <Form.Control type="number" placeholder="enter total" value={booking.total}
                                                readOnly />
                                        </FloatingLabel>

                                    </Col>
                                    <Col>
                                        <FloatingLabel
                                            controlId="floatingInput"
                                            label="Description"
                                            className="mb-3"


                                        >
                                            <Form.Control type="text" placeholder="enter description" style={{ height: "100px" }} value={booking.description}
                                                onChange={(e) => handleChange("description", e)}
                                            />
                                        </FloatingLabel>
                                    </Col>

                                    <Button type="submit" variant="primary" className="w-100 mt-3">
                                        Confirm Booking
                                    </Button>

                                </Row>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </form>

        </>
    )
};

export default Booking;