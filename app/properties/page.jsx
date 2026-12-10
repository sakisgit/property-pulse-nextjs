
import React from 'react';
import { connection } from 'next/server';
import PropertyCard from '@/components/PropertyCard';
import connectDB from '@/config/database';
import Property from '@/models/Property';
import Pagination from '@/components/Pagination';

const PropertiesPage = async ({ searchParams }) => {
  // searchParams is a Promise in this Next.js version – await it first
  const params = await searchParams;
  const pageSize = Math.max(1, Number(params.pageSize) || 6);

  // Render at request time so the list always reflects the database
  await connection();
  await connectDB();

  const total = await Property.countDocuments({});
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // Keep the page between 1 and the last page (e.g. ?page=99 → last page)
  const page = Math.min(Math.max(1, Number(params.page) || 1), totalPages);
  const skip = (page - 1) * pageSize;

  const properties = await Property.find({}).skip(skip).limit(pageSize).lean();

  
  return (
    <section className='px-4 py-6'>
      <div className='container-xl lg:container m-auto px-4 py-6'>
        { properties.length === 0 ? (<p>No properties found</p>) : (
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {
                properties.map((property) => (
                  <PropertyCard 
                    key={property._id}
                    property ={ property} 
                  />
                ))
              }
          </div>
        ) }
        <Pagination page={page} pageSize={pageSize} totalItems={total} />
      </div>
    </section>
  )
}

export default PropertiesPage;