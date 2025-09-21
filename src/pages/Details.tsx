/* eslint-disable import/no-unresolved */
/* eslint-disable import/named */
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import usePet from '../hooks/usePet';
import Carousel from '../components/Carousel';
import { lazy, useContext, useState } from 'react';
import AdoptedPetContext from '../context/AdoptedPetContext';
import { Pet } from '../types';
import { useGetPetQuery } from '../services/pet';
const Modal = lazy(() => import('../components/Modal'));
const Details = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [, setAdoptedPet] = useContext(AdoptedPetContext);
  const { id } = useParams();
  if (!id) {
    throw new Error('no id provided');
  }
  const petQuery = useGetPetQuery(+id);
  console.log(petQuery.data?.pets);
  let pets = petQuery.data?.pets?.[0] as Pet;
  let images = pets?.images || [];
  //  `http://pets-v2.dev-apisdddd.com/pets/?id=${id}`

  return (
    <div className="details">
      {pets && <Carousel images={images} />}
      {petQuery.isLoading && (
        <div className="loader-container">
          <Loader />
        </div>
      )}
      {petQuery.isError && (
        <div className="loader-container">
          <h1>{petQuery.error.message}</h1>
        </div>
      )}
      {petQuery.data && (
        <div>
          <h1>
            {pets.name}-{pets.animal}
          </h1>
          {/* <img src={pets.images[0]} alt="" /> */}
          <button onClick={() => setShowModal(true)}>Adopt {pets.name}</button>
          <p>{pets.description}</p>
          <Link to={'/'} replace style={{ textDecoration: 'none' }}>
            <button>back</button>
          </Link>
          {showModal && (
            <Modal>
              <h1>Would you like to adapt {pets.name}</h1>
              <div className="buttons">
                <button
                  onClick={() => {
                    setAdoptedPet(pets);
                    navigate('/');
                  }}
                >
                  Yes
                </button>
                <button onClick={() => setShowModal(false)}>No</button>
              </div>
            </Modal>
          )}
        </div>
      )}
    </div>
  );
};

export default Details;
