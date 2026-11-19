
import React from 'react';
import './../css/Card.css';

interface CardProps {
  frontText?: string;
  backText?: string;
}

const Card: React.FC<CardProps> = ({ 
  frontText = 'COME ON, HOVER OVER!', 
  backText = 'CARD FLIPPED' 
}) => {
  return (
    <div className="card-wrapper">
      <div className="card">
        <div className="front">{frontText}</div>
        <div className="back">{backText}</div>
      </div>
    </div>
  );
};

export default Card;