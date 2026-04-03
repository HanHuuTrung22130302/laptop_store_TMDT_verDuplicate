import React from 'react';
import { Link } from 'react-router';
import { ShoppingCart, Heart, GitCompare, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Badge } from './ui/badge';

export const Header: React.FC = () => {
  const { cart, wishlist, compare } = useStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl text-blue-600">
              Laptop Store Online
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/compare" className="text-gray-700 hover:text-blue-600 transition-colors">
              Compare
            </Link>
            <Link to="/wishlist" className="text-gray-700 hover:text-blue-600 transition-colors">
              Wishlist
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Compare */}
            <Link to="/compare" className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors">
              <GitCompare className="w-6 h-6" />
              {compare.length > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-blue-600 text-white text-xs">
                  {compare.length}
                </Badge>
              )}
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors">
              <Heart className="w-6 h-6" />
              {wishlist.length > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-red-600 text-white text-xs">
                  {wishlist.length}
                </Badge>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-green-600 text-white text-xs">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
