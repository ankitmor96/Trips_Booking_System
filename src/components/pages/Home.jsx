
import Carousel from 'react-bootstrap/Carousel';

import video1 from '../../assets/12920220_3840_2160_25fps.mp4';
import video3 from '../../assets/14335684_2160_3840_30fps.mp4';
import video4 from '../../assets/16309422_1920_1080_30fps.mp4';

function CarouselComponent() {
  return (
    <Carousel interval={5000}>
        
      <Carousel.Item>
        <video
          className="d-block w-100"
          src={video1}
          autoPlay
          muted
          loop
          playsInline
          style={{ height: '650px', objectFit: 'cover' }}
        />

        <Carousel.Caption>
          <h3>First Slide</h3>
          <p>Explore Beautiful Destinations</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <video
          className="d-block w-100"
          src={video4}
          autoPlay
          muted
          loop
          playsInline
          style={{ height: '650px', objectFit: 'cover' }}
        />

        <Carousel.Caption>
          <h3>Second Slide</h3>
          <p>Discover Amazing Places</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <video
          className="d-block w-100"
          src={video3}
          autoPlay
          muted
          loop
          playsInline
          style={{ height: '650px', objectFit: 'cover' }}
        />

        <Carousel.Caption>
          <h3>Third Slide</h3>
          <p>Enjoy Your Journey</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselComponent;
