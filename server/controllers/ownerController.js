import imagekit from "../configs/imageKit.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import fs from "fs";
import mongoose from "mongoose";


export const changeRoleToOwner = async (req, res) => {
    try {
        const { _id } = req.user
        await User.findByIdAndUpdate(_id, {role: "owner"})
        res.json({success: true, message: "Now you can list cars"})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message })
    }
}

export const addCar = async (req, res) => {
    try {
        const { _id } = req.user;
        let car = JSON.parse(req.body.carData);
        const imageFile = req.file;

        if (!imageFile) {
    return res.json({ success: false, message: "Image is required" });
}

        const response = await imagekit.files.upload({
    file: fs.createReadStream(imageFile.path),
    fileName: imageFile.originalname,
    folder: "/cars",
});
   console.log("UPLOAD RESPONSE:", response);
console.log("ENDPOINT:", process.env.IMAGEKIT_URL_ENDPOINT);

        const optimizedImageUrl = imagekit.helper.buildSrc({
            urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
            src: response.filePath,
            transformation: [
                { width: 1280 },
                { quality: 80 },
                { format: "webp" },
            ],
        });

        const image = optimizedImageUrl;
        await Car.create({ ...car, owner: _id, image })
        res.json({ success: true, message: "Car Added" })

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message })
    }
}

export const getOwnerCars = async (req, res) => {
    try {
        const { _id } = req.user
        const cars = await Car.find({owner: _id})
        res.json({ success: true, cars})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message })
    }
}

export const toggleCarAvailability = async (req, res) => {
    try {
        const { _id } = req.user
        const { carId } = req.body;
        const car = await Car.findById(carId)

        if(car.owner.toString() !== _id.toString()){
            return res.json({ success: false, message: "Unauthorized" })
        }

        car.isAvaliable = !car.isAvaliable;
        await car.save()

        res.json({ success: true, message: "Availability toggled"})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message })
    }
}

export const deleteCar = async (req, res) => {
    try {
        const { _id } = req.user
        const { carId } = req.body;
        const car = await Car.findById(carId)

        if(car.owner.toString() !== _id.toString()){
            return res.json({ success: false, message: "Unauthorized" })
        }

        car.owner = null;
        car.isAvaliable = false;
        await car.save();

        res.json({ success: true, message: "Availability toggled"})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message })
    }
}

export const getDashboardData = async (req, res) => {
     try {
        const { _id, role } = req.user;

        if(role !== "owner"){
            return res.json({ success: false, message: "Unauthorized" })
        }

       const cars = await Car.find({owner: _id})
       const bookings = await Booking.find({ owner: _id }).populate("car").sort({ createdAt: -1 })
       console.log("LOGGED IN OWNER:", _id);
console.log("CARS FOUND:", cars.length);
console.log("BOOKINGS FOUND:", bookings.length);
console.log("OWNER DETAILS:", req.user);
const car = await Car.findOne({
    owner: new mongoose.Types.ObjectId("6b2d5d6c1c37b1a740ae2eff")
});
const carOwner = await User.findById("6b2d5d6c1c37b1a740ae2eff");

console.log("BMW OWNER EMAIL:", carOwner?.email);

console.log("CAR OWNER'S CAR:", car);

       const pendingBookings = await Booking.find({owner: _id, status: "pending"});
       const completedBookings = await Booking.find({owner: _id, status: "confirmed"});

       const monthlyRevenue = bookings.slice().filter(booking => booking.status === "confirmed").reduce((acc, booking)=> acc + booking.price, 0)

       const dashboardData = {
        totalCars: cars.length,
        totalBookings: bookings.length,
        pendingBookings: pendingBookings.length,
        completedBookings: completedBookings.length,
        recentBookings: bookings.slice(0, 3),
        monthlyRevenue
       }
       return res.json({success: true, dashboardData})
     } catch (error) {
         console.log(error.message);
        res.json({success: false, message: error.message })
     }
}

export const updateUserImage = async (req, res) => {
     try {
        const { _id } = req.user;
        const imageFile = req.file;

        if (!imageFile) {
    return res.json({ success: false, message: "Image is required" });
}

        const response = await imagekit.files.upload({
    file: fs.createReadStream(imageFile.path),
    fileName: imageFile.originalname,
    folder: "/cars",
});
        const optimizedImageUrl = imagekit.helper.buildSrc({
            urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
            src: response.filePath,
            transformation: [
                { width: 400 },
                { quality: 'auto' },
                { format: "webp" },
            ],
        });
        const image = optimizedImageUrl;
        await User.findByIdAndUpdate(_id, {image});
        res.json({ success: true, message: "Image updated" })
     } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message })
     }
}