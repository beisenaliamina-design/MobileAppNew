import { ID } from "appwrite";
import { Alert } from "react-native";
import { CATEGORIES_COLLECTION_ID, CUSTOMIZATIONS_COLLECTION_ID, DATABASE_ID, databases, MENU_COLLECTION_ID } from "./appwrite";

// 分类数据
const categoriesData = [
  { name: "Pizza" },
  { name: "Burger" },
  { name: "Pasta" },
  { name: "Salad" },
];

// 菜单数据
const menuData = [
  { name: "Margherita Pizza", price: 12.99, image_url: "https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?w=150", category_name: "Pizza" },
  { name: "Pepperoni Pizza", price: 14.99, image_url: "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?w=150", category_name: "Pizza" },
  { name: "Cheeseburger", price: 8.99, image_url: "https://images.pexels.com/photos/2983098/pexels-photo-2983098.jpeg?w=150", category_name: "Burger" },
  { name: "Caesar Salad", price: 7.99, image_url: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=150", category_name: "Salad" },
  { name: "Spaghetti Carbonara", price: 11.99, image_url: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?w=150", category_name: "Pasta" },
];

// 定制选项数据
const customizationsData = [
  { name: "Extra Cheese", price: 1.50, type: "checkbox" },
  { name: "Bacon", price: 2.00, type: "checkbox" },
  { name: "Mushrooms", price: 1.00, type: "checkbox" },
];

export async function seedDatabase() {
  try {
    console.log("Starting seed...");
    
    // 1. 先获取或创建分类
    const categoryMap: Record<string, string> = {};
    
    for (const cat of categoriesData) {
      // 检查分类是否已存在
      const existing = await databases.listDocuments(DATABASE_ID, CATEGORIES_COLLECTION_ID);
      const existingCat = existing.documents.find((doc: any) => doc.name === cat.name);
      
      if (existingCat) {
        categoryMap[cat.name] = existingCat.$id;
        console.log(`Category ${cat.name} already exists: ${existingCat.$id}`);
      } else {
        const res = await databases.createDocument(
          DATABASE_ID,
          CATEGORIES_COLLECTION_ID,
          ID.unique(),
          { name: cat.name }
        );
        categoryMap[cat.name] = res.$id;
        console.log(`Category ${cat.name} created: ${res.$id}`);
      }
    }

    // 2. 插入菜单
    for (const item of menuData) {
      const categoryId = categoryMap[item.category_name];
      if (!categoryId) {
        console.error(`Category not found for: ${item.category_name}`);
        continue;
      }
      
      await databases.createDocument(DATABASE_ID, MENU_COLLECTION_ID, ID.unique(), {
        name: item.name,
        price: item.price,
        image_url: item.image_url,
        category_id: categoryId,
      });
      console.log(`Menu item created: ${item.name}`);
    }

    // 3. 插入定制选项
    for (const cust of customizationsData) {
      await databases.createDocument(DATABASE_ID, CUSTOMIZATIONS_COLLECTION_ID, ID.unique(), {
        name: cust.name,
        price: cust.price,
        type: cust.type,
      });
      console.log(`Customization created: ${cust.name}`);
    }

    Alert.alert("✅ Success", "Database seeded successfully!");
  } catch (err: any) {
    console.error("Seed error:", err);
    Alert.alert("❌ Seed Failed", err.message);
  }
} 