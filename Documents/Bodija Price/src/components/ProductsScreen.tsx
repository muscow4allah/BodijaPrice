import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, Filter, Star, Plus, Minus } from 'lucide-react';
import { useCart } from './CartContext';
interface ProductsScreenProps {
    onNavigate: (screen: string) => void;
}
const ProductsScreen: React.FC<ProductsScreenProps> = ({ onNavigate })=>{
    const { addToCart } = useCart();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const categories = [
        {
            id: 'all',
            name: 'All Products'
        },
        {
            id: 'grains',
            name: 'Grains'
        },
        {
            id: 'seeds',
            name: 'Seeds'
        },
        {
            id: 'cereals',
            name: 'Cereals'
        },
        {
            id: 'others',
            name: 'Others'
        }
    ];
    const products = [
        {
            id: '1',
            name: 'Premium White Rice',
            price: 2500,
            unit: 'kg',
            image: '🌾',
            rating: 4.8,
            category: 'grains',
            stock: 50,
            discount: 10
        },
        {
            id: '2',
            name: 'Brown Rice',
            price: 2800,
            unit: 'kg',
            image: '🌾',
            rating: 4.7,
            category: 'grains',
            stock: 30,
            discount: 0
        },
        {
            id: '3',
            name: 'Sorghum',
            price: 1500,
            unit: 'kg',
            image: '🌾',
            rating: 4.6,
            category: 'grains',
            stock: 25,
            discount: 5
        },
        {
            id: '4',
            name: 'Millet',
            price: 1800,
            unit: 'kg',
            image: '🌾',
            rating: 4.5,
            category: 'grains',
            stock: 40,
            discount: 0
        },
        {
            id: '5',
            name: 'Wheat',
            price: 2200,
            unit: 'kg',
            image: '🌾',
            rating: 4.6,
            category: 'grains',
            stock: 35,
            discount: 8
        },
        {
            id: '6',
            name: 'Soya Beans',
            price: 3200,
            unit: 'kg',
            image: '🌾',
            rating: 4.9,
            category: 'grains',
            stock: 20,
            discount: 12
        },
        {
            id: '7',
            name: 'Melon Seeds (Bojuri)',
            price: 1200,
            unit: 'kg',
            image: '🌰',
            rating: 4.9,
            category: 'seeds',
            stock: 15,
            discount: 15
        },
        {
            id: '8',
            name: 'Melon Seeds (Ilara)',
            price: 1300,
            unit: 'kg',
            image: '🌰',
            rating: 4.8,
            category: 'seeds',
            stock: 18,
            discount: 10
        },
        {
            id: '9',
            name: 'Melon Seeds (Papa)',
            price: 1400,
            unit: 'kg',
            image: '🌰',
            rating: 4.7,
            category: 'seeds',
            stock: 22,
            discount: 0
        },
        {
            id: '10',
            name: 'Yellow Maize',
            price: 800,
            unit: 'kg',
            image: '🌽',
            rating: 4.6,
            category: 'cereals',
            stock: 60,
            discount: 0
        },
        {
            id: '11',
            name: 'White Maize',
            price: 850,
            unit: 'kg',
            image: '🌽',
            rating: 4.5,
            category: 'cereals',
            stock: 45,
            discount: 5
        },
        {
            id: '12',
            name: 'Guinea Corn',
            price: 1100,
            unit: 'kg',
            image: '🌽',
            rating: 4.4,
            category: 'cereals',
            stock: 30,
            discount: 0
        },
        {
            id: '13',
            name: 'Jero',
            price: 2000,
            unit: 'kg',
            image: '🥔',
            rating: 4.3,
            category: 'others',
            stock: 12,
            discount: 0
        },
        {
            id: '14',
            name: 'Bawa',
            price: 1800,
            unit: 'kg',
            image: '🥔',
            rating: 4.4,
            category: 'others',
            stock: 15,
            discount: 7
        },
        {
            id: '15',
            name: 'Iyere',
            price: 2200,
            unit: 'kg',
            image: '🥔',
            rating: 4.5,
            category: 'others',
            stock: 18,
            discount: 0
        },
        {
            id: '16',
            name: 'White Yam Flour',
            price: 1600,
            unit: 'kg',
            image: '🥔',
            rating: 4.6,
            category: 'others',
            stock: 25,
            discount: 10
        },
        {
            id: '17',
            name: 'Black Yam Flour',
            price: 1700,
            unit: 'kg',
            image: '🥔',
            rating: 4.7,
            category: 'others',
            stock: 20,
            discount: 8
        },
        {
            id: '18',
            name: 'Beans (Brown)',
            price: 2800,
            unit: 'kg',
            image: '🥔',
            rating: 4.8,
            category: 'others',
            stock: 35,
            discount: 12
        }
    ];
    const filteredProducts = products.filter((product)=>{
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    const handleAddToCart = (product: any)=>{
        addToCart({
            id: product.id,
            name: product.name,
            price: product.discount > 0 ? product.price * (1 - product.discount / 100) : product.price,
            unit: product.unit,
            image: product.image,
            category: product.category
        });
        console.log('Added to cart:', product.name);
    };
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="products-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="products-header">
        <div className="flex items-center justify-between mb-4" data-spec-id="y0n8anqq3zGrVdtX">
          <div className="flex items-center space-x-3" data-spec-id="pVSWEJaej5k641IW">
            <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-to-home">
              <ArrowLeft className="h-6 w-6" data-spec-id="SVfmSMD6LGRXoz5b"/>
            </Button>
            <h1 className="text-xl font-bold" data-spec-id="HQag298osqNwnaQF">All Products</h1>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-green-700 p-2" data-spec-id="filter-button">
            <Filter className="h-6 w-6" data-spec-id="TVbuPuTJZNEbb5PH"/>
          </Button>
        </div>

        {}
        <div className="relative mb-4" data-spec-id="vJ5hI8YFRbrdu2wP">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" data-spec-id="GtVXXyVPeqpqzDBQ"/>
          <Input placeholder="Search products..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="pl-10 bg-white/95 border-none text-gray-800" data-spec-id="product-search-input"/>
        </div>

        {}
        <div className="flex space-x-2 overflow-x-auto pb-2" data-spec-id="category-filter">
          {categories.map((category)=>(<Button key={category.id} onClick={()=>setSelectedCategory(category.id)} variant={selectedCategory === category.id ? "secondary" : "ghost"} size="sm" className={`whitespace-nowrap ${selectedCategory === category.id ? 'bg-white text-green-600' : 'text-green-100 hover:bg-green-700'}`} data-spec-id={`filter-${category.id}`}>
              {category.name}
            </Button>))}
        </div>
      </div>

      {}
      <div className="flex-1 p-4" data-spec-id="products-grid">
        <div className="grid grid-cols-1 gap-4" data-spec-id="l964P4bZrTotpdtw">
          {filteredProducts.map((product)=>{
        const discountedPrice = product.discount > 0 ? product.price * (1 - product.discount / 100) : product.price;
        return (<Card key={product.id} className="bg-white/90 backdrop-blur border-green-200 hover:shadow-lg transition-all duration-200" data-spec-id={`product-card-${product.id}`}>
                <CardContent className="p-4" data-spec-id="ZYguQO0LJJpbzl8n">
                  <div className="flex items-center space-x-4" data-spec-id="ecPsZypMWdD4bWqb">
                    <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center" data-spec-id="9IlTT2m5wcjIHmMo">
                      <span className="text-4xl" data-spec-id="usWEP7ynODmVX0oe">{product.image}</span>
                    </div>
                    <div className="flex-1" data-spec-id="ZM99e672fUzHotM4">
                      <div className="flex items-start justify-between mb-1" data-spec-id="0mlykavVqpQz79NO">
                        <h3 className="font-semibold text-gray-800 leading-tight" data-spec-id="stxg4ZcyRG3909DF">{product.name}</h3>
                        {product.discount > 0 && (<Badge className="bg-red-100 text-red-600 text-xs" data-spec-id="yGVOHAHf1OD47qPE">{product.discount}% OFF</Badge>)}
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-2" data-spec-id="mnDmTRZKbOdRbmnf">
                        <div className="flex items-center" data-spec-id="rn53songOvIUuQ9H">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" data-spec-id="OAjugShxEfCBpLKq"/>
                          <span className="text-sm text-gray-600 ml-1" data-spec-id="Y9jAH7jnlYFRqTTO">{product.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500" data-spec-id="MGTiswoWJ6Qdb0K0">•</span>
                        <span className="text-sm text-gray-600" data-spec-id="nMFj7Lg8PhDmK7h6">{product.stock} in stock</span>
                      </div>

                      <div className="flex items-center justify-between" data-spec-id="dxX3n8zKn6xvxuqY">
                        <div data-spec-id="7o9Cqlu2cl1iP97f">
                          {product.discount > 0 ? (<div className="flex items-center space-x-2" data-spec-id="dHOozmuOsP4NnkQp">
                              <span className="text-lg font-bold text-green-600" data-spec-id="3GnfZeMbfq5lWaUY">₦{discountedPrice.toLocaleString()}</span>
                              <span className="text-sm text-gray-400 line-through" data-spec-id="w5kBMFTjgaC2ATWG">₦{product.price.toLocaleString()}</span>
                            </div>) : (<span className="text-lg font-bold text-green-600" data-spec-id="jzbt4DQ3pIxrFBkI">₦{product.price.toLocaleString()}</span>)}
                          <span className="text-sm text-gray-500 ml-1" data-spec-id="pCq7Hb8fneOGY0W1">per {product.unit}</span>
                        </div>
                        
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={()=>handleAddToCart(product)} disabled={product.stock === 0} data-spec-id={`add-product-${product.id}`}>
                          <Plus className="h-4 w-4 mr-1" data-spec-id="A3sHcgCDiBg5SzKg"/>
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>);
    })}
        </div>

        {filteredProducts.length === 0 && (<div className="text-center py-12" data-spec-id="no-products-found">
            <div className="text-6xl mb-4" data-spec-id="rFk5yvenbpRUHWWc">🔍</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2" data-spec-id="zjjkY8jo7v2gXXDW">No products found</h3>
            <p className="text-gray-500" data-spec-id="lNAG9Br0XasZhVZI">Try adjusting your search or filter criteria</p>
          </div>)}
      </div>
    </div>);
};
export default ProductsScreen;
