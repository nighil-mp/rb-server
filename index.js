//import jsonServer -since json server don't support es6 we use require method in es5
const jsonServer = require('json-server')
//create a server for resumeBuilder
const resumeServer = jsonServer.create()
//router
const router = jsonServer.router('db.json')
//middileware
// Middleware in React, particularly in the context of Redux or React Router, 
// acts as a bridge between dispatching an action and the point where 
// it reaches the reducer or route handler. It is primarily used to handle side effects, 
// such as logging, API calls, or managing asynchronous actions, in a clean and centralized manner.
const middileware = jsonServer.defaults()

//Port

const PORT=3000 || process.env.PORT

//use middileware for json server
resumeServer.use(middileware);

//use router for client request
resumeServer.use(router)

//listen

resumeServer.listen(PORT,()=>{
    console.log(`ResumeBuilder-server started at port:${PORT}... & waiting for client request`);
    
})