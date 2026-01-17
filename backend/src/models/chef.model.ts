import mongoose, { InferSchemaType } from "mongoose"

const menuItemsSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        default: () => new mongoose.Types.ObjectId(),
    },
    name: {
        type: String,
        requierd: true
    },
    price: {
        type: Number,
        required: true
    }
})

export type MenuItemType = InferSchemaType<typeof menuItemsSchema>

const kitchenSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    kitchenName: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    averageTime: {
        type: Number,
        default: 10
    },
    menuItems: [menuItemsSchema],
    imageUrl: {
        type: String,
        default: "https://plus.unsplash.com/premium_photo-1675788938642-d56a2ae4aced?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8aG9tZW1hZGUlMjBmb29kfGVufDB8fDB8fHww"
    },
    lastUpdated: {
        type: Date
    }
})

interface Kitchen extends Document {
    user?: mongoose.Types.ObjectId;
    kitchenName: string;
    address: string;
    city: string;
    averageTime: number;
    menuItems: MenuItemType[];  // Specify the array type here
    imageUrl?: string;
    lastUpdated?: Date;
}

const kitchen = mongoose.model("kitchen", kitchenSchema)

export default kitchen