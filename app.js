const express= require("express")
const app = express()
const mongoose = require("mongoose")
const path = require("path")
const ejsmate  = require("ejs-mate")
const methodOverride = require("method-override")
const session = require("express-session")
const passport = require("passport")
const  LocalStrategy = require("passport-local");

const User = require("./models/user")
const flash =require("connect-flash")

mongoose.connect('mongodb://127.0.0.1:27017/bolg-data')
.then(()=>{
    console.log(" mongoDB successfull connected");
})
.catch((err)=>{
    console.log("error",err)
})

const taskRoutes = require("./routes/task")
const userRoutes = require("./routes/user")

app.engine("ejs",ejsmate)

app.set("view engine","ejs")
app.set("views",express)
app.set('views', path.join(__dirname, 'views'))



app.use(methodOverride("_method"))

app.use(flash());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
    secret: 'thisshouldbeabettersecret',
    resave: false,
    saveUninitialized: false
}));
// Passport config
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate())); // Using passport-local-mongoose
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


// Middleware to pass user to templates (optional)
app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
});
app.use("/",taskRoutes)
app.use("/",userRoutes)

/*app.get("/fake",async(req,res)=>{
  const user = new User({email:"yadavsahul@gmail.com",username:"sahul"})
  const registerUser = await User.register(user,"lion")
  res.send(registerUser)
})*/

app.get("/main",(req,res)=>{
    res.render("main")
});
app.listen(3000,()=>{
    console.log("server has been connected")
})