import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, Mic, X, Clock, TrendingUp, Star } from 'lucide-react';
import { useCart } from './CartContext';
interface SearchScreenProps {
    onNavigate: (screen: string) => void;
}
const SearchScreen: React.FC<SearchScreenProps> = ({ onNavigate })=>{
    const { addToCart } = useCart();
    const [searchQuery, setSearchQuery] = useState('');
    const [isVoiceSearch, setIsVoiceSearch] = useState(false);
    const [searchHistory, setSearchHistory] = useState([
        'Rice',
        'Beans',
        'Melon Seeds'
    ]);
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const trendingSearches = [
        'White Rice',
        'Yellow Maize',
        'Soya Beans',
        'Melon Seeds',
        'Guinea Corn'
    ];
    const allProducts = [
        {
            id: '1',
            name: 'Premium White Rice',
            price: 2500,
            unit: 'kg',
            image: '🌾',
            rating: 4.8,
            category: 'Grains',
            discount: 10
        },
        {
            id: '2',
            name: 'Brown Rice',
            price: 2800,
            unit: 'kg',
            image: '🌾',
            rating: 4.7,
            category: 'Grains',
            discount: 0
        },
        {
            id: '7',
            name: 'Melon Seeds (Bojuri)',
            price: 1200,
            unit: 'kg',
            image: '🌰',
            rating: 4.9,
            category: 'Seeds',
            discount: 15
        },
        {
            id: '10',
            name: 'Yellow Maize',
            price: 800,
            unit: 'kg',
            image: '🌽',
            rating: 4.6,
            category: 'Cereals',
            discount: 0
        },
        {
            id: '18',
            name: 'Beans (Brown)',
            price: 2800,
            unit: 'kg',
            image: '🥔',
            rating: 4.8,
            category: 'Others',
            discount: 12
        }
    ];
    useEffect(()=>{
        if (searchQuery.length > 2) {
            const results = allProducts.filter((product)=>product.name.toLowerCase().includes(searchQuery.toLowerCase()) || product.category.toLowerCase().includes(searchQuery.toLowerCase()));
            setSearchResults(results);
        } else {
            setSearchResults([]);
        }
    }, [
        searchQuery
    ]);
    const handleVoiceSearch = ()=>{
        setIsVoiceSearch(true);
        console.log('Starting voice search...');
        setTimeout(()=>{
            setIsVoiceSearch(false);
            setSearchQuery('Rice');
        }, 2000);
    };
    const handleSearchHistoryClick = (query: string)=>{
        setSearchQuery(query);
    };
    const handleAddToCart = (product: any)=>{
        const discountedPrice = product.discount > 0 ? product.price * (1 - product.discount / 100) : product.price;
        addToCart({
            id: product.id,
            name: product.name,
            price: discountedPrice,
            unit: product.unit,
            image: product.image,
            category: product.category
        });
        console.log('Added to cart from search:', product.name);
    };
    const clearSearch = ()=>{
        setSearchQuery('');
        setSearchResults([]);
    };
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="search-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="search-header">
        <div className="flex items-center space-x-3 mb-4" data-spec-id="r5NrFXsCWRyV7xBo">
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-search">
            <ArrowLeft className="h-6 w-6" data-spec-id="oRLJrhCvmFJsAQ6S"/>
          </Button>
          <h1 className="text-xl font-bold" data-spec-id="xsOTvOuN0FbzINOL">Search Products</h1>
        </div>

        {}
        <div className="relative" data-spec-id="search-input-container">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" data-spec-id="gvgPjy7G0IVvxtO1"/>
          <Input placeholder="Search for grains, seeds, cereals..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="pl-10 pr-20 bg-white/95 border-none text-gray-800" data-spec-id="search-input"/>
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1" data-spec-id="vRRLuFCMJMBa9EvF">
            {searchQuery && (<Button variant="ghost" size="sm" onClick={clearSearch} className="text-gray-400 hover:text-gray-600 p-1" data-spec-id="clear-search">
                <X className="h-4 w-4" data-spec-id="Q7WTyHUHdkoIR38m"/>
              </Button>)}
            <Button variant="ghost" size="sm" onClick={handleVoiceSearch} className={`p-1 ${isVoiceSearch ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`} data-spec-id="voice-search-button">
              <Mic className="h-4 w-4" data-spec-id="IoqjYIey2stMKOY6"/>
            </Button>
          </div>
        </div>

        {isVoiceSearch && (<div className="mt-3 text-center" data-spec-id="DIREaUtR6ojSKdPl">
            <div className="inline-flex items-center space-x-2 bg-red-500 text-white px-3 py-1 rounded-full" data-spec-id="G6CQnxMhhFtKZKuF">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" data-spec-id="S7DZPVZ3j6KFzidY"></div>
              <span className="text-sm" data-spec-id="IENcCLASyNOzbhpE">Listening...</span>
            </div>
          </div>)}
      </div>

      {}
      <div className="flex-1 p-4" data-spec-id="search-content">
        {searchQuery.length === 0 ? (<>
            {}
            <div className="mb-6" data-spec-id="trending-searches">
              <div className="flex items-center space-x-2 mb-3" data-spec-id="ILwhZQ4nxH50qnHF">
                <TrendingUp className="h-5 w-5 text-green-600" data-spec-id="Sl1ee2TyzEVHmCzy"/>
                <h2 className="text-lg font-bold text-gray-800" data-spec-id="IXcMDRluWtcy2MNs">Trending Now</h2>
              </div>
              <div className="flex flex-wrap gap-2" data-spec-id="HIxGEobFboymSksl">
                {trendingSearches.map((trend, index)=>(<Badge key={index} variant="secondary" className="cursor-pointer hover:bg-green-100 text-green-700 border-green-200" onClick={()=>handleSearchHistoryClick(trend)} data-spec-id={`trending-${index}`}>
                    {trend}
                  </Badge>))}
              </div>
            </div>

            {}
            <div data-spec-id="search-history">
              <div className="flex items-center space-x-2 mb-3" data-spec-id="jb1IqzmFQ25gBLVn">
                <Clock className="h-5 w-5 text-gray-500" data-spec-id="1d61lilwTpJk7OZo"/>
                <h2 className="text-lg font-bold text-gray-800" data-spec-id="2OeT3bTqShuFzPXZ">Recent Searches</h2>
              </div>
              <div className="space-y-2" data-spec-id="78KA4IKRcqhYm4eE">
                {searchHistory.map((query, index)=>(<div key={index} className="flex items-center justify-between p-3 bg-white/80 rounded-lg border border-green-200 cursor-pointer hover:bg-green-50" onClick={()=>handleSearchHistoryClick(query)} data-spec-id={`history-${index}`}>
                    <div className="flex items-center space-x-3" data-spec-id="4fVgBwAKM1ElA9Jn">
                      <Clock className="h-4 w-4 text-gray-400" data-spec-id="xAbmxbtpUKQ6AVjD"/>
                      <span className="text-gray-700" data-spec-id="tCwXnh69zVutpJR3">{query}</span>
                    </div>
                    <X className="h-4 w-4 text-gray-400" data-spec-id="ed4w288Y8B5Rw4ow"/>
                  </div>))}
              </div>
            </div>
          </>) : (<div data-spec-id="search-results">
            <div className="mb-4" data-spec-id="aZGIDVWEKNBWIGfr">
              <p className="text-gray-600" data-spec-id="prtuBYUpQ9JcBQlm">
                Found {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} for "{searchQuery}"
              </p>
            </div>
            
            {searchResults.length > 0 ? (<div className="space-y-4" data-spec-id="rKKc2gXcBjzgamzO">
                {searchResults.map((product)=>{
        const discountedPrice = product.discount > 0 ? product.price * (1 - product.discount / 100) : product.price;
        return (<Card key={product.id} className="bg-white/90 backdrop-blur border-green-200 hover:shadow-lg transition-all duration-200" data-spec-id={`search-result-${product.id}`}>
                      <CardContent className="p-4" data-spec-id="yloNLdqwA1GT9CeO">
                        <div className="flex items-center space-x-4" data-spec-id="vmyxbr8opnJsfhdi">
                          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center" data-spec-id="oWUZCKORd6tEgOlJ">
                            <span className="text-3xl" data-spec-id="SreUBxXRoQjc1WWR">{product.image}</span>
                          </div>
                          <div className="flex-1" data-spec-id="YfmhQumSupsFzKEh">
                            <div className="flex items-start justify-between mb-1" data-spec-id="66iWquWCkdZy5ZLE">
                              <h3 className="font-semibold text-gray-800" data-spec-id="2IKa8xKx7CZQSR8g">{product.name}</h3>
                              {product.discount > 0 && (<Badge className="bg-red-100 text-red-600 text-xs" data-spec-id="xFoFP43s075cAfa9">{product.discount}% OFF</Badge>)}
                            </div>
                            
                            <div className="flex items-center space-x-2 mb-2" data-spec-id="stuiPfG97fkHfq1S">
                              <div className="flex items-center" data-spec-id="xAJeOBhi5ZGWVYQT">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" data-spec-id="Sz3HoN6YNKeZrBsa"/>
                                <span className="text-sm text-gray-600 ml-1" data-spec-id="LpWCbAMAWjX4f7zA">{product.rating}</span>
                              </div>
                              <span className="text-sm text-gray-500" data-spec-id="4ohITT8xtHDyyy5U">•</span>
                              <span className="text-sm text-gray-600" data-spec-id="xQd078YFJq5BQkyl">{product.category}</span>
                            </div>

                            <div className="flex items-center justify-between" data-spec-id="pbWY8XCHCrifE0XO">
                              <div data-spec-id="pdrPaE2ME9Lzcr1z">
                                {product.discount > 0 ? (<div className="flex items-center space-x-2" data-spec-id="RZSc9tOWUJbueZvC">
                                    <span className="text-lg font-bold text-green-600" data-spec-id="uaunBdPy2v9TlN1g">₦{discountedPrice.toLocaleString()}</span>
                                    <span className="text-sm text-gray-400 line-through" data-spec-id="24xLdSBbPtKlLCji">₦{product.price.toLocaleString()}</span>
                                  </div>) : (<span className="text-lg font-bold text-green-600" data-spec-id="Zso74feCLmYZ6noN">₦{product.price.toLocaleString()}</span>)}
                                <span className="text-sm text-gray-500 ml-1" data-spec-id="5w2NKpwBF7j7Fgiy">per {product.unit}</span>
                              </div>
                              
                              <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={()=>handleAddToCart(product)} data-spec-id={`add-from-search-${product.id}`}>
                                Add to Cart
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>);
    })}
              </div>) : (<div className="text-center py-12" data-spec-id="no-search-results">
                <div className="text-6xl mb-4" data-spec-id="A5B1BihwgiX2w9g2">🔍</div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2" data-spec-id="SiNBSdTmwSR9d5f4">No results found</h3>
                <p className="text-gray-500" data-spec-id="53dop5rAa6A3tsQe">Try searching for grains, seeds, cereals, or other products</p>
              </div>)}
          </div>)}
      </div>
    </div>);
};
export default SearchScreen;
