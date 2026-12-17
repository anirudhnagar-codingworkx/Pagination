import { useState,useEffect, type FormEvent } from 'react';
import {type Product} from './types/types';
import { getProducts, getSearchedProducts } from './services/productService';
import ProductCard from './components/ProductCard';
import  { Navbar }  from './components/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [search,setSearch] = useState<string>("");
  // const [activeSearch,setActiveSearch] = useState<string>("");
  const [searchRequest,setSearchRequest] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [pageCount,setPageCount] = useState<number>(0);
  const [loading,setLoading] = useState<boolean>(true);
  const [error,setError] = useState<string | null>(null);
  const [category,setCategory] = useState<string>("all");
  const [totalProducts,setTotalProducts] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'rating' | 'price'>('rating');

  // useEffect(()=>{
  //   let cancelled = false;
  //   const fetchProducts = async () =>{
  //     setLoading(true);
  //     setError(null);
  //     try{
  //       const [data,total] = activeSearch
  //         ? await getSearchedProducts(activeSearch,pageCount)
  //         : await getProducts(pageCount,category);
  //       if (!cancelled) {
  //         setTotalProducts(total);
  //         setProducts(data);
  //       }
  //     }catch(err){
  //       if (!cancelled) {
  //         setError(err instanceof Error ? err.message : "Failed to fetch products");
  //       }
  //     }finally{
  //       if (!cancelled) setLoading(false);
  //     }
  //   }
  //   fetchProducts();
  //   return () => { cancelled = true; };
  // },[pageCount,category,activeSearch,searchRequest]);

  useEffect(()=>{
    const controller = new AbortController()

    const timer = setTimeout(async ()=>{
      setLoading(true)
      setError(null)
      try{
        const [data,total] = search
         ? await getSearchedProducts(search,pageCount,controller.signal) 
         : await getProducts(pageCount,category,controller.signal)
        if(!controller.signal.aborted){setProducts(data)
        setTotalProducts(total)} 
      }catch(err){
        if(!controller.signal.aborted)  {
          setError(err instanceof Error ? err.message : "Failed to fetch products") }
      }finally{
        if(!controller.signal.aborted) setLoading(false)
      }
    },1000)

    return ()=>{
      clearTimeout(timer)
      controller.abort()
    }
    

  },[pageCount,category,search,searchRequest])

  const sortedProducts = [...products].sort((a, b) => sortBy === 'rating'
    ? Number(b.rating) - Number(a.rating)
    : a.price - b.price);
  
  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    setSearch("");
    // setActiveSearch("");
    setPageCount(0);
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPageCount(0);
    // setActiveSearch(search.trim());
    setSearchRequest(request => request + 1);
  };
  
  const handleHome = () => {
    setSearch("");
    // setActiveSearch("");
    setPageCount(0);
    setCategory("all");
  };

  return (
    <main>
      <Navbar length={totalProducts} selectedCategory={category} setSelectedCategory={handleCategoryChange} onHome={handleHome} />
      <div>
        <form className="product-search" onSubmit={handleSearch}>
          <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search products'/>
          {/* <button type="submit">Search</button> */}
        </form>
      </div>
      {error && (
       <p className="error-message">{error}</p>
       ) }
      {loading ? (
      <p>Loading products...</p>
    ) : (
      <>
      <section>
        <div className="catalog-controls">
          <label>Sort by: <select value={sortBy} onChange={e => setSortBy(e.target.value as 'rating' | 'price')}>
            <option value="rating">Top rated</option>
            <option value="price">Price</option>
          </select></label>
          <button onClick={()=>setPageCount((prev)=>prev-1)} disabled={pageCount===0}>Previous Page</button>
          <span>Page {totalProducts === 0 ? 0 : pageCount + 1} of {Math.ceil(totalProducts / 10)}</span>
          <button onClick={()=>setPageCount((prev)=>prev+1)} disabled={totalProducts === 0 || pageCount >= Math.ceil(totalProducts/10)-1}>Next Page</button>
        </div>
      </section>
      <section className="product-grid">
      {products&&(
        sortedProducts.map((product)=>(
          <ProductCard key ={product.id} product={product} />
        ))
      )}
      </section>
      </>
    )}
      <ToastContainer position='top-right' autoClose={3000} />
    </main>
  )
}

export default App

