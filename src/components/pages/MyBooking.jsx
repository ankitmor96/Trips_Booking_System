import { collection, doc, getDoc, getDocs, orderBy, query, where } from "firebase/firestore";
import { useContext, useEffect, useState } from "react"
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { authContext } from "../../context/authContext";
import { trips } from "../../data/Trips";
import { useNavigate } from "react-router-dom";
import { db } from "../../config/firebase";




const MyBooking = () => {
    const [bookings, setBookings] = useState([]);

    const { user } = useContext(authContext);

    const navigate = useNavigate();

    useEffect(() => {

        if (!user?.uid) return;

        const fetchBookings = async function () {

            try {

                const q = query(
                    collection(db, "bookings"),
                    where("userId", "==", user.uid),
                    orderBy("createdAt", "desc"),
                );


                const querySnapshot = await getDocs(q);

                const bookingData = querySnapshot.docs.map((doc) => {
                    return {
                        id: doc.id,
                        ...doc.data(),
                    };
                });

                setBookings(bookingData);

            } catch (error) {
                console.log(error);
            }
        };

        fetchBookings()
    }, [user?.uid]);


    return (
        <>
            {bookings.length === 0 ? (
                <Container className="mt-5">
                    <Row>
                        <Col className="justify-content-center align-items-center min-vh-100">
                            <Card className="shadow rounded-5 p-4 justify-content-center align-items-center ">
                                <h3 className="text-center">No trips Data found</h3>

                                <h5>do you want to book trip ?</h5>

                                <Button
                                    onClick={() => navigate("/trips")}
                                    className="btn mt-3"
                                    variant="outline-primary"
                                >
                                    Explore Trips
                                </Button>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            ) : (
                <Container>
                    <Row>
                        {bookings.map((b) => {
                            const bookedTrip = trips.find((t) => t.id === b.tripId);


                            return (
                                <>
                                    <Col key={b.id}>

                                        <Card className="shadow-lg rounded-5"
                                            style={{ height: "420px" }}
                                        >

                                            <Card.Img
                                                variant="top"
                                                src={bookedTrip.image}
                                                className="rounded-5"
                                                style={{ height: "600px" }}
                                            />
                                            <Card.Body className="text-center">
                                                <Card.Title>{bookedTrip.name}</Card.Title>
                                            </Card.Body>

                                        </Card>

                                    </Col>
                                </>
                            )

                        })}
                    </Row>
                </Container>
            )}
        </>
    )
};

export default MyBooking;