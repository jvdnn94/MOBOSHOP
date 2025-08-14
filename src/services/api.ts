import axios from "axios";

// export const Client =axios.create({
//     baseURL:"http://localhost:8001/products"
// })

//  export async function GetProductsData(){
//     const {data} = await Client("");
    
//     return data;
    
// }

// export async function GetSingleProduct(id:string | number){
//     const {data} = await Client(`/${id}`)
//     return data ;
// }

export const Client =axios.create({
    baseURL:"https://fakestoreapi.com"
})

 export async function GetProductsData(){
    const {data} = await Client("/products");
    
    return data;
    
}

export async function GetSingleProduct(id:string | number){
    const {data} = await Client(`/products/${id}`)
    return data ;
}