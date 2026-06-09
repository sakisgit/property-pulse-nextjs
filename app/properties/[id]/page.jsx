
import React from 'react';

const PropertyPage = async ({params}) => {

    const { id } = await params;

  return (
    <div>PropertyPage {id}</div>
  )
}

export default PropertyPage;