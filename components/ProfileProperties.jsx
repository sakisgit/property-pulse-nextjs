'use client'

import React, {useState} from 'react';


const ProfileProperties = ({ properties:initialProperties}) => {
    const [properties,setProperties]= useState(initialProperties);


  return properties.map((property) =>(

  ));
}

export default ProfileProperties;