const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ecommeceAmazonwebsite').then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
});

//define a schema for the users
const userSchema = new mongoose.Schema({
    userId: Number,
    name: String,
    email: String,
    password: String,
    phone: String,
    address: String
});

// Create a model for the users
const User = mongoose.model('User', userSchema);
//register user
app.post('/register', async (req, res) => {
    try {

        const { name, email, password, phone, address } = req.body;
          const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }
        const lastUser=await User.findOne().sort({userId:-1});
        const nextUserId=lastUser?lastUser.userId+1:1;
        
        const user = new User({ userId:nextUserId,
            name,
             email, 
             password, 
             phone, 
             address });
        await user.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Error registering user', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}); 
//login user
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (user) {
            res.status(200).json(user );
        }
        else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    }
    catch (error) {
        console.error('Error logging in user', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get User

app.get('/users/:userId', async(req,res)=>{

const user=await User.findOne({
    userId:Number(req.params.userId)
});

if(!user){

return res.status(404).json({
message:'User Not Found'
});

}

res.json(user);

});

// Update User

app.put('/users/:userId',async(req,res)=>{

const user=await User.findOne({
userId:Number(req.params.userId)
});

if(!user){

return res.status(404).json({
message:'User Not Found'
});

}

user.name=req.body.name;
user.email=req.body.email;
user.phone=req.body.phone;
user.address=req.body.address;

await user.save();

res.json({
message:'Profile Updated',
user
});

});
// Define a schema for the products
const productSchema = new mongoose.Schema({
    productId: Number,
    name: String,
    category: String,
    description: String,
    price: Number,
    stock: Number,
    image: String
});

// Create a model for the products
const Product = mongoose.model('Product', productSchema);

// get all products
app.get('/products', async (req, res) => {
    try {
        const products = await Product.find(); 
        res.status(200).json(products) ;
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
});

// get product by id
app.get('/products/:id', async (req, res) => {
    try {       

        const product = await Product.findOne({ productId: req.params.id });
        if (!product) {
            res.status(400).json({message:"Product not found"})
            
        } 
        res.status(200).json(product);
    } catch (error) {
        console.error('Error retrieving product', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

//add products product id is qunique and auto increment
app.post('/products/add', async (req, res) => {
    try {
        // const { name, category, description, price, stock, image } = req.body;
        const lastProduct = await Product.findOne().sort({ productId: -1 });
        const productId = lastProduct ? lastProduct.productId + 1 : 1;
        const product = new Product({ productId, 
            name:req.body.name,
            category:req.body.category, 
            description:req.body.description,
            price:req.body.price, 
            stock:req.body.stock, 
            image:req.body.image });
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        console.error('Error adding product', error);
        res.status(500).json({ message: 'Internal server error' });
    }   
});
//update product by id
app.put('/products/update/:id', async (req, res) => {
    try {  
                
        const product = await Product.findOneAndUpdate({ productId: req.params.id }, req.body, { new: true });
        if (product) {
            res.status(200).json( product ); 
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Error updating product', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});
//delete product by id
app.delete('/products/delete/:id', async (req, res) => {
    try {
        const product = await Product.findOneAndDelete({ productId: req.params.id });
        if (product) {
            res.status(200).json( product );
        }   
        else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Error deleting product', error);
        res.status(500).json({ message: 'Internal server error' });
    }   
});

//defind a schema for the cart
const cartSchema = new mongoose.Schema({
    cartId: Number,
    userId: Number,
    productId: Number,
    productName: String,
    price: Number,
    quantity: Number,
    total: Number
})
// Create a model for the cart
const Cart = mongoose.model('Cart', cartSchema);
//cart apis
//get cart
app.get('/cart',async(req,res)=>{
try{
    const cart=await Cart.find();
    
    res.json(cart);
}
catch(error){
    res.status(500).json({ message: 'Internal server error' });
}
})
app.get('/cart/:userId', async (req, res) => {
    try {

        const userId = Number(req.params.userId);

        const cart = await Cart.find({ userId });

        res.json(cart);

    } catch (error) {
        res.status(500).json({
            message: 'Internal server error'
        });
    }
});

// Add to Cart
app.post("/cart/add", async (req, res) => {
    try {

        const lastCart = await Cart.findOne().sort({ cartId: -1 });

        const nextCartId = lastCart ? lastCart.cartId + 1 : 1;

        const item = new Cart({
            cartId: nextCartId,
            userId: req.body.userId,
            productId: req.body.productId,
            productName: req.body.productName,
            price: req.body.price,
            quantity: req.body.quantity,
            total: req.body.total
        });

        await item.save();

        res.status(201).json(item);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });

    }
});
//update cart 
app.put('/cart/update/:id', async (req, res) => {

    try {

        const { quantity, total } = req.body;

        const cart = await Cart.findOneAndUpdate(
            { cartId: Number(req.params.id) },
            {
                quantity,
                total
            },
            { new: true }
        );

        res.json(cart);

    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }

});

// Remove Cart Item
app.delete("/cart/delete/:cartId", async (req, res) => {

     try {

        await Cart.findOneAndDelete({
            cartId: Number(req.params.cartId)
        });

        res.json({
            message: "Item Removed"
        });

    } catch (error) {
        res.status(500).json({
            message: 'Internal server error'
        });
    }

});
// Define a schema for the orders
const orderSchema = new mongoose.Schema({
orderId: Number,
    userId: Number,
    productId: Number,
    productName: String,
    quantity: Number,
    totalPrice: Number,
    status: {
        type: String,
        default: "Pending"
    },
    orderDate: {
        type: Date,
        default: Date.now
    }
})

// Create a model for the orders
const Order = mongoose.model('Order', orderSchema);
// Get Orders
app.get("/orders", async (req, res) => {

   try{
      const orders = await Order.find();

        res.json(orders);
   }
   catch(err){

        res.status(500).json({
            message: "Internal Server Error"
        });
   }

});
// Place Order
app.post("/orders/order", async (req, res) => {
 try{
    const lastOrder = await Order.findOne().sort({ orderId: -1 });

        const nextOrderId = lastOrder ? lastOrder.orderId + 1 : 1;
        const order = new Order({
            orderId: nextOrderId,
            userId: req.body.userId,
            productId: req.body.productId,
            productName: req.body.productName,
            quantity: req.body.quantity,
            totalPrice: req.body.totalPrice
        });
        await order.save();
           res.status(201).json({
            message: "Order Placed Successfully",
            order
        });

 }catch(err){
    console.log(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
 }
   

});
// Cancel Order
app.put("/orders/cancel/:orderId", async (req, res) => {

    const order = await Order.findOne({
        orderId: Number(req.params.orderId)
    });

    if (!order) {

        return res.status(404).json({
            message: "Order Not Found"
        });

    }
    if (order.status !== "Pending") {

        return res.status(400).json({
            message: "Only Pending Orders Can Be Cancelled"
        });

    }

    order.status = "Cancelled";

    await order.save();

    res.json({
        message: "Order Cancelled Successfully",
        order
    });
});
// Get Order Status
app.get("/orders/status/:orderId", async (req, res) => {
    try {

        const order = await Order.findOne({
            orderId: Number(req.params.orderId)
        });

        if (!order) {
            return res.status(404).json({
                message: "Order Not Found"
            });
        }

        res.json(order);

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});
// Update Order Status
app.put("/orders/status/:orderId", async (req, res) => {
    try {

        const order = await Order.findOne({
            orderId: Number(req.params.orderId)
        });

        if (!order) {
            return res.status(404).json({
                message: "Order Not Found"
            });
        }

        order.status = req.body.status;

        await order.save();

        res.json({
            message: "Order Status Updated Successfully",
            order
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});
// Define a schema for the wishlist
const wishlistSchema = new mongoose.Schema({
    wishlistId: Number,
    userId: Number,
    productId: Number
});

// Create a model for the wishlist
const Wishlist = mongoose.model('Wishlist', wishlistSchema);


//get wishlist
app.get("/wishlist", async (req, res) => {

    try {

        const wishlist = await Wishlist.find();

        res.json(wishlist);

    } catch (err) {

        res.status(500).json(err);

    }

});
// Add product to wishlist
app.post("/wishlist", async (req, res) => {

    try {

        const wishlist = new Wishlist(req.body);

        await wishlist.save();

        res.json(wishlist);

    } catch (err) {

        res.status(500).json(err);

    }
});

// Remove product from wishlist
app.delete("/wishlist/:wishlistId", async (req, res) => {

    try {

        await Wishlist.deleteOne({
            wishlistId: Number(req.params.wishlistId)
        });

        res.json({
            message: "Product removed from wishlist"
        });

          } catch (err) {

        res.status(500).json(err);

    }

});
// Define a schema for the reviews
const reviewSchema = new mongoose.Schema({
    reviewId: Number,
    userId: Number, 
    productId: Number,
    rating: Number,
    comment: String,
    reviewDate: {
        type: Date,
        default: Date.now
    }
});
// Create a model for the reviews
const Review = mongoose.model('Review', reviewSchema);

// ======================
// Review APIs
// ======================

// Get all reviews
app.get("/reviews", async (req, res) => {

    try {

        const reviews = await Review.find();

        res.json(reviews);

    } catch (err) {

        res.status(500).json(err);

    }

});

// Get reviews for a product
app.get("/reviews/product/:productId", async (req, res) => {

    try {

        const reviews = await Review.find({
            productId: Number(req.params.productId)
        });

        res.json(reviews);

    } catch (err) {

        res.status(500).json(err);

    }

});

// Add review
app.post("/reviews", async (req, res) => {

    try {

        const review = new Review(req.body);

        await review.save();

        res.json(review);

    } catch (err) {

        res.status(500).json(err);

    }

});

// Update review
app.put("/reviews/:reviewId", async (req, res) => {

    try {

        const review = await Review.findOneAndUpdate(

            {
                reviewId: Number(req.params.reviewId)
            },

            req.body,

            {
                new: true
            }

        );

        res.json(review);

    } catch (err) {

        res.status(500).json(err);

    }

});

// Delete review
app.delete("/reviews/:reviewId", async (req, res) => {

    try {

        await Review.deleteOne({
            reviewId: Number(req.params.reviewId)
        });

        res.json({
            message: "Review deleted successfully"
        });

    } catch (err) {

        res.status(500).json(err);

    }

});


// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});