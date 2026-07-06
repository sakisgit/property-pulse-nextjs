
import connectDB from "@/config/database";
import Property from "@/models/Property";


export const GET = async (request, { params }) => {
    try {
        await connectDB();

        const { id } = await params;
        const property = await Property.findById(id).lean();

        if (!property) return new Response('Property not found', { status: 404 });

        return Response.json(property);
    } catch (error) {
        return new Response('Something went wrong', {status: 500});
    };
};