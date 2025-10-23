import axios from "axios";

// export const Client =axios.create({
//     baseURL:"http://localhost:8001"
// })

//  export async function GetProductsData(){
//     const {data} = await Client("/products");
    
//     return data;
    
// }

// export async function GetSingleProduct(id:string | number){
//     const {data} = await Client(`/products/${id}`)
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