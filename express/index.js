import express from "express"

const app = express()
const port = 3000
app.use(express.json())

let teadata = []
let newtea = 1

// add a item
app.post('/teas', (req,res) => {
    const{name , price} = req.body
    const newdata = {id : newtea++ , name , price}
    teadata.push(newdata)
    res.status(200).send(newdata)
})

app.get('/teas',(req,res) => {
    res.status(200).send(teadata)
})

// get a item
app.get('/teas/:id',(req,res) => {
    const tea = teadata.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        res.send(400).send("tea doesnt found")
    }
    res.status(200).send(tea);
})

//update the data
app.put('/teas/:id',(req,res) => {
      const tea = teadata.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        res.send(400).send("tea doesnt found")
    }

    const{name , price} = req.body;
    tea.name = name;
    tea.price = price;
    
    res.send(200 , "tea has updated successfully")
})

// delet the item
app.delete('/teas/:id',(req,res) => { 
    const index = teadata.findIndex(t => t.id === parseInt(req.params.id))

    if(index === -1){
      res.send(400).send("tea doesnt found")
    }
    teadata.splice(index,1)
    res.send(200 , "tea deleted successfully")
})




app.listen(port , () => {
    console.log(`server is running at port ${port}...`)
})