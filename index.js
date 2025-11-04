// *import json-server
const jsonServer=require('json-server')

// *create server fot resumeBulider
const resumeServer=jsonServer.create()

// *connect with db
const router=jsonServer.router('db.json')

// *middileware
const middileware=jsonServer.defaults()

const PORT=3000||process.env.PORT

// *use middileware json
resumeServer.use(middileware)

// *define client request to db.json
resumeServer.use(router)

resumeServer.listen(PORT,()=>{
    console.log(`Resume-Builder Server started running at PORT:${PORT}...and waiting for client request`);

})