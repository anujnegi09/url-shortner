import mongoose from "mongoose";

const UrlSchema = mongoose.Schema({
    originalUrl :{
        type : String,
        required : true
    },
    shortcode : {
        type :String,
        required : true
    },
    clicks : {
        type : Number,
        default : 0
    }

},{timestamp : true}
);

const URL = mongoose.model("URL", UrlSchema);
export default URL;
