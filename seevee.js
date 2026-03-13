const express = require("express");
const axios = require("axios");

const app = express();

/* YOUR COOKIE */
const COOKIE = `XSRF-TOKEN=eyJpdiI6Im5PbENSQldKd0w4S0UwbmV2NytZUWc9PSIsInZhbHVlIjoib0hta2h2WFUxcThhVG1Ib28zSENQcUVqV1o4aHI1YldQK2JkRDhMZkdCdTEwUFdDRkFKTjlFTzBlRWRabzQrQTJkeXdMOUk0SXJKSjZSUjZCbzhBb0JuRGFuWDVWRU9zdUJlUFU5YTdWNkVVSXo0NHVaeVRTSGs3c2h2VmdCalciLCJtYWMiOiIyY2NiMDIwZTc1NjBhZmUyNzQ0MmY4MGFkZDAwZTM1NWYxOGE1ODY3OTUwNGFmOTJmNDhiODU3NjE3Y2ZhYjgzIn0%3D; bharatpe_session=eyJpdiI6IjdRbFdiR2VlZ05NWjJDZ015UERSOGc9PSIsInZhbHVlIjoiVzlrWFc2RWxhdTdrOVlCajR4XC9VcStIMWJ0M0k0bkQxSGFJMGpVTG9EXC9rRndldTV1NFVNZlwvQ3ppc3BBb21UbGJhSUhzNU9VWnNQcVRFcTNTQk5HaXRubTJFblBET0R5MWZ6dUVMR2ZqcWh6ck1iSUJhczVtcldOaFwvZXpZOGRlIiwibWFjIjoiYjUwOTlkMTc5ZTU4MDBiODY4MTFjMWEyNzExNTIzZDc2NDJmZGY3NmY0MDdlZmE2MmZhZjMwODQ5ZTViNDhmMyJ9`;

app.get("/check", async (req,res)=>{

    const utr = req.query.utr;

    if(!utr){
        return res.json({success:false,message:"UTR required"});
    }

    try{

        const response = await axios.get(
            `https://enterprise.bharatpe.in/v1/api/transaction/recon?utr=${utr}`,
            {
                headers:{
                    "Cookie": COOKIE,
                    "User-Agent": "Mozilla/5.0",
                    "Accept": "application/json"
                }
            }
        );

        res.json(response.data);

    }catch(err){

        res.json({
            success:false,
            error:err.message
        });

    }

});

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});
