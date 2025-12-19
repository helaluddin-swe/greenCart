import { categories } from "../assets/assets"


const Category = () => {
  return (
    <> 
    <div className='mt-4 m-2'><h2 className='text-2xl uppercase font-bold text-gray-500'>All <span className='border-b-2 border-green-500'>Categories</span></h2></div>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 m-2  lg:grid-cols-5 xl:grid-cols-7 text-center" >
        {categories.map((item,index)=>(
            <div key={index} className={`${item.bgColor} border rounded-lg p-4 justify-center items-center flex flex-col `}>
                <div className="h-30 w-30 hover:scale-110 transition-all cursor-pointer"><img className="h-full w-full object-center" src={item.image} alt={item.text} /></div>
                <h2 className="font-bold">{item.text}</h2>
            </div>
        ))}
      
    </div>
    </>
  )
}

export default Category
