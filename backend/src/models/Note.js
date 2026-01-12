import mongoose from 'mongoose';

//create a schema
//model based on schema
const noteSchema  = new mongoose.Schema(
    {
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    }
},
{timestamps: true}
);


export default mongoose.model("Note", noteSchema);