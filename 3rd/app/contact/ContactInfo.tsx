'use client';

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible. Our team is ready to help you with your garment sourcing and manufacturing needs.
        </p>
      </div>

      <div className="space-y-6">
        {/* Address */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="ri-map-pin-line w-6 h-6 flex items-center justify-center text-blue-600"></i>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Address</h3>
            <p className="text-gray-600">
              House #12, Road #5, Dhanmondi<br />
              Dhaka-1205, Bangladesh
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="ri-phone-line w-6 h-6 flex items-center justify-center text-blue-600"></i>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Phone</h3>
            <p className="text-gray-600">+880 1234-567890</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="ri-mail-line w-6 h-6 flex items-center justify-center text-blue-600"></i>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
            <p className="text-gray-600">info@rabexon.com</p>
          </div>
        </div>

        {/* Business Hours */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="ri-time-line w-6 h-6 flex items-center justify-center text-blue-600"></i>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Business Hours</h3>
            <p className="text-gray-600">
              Sunday–Thursday<br />
              9:00 AM – 6:00 PM (GMT+6)
            </p>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="pt-8 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h3>
        <div className="flex space-x-4">
          <a 
            href="#" 
            className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
          >
            <i className="ri-facebook-fill w-5 h-5 flex items-center justify-center"></i>
          </a>
          <a 
            href="#" 
            className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
          >
            <i className="ri-linkedin-fill w-5 h-5 flex items-center justify-center"></i>
          </a>
          <a 
            href="#" 
            className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
          >
            <i className="ri-instagram-fill w-5 h-5 flex items-center justify-center"></i>
          </a>
        </div>
      </div>
    </div>
  );
}