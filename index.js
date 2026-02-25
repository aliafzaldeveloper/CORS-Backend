//cors cross origen resource sharing platform 
//it intigrate backend into frontend
//user data enter kr raha ha, aur wo array ma store horaha ha,
// matlab frontend se data backend me ja raha ha aur ye core ki waja se possiblr ha*/

const express=require("express");
const cors=require("cors");
const app=express();
const port=1996;

app.use(cors());
app.use(express.json());

const datapick=[]

const dataid=()=>{
    return Math.floor(Math.random()*1000);
}
 
app.get("/getdata",(req,res)=>{
res.send(datapick);
})

app.post("/data",(req,res)=>{

    const data={
        id:dataid(),
        name: req.body.name,
        age: req.body.age
    };
    datapick.push(data);
    console.log(datapick); 
    res.send("this is post request")

})


app.listen(port,()=>{
    console.log(`server is running on port${port}`)
})