/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
import { Component } from 'react';

// const CarouselFu = () => {
//   return <div>Carousel</div>;
// };
type Props = {
  images: string[];
};
type State = {
  active: number;
};
class Carousel extends Component<Props, State> {
  state: State = {
    active: 0,
  };
  static defaultProps = {
    images: ['http://pets-images.dev-apis.com/pets/none.jpg'],
  };
  render() {
    const { images } = this.props;
    const { active } = this.state;

    return (
      <div className="carousel">
        <img src={images[active]} alt="" />
        <div className="carousel-smaller">
          {images.map((image, index) => (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events
            <img
              key={image}
              src={image}
              alt="animal"
              className={index === active ? 'active' : ''}
              onClick={(e) => {
                this.setState({ active: index! });
              }}
            />
          ))}
        </div>
      </div>
    );
  }
}
export default Carousel;
