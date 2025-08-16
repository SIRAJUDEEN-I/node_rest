const Book = require('../models/book')

const getAllBooks = async(req,res)=>{
    try{
    const allBooks = await Book.find()
   
          res.status(201).json({
                success:true,
                message:'book retreived successfully',
                data:allBooks,
            })
    
    }
    catch(err){
        console.error(err   )
        res.status(500).json({
            success:false,
            message:'something went wrong'
            
        })
    }
}

 getSingleBookById = async(req,res)=>{
      try{
    const id = req.params.id
    const getSingleBook = await Book.findById(id)
        if(!getSingleBook){
             res.status(404).json({
            success:false,
            message:'not found'
            
        })
        }
          res.status(201).json({
                success:true,
                message:'book retreived successfully',
                data:getSingleBook,
            })
    
    }
    catch(err){
        console.error(err   )
        res.status(500).json({
            success:false,
            message:'something went wrong'
            
        })
    }
}
const addNewBook = async(req,res)=>{
    try {
        const newBook = req.body
        const newlyCreatedBook = await Book.create(newBook)
        if(newlyCreatedBook){
            res.status(201).json({
                success:true,
                message:'book added succefully',
                data:newlyCreatedBook
            })
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            message:'error'
        })
    }
}
const updateBook = async(req,res)=>{
  try{
    const id = req.params.id
    const update = req.body
    const getSingleBook = await Book.findByIdAndUpdate(id,
    update
    ,{new:true})
        if(!getSingleBook){
             res.status(404).json({
            success:false,
            message:'not found'
            
        })
        }
          res.status(201).json({
                success:true,
                message:'book updated successfully',
                data:getSingleBook,
            })
    
    }
    catch(err){
        console.error(err   )
        res.status(500).json({
            success:false,
            message:'something went wrong'
            
        })
    }
}
const deleteBook = async(req,res)=>{
     try{
    const id = req.params.id
    
    const getSingleBook = await Book.findByIdAndDelete(id)
        if(!getSingleBook){
             res.status(404).json({
            success:false,
            message:'not found'
            
        })
        }
          res.status(201).json({
                success:true,
                message:'book deleted successfully',
                data:getSingleBook,
            })
    
    }
    catch(err){
        console.error(err   )
        res.status(500).json({
            success:false,
            message:'something went wrong'
            
        })
    }
}



module.exports = {getAllBooks,getSingleBookById,addNewBook,updateBook,deleteBook}