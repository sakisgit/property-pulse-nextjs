import React from 'react';
import PropertyCard from '@/components/PropertyCard';
import connectDB from '@/config/database';
import User from '@/models/User';
// Import so the Property model is registered before populate('bookmarks')
import '@/models/Property';
import { getSessionUser } from '@/utils/getSessionUser';

const SavedPropertiesPage = async () => {
  await connectDB();

  const sessionUser = await getSessionUser();

  if (!sessionUser || !sessionUser.userId) {
    return (
      <section className='px-4 py-4'>
        <div className='container lg:container m-auto px-4 py-6'>
          <p>You must be signed in to view saved properties</p>
        </div>
      </section>
    );
  }

  const user = await User.findById(sessionUser.userId)
    .populate('bookmarks')
    .lean();

  const bookmarks = user?.bookmarks ?? [];

  return (
    <section className='px-4 py-4'>
      <div className='container lg:container m-auto px-4 py-6'>
        <h1 className='text-2xl mb-4'>Saved Properties</h1>
        {bookmarks.length === 0 ? (
          <p>No saved properties</p>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {bookmarks.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SavedPropertiesPage;
