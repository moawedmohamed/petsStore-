type Props = {
  name: string;
  animal: string;
  breed: string;
  location: string;
  id: number;
  images: string[];
};
//github.com/facebook/create-react-app/pull/8177
const Pet = (props: Props) => {
  const { animal, name, images, location, breed } = props;

  let hero = 'http://pets-images.dev-apis.com/pets/none.jpg';
  if (images.length) {
    hero = images[0];
  }
  // throw new Error('some thing error here')

  return (
    <div className="pet">
      <div className="image-container">
        <img src={hero} alt={name} />
      </div>
      <div className="info">
        <h1>{name}</h1>
        <h2>{`${animal}- ${breed} - ${location} `}</h2>
      </div>
    </div>
  );
};

export default Pet;
