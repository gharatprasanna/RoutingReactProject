import React from "react";
import './Google.css';

const Data = [
  {
    id: 1,
    name: 'Google inks pact for new 35-storey office',
    role: 'That dominion stars lights dominion divide years...',
    location: 'Travel, Lifestyle',
    image: '/images/single_blog_1.png',
  },
  {
    id: 2,
    name: 'Google inks pact for new 35-storey office',
    role: 'That dominion stars lights dominion divide years...',
    location: 'Travel, Lifestyle',
    image: '/images/single_blog_2.png',
  },
  {
    id: 3,
    name: 'Google inks pact for new 35-storey office',
    role: 'That dominion stars lights dominion divide years...',
    location: 'Travel, Lifestyle',
    image: '/images/single_blog_4.png',
  },
  {
    id: 4,
    name: 'Google inks pact for new 35-storey office',
    role: 'That dominion stars lights dominion divide years...',
    location: 'Travel, Lifestyle',
    image: '/images/single_blog_5.png',
  },
];

const Card = ({ name, role, location, image }) => {
  return (
    <div className="card-custom">
      <img src={image} className="image" alt="" />
      <h2>{name}</h2>
      <p>{role}</p>
      <h3>{location}</h3>
    </div>
  );
};

const GoogleList = () => {
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        {Data.map((item) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center" key={item.id}>
            <Card
              name={item.name}
              role={item.role}
              location={item.location}
              image={item.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoogleList;
