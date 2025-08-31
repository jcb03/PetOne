import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">🐾</span>
              </div>
              <span className="text-2xl font-bold">PetOne</span>
            </div>
            <p className="text-gray-300 mb-4">
              India's most trusted pet marketplace connecting pet lovers with verified sellers and services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-facebook">
                <span className="sr-only">Facebook</span>
                📘
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-twitter">
                <span className="sr-only">Twitter</span>
                🐦
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-instagram">
                <span className="sr-only">Instagram</span>
                📷
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="link-youtube">
                <span className="sr-only">YouTube</span>
                📺
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Marketplace</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/products" className="hover:text-white transition-colors" data-testid="link-pet-products">Pet Products</Link></li>
              <li><Link href="/pets" className="hover:text-white transition-colors" data-testid="link-find-pets">Find Pets</Link></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-become-seller">Become a Seller</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-seller-guidelines">Seller Guidelines</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services" className="hover:text-white transition-colors" data-testid="link-veterinary-care">Veterinary Care</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors" data-testid="link-pet-grooming">Pet Grooming</Link></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-join-service-provider">Join as Service Provider</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-service-areas">Service Areas</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-help-center">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-safety-guidelines">Safety Guidelines</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-contact-us">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-report-issue">Report Issue</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 mb-4 md:mb-0">
              © 2024 PetOne. All rights reserved. | Registered under Government of India Pet Trade Regulations
            </div>
            <div className="flex space-x-6 text-sm text-gray-300">
              <a href="#" className="hover:text-white transition-colors" data-testid="link-privacy-policy">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors" data-testid="link-terms-of-service">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors" data-testid="link-cookie-policy">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
