
'use server';

import connectDB from "@/config/database";
import User from "@/models/User";
import { getSessionUser, getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath, revalidateTag } from "next/cache";
import { IoIosRadioButtonOff } from "react-icons/io";

async function bookmarkProperty(propertyId) {
    await connectDB();

    const sessionUser = await getSessionUser();

    if(!sessionUser || !sessionUser.userId) {
        throw new Error('User ID is required');
    };

    const {userId} = sessionUser;

    const user = await User.findById(userId);

    const isBookmarked = user.bookmarks.includes(propertyId);

    let message;

    if(isBookmarked){
        // If already bookmarked, then remove 
        user.bookmarks.pull(propertyId);
        message = 'Bookmarked Removed';
        isBookmarked= false;
    } else {
        // If not bookmarked, then add
        user.bookmarks.pull(propertyId);
        message = 'Bookmarked Added';
        isBookmarked= true; 
    };

    await user.save();
    revalidatePath('/properties/saved', 'page');

    return {
        message,
        isBookmarked,
    };
};

export default bookmarkProperty;