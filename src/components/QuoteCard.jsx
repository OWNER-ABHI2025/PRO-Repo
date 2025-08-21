import React from 'react';

const QuoteCard = ({ quote }) => (
  <div className="p-4 m-2 bg-yellow-100 rounded-lg shadow-md text-lg font-serif">
    {quote}
  </div>
);

export default QuoteCard;
