
'use server';

import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import connectDB from "@/config/database";
import Property from "@/models/Property";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const ALLOWED_IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

async function savePropertyImages(imageFiles) {
    const uploadDir = path.join(process.cwd(), 'public', 'images', 'properties');
    await mkdir(uploadDir, { recursive: true });

    const savedNames = [];

    for (const imageFile of imageFiles) {
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const ext = path.extname(imageFile.name || '').toLowerCase();
        const safeExt = ALLOWED_IMAGE_EXTS.has(ext) ? ext : '.jpg';
        const filename = `${crypto.randomUUID()}${safeExt}`;

        await writeFile(path.join(uploadDir, filename), buffer);
        savedNames.push(filename);
    }

    return savedNames;
}

async function addProperty(formData) {
    await connectDB();

    const sessionUser = await getSessionUser();

    if(!sessionUser || !sessionUser.userId){
        throw new Error('User ID is required');
    };

    const { userId } = sessionUser;

    // Access all values from amenities and images
    const amenities = formData.getAll('amenities');
    const imageFiles = formData
        .getAll('images')
        .filter((image) => image instanceof File && image.size > 0);
    const images = await savePropertyImages(imageFiles);
   
    const propertyData = {
        owner: userId,
        type: formData.get('type'),
        name: formData.get('name'),
        description: formData.get('description'),
        location: {
            street: formData.get('location.street'),
            city: formData.get('location.city'),
            state: formData.get('location.state'),
            zipcode: formData.get('location.zipcode'),
        },
        beds: formData.get('beds'),
        baths: formData.get('baths'),
        square_feet: formData.get('square_feet'),
        amenities,
        rates: {
            nightly: formData.get('rates.nightly'),
            weekly: formData.get('rates.weekly'),
            monthly: formData.get('rates.mothly'),
        },
        seller_info: {
            name:formData.get('seller_info.name'),
            email:formData.get('seller_info.email'),
            phone:formData.get('seller_info.phone'),
        },
        images,
    };
    
    const newProperty = new Property(propertyData);
    await newProperty.save();

    revalidatePath('/', 'layout');
    redirect(`/properties/${newProperty._id}`);
};

export default addProperty;