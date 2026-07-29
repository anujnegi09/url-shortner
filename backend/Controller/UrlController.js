import {nanoid} from "nanoid";
import URL from "../Model/url.js"
import dotenv from "dotenv"
dotenv.config();

export const createshorturl = async(req,res) =>{
    try{
        const {originalUrl} = req.body;
        if(!originalUrl){
            return res.status(400).json({success : false , message : "original URL is required"});
        }

        const shortcode = await nanoid(6);
        const url = await URL.create({
            originalUrl,
            shortcode
        });
        res.status(201).json({success : true ,
            shortUrl : `http://localhost:5000/${shortcode}`
        });
    }
    catch(err){
        return res.status(500).json({success : false , message : err.message});
    }
}


export const redirect = async(req,res) =>{
    try{
        const {shortcode} = req.params;
        const url = await URL.findOne({shortcode});
        if(!url){
            return res.status(400).json({success : false, message : "url not found"});
        }
         url.clicks +=1;
        await url.save();

        res.redirect(url.originalUrl);

        
    }
    catch(err){
        return res.status(500).json({success : false, message : err.message});
    }
}



// import mongoose from "mongoose";
// import URL from "../Model/url.js";
// import nanoid from "nanoid";
// import dotenv from "dotenv";


// const createshorturl = async(req,res)=> {
//     try{
//         const {originalurl} = req.body;
//         if(!originalurl){
//             return res.status(400).json({success : false , message : "original url is required"})
//         }

//         const shortcode = nanoid(6);
//         const url = await URL.create({
//             originalurl,
//             shortcode
//         });
//         res.status(201).json({
//             success : true ,
//             shorturl : `http://localhost:5000/${shortcode}`,
//         })
//     }
//     catch(err){
//         res.status(500).json({
//             success : false, message : err.message, });
//     }
// }


// const redirect = async(req,res)=> {
//     try{
//         const {shortcode} = req.params;
//         const url = await URL.findOne({shortcode});
//         if(!url) {
//             return res.status(404).json({success : false, message : "url not found"})
//         }
//         url.clicks +=1;
//         await url.save();

//         res.redirect(url.originalUrl);
//     }
//     catch(err){
//         res.status(500).json({
//             seccess : false ,
//             message : err.message
//         });
//     }
// }