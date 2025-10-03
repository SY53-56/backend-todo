const express = require("express");
const router = express.Router();
const Task = require("../models/task");
const { isLoggedIn } = require("../middleware");

// Show all tasks page
router.get("/task",isLoggedIn , async (req, res) => {
  const tasks = await Task.find({author:req.user._id});
  res.render("file", { tasks,currentUser: req.user });
});

router.get("/task/new",(req,res) =>{
   res.render("index")
})
router.get("/main", isLoggedIn,async (req, res) => {
    try {
        const user = req.user;

        if (!user) {
            return res.redirect("/login");
        }
        const tasks = await Task.find({ userId: user._id }); // ✅ no callback
        res.render("main", { user, tasks });
    } catch (err) {
        console.error("Error fetching tasks:", err);
        res.status(500).send("Error fetching tasks.");
    }
});



// Create new task

  
// POST /task — add new task
router.post('/task', isLoggedIn, async (req, res) => {
    const { title, workTask} = req.body;
    const task = new Task({ title, workTask, author: req.user._id ,userId:req.user._id });
    await task.save();
    req.flash('success', 'Task created!');
    res.redirect('/task');
});
  

// Show a single task
router.get('/task/:id', isLoggedIn, async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task.author.equals(req.user._id)) {
    req.flash('error', 'You do not have permission to view this task.');
    return res.redirect('/task');
  }
  res.render('show', { task });
});
router.get("/task/:id/edit",isLoggedIn , async(req,res)=>{
  const {id}= req.params
  const task = await Task.findById(id)
  res.render("edit",{task})
})
router.put("/task/:id", async (req, res) => {
  const { id } = req.params;
  const task = await Task.findByIdAndUpdate(id, req.body, { new: true });
  res.redirect(`/task/${task._id}`);
});

router.delete("/task/:id", async (req, res) => {
  const { id } = req.params;
  await Task.findByIdAndDelete(id);
  res.redirect("/task");
});
module.exports = router;
