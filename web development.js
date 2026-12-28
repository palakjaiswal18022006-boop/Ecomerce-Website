async function getData(){
    try{
        let data=await fetch("https://jsonplaceholder.typicode.com/posts")
        data=await data.json()
        console.log(data)
    }catch(error){
        console.log(error)
    }
}
getData()