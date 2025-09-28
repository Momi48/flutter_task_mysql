const express = require("express")
const userRoutes = express.Router()
const db = require("../config/db")
const {validateUser} = require("../helper/vaidation")
userRoutes.post('/api/v1/create-user',async (req,res) => {
   try 
{  
    const {name,age,email} = req.body
     
    const [rows] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
     console.log("rows" ,rows.length)
    if (rows.length > 0) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const error = validateUser({ name, age, email });
    if (error) {
      return res.status(401).json({ message: error });
    }
  const data = await  db.query("INSERT INTO users(name,age,email) VALUES (?,?,?)",[name,age,email]) 
  console.log("result ",data)
  return res.json({message: "User Created Successfully"})

}
   catch(e) {
    return res.status(500).json({message: e.message})
   }  
})
userRoutes.get('/api/v1/get-user',async (req,res) => {
   try 
{  
    
    const data = await db.query("SELECT * FROM users")
   return res.json({data:data[0],totalUser: data[0].length})

}
   catch(e) {
    return res.status(500).json({message: e.message})
   }  
})
userRoutes.delete('/api/v1/delete-user/:id',async (req,res) => {
   try 
{  
        const [result] = await db.query("DELETE FROM users WHERE id = ?", [req.params.id]);

     if (result.affectedRows === 0) {
      return res.status(400).json({ message: "No user found with this ID" });
    }

    return res.status(200).json({ message: "User Deleted Successfully" });

}
   catch(e) {
    return res.status(500).json({message: e.message})
   }  
})
userRoutes.get('/api/v1/find-user/:id',async (req,res) => {
   try 
{  
        const [result] = await db.query("SELECT * FROM users WHERE id = ?", [req.params.id]);

     if (result.length === 0) {
      return res.status(400).json({ message: "No user found with this ID" });
    }

    return res.status(200).json({ data:result[0] });

}
   catch(e) {
    return res.status(500).json({message: e.message})
   }  
})
userRoutes.put('/api/v1/update-user/:id',async (req,res) => {
   try 
{  
     const {name} = req.body
      const [result] = await db.query(
      "UPDATE users SET name = ? WHERE id = ?",
      [name, req.params.id]
    );
    if (!name || name.length < 3 || name.length > 20) {
    return res.status(400).json({ message: "Name must be between 3 and 20 characters" })
  }
    if (result.length === 0) {
      return res.status(400).json({ message: "No user found with this ID" });
    }

     
    

    return res.status(200).json({ message: "User Updated Successfully",data:result[0] });

}
   catch(e) {
    return res.status(500).json({message: e.message})
   }  
})
module.exports = userRoutes