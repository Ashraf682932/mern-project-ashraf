import Category from '../models/Category.js'

export const addCategory = async (req, res) => {
    try {
        const {name, status, image} = req.body

        // save to database 
        let  filename = "";

        if(req.file)
        {
            filename = req.file.filename
        }
        await Category.create({name, status, image: filename})

        res.json({
            status: true,
            message: "Category Successfully Created."
        })
    } catch (error) {
        res.json({
            status: false,
            message: error.message
        })
    }
}

export  const getAllCategories = async (req, res) => {
        try {
            const data = await Category.find();

            res.json({
                status: true,
                data: data
            })
        } catch (error) {
            res.json({
                status: false,
                message: error.message
            })
        }
}