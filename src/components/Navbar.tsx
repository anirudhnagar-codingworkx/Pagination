import { useState,useEffect, type FormEvent,memo } from "react";
import { getCategoryList } from "../services/productService";
import { toast } from 'react-toastify';

function NavbarComponent({ length, selectedCategory, setSelectedCategory, onHome }:
  { length:number; selectedCategory:string; setSelectedCategory:(category:string)=>void; onHome:()=>void }) {
    const [category, setCategory] = useState<string>(selectedCategory);
    const [categories,setCategories] = useState<string[]>([]);

    useEffect(() => setCategory(selectedCategory), [selectedCategory]);
    useEffect(()=>{
      const getCategories = async() => {
        try{
          const res = await getCategoryList();
          setCategories(res);
        }catch{
          toast.error("Failed to get categories");
        }
      };
      getCategories();
    },[]);

    const handleSearch = (e: FormEvent) => {
      e.preventDefault();
      setSelectedCategory(category);
    };

    return (
      <div>
        <h1><button type="button" className="home-button" onClick={onHome}>Home</button></h1>
        <h1>Total Products: {length}</h1>
        <h1>Total Pages: {Math.ceil(length / 10)}</h1>
        <div>
          <h2>Search Products By Category</h2>
          <form onSubmit={handleSearch}>
            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option value="all">all</option>
              {categories.map((kind,idx) => <option key={idx} value={kind}>{kind}</option>)}
            </select>
            <button type="submit">Search</button>
          </form>
        </div>
      </div>
    );
}

export const Navbar = memo(NavbarComponent);
