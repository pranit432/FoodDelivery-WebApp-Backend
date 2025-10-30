import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://raipranit2005_db_user:hD3MzLy9hpj9JpAv@cluster0.kgi72f8.mongodb.net/food-del').then(()=>console.log("DB Connected"));
   
}


