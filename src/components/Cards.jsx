import React from 'react';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../index.css';

const Cards = ({ title, img, slide }) => {
  return (
    <Card className={`custom-card ${slide === "horizontal" ? "slide-horizontal" : ""}`}>
      <div className="image-wrapper">
        <Card.Img
          variant="top"
          className={`slide-img ${slide === "horizontal" ? "horizontal" : ""}`}
          src={img}
          alt={title}
        />
      </div>
      <Card.Body>
        <Card.Title className="card-title">{title}</Card.Title>
      </Card.Body>
    </Card>
  );
};

export default Cards;